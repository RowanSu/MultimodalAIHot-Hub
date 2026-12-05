# Multimodal AI Hot Hub

多模态研究的每日论文归档、方向索引与 Agent 技能。本仓库目前用于本地开发，GitHub 仓库保持私有。

- 网站代码：相邻目录 `../MultimodalAIHot`，本地网站 http://localhost:3000。
- 本地 Hub：本目录。网站后端发布结果经 HTTP 导出到这里，不需要 GitHub Token。
- 论文：arXiv 原始发表日期；Hugging Face 提供热点信号，同一 arXiv ID 合并；会议来自官方论文库，按会议与届次浏览。
- 每日推荐目标 30 篇，跨日去重。推荐日期与发表日期分开；不足时展示实际数量。

## 本地同步

需要 Node.js 24，先启动网站 API，再运行：

```powershell
node scripts/sync-local.mjs --date 2026-10-22
```

不传日期时取北京时间今天。API 地址、网站链接和网站代码目录在 [hub.config.json](hub.config.json)。脚本只同步文件，不提交或推送 Git。后端没运行或没有当期推荐时会明确报错，不用原站历史数据填充。

## Agent 使用

本地 Agent 可以直接读取本仓库，使用 [论文查找技能](skills/multimodal-paper-scout/SKILL.md) 和 [相关工作技能](skills/multimodal-related-work/SKILL.md)。站主本地使用无需 GitHub 权限；其他人从 GitHub 获取归档，需要仓库开放读取权限。

```powershell
node scripts/read-papers.mjs --date 2026-10-22
node scripts/read-papers.mjs --topic video --q reasoning --limit 10
```

[Agent 安装说明](docs/install.md) · [MCP 接入说明](docs/agent.md) · [本地数据结构](docs/local-development.md) · [研究方向](topics.json)

## 每日推荐

<!-- papers:start -->
尚未同步本站的推荐。这里不会展示 AISafety 的历史论文。
<!-- papers:end -->

## 目录

| 路径 | 内容 |
| --- | --- |
| `daily-papers/YYYY/` | 每日推荐 JSON、Markdown、BibTeX |
| `daily-papers/topics/` | 方向累计索引，条目含推荐日期 pushedOn |
| `daily-papers/pushed.json` | 已推荐 ID 清单，由导出器生成 |
| `papers/YYYY/` | 按 arXiv 原发日期导出的论文 |
| `daily/` | 新闻日报归档位置，当前尚未接入本地同步 |
| `skills/` | 本站 Agent 技能 |
| `reference/aisafetyhot/` | 本地上传时保留的原站资料，仅供参考 |

原项目的归档、品牌、技能与配置保存在参考目录，不属于本站发布内容。许可证及来源见 [NOTICE.md](NOTICE.md)。后续部署后再配置域名和 Git 连接。
