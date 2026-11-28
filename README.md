# DSH 形象分析工作台

DSH 整体形象分析插件：上传人像照片后，使用 Host 已配置并声明支持图片输入的视觉模型，按五个维度给出总分 100 的造型呈现评分、逐项画面依据与详细分析，并输出发型、穿搭、妆容和拍照建议。报告可一键导出为 Markdown。

评分只反映**这张照片中的造型呈现**，不代表人格价值或绝对美丑；照片中看不清的项目会标记为无法判断，模型不编造内容。

## 评分标准

| 维度 | 权重 | 评估内容 |
|---|---:|---|
| 发型 | 20 | 轮廓、整理度与造型协调 |
| 穿搭 | 25 | 廓形、层次、合身度与整体搭配 |
| 妆容 | 20 | 妆面呈现与整体风格协调；照片看不清时标记限制 |
| 色彩协调 | 20 | 色彩关系、明暗层次与整体统一 |
| 照片呈现 | 15 | 构图、光线、姿态与画面完成度 |

分项加总即总分。方案优先给低成本、可撤回的小调整。

## 环境要求

- DSH `>=0.2.2-rc.3 <0.3.0`，Node.js `>=22`。
- Host 侧需具备 `@deepseek-ai/dsh-llm`、`@deepseek-ai/dsh-attachment`、图片存储后端与 `webServer` 服务（官方 `dsh-web-app` / 桌面端组合已自带）。
- 至少配置一个声明了 `input: image` 的视觉模型 provider。未配置时插件会明确提示「已配置模型中未找到声明支持图片输入的视觉模型」。

## 安装

```sh
# 从 GitHub 克隆后本地安装
git clone https://github.com/T-Mbuilder/dsh-image-style-advisor.git
cd dsh-image-style-advisor
pnpm install
pnpm run check                      # 构建 lib/ 并执行评分测试
pnpm add link:/absolute/path/to/dsh-image-style-advisor

# 或安装已发布版本
pnpm add dsh-image-style-advisor
```

`package.json` 的 `dsh.bundle.patch` 会载入 `cordis.patch.yml`，向组合插入 `image-style-advisor` row，同时启用 Client 模块。

## 使用

1. 在 DSH 侧栏打开「形象分析」。
2. 选择 JPG、PNG、WebP 或 GIF 照片（单张上限 12 MB），点击「开始分析」。
3. 查看五维评分、画面依据与造型计划；点击「导出报告」保存为 `形象分析报告.md`。

## 实现说明

- **Host**（`src/index.ts`）：`inject = ['llm','attachments','webServer']`，以 `ctx.webServer.register({kind:'exact', path:'/api/image-style-advisor/analyze'})` 注册同源 POST 路由；图片经 `attachments.saveImage()` 落库后交给视觉模型。
- **模型回退**：按 `llm.listProviders()` → `listModels()` → `resolveModelInfo()` 收集所有声明图片输入的模型，逐个尝试；遇到余额不足、鉴权失败、限流或输出解析失败时自动切换到下一条线路，全部失败时返回逐条 `provider/model: 原因` 清单。
- **Client**（`src/client.tsx`、`src/AdvisorPage.tsx`）：注入 `slots` + `layout`，使用同源 `fetch` 调用路由；响应先读 `text()` 再解析，非 JSON 时显示 HTTP 状态与原始文本，避免出现裸 JSON 解析异常。
- **报告校验**（`src/analyze.ts`）：`validateReport()` 强制五项维度名称与上限、总分等于五项之和、发型/穿搭/妆容计划齐备，不合规输出即视为该线路失败并回退。

## 开发

```sh
pnpm install
pnpm run check      # build + test
```

构建入口：Host `src/index.ts`；Client `src/client.tsx`。产物输出至 `lib/`。修改代码后重新构建，并刷新 DSH 界面。

## 已知边界

- 图片仅在本机 Host 与所选模型 provider 之间传输，插件本身不向第三方发送数据。
- 模型调用耗时取决于 provider，实测单张图片约 150 秒量级。
- 评分为风格建议用途，非临床或身份识别类分析。

## License

MIT
