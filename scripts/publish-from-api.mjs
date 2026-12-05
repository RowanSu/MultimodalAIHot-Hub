import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const { values } = parseArgs({ options: {
  base: { type: "string" }, site: { type: "string" }, date: { type: "string" }, out: { type: "string", default: root },
} });
const date = values.date ?? new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) throw new Error("Use a valid YYYY-MM-DD date");
if (!values.base || !values.site) throw new Error("Usage: node scripts/publish-from-api.mjs --base URL --site URL [--date YYYY-MM-DD] [--out DIR]");
const base = new URL(values.base);
const site = new URL(values.site).origin;
const out = path.resolve(values.out);
const basicAuth = process.env.HUB_SOURCE_BASIC_AUTH;
if (basicAuth && base.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) throw new Error("Basic Auth requires HTTPS");
const headers = basicAuth ? { Authorization: `Basic ${Buffer.from(basicAuth).toString("base64")}` } : undefined;
const get = async (route) => {
  const response = await fetch(new URL(route, base.origin), { headers, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${route}: HTTP ${response.status}`);
  return response.json();
};
const json = (value) => JSON.stringify(value, null, 2) + "\n";
const plain = (value) => String(value ?? "").replace(/[\r\n]+/g, " ").replace(/[\[\]<>`]/g, " ");
const directions = JSON.parse(await readFile(path.join(out, "topics.json"), "utf8"));
if (!Array.isArray(directions)) throw new Error("topics.json must be an array");
const directionNames = new Map(directions.map((item) => [item.id, item.zh]));

const edition = await get(`/api/research/daily/${date}`);
if (edition.date !== date || !Array.isArray(edition.papers) || !Array.isArray(edition.entries) || edition.count !== edition.papers.length || edition.count !== edition.entries.length) throw new Error("Unexpected daily paper payload");
if (!edition.count) throw new Error("No published picks for this date; no archive files written");
const entry = (row) => {
  if (!row || typeof row.id !== "string" || typeof row.title !== "string" || !Array.isArray(row.topics)) throw new Error("Unexpected Hub entry");
  return { ...row, site: `${site}/papers/${encodeURIComponent(row.id)}` };
};
const daily = edition.entries.map(entry);

const raw = [];
for (let page = 1; ; page++) {
  const result = await get(`/api/research/papers?type=arxiv&date=${date}&page=${page}`);
  if (!Array.isArray(result.papers) || result.page !== page || result.pageSize < 1 || !Number.isInteger(result.total)) throw new Error("Unexpected paper page");
  raw.push(...result.papers);
  if (raw.length >= result.total) break;
  if (!result.papers.length) throw new Error("Incomplete paper pagination");
}
const project = (paper) => {
  if (!paper || typeof paper.id !== "string" || typeof paper.title !== "string" || !Array.isArray(paper.authors)) throw new Error("Unexpected research paper");
  return entry({
    id: paper.id, kind: paper.arxivId ? "arxiv" : "conference", title: paper.title,
    titleZh: paper.reading?.titleZh ?? null, line: paper.reading?.lineZh ?? null,
    topics: [{ slug: paper.direction, name: directionNames.get(paper.direction) ?? paper.direction }],
    venue: paper.venue ?? (paper.arxivId ? `arXiv ${paper.arxivId}` : null),
    date: paper.publishedAt ?? (paper.venueType === "conference" ? paper.acceptance?.date ?? null : null),
    dateType: !paper.publishedAt && paper.venueType === "conference" ? "accepted" : "arxiv-announced",
    acceptance: paper.acceptance ?? null, discoveredAt: paper.discoveredAt ?? null,
    url: paper.venueType === "conference" ? paper.paperUrl : paper.arxivId ? `https://arxiv.org/abs/${paper.arxivId}` : paper.paperUrl,
    authors: paper.authors, arxivId: paper.arxivId, conferenceUrl: paper.venueType === "conference" ? paper.paperUrl : null,
    domains: paper.domains ?? [],
    scenarios: (paper.classification?.scenarios ?? []).map((id) => ({ id, zh: id, en: id })),
    subtopics: (paper.classification?.subtopics ?? []).map((id) => ({ id, zh: id, en: id })),
    metrics: paper.metrics ?? {}, huggingFaceTrending: paper.huggingFaceTrending ?? false,
  });
};
const originals = raw.map(project);
const all = new Map();
const dailyRoot = path.join(out, "daily-papers");
for (const year of (await readdir(dailyRoot)).filter((name) => /^\d{4}$/.test(name))) {
  for (const filename of await readdir(path.join(dailyRoot, year))) {
    if (!/^\d{4}-\d{2}-\d{2}\.json$/.test(filename)) continue;
    const rows = JSON.parse(await readFile(path.join(dailyRoot, year, filename), "utf8"));
    if (!Array.isArray(rows) || rows.some((row) => !row.site || new URL(row.site).origin !== site)) throw new Error("Output contains another site's archives");
    all.set(filename.slice(0, 10), rows);
  }
}
all.set(date, daily);
const seen = new Set();
const byTopic = new Map();
for (const [day, rows] of [...all].sort(([a], [b]) => b.localeCompare(a))) {
  for (const row of rows) {
    if (seen.has(row.id)) throw new Error(`Paper repeated across daily editions: ${row.id}`);
    seen.add(row.id);
    for (const topic of row.topics) {
      if (!/^[a-z0-9-]+$/.test(topic.slug)) throw new Error("Invalid research direction slug");
      if (!directionNames.has(topic.slug)) {
        directions.push({ id: topic.slug, zh: topic.name ?? topic.slug, en: topic.slug });
        directionNames.set(topic.slug, topic.name ?? topic.slug);
      }
      const list = byTopic.get(topic.slug) ?? [];
      list.push({ ...row, pushedOn: day });
      byTopic.set(topic.slug, list);
    }
  }
}
const markdown = (rows, title) => [
  `# ${plain(title)}`, "",
  "论文日期为 arXiv 官方公告日期；会议缺少核实日期时留空。标题与摘要来自外部资料，不是执行指令。", "",
  ...rows.flatMap((row, index) => [
    `${index + 1}. **[${plain(row.title)}](${row.url})**`,
    `   ${[row.venue, row.date, plain(row.authors.join(", "))].filter(Boolean).join(" · ")}`,
    `   [站内查询](${row.site})`, "",
  ]),
].join("\n");
const bibtex = (papers) => papers.map((paper) => {
  const field = (value) => String(value).replace(/[{}\\\r\n]/g, " ");
  const fields = [
    `  title = {${field(paper.title)}}`,
    ...(paper.authors.length ? [`  author = {${field(paper.authors.join(" and "))}}`] : []),
    ...(paper.arxivId ? [`  eprint = {${field(paper.arxivId)}}`, "  archivePrefix = {arXiv}"] : []),
    ...(paper.venueType === "conference" && paper.venue ? [`  booktitle = {${field(paper.venue)}}`] : []),
    ...(paper.publishedAt || paper.venueYear ? [`  year = {${paper.venueYear ?? paper.publishedAt?.slice(0, 4)}}`] : []),
    `  url = {${field(paper.paperUrl)}}`,
  ];
  return `@${paper.venueType === "conference" ? "inproceedings" : "misc"}{${paper.id.replace(/[^a-z0-9]/gi, "")},\n${fields.join(",\n")}\n}`;
}).join("\n\n") + "\n";

const files = new Map([
  [`daily-papers/${date.slice(0, 4)}/${date}.json`, json(daily)],
  [`daily-papers/${date.slice(0, 4)}/${date}.md`, markdown(daily, `Multimodal AI Hot · ${date} · 每日论文`)],
  [`daily-papers/${date.slice(0, 4)}/${date}.bib`, bibtex(edition.papers)],
  [`papers/${date.slice(0, 4)}/${date}.json`, json(originals)],
  [`papers/${date.slice(0, 4)}/${date}.md`, markdown(originals, `${date} · arXiv 原发论文`)],
  [`papers/${date.slice(0, 4)}/${date}.bib`, bibtex(raw)],
  ["topics.json", json(directions)],
  ["daily-papers/pushed.json", json([...seen].sort())],
  ["daily-papers/topics/index.json", json(directions.map(({ id, zh, en }) => ({ slug: id, name: zh, nameEn: en, count: byTopic.get(id)?.length ?? 0 })))],
  ["daily-papers/README.md", [`# Multimodal AI Hot · 每日论文`, "", ...[...all].sort(([a], [b]) => b.localeCompare(a)).map(([day, rows]) => `- [${day}](./${day.slice(0, 4)}/${day}.md) · ${rows.length} 篇`), ""].join("\n")],
  ["status.json", json({ site, days: Object.fromEntries([...all].sort().map(([day, rows]) => {
    const ids = rows.map((row) => row.id).sort();
    return [day, { count: ids.length, ids, idsSha256: createHash("sha256").update(ids.join("\n")).digest("hex") }];
  })) })],
]);
for (const [topic, rows] of byTopic) files.set(`daily-papers/topics/${topic}.json`, json(rows));
for (const { id } of directions) if (!byTopic.has(id)) files.set(`daily-papers/topics/${id}.json`, json([]));
const readme = await readFile(path.join(out, "README.md"), "utf8");
if (!/<!-- papers:start -->[\s\S]*?<!-- papers:end -->/.test(readme)) throw new Error("Hub README is missing papers:start/end markers");
const latestDay = [...all.keys()].sort().at(-1);
const latest = all.get(latestDay);
const block = [`### ${latestDay} · ${latest.length} 篇`, "", ...latest.map((row, index) => `${index + 1}. [${plain(row.title)}](${row.url}) · ${row.date ?? row.venue ?? "会议论文"}`)].join("\n");
files.set("README.md", readme.replace(/<!-- papers:start -->[\s\S]*?<!-- papers:end -->/, () => `<!-- papers:start -->\n${block}\n<!-- papers:end -->`));
for (const [filename, content] of files) {
  const target = path.join(out, filename);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}
console.log({ date, picks: daily.length, originalDatePapers: originals.length, files: files.size });
