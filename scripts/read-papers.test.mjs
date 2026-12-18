import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { readPapers } from "./read-papers.mjs";

const paper = (id, url) => ({
  id, url, title: "Streaming", topics: [{ slug: "video" }], authors: ["A. Writer"],
  date: "2026-09-24", dateType: "accepted", venue: "NeurIPS 2026",
});
const first = { ...paper("title:abc", "https://example.org/a"), authors: [] };
const same = { ...paper("doi:10.1/a", first.url), arxivId: "2605.12345" };
const other = paper("title:def", "https://example.org/b");
const a = "@inproceedings{doi101a,\n  title = {Exact archived copy},\n  author = {A. Writer}\n}";
const b = "@misc{titledef,\n  title = {Another paper}\n}";

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), "hub-query-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, "topics.json"), JSON.stringify([{ id: "video" }]));
  const dir = path.join(root, "daily-papers", "2026");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "2026-12-17.json"), JSON.stringify([first, same]));
  await writeFile(path.join(dir, "2026-12-16.json"), JSON.stringify([other]));
  // BibTeX and JSON need not share the same row order.
  await writeFile(path.join(dir, "2026-12-17.bib"), a + "\n\n@misc{titleabc,\n  title = {A}\n}\n");
  await writeFile(path.join(dir, "2026-12-16.bib"), b + "\n");
  return { dir, query: (...args) => readPapers(args, root) };
}

test("JSON keeps each recommendation ID in archive order and labels dates", async t => {
  const { query } = await fixture(t);
  const results = JSON.parse(await query("--topic", "video", "--q", "neurips", "--limit", "2"));
  assert.equal(results.count, 3);
  assert.equal(results.returned, 2);
  assert.deepEqual(results.entries, [first, same].map(p => ({ ...p, pushedOn: "2026-12-17" })));
  assert.match(results.note, /conference acceptance/);
  for (const term of ["doi:10.1/a", "2605.12345", "arXiv:2605.12345"]) {
    const result = JSON.parse(await query("--q", term, "--format", "json"));
    assert.deepEqual(result.entries.map(row => row.id), [same.id]);
  }
});

test("BibTeX uses original citation keys across dates and groups URLs before limiting", async t => {
  const { query } = await fixture(t);
  const args = ["--topic", "video", "--q", "streaming", "--format", "bibtex"];
  assert.equal(await query(...args, "--limit", "2"), a + "\n\n" + b + "\n");
  assert.equal(await query(...args, "--date", "2026-12-17"), a + "\n");
  assert.equal(await query(...args, "--limit", "1"), a + "\n");
  assert.equal(await query(...args, "--date", "2026-12-01"), "");
});

test("an incomplete or ambiguous citation archive cannot silently produce a bibliography", async t => {
  const { dir, query } = await fixture(t);
  const bib = path.join(dir, "2026-12-16.bib");
  await writeFile(bib, "");
  await assert.rejects(query("--format", "bibtex"), /title:def.*2026-12-16/);
  await writeFile(bib, b + "\n\n" + b);
  await assert.rejects(query("--format", "bibtex"), /Ambiguous citation key titledef/);
  assert.equal(JSON.parse(await query()).count, 3);
  await assert.rejects(query("--format", "pdf"), /format/);
});
