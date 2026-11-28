window.__ModuleLoader__.load({id:"dsh-image-style-advisor",factory:(require)=>{var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);

// src/AdvisorPage.tsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var MAX = 12 * 1024 * 1024;
function markdown(r) {
  return [`# \u5F62\u8C61\u5206\u6790\u62A5\u544A\uFF5C${r.total}/100`, `
## \u6574\u4F53\u5370\u8C61
${r.summary}`, `
## \u7EF4\u5EA6\u8BC4\u5206
${r.scores.map((s) => `- **${s.name}\uFF1A${s.score}/${s.max}**
  - \u4F9D\u636E\uFF1A${s.evidence}
  - \u5206\u6790\uFF1A${s.analysis}`).join("\n")}`, `
## \u4F18\u52BF
${(r.strengths ?? []).map((s) => `- ${s}`).join("\n")}`, `
## \u4F18\u5316\u65B9\u5411
${(r.improvements ?? []).map((s) => `- ${s}`).join("\n")}`, `
## \u6539\u9020\u8BA1\u5212
### \u53D1\u578B\uFF5C${r.plan.hair.style}
${r.plan.hair.why}
${(r.plan.hair.steps ?? []).map((s) => `- ${s}`).join("\n")}

### \u7A7F\u642D\uFF5C${r.plan.outfit.style}
\u8272\u5F69\uFF1A${(r.plan.outfit.palette ?? []).join("\u3001")}
${(r.plan.outfit.items ?? []).map((s) => `- ${s}`).join("\n")}

### \u5986\u5BB9\uFF5C${r.plan.makeup.look}
${(r.plan.makeup.steps ?? []).map((s) => `- ${s}`).join("\n")}

### \u62CD\u7167
${(r.plan.photo ?? []).map((s) => `- ${s}`).join("\n")}`, `
## \u8BF4\u660E
\u5224\u65AD\u4FE1\u5FC3\uFF1A${r.confidence}
${(r.limitations ?? []).map((s) => `- ${s}`).join("\n")}`].join("\n");
}
function AdvisorPage() {
  const [file, setFile] = (0, import_react.useState)(null), [preview, setPreview] = (0, import_react.useState)(""), [report, setReport] = (0, import_react.useState)(null), [error, setError] = (0, import_react.useState)(""), [busy, setBusy] = (0, import_react.useState)(false);
  import_react.default.useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);
  const scoreColor = report?.total >= 80 ? "#23846f" : report?.total >= 60 ? "#c07b35" : "#8c5964";
  async function choose(f) {
    if (!f) return;
    setError("");
    setReport(null);
    if (!f.type.startsWith("image/")) {
      setError("\u8BF7\u9009\u62E9\u56FE\u7247\u6587\u4EF6\u3002");
      return;
    }
    if (f.size > MAX) {
      setError("\u56FE\u7247\u5927\u5C0F\u4E0A\u9650\u4E3A12MB\u3002");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }
  async function run() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const data = await file.arrayBuffer();
      const bytes = new Uint8Array(data);
      let binary = "";
      for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
      const response = await fetch("/api/image-style-advisor/analyze", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ data: btoa(binary), mime: file.type, name: file.name }) });
      const raw = await response.text();
      let result;
      try {
        result = JSON.parse(raw);
      } catch {
        throw new Error(`\u5206\u6790\u670D\u52A1\u8FD4\u56DE\u4E86\u975E JSON \u54CD\u5E94\uFF08HTTP ${response.status}\uFF09\uFF1A${raw.slice(0, 200) || "\u7A7A\u54CD\u5E94"}`);
      }
      if (!response.ok || !result?.ok) throw new Error(result?.error || `\u5206\u6790\u672A\u5B8C\u6210\uFF08HTTP ${response.status}\uFF09\u3002`);
      if (!result.report) throw new Error("\u5206\u6790\u670D\u52A1\u5DF2\u54CD\u5E94\uFF0C\u4F46\u62A5\u544A\u5185\u5BB9\u4E3A\u7A7A\u3002");
      setReport(result.report);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  function exportReport() {
    if (!report) return;
    const blob = new Blob([markdown(report)], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "\u5F62\u8C61\u5206\u6790\u62A5\u544A.md";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "isa-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "isa-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-eyebrow", children: "PERSONAL STYLE STUDIO" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "\u5F62\u8C61\u5206\u6790\u5DE5\u4F5C\u53F0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "\u4ECE\u4E00\u5F20\u7167\u7247\u5F00\u59CB\uFF0C\u627E\u5230\u66F4\u8D34\u5408\u81EA\u5DF1\u7684\u9020\u578B\u65B9\u5411\u3002" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "isa-upload", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-upload-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-step", children: "01" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "\u4E0A\u4F20\u7167\u7247" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "\u6B63\u9762\u3001\u5149\u7EBF\u6E05\u6670\u7684\u4EBA\u50CF\u7167\u7247\u4F1A\u5F97\u5230\u66F4\u5B8C\u6574\u7684\u53D1\u578B\u4E0E\u7A7F\u642D\u5206\u6790\u3002" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-format", children: "JPG \xB7 PNG \xB7 WEBP \xB7 GIF / 12MB" })
      ] }),
      preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-preview-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "isa-preview", src: preview, alt: "\u6240\u9009\u7167\u7247\u9884\u89C8" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-file-name", children: [
          file?.name,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "isa-link", onClick: () => {
            setFile(null);
            setPreview("");
            setReport(null);
          }, children: "\u66F4\u6362\u56FE\u7247" })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "isa-drop", onDragOver: (e) => e.preventDefault(), onDrop: (e) => {
        e.preventDefault();
        void choose(e.dataTransfer.files[0]);
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "file", accept: "image/jpeg,image/png,image/webp,image/gif", onChange: (e) => void choose(e.target.files?.[0]) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-plus", children: "\uFF0B" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "\u70B9\u51FB\u9009\u62E9\u7167\u7247\uFF0C\u6216\u62D6\u653E\u5230\u8FD9\u91CC" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "\u4E0A\u4F20\u540E\u7531\u89C6\u89C9\u6A21\u578B\u751F\u6210\u9020\u578B\u5206\u6790\u62A5\u544A" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "isa-primary", disabled: !file || busy, onClick: () => void run(), children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "isa-spinner" }),
        "\u6B63\u5728\u5206\u6790\u56FE\u7247\u2026"
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        "\u5F00\u59CB\u5206\u6790 ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u2197" })
      ] }) }),
      error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-error", role: "alert", children: error })
    ] }),
    report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "isa-report", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-report-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-step", children: "02" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "\u4F60\u7684\u98CE\u683C\u62A5\u544A" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: report.title || "\u9020\u578B\u89C2\u5BDF \xB7 \u9002\u5408\u81EA\u5DF1\u7684\u98CE\u683C" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "isa-export", onClick: exportReport, children: "\u5BFC\u51FA\u62A5\u544A \u2193" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-score-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-score-ring", style: { "--score-color": scoreColor, "--score-angle": `${report.total * 3.6}deg` }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: report.total }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: " / 100" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-score-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-label", children: "OVERALL STYLE SCORE" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: report.title || "\u6574\u4F53\u5F62\u8C61\u5448\u73B0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: report.summary })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "isa-section-title", children: "\u4E94\u4E2A\u7EF4\u5EA6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-score-grid", children: report.scores.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "isa-score-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-score-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: String(i + 1).padStart(2, "0") }),
            s.name
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
            s.score,
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
              " / ",
              s.max
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-bar", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${s.score / s.max * 100}%` } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.analysis }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-evidence", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "\u753B\u9762\u89C2\u5BDF" }),
          s.evidence
        ] })
      ] }, s.name)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-observations", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "\u5DF2\u7ECF\u5F88\u51FA\u5F69" }),
          (report.strengths ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\uFF0B" }),
            x
          ] }, i))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "\u503C\u5F97\u5C1D\u8BD5\u7684\u8C03\u6574" }),
          (report.improvements ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u2197" }),
            x
          ] }, i))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "isa-section-title", children: [
        "\u91CF\u8EAB\u6253\u9020\u7684\u9020\u578B\u8BA1\u5212 ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "\u4ECE\u5C0F\u6539\u53D8\u5F00\u59CB\uFF0C\u4FDD\u7559\u4F60\u7684\u4E2A\u4EBA\u98CE\u683C" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "isa-plan-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "isa-plan isa-hair", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-plan-icon", children: "\u2733" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-label", children: "HAIR" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: report.plan.hair.style }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: report.plan.hair.why }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: (report.plan.hair.steps ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "isa-plan isa-outfit", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-plan-icon", children: "\u25C8" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-label", children: "WARDROBE" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: report.plan.outfit.style }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-swatches", children: (report.plan.outfit.palette ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: x }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: (report.plan.outfit.items ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "isa-plan isa-makeup", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-plan-icon", children: "\u273F" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-label", children: "MAKEUP" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: report.plan.makeup.look }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: (report.plan.makeup.steps ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "isa-plan isa-photo", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "isa-plan-icon", children: "\u2316" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "isa-label", children: "PHOTO NOTES" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "\u66F4\u4E0A\u955C\u7684\u5C0F\u6280\u5DE7" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: (report.plan.photo ?? []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, i)) })
        ] })
      ] }),
      !!report.limitations?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: "isa-limits", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "\u7167\u7247\u53EF\u89C1\u8303\u56F4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: report.limitations.join("\uFF1B") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "\u8BC4\u5206\u53EA\u53CD\u6620\u8FD9\u5F20\u7167\u7247\u4E2D\u7684\u9020\u578B\u5448\u73B0\uFF0C\u504F\u597D\u4E0E\u98CE\u683C\u6CA1\u6709\u552F\u4E00\u6807\u51C6\u3002" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "isa-footer", children: "\u5BA1\u7F8E\u56E0\u4EBA\u800C\u5F02\u3002\u628A\u62A5\u544A\u4F5C\u4E3A\u7075\u611F\u6E05\u5355\uFF0C\u9009\u62E9\u771F\u6B63\u8BA9\u4F60\u81EA\u5728\u7684\u90E8\u5206\u3002" })
    ] })
  ] });
}

