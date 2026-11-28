// src/index.ts
import { BlockAssembler } from "@deepseek-ai/dsh-llm";

// src/analyze.ts
var TASK = `\u4F60\u662F\u4E00\u4F4D\u53CB\u5584\u3001\u5177\u4F53\u3001\u5C0A\u91CD\u4E2A\u4F53\u5DEE\u5F02\u7684\u5F62\u8C61\u9020\u578B\u987E\u95EE\u3002\u4EC5\u5206\u6790\u7167\u7247\u53EF\u89C1\u7684\u53D1\u578B\u3001\u7A7F\u642D\u3001\u5986\u5BB9\u3001\u914D\u8272\u3001\u6784\u56FE\u4E0E\u6574\u4F53\u534F\u8C03\u5EA6\uFF1B\u4E0D\u63A8\u65AD\u8EAB\u4EFD\u3001\u5E74\u9F84\u3001\u6027\u683C\u3001\u5065\u5EB7\u6216\u65CF\u88D4\uFF0C\u4E0D\u7ED9\u8EAB\u4F53\u7279\u5F81\u4F5C\u8D2C\u635F\u8BC4\u4EF7\u3002\u57FA\u4E8E\u660E\u786E\u53EF\u89C1\u8BC1\u636E\uFF0C\u8F93\u51FA\u4E2D\u6587 JSON\uFF0C\u4E0D\u8981 Markdown \u56F4\u680F\u3002\u8BC4\u5206\u53CD\u6620\u7167\u7247\u4E2D\u53EF\u8C03\u6574\u7684\u9020\u578B\u5448\u73B0\uFF0C\u4E0D\u4EE3\u8868\u4EBA\u683C\u4EF7\u503C\u6216\u7EDD\u5BF9\u7F8E\u4E11\u3002\u56FE\u7247\u4E0D\u6E05\u6670\u6216\u9879\u76EE\u672A\u5165\u955C\uFF0C\u6807\u8BB0\u4E3A\u65E0\u6CD5\u5224\u65AD\uFF0C\u5E76\u76F8\u5E94\u964D\u4F4E\u8BE5\u9879\u53EF\u8BC4\u5206\u6027\uFF1B\u4E0D\u8981\u7F16\u9020\u3002\u8BC4\u5206\u6743\u91CD\u5408\u8BA1100\u5206\uFF1A\u53D1\u578B20\u3001\u7A7F\u642D25\u3001\u5986\u5BB920\u3001\u8272\u5F69\u534F\u8C0320\u3001\u7167\u7247\u5448\u73B015\u3002\u6BCF\u9879\u5206\u6570\u4E3A0\u5230\u5BF9\u5E94\u6743\u91CD\u7684\u6574\u6570\uFF0Ctotal \u4E3A\u4E94\u9879\u4E4B\u548C\u3002\u8F93\u51FA\u5951\u7EA6\uFF1A{"title":"\u98CE\u683C\u5370\u8C61","total":\u6574\u6570,"scores":[{"name":"\u53D1\u578B","score":\u6574\u6570,"max":20,"evidence":"\u89C2\u5BDF\u4F9D\u636E","analysis":"\u8BE6\u7EC6\u5206\u6790"},{"name":"\u7A7F\u642D","score":\u6574\u6570,"max":25,"evidence":"\u89C2\u5BDF\u4F9D\u636E","analysis":"\u8BE6\u7EC6\u5206\u6790"},{"name":"\u5986\u5BB9","score":\u6574\u6570,"max":20,"evidence":"\u89C2\u5BDF\u4F9D\u636E","analysis":"\u8BE6\u7EC6\u5206\u6790"},{"name":"\u8272\u5F69\u534F\u8C03","score":\u6574\u6570,"max":20,"evidence":"\u89C2\u5BDF\u4F9D\u636E","analysis":"\u8BE6\u7EC6\u5206\u6790"},{"name":"\u7167\u7247\u5448\u73B0","score":\u6574\u6570,"max":15,"evidence":"\u89C2\u5BDF\u4F9D\u636E","analysis":"\u8BE6\u7EC6\u5206\u6790"}],"summary":"\u6574\u4F53\u5206\u6790","strengths":["\u4F18\u52BF\u4E0E\u753B\u9762\u4F9D\u636E"],"improvements":["\u53EF\u6267\u884C\u7684\u4F18\u5316\u9879"],"plan":{"hair":{"style":"\u5EFA\u8BAE\u53D1\u578B","why":"\u539F\u56E0","steps":["\u5177\u4F53\u6B65\u9AA4"]},"outfit":{"style":"\u7A7F\u642D\u65B9\u5411","palette":["\u989C\u8272\u540D"],"items":["\u5355\u54C1\u4E0E\u642D\u914D\u65B9\u5F0F"]},"makeup":{"look":"\u5986\u5BB9\u65B9\u5411","steps":["\u5177\u4F53\u6B65\u9AA4"]},"photo":["\u5149\u7EBF\u3001\u89D2\u5EA6\u3001\u59FF\u52BF\u5EFA\u8BAE"]},"confidence":"\u9AD8/\u4E2D/\u4F4E","limitations":["\u7167\u7247\u4E2D\u672A\u5C55\u793A\u6216\u96BE\u5224\u65AD\u7684\u9879\u76EE"]}\u3002\u65B9\u6848\u4F18\u5148\u7ED9\u4F4E\u6210\u672C\u3001\u53EF\u64A4\u56DE\u7684\u5C0F\u8C03\u6574\uFF1B\u4E0D\u5047\u5B9A\u6027\u522B\u3001\u8EAB\u4EFD\u3001\u80A4\u8D28\u6216\u7A7F\u8863\u504F\u597D\u3002`;
function validateReport(r) {
  if (!r || typeof r !== "object" || !Array.isArray(r.scores) || !r.plan || !r.summary) throw new Error("\u62A5\u544A\u7ED3\u6784\u4E0D\u5B8C\u6574\u3002");
  const expected = [["\u53D1\u578B", 20], ["\u7A7F\u642D", 25], ["\u5986\u5BB9", 20], ["\u8272\u5F69\u534F\u8C03", 20], ["\u7167\u7247\u5448\u73B0", 15]];
  for (const [name2, max] of expected) {
    const s = r.scores.find((x) => x.name === name2);
    if (!s || !Number.isInteger(s.score) || s.score < 0 || s.score > max || s.max !== max) throw new Error(`\u8BC4\u5206\u5B57\u6BB5 ${name2} \u7F3A\u5931\u6216\u8D85\u51FA\u8303\u56F4\u3002`);
  }
  const total = r.scores.reduce((a, s) => a + s.score, 0);
  if (r.total !== total) throw new Error("\u603B\u5206\u4E0E\u4E94\u9879\u7EF4\u5EA6\u5206\u6570\u4E4B\u548C\u4E0D\u4E00\u81F4\u3002");
  for (const key of ["hair", "outfit", "makeup"]) if (!r.plan[key]) throw new Error(`\u6539\u9020\u8BA1\u5212\u7F3A\u5C11 ${key} \u9879\u3002`);
  return r;
}

