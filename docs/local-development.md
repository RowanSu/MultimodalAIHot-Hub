# 本地开发

[发布脚本](../scripts/publish-from-api.mjs)只依赖 Node.js 24 和网站公开 API。查询已有归档无需启动网站，见[使用指南](install.md)。

## 验证发布

在 Hub 根目录运行以下命令，把生成结果写到临时目录。省略日期时按北京时间同步当天内容。

```sh
out=$(mktemp -d)
cp -R README.md README.zh.md README.ja.md topics.json daily-papers papers daily "$out/"
node scripts/publish-from-api.mjs --base https://mmaihot.com --site https://mmaihot.com --out "$out"
git diff --no-index README.md "$out/README.md"
```

有差异时，最后一条命令会显示变更并返回状态码 1。测试命令为 `node --test scripts/*.test.mjs`。查看[自动发布说明](publishing.md)了解时间和回填方法。

## 联调网站

[sync-local.mjs](../scripts/sync-local.mjs) 用于调试相邻网站仓库的 `scripts/export-research-hub.ts`。在 [hub.config.json](../hub.config.json) 中，`websitePath` 指向网站目录，`apiBase` 是本机 API 地址，`site` 是生成阅读链接时使用的前端地址。

`node scripts/sync-local.mjs --date YYYY-MM-DD` 会直接写入当前 Hub，并将中文论文列表写入根目录的 `README.md`。仅在独立的本地测试副本使用。验证英文首页和其他语言版本时，请使用上面的发布脚本。导出器会拒绝混合本机和官网域名的归档。

如需让支持项目配置的客户端连接本机服务，可在根目录新建 `.mcp.json`。Git 会忽略该文件。

```json
{
  "mcpServers": {
    "multimodal": {
      "type": "http",
      "url": "http://127.0.0.1:3001/api/mcp"
    }
  }
}
```
