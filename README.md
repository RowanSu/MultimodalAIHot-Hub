# Multimodal AI Hot

追踪多模态 AI 研究：在[网站](https://mmaihot.com)阅读论文与动态，也能把公开研究归档接入自己的 Agent。

> 当前处于私有开发阶段：网站需要现有访问凭据，GitHub 仓库需要受邀账号。尚未发布本站的每日论文推荐；开放访问和内容许可由站主后续确定。

[网站](https://mmaihot.com) · [实时论文](https://mmaihot.com/papers) · [会议论文](https://mmaihot.com/conferences) · [接入 Agent](docs/install.md)

## 网站与 Hub

网站负责采集信源、整理研究内容，提供网页、论文 API 和 MCP。这个独立 Hub 保存网站已发布的每日论文、按原发日期归档的论文、方向索引和 Agent 技能。Hub 不运行采集器、模型或数据库；本仓库的 GitHub Actions 从已部署网站的 API 导出内容并提交到这里，不改变网站的本地部署方式。

每日推荐以北京时间为准，目标 30 篇并跨日去重。`pushedOn` 是推荐日期；论文的 `date` 是 arXiv 原始发表日期，官方会议缺少可核实日期时保留空值。Hugging Face 热度只表示社区信号，不改变发表日期。

## 让 Agent 一起读

本地 Agent 可以读取此仓库的归档，使用[找论文](skills/multimodal-paper-scout/SKILL.md)和[整理相关工作](skills/multimodal-related-work/SKILL.md)两个技能；网站 MCP 可用于实时查询。私有阶段请先用有读取权限的 GitHub 账号克隆仓库。具体步骤见 [Agent 安装说明](docs/install.md) 和 [MCP 说明](docs/agent.md)。

```sh
node scripts/read-papers.mjs --limit 10
node scripts/read-papers.mjs --topic video --q reasoning --limit 10
```

需要 Node.js 24。尚未同步推荐时会返回空结果，不会用其他站点的旧论文充数。

## 每日推荐

<!-- papers:start -->
尚未同步本站的推荐。这里不会展示 AISafety 的历史论文。
<!-- papers:end -->

## 归档结构

| 路径 | 内容 |
| --- | --- |
| `daily-papers/YYYY/` | 每日推荐 JSON、Markdown、BibTeX |
| `daily-papers/topics/` | 按研究方向累计的推荐，含 `pushedOn` |
| `papers/YYYY/` | 按 arXiv 原发日期整理的论文 |
| `topics.json` | 研究方向定义 |
| `status.json` | 每期数量、稳定 ID 与校验哈希 |
| `skills/` | 本地 Agent 技能 |
| `daily/` | 新闻日报预留位置，尚未接入自动导出 |

站主的自动发布与手动回填步骤见 [Hub 发布说明](docs/publishing.md)。本地开发仍可用 [本地同步脚本](docs/local-development.md)。资料来源、保留内容和许可边界见 [NOTICE.md](NOTICE.md)。
