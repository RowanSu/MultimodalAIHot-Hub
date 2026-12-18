import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseArgs } from "node:util";

const hub = fileURLToPath(new URL("../", import.meta.url));

// Match the entry layout and citation keys written by publish-from-api.mjs.
async function readEdition(daily, day) {
  const file = path.join(daily, day.slice(0, 4), day + ".bib");
  const source = await readFile(file, "utf8");
  const entries = new Map();
  for (const [entry, key] of source.matchAll(/^@\w+\{([A-Za-z0-9]+),\r?\n(?:[ \t].*\r?\n)+\}/gm)) {
    if (entries.has(key)) throw new Error(`Ambiguous citation key ${key} in ${file}`);
    entries.set(key, entry);
  }
  return entries;
}

async function bibtex(daily, papers, limit) {
  // Keep the first position for each source, preferring a record with authors or DOI metadata.
  const originals = new Map();
  for (const paper of papers) {
    const key = paper.url || paper.id;
    const previous = originals.get(key);
    const addsDoi = paper.id.startsWith("doi:") && !previous?.id.startsWith("doi:");
    if (!previous || (paper.authors.length && (!previous.authors.length || addsDoi))) originals.set(key, paper);
  }
  const editions = new Map();
  const citations = new Map();
  for (const { id, pushedOn } of originals.values()) {
    if (citations.size >= limit) break;
    if (!editions.has(pushedOn)) editions.set(pushedOn, await readEdition(daily, pushedOn));
    const key = id.replace(/[^a-z0-9]/gi, "");
    const entry = editions.get(pushedOn).get(key);
    if (!entry) throw new Error(`No archived BibTeX entry for ${id} on ${pushedOn}`);
    if (citations.has(key)) throw new Error(`Duplicate citation key ${key} in selected papers`);
    citations.set(key, entry);
  }
  return citations.size ? [...citations.values()].join("\n\n") + "\n" : "";
}

export async function readPapers(args, root = hub) {
  const { values } = parseArgs({ args, options: {
    date: { type: "string" }, topic: { type: "string" }, q: { type: "string" },
    limit: { type: "string", default: "30" }, format: { type: "string", default: "json" },
  } });
  const limit = Number(values.limit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 300) throw new Error("limit must be an integer from 1 to 300");
  if (!["json", "bibtex"].includes(values.format)) throw new Error("format must be json or bibtex");
  if (values.date && (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || !Number.isFinite(Date.parse(values.date)) || new Date(values.date).toISOString().slice(0, 10) !== values.date)) throw new Error("Use a valid YYYY-MM-DD date");
  const topics = JSON.parse(await readFile(path.join(root, "topics.json"), "utf8"));
  if (values.topic && !topics.some((topic) => topic.id === values.topic)) throw new Error("Unknown direction; see topics.json");
  const daily = path.join(root, "daily-papers");
  const query = values.q?.toLowerCase();
  const result = [];
  const seen = new Set();
  for (const year of (await readdir(daily)).filter((name) => /^\d{4}$/.test(name)).sort().reverse()) {
    for (const filename of (await readdir(path.join(daily, year))).filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name)).sort().reverse()) {
      const pushedOn = filename.slice(0, 10);
      if (values.date && pushedOn !== values.date) continue;
      const papers = JSON.parse(await readFile(path.join(daily, year, filename), "utf8"));
      for (const paper of papers) {
        if (seen.has(paper.id)) continue;
        seen.add(paper.id);
        if (values.topic && !paper.topics.some((topic) => topic.slug === values.topic)) continue;
        if (query) {
          const fields = [paper.title, paper.titleZh, paper.line, ...paper.authors, paper.id, paper.venue];
          if (paper.arxivId) fields.push("arxiv:" + paper.arxivId);
          if (!fields.filter(Boolean).join(" ").toLowerCase().includes(query)) continue;
        }
        result.push({ ...paper, pushedOn });
      }
    }
  }
  if (values.format === "bibtex") return bibtex(daily, result, limit);
  const entries = result.slice(0, limit);
  const note = result.length
    ? "pushedOn is the recommendation date. date is the arXiv announcement (dateType=arxiv-announced) or conference acceptance date (dateType=accepted), possibly null."
    : "No matching local recommendations. Sync published site data first.";
  return JSON.stringify({ count: result.length, returned: entries.length, entries, note }, null, 2) + "\n";
}

if (import.meta.main) process.stdout.write(await readPapers(process.argv.slice(2)));
