# 网站到 Hub 的自动发布

网站由站主本地部署；本 Hub 仓库的 `.github/workflows/publish-research-hub.yml` 独立运行。它在北京时间每天 22:40 执行，也可在 GitHub Actions 手动运行并指定推荐日期。工作流从网站公开论文 API 读取已发布内容，再提交归档到本仓库的 `main`。不经过站主电脑，不部署网站，不采集新论文，也不调用模型。

工作流从私有的网站代码仓库只读检出导出脚本。网站的部署方式不因此改变；网站实际运行的 API 仍是内容来源。

## 一次性设置

在 **Hub 仓库 `RowanSu/MultimodalAIHot-Hub`** 的 Settings → Secrets and variables → Actions 中设置：

| 名称 | 类型 | 值 |
| --- | --- | --- |
| `HUB_SITE_URL` | Repository variable | 网站对外地址，例如 `https://mmaihot.com`；生成归档中的站内链接 |
| `HUB_API_BASE` | Repository variable，可选 | 网站 API 的外部地址；不填时使用 `HUB_SITE_URL` |
| `HUB_SOURCE_BASIC_AUTH` | Repository secret | 当前 Nginx Basic Auth 的 `用户名:密码`；只给导出步骤读取，不写入代码或归档 |
| `WEBSITE_SOURCE_TOKEN` | Repository secret | 仅授权私有网站代码仓库 `RowanSu/MultimodalAIHot` 的 fine-grained personal access token，Repository permissions → Contents: Read-only；只用于读取导出脚本 |

Hub 的 GitHub Actions 使用本仓库的 `GITHUB_TOKEN` 写入归档，不需要另建 Hub 写入 token。若仓库的 Actions 权限被限制为只读，需要在 Settings → Actions → General 中允许工作流读写仓库内容。

网站目前返回 HTTP 401；保留 Basic Auth 时必须设置 `HUB_SOURCE_BASIC_AUTH`。两个仓库可继续保持私有。当前网页 GitHub 链接只对有 Hub 读取权限的账号开放；仓库公开前，匿名访客看到链接但无法进入。

首次配置完成后，在 Hub 仓库 Actions → **Publish research Hub** → **Run workflow**，输入网站确实已有每日推荐的日期。成功后检查 `daily-papers/YYYY/YYYY-MM-DD.json`、`status.json`、README 推荐区块与运行日志。没有该期已发布推荐时，导出器会明确失败，不会生成假数据。同日重跑会更新该期归档；回填旧期不会把 README 切回旧期。

## 对外开放前

- 核实网站链接、实际归档和 Agent 安装步骤能以无权限访客身份访问；公开仓库后，其他人才可以克隆 Hub 并离线读取。
- 根目录现有 `LICENSE` 仍署名 AI Safety HOT；本站新增内容的发布许可尚未由站主确定。公开前先确定许可并核对 `NOTICE.md`，不能把原站许可和署名直接当作本站新内容的授权。
- 网站的 Basic Auth 可在设计完成后移除；移除后删除 `HUB_SOURCE_BASIC_AUTH` Secret 即可。首次公开前还需检查归档中没有凭据、私有笔记或原站历史数据。

本地 `scripts/sync-local.mjs` 只用于开发和手动调试，自动发布不依赖它。