// src/advisor.css
var advisor_default = '*{box-sizing:border-box}.isa-page{--ink:#252a29;--muted:#818784;--line:#e9ece9;--green:#177d68;--paper:#fff;max-width:980px;margin:0 auto;padding:48px 52px 72px;color:var(--ink);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC",sans-serif;background:#fbfcfa;min-height:100%;overflow:auto}.isa-header{padding:0 0 32px;border-bottom:1px solid var(--line)}.isa-eyebrow,.isa-label{font-size:10px;font-weight:700;letter-spacing:.16em;color:#7c8983}.isa-header h1{font-size:30px;letter-spacing:-.04em;margin:10px 0 7px;font-weight:650}.isa-header p,.isa-upload-top p,.isa-report-head p{font-size:13px;color:var(--muted);margin:0}.isa-upload,.isa-report{padding:30px 0;border-bottom:1px solid var(--line)}.isa-upload-top,.isa-report-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}.isa-step{display:inline-flex;vertical-align:middle;margin-right:10px;color:var(--green);font-size:10px;letter-spacing:.12em;font-weight:700}.isa-upload h2,.isa-report-head h2{display:inline-block;margin:0 0 8px;font-size:19px;font-weight:650}.isa-format{font-size:10px;color:#88918c;border:1px solid var(--line);border-radius:20px;padding:8px 11px}.isa-drop{height:182px;border:1px dashed #cbd4ce;border-radius:12px;margin-top:22px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7px;cursor:pointer;background:#fff;transition:.2s}.isa-drop:hover{border-color:#7ba99a;background:#f5faf6}.isa-drop input{position:absolute;width:1px;height:1px;opacity:0}.isa-plus{font-size:27px;color:var(--green);line-height:1}.isa-drop b{font-size:13px;font-weight:600}.isa-drop small{color:#929a95;font-size:11px}.isa-preview-wrap{margin-top:22px;display:flex;gap:18px;align-items:center}.isa-preview{width:118px;height:142px;border-radius:9px;object-fit:cover;background:#eff2ef}.isa-file-name{font-size:12px;color:#69716d}.isa-link{margin-left:12px;border:0;background:none;color:var(--green);font:inherit;cursor:pointer}.isa-primary{height:44px;padding:0 18px;border:0;border-radius:8px;background:#1b6d5b;color:white;font-size:12px;font-weight:650;margin-top:17px;cursor:pointer;display:flex;align-items:center;gap:12px}.isa-primary:disabled{opacity:.48;cursor:not-allowed}.isa-primary span{font-size:16px}.isa-spinner{width:14px;height:14px;border:2px solid #ffffff65;border-top-color:#fff;border-radius:50%;animation:isa-spin .8s linear infinite}@keyframes isa-spin{to{transform:rotate(360deg)}}.isa-error{color:#a33b46;background:#fff2f1;border-radius:7px;padding:11px 13px;font-size:12px;margin-top:14px}.isa-export{border:1px solid #dfe5e0;background:#fff;color:#49524d;border-radius:7px;padding:9px 12px;font-size:11px;cursor:pointer}.isa-score-card{margin:22px 0 34px;padding:22px 24px;background:#f0f5f0;border-radius:13px;display:flex;align-items:center;gap:24px}.isa-score-ring{width:100px;height:100px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--score-color) var(--score-angle),#dfe8e1 0)}.isa-score-ring:before{content:"";position:absolute;width:78px;height:78px;border-radius:50%;background:#f0f5f0}.isa-score-ring>div{position:relative;z-index:1;white-space:nowrap}.isa-score-ring strong{font-size:33px;letter-spacing:-.06em;color:var(--score-color)}.isa-score-ring small{font-size:10px;color:#8c9690}.isa-score-copy h3{margin:7px 0 4px;font-size:15px}.isa-score-copy p{font-size:12px;color:#65716b;line-height:1.8;margin:0}.isa-section-title{font-size:15px;margin:0 0 16px;font-weight:650}.isa-section-title small{font-size:10px;color:#909994;font-weight:400;margin-left:10px}.isa-score-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.isa-score-item{border:1px solid var(--line);border-radius:9px;padding:15px;background:#fff}.isa-score-line{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600}.isa-score-line i{font-style:normal;color:#a0aaa4;font-size:9px;letter-spacing:.06em;margin-right:8px}.isa-score-line>b{color:#326e5e}.isa-score-line small{font-size:9px;color:#8b958f;font-weight:400}.isa-bar{height:4px;border-radius:4px;background:#edf1ee;margin:11px 0}.isa-bar span{display:block;height:100%;background:#64a18a;border-radius:4px}.isa-score-item>p{font-size:11px;line-height:1.7;color:#626c66;margin:0}.isa-evidence{margin-top:10px;padding-top:9px;border-top:1px solid #f0f2f0;font-size:10px;line-height:1.6;color:#89918c}.isa-evidence b{color:#66756d;margin-right:6px}.isa-observations{display:grid;grid-template-columns:1fr 1fr;gap:13px;margin:24px 0 32px}.isa-observations article{padding:16px;border-radius:9px;background:#f4f6f3}.isa-observations article+article{background:#faf5ed}.isa-observations h3{font-size:12px;margin:0 0 10px}.isa-observations p{font-size:11px;color:#68716c;line-height:1.7;margin:7px 0}.isa-observations p span{color:var(--green);margin-right:8px}.isa-observations article+article p span{color:#b27c43}.isa-plan-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.isa-plan{padding:17px;border:1px solid var(--line);background:#fff;border-radius:10px;position:relative;overflow:hidden}.isa-plan:after{content:"";position:absolute;right:-28px;top:-32px;width:100px;height:100px;border-radius:50%;background:#eff5f0}.isa-plan-icon{position:absolute;right:16px;top:15px;z-index:1;color:#4b886e;font-size:18px}.isa-plan .isa-label{font-size:9px}.isa-plan h3{font-size:14px;margin:7px 0}.isa-plan>p{font-size:11px;color:#6f7973;line-height:1.65;margin:0 0 10px}.isa-plan ol{padding-left:17px;margin:10px 0 0}.isa-plan li{font-size:11px;line-height:1.75;color:#646e68;padding-left:2px;margin:3px 0}.isa-plan li::marker{color:#82a38f}.isa-swatches{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.isa-swatches span{font-size:9px;color:#627069;border-radius:15px;background:#eff4ef;padding:5px 8px}.isa-limits{padding:14px 15px;background:#f3f5f2;border-radius:8px;margin-top:18px}.isa-limits b{font-size:11px}.isa-limits p,.isa-limits small{font-size:10px;line-height:1.7;color:#78827c;margin:6px 0 0;display:block}.isa-footer{font-size:10px;color:#929b95;text-align:center;padding-top:22px}.isa-host-root{height:100%;min-height:100%;overflow:auto;background:#fbfcfa}.isa-sidebar-icon{display:inline-flex;width:100%;height:100%;align-items:center;justify-content:center;color:#527f6b;font-size:17px}@media(max-width:700px){.isa-page{padding:28px 20px 44px}.isa-header h1{font-size:25px}.isa-score-grid,.isa-observations,.isa-plan-grid{grid-template-columns:1fr}.isa-format{font-size:9px}.isa-score-card{padding:17px;gap:16px}.isa-score-ring{width:84px;height:84px}.isa-score-ring:before{width:66px;height:66px}.isa-score-ring strong{font-size:28px}}\n';

// src/client.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var inject = ["slots", "layout"];
function apply(ctx) {
  const style = document.createElement("style");
  style.dataset.imageStyleAdvisor = "";
  style.textContent = advisor_default;
  document.head.append(style);
  ctx.effect(() => () => style.remove(), "image-style-advisor styles");
  ctx.effect(() => ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({ name: "sidebar.panellist", id: "image-style-advisor", order: 65, label: "\u5F62\u8C61\u5206\u6790" }, () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "isa-sidebar-icon", "aria-hidden": "true", children: "\u2726" }))), "image-style-advisor sidebar");
  ctx.effect(() => ctx.slots.inject("main", function* () {
    yield ctx.slots.register({ name: "main", key: "image-style-advisor" }, AdvisorPage);
  }), "image-style-advisor panel");
}
return module.exports;}});
//# sourceMappingURL=client.js.map
