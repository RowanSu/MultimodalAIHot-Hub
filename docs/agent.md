# Agent 接入

## 本地文件

把此 Hub 目录交给 Agent，按 `skills/` 中的技能读取。本地文件读取无需持续连接 GitHub。

读取日报可从 `daily/README.md` 选择日期，读取论文可使用 `node scripts/read-papers.mjs`。无数据时如实报告。不要读取 `reference/` 当作本站内容。

## 本地 MCP

网站 API 启动后，MCP 地址是 `http://127.0.0.1:3001/api/mcp`。`.mcp.json` 已使用这个地址；修改 API 端口时一起更新。Agent 发现工具后调用：

- `multimodal_get_research_topics`：方向与模态。
- `multimodal_get_papers`：原发日期论文、HF 热点和会议检索。
- `multimodal_get_daily_papers`：当日已发布推荐，date 是推荐日期。

MCP 仅负责实时查询，离线归档不要求 MCP 可用。此处没有原站的账号授权或付费范围。

## 服务器部署后

Hub 已通过 GitHub Actions 从网站 API 同步已发布的论文归档，见 [发布说明](publishing.md)。网站代码仍在独立目录，本地 `.mcp.json` 的回环地址不适用于其他人的电脑。Agent 离线读取本地 Hub 即可；接入网站 MCP 前需确认其对外地址及访问方式。
