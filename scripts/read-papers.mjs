import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const { values } = parseArgs({
  options: {
    date: { type: "string" },
    topic: { type: "string" },
    q: { type: "string" },
    limit: { type: "string", default: "30" }
  }
});
const limit = Number(values.limit);
if (!Number.isInteger(limit) || limit < 1 || limit > 300) throw new Error("limit must be an integer from 1 to 300");
if (values.date && (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || !Number.isFinite(Date.parse(values.date)) || new Date(values.date).toISOString().slice(0, 10) !== values.date)) throw new Error("Use a valid YYYY-MM-DD date");
const topics = JSON.parse(await readFile(path.join(root, "topics.json"), "utf8"));
if (values.topic && !topics.some((topic) => topic.id === values.topic)) throw new Error("Unknown direction; see topics.json");
const daily = path.join(root, "daily-papers");
const rows = [];
for (const year of (await readdir(daily)).filter((name) => /^\d{4}$/.test(name)).sort().reverse()) {
  for (const filename of (await readdir(path.join(daily, year))).filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name)).sort().reverse()) {
    const date = filename.slice(0, 10);
    if (values.date && date !== values.date) continue;
    for (const paper of JSON.parse(await readFile(path.join(daily, year, filename), "utf8"))) rows.push({ ...paper, pushedOn: date });
  }
}
const seen = new Set();
const result = rows.filter((paper) => {
  if (seen.has(paper.id)) return false;
  seen.add(paper.id);
  return (!values.topic || paper.topics.some((topic) => topic.slug === values.topic)) && (!values.q || [paper.title, paper.titleZh, paper.line, ...paper.authors].filter(Boolean).join(" ").toLowerCase().includes(values.q.toLowerCase()));
});
console.log(JSON.stringify({ count: result.length, returned: Math.min(limit, result.length), entries: result.slice(0, limit), note: result.length ? "pushedOn is recommendation date; date is original publication date, possibly null." : "No matching local recommendations. Sync published site data first." }, null, 2));
