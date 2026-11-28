import {build} from 'esbuild';
import {mkdir,readFile} from 'node:fs/promises';
const pkg=JSON.parse(await readFile('package.json','utf8'));
await mkdir('lib',{recursive:true});
await build({entryPoints:['src/index.ts'],outfile:'lib/index.js',bundle:true,platform:'node',target:'node22',format:'esm',packages:'external',sourcemap:true});
await build({entryPoints:['src/client.tsx'],outdir:'lib',entryNames:'client',bundle:true,platform:'browser',target:'es2022',format:'cjs',external:['react','react-dom','react/jsx-runtime','@deepseek-ai/*'],jsx:'automatic',sourcemap:true,loader:{'.css':'text'},banner:{js:`window.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory:(require)=>{var module={exports:{}};var exports=module.exports;`},footer:{js:'return module.exports;}});'}});
console.log('Built Host entry, DSH Client module, and stylesheet.');
