# 网站到 Hub 的自动发布

[Publish research Hub](../.github/workflows/publish-research-hub.yml) 每天计划在北京时间 09:25 和 22:40 运行。早上同步 08:00 发布的日报和当日论文，晚间再检查新增或补全的内容。GitHub Actions 的实际启动时间可能延后。

[发布脚本](../scripts/publish-from-api.mjs) 读取官网公开 API，生成归档和 README。有文件变化时，工作流才使用仓库的 `GITHUB_TOKEN` 提交到 `main`。同步不依赖网站源码或本地数据库。

## 需要补发时

在本仓库的 **Actions → Publish research Hub → Run workflow** 中填写已有推荐的日期，格式为 `YYYY-MM-DD`。留空时使用北京时间当天。

- 重跑会更新指定日期的论文、引用与索引。当天还未发布推荐时，脚本会先退出，避免写入空清单。
- 首页的 `spotlight` 和 `papers` 区块都取最近一期论文。回填旧期会保留新一期的展示。
- `today` 区块单独使用官网最近一期日报的日期。中英文标题来自各自版本的日报。英文接口暂不可用时，英文页保留当期链接。
- 检查 [日报](../daily/README.md)、[论文](../daily-papers/README.md)、[期次校验值](../status.json) 和工作流日志。

## 运行环境

公开接口无需密钥。若自建站点启用了 Basic Auth，可在仓库的 Actions Secrets 配置 `HUB_SOURCE_BASIC_AUTH`。工作流仅在导出步骤中使用它。

本地开发可参考[本地开发说明](local-development.md)。归档和第三方内容的许可范围见 [NOTICE.md](../NOTICE.md)。
