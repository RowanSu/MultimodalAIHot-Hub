# 把 Multimodal AI HOT 接入 Agent

只想先试一次，可以[复制查询示例](agent.md)给能访问网页的 Agent。经常查官网数据可连接 MCP，离线工作可下载 Hub。

## 连接官网 MCP

[官网接入页](https://mmaihot.com/zh/agent)提供只读的 Streamable HTTP 服务。地址为 `https://mmaihot.com/api/mcp`，无需登录或填写 API 密钥。

已安装 Codex 或 Claude Code 的用户，按客户端任选一条命令。

**Codex**

```sh
codex mcp add multimodal --url 'https://mmaihot.com/api/mcp'
```

**Claude Code**

```sh
claude mcp add --transport http multimodal 'https://mmaihot.com/api/mcp'
```

在客户端刷新工具列表，试着问一句。

> 调用 `multimodal_get_research_topics`，列出视频理解和世界模型的方向 ID。

如果返回 `video` 和 `world-model`，就可以继续[查论文和热点](agent.md)。

## 在本地使用三个技能

1. [下载 Hub 压缩包](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)并解压，或用 Git 克隆整个仓库。
2. 用本地 Agent 打开仓库根目录，先读 [Agent 指南](agent.md)，再按任务选择[读日报](../skills/multimodal-daily-brief/SKILL.md)、[查论文](../skills/multimodal-paper-scout/SKILL.md)或[整理相关工作](../skills/multimodal-related-work/SKILL.md)。
3. 如果客户端支持本地技能，可添加对应的技能目录。保留完整 Hub，让技能能找到[研究方向](../topics.json)和归档文件。

直接读取 Markdown 和 JSON 无需联网。装有 Node.js 24 时，可在仓库根目录检索每日推荐。

```sh
node scripts/read-papers.mjs --topic world-model --limit 5
```

脚本只搜索本地推荐。Git 用户可以运行 `git pull` 更新归档，使用压缩包的读者可重新下载。

## 开发者连接本机 API

仓库中的 [`.mcp.json`](../.mcp.json) 指向 `http://127.0.0.1:3001/api/mcp`，供在本机运行网站 API 的开发者使用。连接官网或离线读归档都无需修改这个文件。详见[本地开发说明](local-development.md)。
