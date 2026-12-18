import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const publish = fileURLToPath(new URL("./publish-from-api.mjs", import.meta.url));
const run = promisify(execFile);

test("a late paper edition cannot block the digest or replace existing files with empty lists", async t => {
  const out = await mkdtemp(path.join(tmpdir(), "hub-publish-"));
  t.after(() => rm(out, { recursive: true, force: true }));
  const put = (name, value) => writeFile(path.join(out, name), typeof value === "string" ? value : JSON.stringify(value));
  const read = name => readFile(path.join(out, name), "utf8");
  const day = "2026-12-02";
  const previous = "2026-12-01";
  for (const dir of ["daily-papers", "papers", "daily"]) await mkdir(path.join(out, dir, "2026"), { recursive: true });
  await put("topics.json", []);
  await put("README.md", ["quickstart", "spotlight", "today", "papers"]
    .map(name => `<!-- ${name}:start -->\n<!-- ${name}:end -->`).join("\n\n"));
  await put("daily-papers/2026/2026-12-01.json", [{
    id: "first", title: "First", site: "https://site.example/papers/first", topics: [], url: "https://example.org/first",
  }]);
  await put("daily/2026/2026-12-01.json", { key: previous, issueNumber: 27 });
  const mock = path.join(out, "mock.mjs");
  await put("mock.mjs", `
    globalThis.fetch = async url => {
      const date = url.pathname.split("/").at(-1);
      if (url.pathname.startsWith("/api/research/daily/")) return Response.json({ date, count: 0, papers: [], entries: [] });
      if (url.pathname === "/api/research/papers") {
        const late = url.searchParams.get("date") === "2026-12-01";
        const papers = late ? [{ id: "late", arxivId: "2612.00001", title: "Late", authors: [], direction: "video" }] : [];
        return Response.json({ page: 1, pageSize: 10, total: papers.length, papers });
      }
      const items = ["2026-11-30", "2026-12-01", "2026-12-02"].map((key, issueNumber) => ({ key, issueNumber, title: key, count: 0 }));
      if (url.pathname === "/api/site/reports/daily") return Response.json({ kind: "daily", items });
      if (date < "2026-12-01") throw new Error("Unexpected pre-December request");
      return Response.json({ ...items.find(item => item.key === date), kind: "daily", highlights: [], sections: [], flashes: [] });
    };
  `);
  const args = ["--import", mock, publish, "--site", "https://site.example", "--base", "https://site.example", "--out", out, "--date"];
  await assert.rejects(run(process.execPath, [...args, "2026-11-30"]), /archives start/);
  await run(process.execPath, [...args, day]);
  const readme = await read("README.md");
  assert.match(readme, /多模日报 · 2026-12-02/);
  assert.match(readme, /每日论文推荐 · 2026-12-01/);
  assert.match(readme, /daily-papers\/2026\/2026-12-01.bib/);
  assert.equal(JSON.parse(await read("daily/2026/2026-12-01.json")).issueNumber, 1);
  assert.doesNotMatch(await read("daily/README.md"), /2026-11-30/);
  assert.equal(JSON.parse(await read("papers/2026/2026-12-01.json"))[0].id, "late");
  for (const dir of ["daily-papers", "papers"]) {
    await assert.rejects(read(`${dir}/2026/${day}.json`), { code: "ENOENT" });
  }
});
