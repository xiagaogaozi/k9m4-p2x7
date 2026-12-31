# 奶龙小说工坊

## 项目与入口
奶龙方舟插件，宿主按 `plugin.json` 加载。`backend.cjs` 提供书库和同步服务；`host.js` 是宿主脚本，`panel.html` 是面板入口。

## 模块
- `reader-engine.js` 与 `reader.css`：书架、阅读与交互；`panel.html` 以 `panel` 模式挂载 `mountWorkspace`。
- `review-panel.html`：稿件批注。`presets/` 与 `skills/`：编排预设与创作技法。
- 架构索引：`.arch/context.mmd`；阅读域：`.arch/reader/context.mmd`。

## 运行与检查
由奶龙方舟宿主加载插件。仓库根目录没有 `package.json` 或独立测试脚本。阅读引擎为 ES 模块，语法检查（在仓库根目录执行）：`node --input-type=module --check < reader-engine.js`（Bash）。
