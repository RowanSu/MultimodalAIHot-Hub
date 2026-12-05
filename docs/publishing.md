# 网站到 Hub 的自动发布

网站代码仓库 `RowanSu/MultimodalAIHot` 中的 `.github/workflows/publish-research-hub.yml` 负责发布。它在北京时间每天 22:40 运行，也可从 GitHub Actions 手动运行并指定推荐日期。工作流读取网站已经发布的论文 API，调用网站的导出器，把生成的归档提交到本 Hub 的 `main`。这个过程在 GitHub Actions 运行，不经过站主电脑；不采集新论文、不调用模型，也不导出后台私有数据。

## 一次性设置

在**网站代码仓库** `RowanSu/MultimodalAIHot` 的 Settings → Secrets and variables → Actions 中设置：

| 名称 | 类型 | 值 |
| --- | --- | --- |
| `HUB_SITE_URL` | Repository variable | 网站的正式地址，例如 `https://mmaihot.com`；用于生成归档里的站内链接 |
| `HUB_API_BASE` | Repository variable，可选 | 论文 API 的外部地址；不填时使用 `HUB_SITE_URL` |
| `HUB_SOURCE_BASIC_AUTH` | Repository secret | 当前 Nginx Basic Auth 的 `用户名:密码`，只交给网站仓库的 Actions；不要写进代码或 Hub |
| `HUB_PUBLISH_TOKEN` | Repository secret | 仅授权 `RowanSu/MultimodalAIHot-Hub` 的 fine-grained personal access token，Repository permissions → Contents: Read and write |

网站当前返回 HTTP 401；因此在保留 Basic Auth 的阶段必须配置 `HUB_SOURCE_BASIC_AUTH`。这个凭据只用于读取配置的 API 地址。`HUB_PUBLISH_TOKEN` 只用于检出与提交 Hub 仓库，不放进网站服务器环境变量。两个仓库都可继续保持私有；有仓库读取权限的账号可以访问右侧 GitHub 链接，其他访客暂时不能访问。

首次设置完成后，在网站仓库 Actions → **Publish research Hub** → **Run workflow**，输入一个网站确实已有每日推荐的日期。成功后检查本 Hub 的 `daily-papers/YYYY/YYYY-MM-DD.json`、`status.json`、README 推荐区块与 Actions 日志。没有该期已发布推荐时，导出器会明确失败，不会写入空档案。相同日期再次运行会更新该期归档；旧期回填不会替换 README 的最新一期。

## 对外开放前

- 核实 `README.md` 中的网站链接、实际归档和 Agent 安装步骤能以无权限访客身份访问；公开仓库后，其他人才可以克隆 Hub 并离线读取。
- 根目录现有 `LICENSE` 仍署名 AI Safety HOT；本站新增内容的发布许可尚未由站主确定。公开前先确定许可并核对 `NOTICE.md`，不能把原站的许可和署名直接当作本站新内容的授权。
- 网站的 Basic Auth 可以稍后移除；移除后删除 `HUB_SOURCE_BASIC_AUTH` Secret。首次公开前仍需检查归档中没有凭据、私有笔记或原站历史数据。

`git` remote 只描述本地仓库与 GitHub 的关系；自动发布依靠网站仓库的 Actions 与上述 Secret，不依赖本地 `scripts/sync-local.mjs`。
