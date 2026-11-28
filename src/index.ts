import type {Context} from '@deepseek-ai/cordis';
import {BlockAssembler} from '@deepseek-ai/dsh-llm';
import {TASK,validateReport} from './analyze.js';

export const name='image-style-advisor';
export const inject=['llm','attachments','webServer'];
const PATH='/api/image-style-advisor/analyze';
function respond(res:any,status:number,value:unknown){res.statusCode=status;res.setHeader('content-type','application/json; charset=utf-8');res.setHeader('cache-control','no-store');res.end(JSON.stringify(value));}
async function readJson(req:any){const chunks:Buffer[]=[];let bytes=0;for await(const chunk of req){bytes+=chunk.length;if(bytes>17*1024*1024)throw new Error('图片请求超过限制。');chunks.push(Buffer.from(chunk));}return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
function textOf(blocks:unknown[]){return blocks.flatMap((b:any)=>b?.type==='text'?[b.text]:[]).join('');}
export async function analyzeImage(ctx:Context,input:{data:string;mime:string;name?:string}){
 if(!input||typeof input!=='object')throw new Error('请求内容为空。');
 if(!['image/jpeg','image/png','image/webp','image/gif'].includes(input.mime))throw new Error('支持 JPG、PNG、WebP 和 GIF 图片。');
 if(typeof input.data!=='string'||!input.data)throw new Error('图片数据缺失。');
 if(input.data.length>16*1024*1024)throw new Error('图片文件超过12MB限制。');
 const bytes=Buffer.from(input.data,'base64');if(bytes.toString('base64').replace(/=+$/,'')!==input.data.replace(/=+$/,''))throw new Error('图片编码格式错误。');
 const image=await ctx.attachments.saveImage({data:new Uint8Array(bytes),mediaType:input.mime as any,name:input.name??'portrait'});
 const candidates:any[]=[];for(const route of ctx.llm.listProviders())for(const model of await ctx.llm.listModels(route.id))if(model.inputModalities?.includes('image'))candidates.push({provider:route.id,model:model.id});
 if(!candidates.length)throw new Error('已配置模型中未找到声明支持图片输入的视觉模型。');
 const failures:string[]=[];
 for(const route of candidates){let info:any;try{info=await ctx.llm.resolveModelInfo(route.provider,route.model);}catch(error){failures.push(`${route.provider}/${route.model}: ${error instanceof Error?error.message:String(error)}`);continue;}
  if(!info?.inputModalities?.includes('image'))continue;
  const assembler=new BlockAssembler();let streamError:Error|null=null;
  const stream=ctx.llm.stream({provider:route.provider,model:route.model,messages:[{role:'user',content:[{type:'text',text:TASK},{type:'image',attachment:image}]}]} as any);
  const iterator=(stream as any)[Symbol.asyncIterator]();
  try{
   while(true){const step=await iterator.next();if(step.done)break;const chunk=step.value;assembler.push(chunk);const reason=chunk?.reason;if(chunk?.type==='finish'&&['error','aborted'].includes(reason?.kind)){streamError=new Error(reason?.failure?.message??reason?.failure?.code??'视觉模型请求未完成。');await iterator.return?.();break;}}
  }catch(error){streamError=error instanceof Error?error:new Error(String(error));try{await iterator.return?.();}catch{}}
  if(streamError){failures.push(`${route.provider}/${route.model}: ${streamError.message}`);continue;}
  try{return validateReport(JSON.parse(textOf(assembler.blocks() as unknown[]).replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'')));}
  catch(error){failures.push(`${route.provider}/${route.model}: ${error instanceof Error?error.message:String(error)}（输出解析失败）`);}
 }
 throw new Error(`所有视觉模型线路均未成功。按顺序尝试：\n${failures.join('\n')||'无可用候选'}。如出现 Insufficient Balance，请为该线路充值或在设置中启用其他 provider。`);
}
export function apply(ctx:Context){
 ctx.effect(()=>ctx.webServer.register({kind:'exact',path:PATH,handler:async(req:any,res:any)=>{
  if(req.method!=='POST'){respond(res,405,{ok:false,error:'仅支持 POST 请求。'});return;}
  let body:any;
  try{body=await readJson(req);}catch(error){respond(res,400,{ok:false,error:error instanceof Error?error.message:String(error)});return;}
  try{respond(res,200,{ok:true,report:await analyzeImage(ctx,body)});}
  catch(error){const message=error instanceof Error?error.message:String(error);respond(res,message.includes('超过限制')?413:400,{ok:false,error:message});}
  }}),'image-style-advisor analysis route');
}