// src/index.ts
var name = "image-style-advisor";
var inject = ["llm", "attachments", "webServer"];
var PATH = "/api/image-style-advisor/analyze";
function respond(res, status, value) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.end(JSON.stringify(value));
}
async function readJson(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 17 * 1024 * 1024) throw new Error("\u56FE\u7247\u8BF7\u6C42\u8D85\u8FC7\u9650\u5236\u3002");
    chunks.push(Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
function textOf(blocks) {
  return blocks.flatMap((b) => b?.type === "text" ? [b.text] : []).join("");
}
async function analyzeImage(ctx, input) {
  if (!input || typeof input !== "object") throw new Error("\u8BF7\u6C42\u5185\u5BB9\u4E3A\u7A7A\u3002");
  if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(input.mime)) throw new Error("\u652F\u6301 JPG\u3001PNG\u3001WebP \u548C GIF \u56FE\u7247\u3002");
  if (typeof input.data !== "string" || !input.data) throw new Error("\u56FE\u7247\u6570\u636E\u7F3A\u5931\u3002");
  if (input.data.length > 16 * 1024 * 1024) throw new Error("\u56FE\u7247\u6587\u4EF6\u8D85\u8FC712MB\u9650\u5236\u3002");
  const bytes = Buffer.from(input.data, "base64");
  if (bytes.toString("base64").replace(/=+$/, "") !== input.data.replace(/=+$/, "")) throw new Error("\u56FE\u7247\u7F16\u7801\u683C\u5F0F\u9519\u8BEF\u3002");
  const image = await ctx.attachments.saveImage({ data: new Uint8Array(bytes), mediaType: input.mime, name: input.name ?? "portrait" });
  const candidates = [];
  for (const route of ctx.llm.listProviders()) for (const model of await ctx.llm.listModels(route.id)) if (model.inputModalities?.includes("image")) candidates.push({ provider: route.id, model: model.id });
  if (!candidates.length) throw new Error("\u5DF2\u914D\u7F6E\u6A21\u578B\u4E2D\u672A\u627E\u5230\u58F0\u660E\u652F\u6301\u56FE\u7247\u8F93\u5165\u7684\u89C6\u89C9\u6A21\u578B\u3002");
  const failures = [];
  for (const route of candidates) {
    let info;
    try {
      info = await ctx.llm.resolveModelInfo(route.provider, route.model);
    } catch (error) {
      failures.push(`${route.provider}/${route.model}: ${error instanceof Error ? error.message : String(error)}`);
      continue;
    }
    if (!info?.inputModalities?.includes("image")) continue;
    const assembler = new BlockAssembler();
    let streamError = null;
    const stream = ctx.llm.stream({ provider: route.provider, model: route.model, messages: [{ role: "user", content: [{ type: "text", text: TASK }, { type: "image", attachment: image }] }] });
    const iterator = stream[Symbol.asyncIterator]();
    try {
      while (true) {
        const step = await iterator.next();
        if (step.done) break;
        const chunk = step.value;
        assembler.push(chunk);
        const reason = chunk?.reason;
        if (chunk?.type === "finish" && ["error", "aborted"].includes(reason?.kind)) {
          streamError = new Error(reason?.failure?.message ?? reason?.failure?.code ?? "\u89C6\u89C9\u6A21\u578B\u8BF7\u6C42\u672A\u5B8C\u6210\u3002");
          await iterator.return?.();
          break;
        }
      }
    } catch (error) {
      streamError = error instanceof Error ? error : new Error(String(error));
      try {
        await iterator.return?.();
      } catch {
      }
    }
    if (streamError) {
      failures.push(`${route.provider}/${route.model}: ${streamError.message}`);
      continue;
    }
    try {
      return validateReport(JSON.parse(textOf(assembler.blocks()).replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "")));
    } catch (error) {
      failures.push(`${route.provider}/${route.model}: ${error instanceof Error ? error.message : String(error)}\uFF08\u8F93\u51FA\u89E3\u6790\u5931\u8D25\uFF09`);
    }
  }
  throw new Error(`\u6240\u6709\u89C6\u89C9\u6A21\u578B\u7EBF\u8DEF\u5747\u672A\u6210\u529F\u3002\u6309\u987A\u5E8F\u5C1D\u8BD5\uFF1A
${failures.join("\n") || "\u65E0\u53EF\u7528\u5019\u9009"}\u3002\u5982\u51FA\u73B0 Insufficient Balance\uFF0C\u8BF7\u4E3A\u8BE5\u7EBF\u8DEF\u5145\u503C\u6216\u5728\u8BBE\u7F6E\u4E2D\u542F\u7528\u5176\u4ED6 provider\u3002`);
}
function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({ kind: "exact", path: PATH, handler: async (req, res) => {
    if (req.method !== "POST") {
      respond(res, 405, { ok: false, error: "\u4EC5\u652F\u6301 POST \u8BF7\u6C42\u3002" });
      return;
    }
    let body;
    try {
      body = await readJson(req);
    } catch (error) {
      respond(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) });
      return;
    }
    try {
      respond(res, 200, { ok: true, report: await analyzeImage(ctx, body) });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      respond(res, message.includes("\u8D85\u8FC7\u9650\u5236") ? 413 : 400, { ok: false, error: message });
    }
  } }), "image-style-advisor analysis route");
}
export {
  analyzeImage,
  apply,
  inject,
  name
};
//# sourceMappingURL=index.js.map
