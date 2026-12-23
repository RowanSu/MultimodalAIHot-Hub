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

const day = "2026-12-02";
const previous = "2026-12-01";

async function fixture(t) {
  const out = await mkdtemp(path.join(tmpdir(), "hub-publish-"));
  t.after(() => rm(out, { recursive: true, force: true }));
  const put = (name, value) => writeFile(path.join(out, name), typeof value === "string" ? value : JSON.stringify(value));
  const read = name => readFile(path.join(out, name), "utf8");
  for (const dir of ["daily-papers", "papers", "daily"]) await mkdir(path.join(out, dir, "2026"), { recursive: true });
  await put("topics.json", []);
  await put("README.md", ["today", "spotlight", "papers"]
    .map(name => `<!-- ${name}:start -->\n<!-- ${name}:end -->`).join("\n\n"));
  await put("daily-papers/2026/2026-12-01.json", [{
    id: "first", title: "First", site: "https://site.example/papers/first", topics: [], url: "https://example.org/first",
  }]);
  await put("daily/2026/2026-12-01.json", { key: previous, issueNumber: 27 });
  const mock = path.join(out, "mock.mjs");
  const args = ["--import", mock, publish, "--site", "https://site.example", "--base", "https://site.example", "--out", out, "--date"];
  return { args, put, read };
}

test("a late paper edition cannot block the digest or replace existing files with empty lists", async t => {
  const { args, put, read } = await fixture(t);
  const templates = new Map();
  for (const file of ["README.md", "README.zh.md", "README.ja.md"]) {
    const template = await readFile(new URL("../" + file, import.meta.url), "utf8");
    templates.set(file, template);
    await put(file, template);
  }
  await put("mock.mjs", `
    globalThis.fetch = async url => {
      const date = url.pathname.split("/").at(-1);
      if (url.pathname === "/api/site/hot") return new Response(null, { status: 503 });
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
  await assert.rejects(run(process.execPath, [...args, "2026-11-30"]), /archives start/);
  await run(process.execPath, [...args, day]);
  const layout = md => md.replace(/<!-- (today|spotlight|papers):start -->[\s\S]*?<!-- \1:end -->/g, "$1");
  for (const [file, template] of templates) {
    const published = await read(file);
    assert.equal(layout(published), layout(template), file);
    assert.doesNotMatch(published, /<\/?(?:details|summary)\b/i, file);
    assert.ok(published.includes("daily-papers/2026/2026-12-01.bib"));
    const order = ['<a id="news">', '<a id="agent">', '<a id="offline">', "<!-- spotlight:start -->", "<!-- papers:start -->"];
    const positions = order.map(marker => published.indexOf(marker));
    assert.ok(positions.every((pos, i) => pos >= 0 && (!i || pos > positions[i - 1])), file);
  }
  const english = await read("README.md");
  assert.match(english, /Daily digest · 2026-12-02/);
  assert.match(english, /Paper picks · 2026-12-01/);
  const chinese = await read("README.zh.md");
  assert.match(chinese, /多模日报 · 2026-12-02/);
  assert.match(chinese, /每日论文推荐 · 2026-12-01/);
  assert.match(await read("README.ja.md"), /おすすめ論文 · 2026-12-01/);
  assert.ok((await read("daily-papers/README.md")).includes("../README.zh.md#papers"));
  assert.equal(JSON.parse(await read("daily/2026/2026-12-01.json")).issueNumber, 1);
  assert.doesNotMatch(await read("daily/README.md"), /2026-11-30/);
  assert.equal(JSON.parse(await read("papers/2026/2026-12-01.json"))[0].id, "late");
  for (const dir of ["daily-papers", "papers"]) {
    await assert.rejects(read(`${dir}/2026/${day}.json`), { code: "ENOENT" });
  }
});

test("hourly sync keeps live links through delayed responses and ignores observation-only changes", async t => {
  const { args, put, read } = await fixture(t);
  const trending = "<!-- trending:start -->\nEarlier headlines\n<!-- trending:end -->";
  await put("README.md", (await read("README.md")) + "\n\n" + trending);
  await put("mock.mjs", `
    const mode = process.env.STAGE;
    const missing = () => new Response(null, { status: 404 });
    const date = "2026-12-02";
    const observedAt = mode === "initial" ? "2026-12-01T16:07:00Z" : "2026-12-01T17:07:00Z";
    const paper = {
      id: "arxiv:2612.00002", arxivId: "2612.00002", title: "Second", authors: ["Author"],
      topics: [{ slug: "video", name: "Video" }], direction: "video", paperUrl: "https://example.org/second",
      metrics: { github: { repository: "org/model", stars: 42, observedAt } },
    };
    const items = ["2026-12-01", date].map((key, i) => ({ key, issueNumber: i + 1, title: key, count: 1 }));
    globalThis.fetch = async url => {
      if (url.pathname === "/api/site/hot") return new Response(null, { status: 503 });
      if (url.pathname === "/api/research/daily/" + date) {
        if (mode === "ready") return missing();
        return Response.json({ date, count: 1, papers: [paper], entries: [{ ...paper, url: paper.paperUrl }] });
      }
      if (url.pathname === "/api/research/papers") {
        if (url.searchParams.get("date") !== date) return Response.json({ page: 1, pageSize: 1, total: 0, papers: [] });
        if (url.searchParams.get("page") === "2") return missing();
        const partial = mode === "partial";
        return Response.json({ page: 1, pageSize: 1, total: partial ? 2 : 1, papers: [partial ? { ...paper, title: "Incomplete" } : paper] });
      }
      if (url.pathname === "/api/site/reports/daily") {
        if (mode === "index") return missing();
        return Response.json({ kind: "daily", items: mode === "initial" ? items.slice(0, 1) : items });
      }
      const item = items.find(row => url.pathname === "/api/site/reports/daily/" + row.key);
      if (!item || (item.key === date && mode !== "ready")) return missing();
      const story = { title: "Report " + item.key, available: true, itemId: item.key };
      return Response.json({ ...item, kind: "daily", highlights: [story], sections: [], flashes: [] });
    };
  `);
  const sync = stage => run(process.execPath, [...args, day], { env: { ...process.env, STAGE: stage } });
  const snapshot = () => Promise.all([
    "README.md", "daily/README.md", "daily-papers/topics/video.json",
    ...["daily-papers", "papers"].flatMap(dir => ["json", "bib", "md"].map(ext => `${dir}/2026/${day}.${ext}`)),
  ].map(read));
  await sync("initial");
  const before = await snapshot();
  assert.ok(before[0].includes(trending));
  assert.match(before[0], /Report 2026-12-01/);
  for (const stage of ["index", "partial"]) {
    await sync(stage);
    assert.deepEqual(await snapshot(), before, stage);
    await assert.rejects(read(`daily/2026/${day}.md`), { code: "ENOENT" });
  }
  await sync("ready");
  assert.match(await read("README.md"), /Report 2026-12-02/);
  assert.match(await read("README.md"), /Paper picks · 2026-12-02/);
  assert.match(await read("daily/README.md"), /2026-12-02\.md/);
  assert.match(await read(`daily/2026/${day}.md`), /Report 2026-12-02/);
});
