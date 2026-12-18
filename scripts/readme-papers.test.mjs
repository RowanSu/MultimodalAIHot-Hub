import assert from "node:assert/strict";
import test from "node:test";
import { renderArchive, renderDigest, renderPapers, renderSpotlight, renderTrending } from "./readme-papers.mjs";

const day = "2026-12-18";
const paper = (n, slug, stars) => ({
  id: String(n), title: "Paper " + n, url: "https://example.org/" + n,
  site: "https://example.org/papers/" + n, topics: [{ slug, name: slug }],
  metrics: stars === undefined ? {} : { github: { repository: "owner/project" + n, stars } },
});

test("group shared PDFs while retaining both archive numbers, site records and code", () => {
  const first = paper(1, "video", 12);
  const third = { ...paper(3, "video"), id: "doi:3", titleZh: "论文", url: first.url };
  const rows = [first, paper(2, "audio"), third];
  for (const locale of ["zh", "en", "ja"]) {
    const body = renderPapers(rows, locale);
    assert.doesNotMatch(body, /undefined|null|Paper 1/);
    assert.doesNotMatch(body, /<\/?(?:details|summary)\b/i);
    assert.equal(body.match(/^#### /gm).length, 2);
    assert.match(body, /^#### .*1 (?:个代码仓库|repository|リポジトリ)<\/sub>$/m);
    assert.deepEqual([...body.matchAll(/`(\d+)`/g)].map(m => m[1]), ["01", "03", "02"]);
    assert.equal(body.split("https://example.org/1").length - 1, 1);
    assert.match(body, /papers\/1>/);
    assert.match(body, /papers\/3>/);
    assert.ok(renderSpotlight(day, rows, locale).includes("daily-papers/2026/2026-12-18.bib"));
    assert.ok(body.includes("https://github.com/owner/project1"));
    assert.ok(body.includes(locale === "zh" ? "论文" : "Paper 3"));
  }
  assert.match(renderSpotlight(day, rows, "zh"), /3 条推荐去重后共 \*\*2 篇论文\*\*，覆盖 2 个方向，附 1 个代码仓库/);
});

test("spotlight shows up to three different topics and repositories, including projects with no stars", () => {
  const rows = [paper(1, "video", 2), paper(2, "video", 40), paper(3, "audio", 11),
    paper(4, "embodied", 5), paper(5, "agent", 0), paper(6, "generation")];
  rows[3].metrics.github.repository = "Owner/Project3";
  const body = renderSpotlight(day, rows, "en");
  assert.deepEqual(body.match(/Paper \d/g), ["Paper 2", "Paper 3", "Paper 5"]);
  assert.match(body, /All 6 picks/);
  assert.doesNotMatch(renderSpotlight(day, [paper(1, "video")], "zh"), /GitHub|🔥/);
  assert.match(renderSpotlight(day, [...rows, paper(7, "foundation", 100)], "ja"), /Paper 7/);
  assert.doesNotMatch(renderSpotlight(day, [...rows, paper(7, "foundation", 100)], "ja"), /Paper 5/);
});

test("preserve fragments and keep external markup inside the paper entry", () => {
  const row = { ...paper(1, "video", 1), url: "https://example.org/p#section", title: "[A]\n# B | C", line: "<details>摘要</details>" };
  const body = renderPapers([row], "zh");
  assert.ok(body.includes("https://example.org/p#section"));
  assert.ok(body.includes("&lt;details&gt;"));
  assert.doesNotMatch(body, /^# B|30 条推荐/m);
  assert.doesNotMatch(body, /<\/?details>/);
  assert.doesNotMatch(renderSpotlight(day, [row], "zh"), /<details>|^# B/m);
  assert.ok(renderSpotlight(day, [row], "zh").includes("B \\| C"));
});

test("digest shows three distinct headlines and one link to the complete issue in the selected language", () => {
  const story = n => ({ title: "Item " + n, available: true, itemId: String(n) });
  const report = {
    key: "2026-12-17",
    sections: [{ items: [story(1), story(2)] }, { items: [story(3)] }, { items: [] }],
    highlights: [story(1), { ...story(4), available: false, sourceUrl: "https://example.org/4" }, story(5), story(6), story(7)],
  };
  const body = renderDigest(report, "en", "https://site.example");
  assert.deepEqual(body.match(/Item \d/g), ["Item 1", "Item 3", "Item 4"]);
  assert.ok(body.includes("https://site.example/en/daily/2026-12-17"));
  assert.equal(body.match(/https?:\/\//g).length, 1);
  assert.match(renderDigest(null, "zh", "https://site.example"), /网站发布后/);
  assert.doesNotMatch(renderDigest({ ...report, sections: [], highlights: [] }, "en", "https://site.example"), /Item|undefined/);
});

test("archive includes each edition's citations and data, most recent first", () => {
  const catalog = renderArchive(new Map([["2026-12-17", [paper(1, "audio")]], [day, [paper(2, "video")]]]));
  assert.match(catalog, /2 期 · 2 条推荐/);
  assert.ok(catalog.indexOf(day) < catalog.indexOf("2026-12-17"));
  for (const ext of ["md", "bib", "json"]) assert.ok(catalog.includes("./2026/" + day + "." + ext));
});

test("spotlight separates daily chart rank, alphaXiv Hot and repository stars", () => {
  const daily = (key, rank) => ({ huggingfaceLists: { daily: { key, rank } } });
  const rows = [
    { ...paper(1, "audio"), metrics: daily("2026-12-16", 1) },
    { ...paper(2, "audio"), metrics: daily("2026-12-17", 9) },
    { ...paper(3, "video"), metrics: { ...daily("2026-12-17", 3), huggingface: { url: "https://huggingface.co/papers/3" } } },
    { ...paper(4, "agent"), metrics: { alphaxivHot: { position: 6 }, alphaxiv: { url: "https://www.alphaxiv.org/abs/4" } } },
    paper(5, "audio", 1976),
    paper(6, "embodied", 65),
  ];
  for (const locale of ["zh", "en", "ja"]) {
    const body = renderSpotlight(day, rows, locale);
    assert.deepEqual(body.match(/Paper \d/g), ["Paper 3", "Paper 4", "Paper 5"]);
    assert.ok(body.includes("12/17 · #3"));
    assert.ok(body.includes("Hot · #6"));
    assert.ok(body.includes("★ 1,976"));
    assert.ok(body.includes("https://huggingface.co/papers/3"));
    assert.ok(body.includes("https://www.alphaxiv.org/abs/4"));
    assert.ok(body.includes("https://github.com/owner/project5"));
  }
});

test("paper previews link to the localized reading and code without repeating a project", () => {
  const row = { ...paper(1, "video", 10), line: "处理实时帧" };
  row.metrics.huggingfaceLists = { daily: { key: day, rank: 1 } };
  for (const locale of ["zh", "en", "ja"]) {
    const language = locale === "zh" ? "zh" : "en";
    const preview = renderSpotlight(day, [row], locale);
    assert.equal(preview.includes(row.line), locale === "zh");
    assert.equal(preview.match(/github.com\/owner\/project1/g).length, 1);
    for (const body of [preview, renderPapers([row], locale)]) {
      assert.ok(body.includes(`https://example.org/${language}/papers/1`));
    }
  }
});

test("overlapping charts show one paper, and missing or malformed ranks add no signals", () => {
  const item = paper(1, "video", 11);
  item.metrics.huggingfaceLists = { daily: { key: "2026-12-17", rank: 2 } };
  item.metrics.alphaxivHot = { position: 3 };
  const body = renderSpotlight(day, [item], "zh");
  assert.equal(body.match(/Paper 1/g).length, 1);
  assert.match(body, /#2.*#3.*★ 11/);
  item.metrics.huggingfaceLists.daily.key = "<script>";
  item.metrics.alphaxivHot.position = 0;
  assert.doesNotMatch(renderSpotlight(day, [item], "zh"), /script|Hugging|alphaXiv|undefined/);
});

test("citation downloads use the paper edition even when the digest is a day behind", () => {
  for (const locale of ["zh", "en", "ja"]) {
    const spotlight = renderSpotlight(day, [paper(1, "video")], locale);
    for (const suffix of ["bib", "json", "md"]) assert.ok(spotlight.includes("daily-papers/2026/2026-12-18." + suffix));
    assert.doesNotMatch(spotlight, /#offline|#agent|#papers/);
    if (locale === "ja") continue;
    const digest = renderDigest({ key: "2026-12-17", sections: [], highlights: [] }, locale, "https://site.example");
    assert.ok(digest.includes(`https://site.example/${locale}/daily/2026-12-17`));
    assert.doesNotMatch(digest, /2026-12-18/);
  }
});

test("topic sections link to full JSON and preview the latest three distinct originals", () => {
  const rows = [1, 2, 3, 4].map(n => ({ ...paper(n, "video", 1), pushedOn: day }));
  rows.splice(1, 0, { ...rows[0], id: "doi:other", pushedOn: "2026-12-17" });
  const page = renderArchive(new Map([[day, rows]]), new Map([["video", rows]]));
  assert.ok(page.includes('id="topic-video"'));
  assert.ok(page.includes('id="dates"'));
  assert.ok(page.includes("5 条 · JSON](topics/video.json)"));
  assert.deepEqual(page.match(/Paper \d/g), ["Paper 1", "Paper 2", "Paper 3"]);
  assert.ok(page.includes("https://github.com/owner/project1"));
  assert.doesNotMatch(page, /2026-12-17|undefined/);
});

test("leaderboard uses the Beijing snapshot date and links five distinct story timelines", () => {
  const story = n => ({
    story: { publicId: "id/" + n, title: "Story " + n },
    sourceCount: 7, progress: { reportCount: 12 },
  });
  const board = {
    windowHours: 48, computedAt: "2026-12-17T16:01:00Z",
    entries: [1, 1, 2, 3, 4, 5, 6].map(story),
  };
  for (const locale of ["zh", "en"]) {
    const body = renderTrending(board, locale, "https://site.example");
    assert.match(body, /2026-12-18/);
    assert.match(body, /^### .+ · 2026-12-18\n\n1\. /);
    assert.doesNotMatch(body, /<\/?(?:details|summary)\b/i);
    assert.deepEqual(body.match(/Story \d/g), ["Story 1", "Story 2", "Story 3", "Story 4", "Story 5"]);
    assert.ok(body.includes(`https://site.example/${locale}/story/id%2F1`));
    assert.ok(body.includes(locale === "zh" ? "7 个来源 · 12 篇报道" : "7 sources · 12 reports"));
    assert.equal(renderTrending({ ...board, computedAt: "2026-12-18T01:00:00Z" }, locale, "https://site.example"), body);
    for (const invalid of [{ entries: [] }, { computedAt: "" }, { windowHours: 24 }]) {
      assert.equal(renderTrending({ ...board, ...invalid }, locale, "https://site.example"), null);
    }
  }
});

test("an edition without chart data still previews three distinct papers in archive order", () => {
  const rows = [paper(1, "audio"), paper(1, "audio"), paper(2, "video"), paper(3, "video"), paper(4, "video")];
  for (const locale of ["zh", "en", "ja"]) {
    const spotlight = renderSpotlight(day, rows, locale);
    assert.deepEqual(spotlight.match(/Paper \d/g), ["Paper 1", "Paper 2", "Paper 3"]);
    assert.doesNotMatch(spotlight, /undefined|Hugging|alphaXiv|GitHub/);
    const groups = renderPapers(rows, locale);
    assert.ok(groups.indexOf("picks-video") < groups.indexOf("picks-audio"));
  }
});
