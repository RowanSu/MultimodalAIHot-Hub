# 两个本地仓库

`../MultimodalAIHot` 负责网站、采集和公开 API，本仓库负责归档与 Agent 技能。前端仍通过 HTTP 读取 API。当前没有将现有后端数据库替换为 JSON 文件；文件同步不需要 GitHub 连接。

在本仓库执行 `node scripts/sync-local.mjs --date YYYY-MM-DD`：脚本调用相邻网站的 `scripts/export-research-hub.ts`，通过 API 读取已发布结果，直接写入本仓库的论文归档、方向索引、已推荐清单、README 推荐区块和 status.json。相同日期重复执行覆盖该期并重建索引；回填旧期不会把首页从新期切回旧期。导出器拒绝跨日重复 ID 和混入其他站点的历史推荐。

配置保存在 `hub.config.json`。apiBase 是取数的 API 地址；site 是生成阅读链接的网站地址，避免把 3001 API 端口写成读者入口。websitePath 相对此 Hub 根目录解析，无需固定 E 盘路径。输出无密钥，脚本不调用模型，不运行 Git 命令。

`topics.json` 保存当前九个初版方向。导出器每次同步都会从 `MultimodalAIHot/industry/research.ts` 更新此文件；方向 ID 应保留可追溯关系。

开发环境采集与模型安全阀仍关闭。当前 API 依赖后台环境；未启动 API 或未发布推荐时，脚本会失败，不生成假论文。参考目录保存导入时的资料，并被 .gitignore 排除；本次没有提交或推送，之后首次整理 Git 提交时需包含根目录旧资料的删除和本站新文件。

部署时需先统一归档中的本地站内链接和配置域名，再同步服务器新数据；导出器不会自动将不同来源站点的归档合并。
