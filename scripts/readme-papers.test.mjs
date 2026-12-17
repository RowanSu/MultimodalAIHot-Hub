import assert from "node:assert/strict";
import test from "node:test";
import { renderPapers } from "./readme-papers.mjs";

const day = "2026-12-17";
const paper = (n, slug) => ({
  id: String(n), title: "Paper " + n, url: "https://example.org/" + n,
  site: "https://example.org/papers/" + n, topics: [{ slug, name: slug }],
});

test("show every archive entry in its topic, retaining original numbers and shared URLs", () => {
  const metrics = { github: { repository: "owner/project", stars: 12 } };
  const first = { ...paper(1, "video"), metrics };
  const third = { ...paper(3, "video"), metrics, url: first.url };
  const rows = [first, paper(2, "audio"), third];
  for (const locale of ["zh", "en", "ja"]) {
    const body = renderPapers(day, rows, locale);
    assert.doesNotMatch(body, /<details>|undefined|null/);
    assert.deepEqual([...body.matchAll(/^`(\d+)`/gm)].map(m => m[1]), ["01", "03", "02"]);
    assert.equal(body.split("https://example.org/1").length - 1, 2);
    assert.ok(body.includes("#01"));
    assert.ok(body.includes("daily-papers/2026/2026-12-17.bib"));
    assert.ok(body.includes("https://github.com/owner/project"));
  }
  assert.match(renderPapers(day, rows, "zh"), /3 条推荐 · 2 篇原文 · 2 个方向 · 1 个代码仓库/);
});

test("preserve fragments and keep multi-line titles and external markup inside the paper entry", () => {
  const row = { ...paper(1, "video"), url: "https://example.org/p#section", title: "[A]\n# B", line: "<details>摘要</details>" };
  const body = renderPapers(day, [row], "zh");
  assert.ok(body.includes("https://example.org/p#section"));
  assert.ok(body.includes("&lt;details&gt;"));
  assert.doesNotMatch(body, /^# B|<details>|高星仓库|30 条推荐/m);
});
