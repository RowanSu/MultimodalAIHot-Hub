# 把 Multimodal AI Hot 接入本地 Agent

本 Hub 保存网站已发布日报和论文的离线归档及三个 Agent 技能。网站负责采集、每日挑选和实时查询；Hub 不运行网站后端。首期推荐已同步，后续由 Hub 的 GitHub Actions 每天自动更新。

## 使用本地归档

1. 将本仓库克隆或下载到本机。
2. 告诉 Agent 本仓库的本地路径，并请它阅读 `docs/agent.md`、`topics.json` 和需要的技能：`skills/multimodal-daily-brief/SKILL.md`、`skills/multimodal-paper-scout/SKILL.md` 或 `skills/multimodal-related-work/SKILL.md`。若客户端支持本地技能，可按客户端的安装方式添加这些技能目录。
3. 安装 Node.js 24 后，在仓库目录运行 `node scripts/read-papers.mjs --limit 10` 验证读取。返回空结果表示归档中尚无匹配推荐，不代表网站或整个领域没有论文。

可直接发给本地 Agent：

> 请使用我本机的 Multimodal AI Hot Hub（路径：`<填写本机仓库路径>`）。先读 `docs/agent.md` 和 `skills/` 中的技能，再读取本地论文归档。请说明归档覆盖范围；不要把 `reference/` 中的资料当成本站内容。未经我同意，不要修改我的 Agent 全局配置。

更新本地归档时，在该目录执行 `git pull`。Hub 的发布工作流会从网站 API 读取已发布论文并直接提交到 GitHub，本机无需承担中转。

## 实时查询

网站 API 可用时，可以选择接入 `docs/agent.md` 中的 MCP 服务，查询已公开的实时数据。本仓库 `.mcp.json` 当前使用 `http://127.0.0.1:3001/api/mcp`，只适用于与网站 API 运行在同一台机器的开发者；其他用户不能把 `127.0.0.1` 当作公共服务地址。站点上线后，应先验证公开 MCP 地址，再把文档和配置改成该地址。

Hub 归档和 MCP 是两种读取方式：离线读取不依赖网站在线；实时查询不依赖用户自己部署数据库。两者都只读取公开内容。
