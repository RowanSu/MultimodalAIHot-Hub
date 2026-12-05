# Agent 接入

## 本地文件

把此 Hub 目录交给 Agent，按 `skills/` 中的技能读取。无需 GitHub 网络访问，私有仓库不会阻止本地文件读取。优先使用 `node scripts/read-papers.mjs`；无数据时如实报告。不要读取 `reference/` 当作本站内容。

## 本地 MCP

网站 API 启动后，MCP 地址是 `http://127.0.0.1:3001/api/mcp`。`.mcp.json` 已使用这个地址；修改 API 端口时一起更新。Agent 发现工具后调用：

- `multimodal_get_research_topics`：方向与模态。
- `multimodal_get_papers`：原发日期论文、HF 热点和会议检索。
- `multimodal_get_daily_papers`：当日已发布推荐，date 是推荐日期。

MCP 仅负责实时查询，离线归档不要求 MCP 可用。此处没有原站的账号授权或付费范围。

## 服务器部署后

将 `hub.config.json` 中的 site、apiBase 和 `.mcp.json` 的 URL 改为真实域名；再对接 Git 发布。网站代码仍在独立目录。私有 GitHub raw 地址不作为匿名读取入口；服务器可以发布本站 API，或由维护者把审核后的归档公开。
