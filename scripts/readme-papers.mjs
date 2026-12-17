// Keep the archive numbers when grouping by topic. Different IDs can point to the same paper.
const labels = {
  zh: {
    title: "每日论文推荐", picks: "条推荐", originals: "篇原文", topics: "个方向", repos: "个代码仓库",
    stars: "⭐ 本期高星仓库 · 按收录时的星标数排序", list: "本期清单", archive: "往期推荐",
    read: "站内阅读", same: "同一原文见", back: "回到论文目录", other: "其他",
  },
  en: {
    title: "Daily paper picks", picks: "picks", originals: "distinct papers", topics: "topics", repos: "GitHub repos",
    stars: "⭐ Most starred repositories at indexing", list: "Full list", archive: "Past editions",
    read: "Read on site", same: "Same paper as", back: "Back to topics", other: "Other",
  },
  ja: {
    title: "毎日のおすすめ論文", picks: "件の推薦", originals: "本の論文", topics: "分野", repos: "件の GitHub リポジトリ",
    stars: "⭐ スター数上位のリポジトリ（収録時点）", list: "一覧", archive: "過去の推薦",
    read: "英語版で読む", same: "同じ論文", back: "分野一覧へ", other: "その他",
  },
};

const topics = {
  "world-model": ["🌍", "World Models", "世界モデル"],
  video: ["🎬", "Video Understanding", "動画理解"],
  "vision-language": ["👁️", "Vision & Language", "画像と言語"],
  generation: ["🎨", "Generation & 3D", "生成と 3D"],
  embodied: ["🦾", "Spatial & Embodied AI", "空間理解と身体性"],
  interdisciplinary: ["🔬", "Interdisciplinary", "学際研究"],
  audio: ["🎧", "Audio & Speech", "音声・音響"],
  foundation: ["🧠", "General Research", "基礎研究"],
  agent: ["🤖", "Agents", "エージェント"],
};

// External paper text must not close a link or start a new Markdown block.
const text = value => String(value ?? "").replace(/\s+/g, " ").trim()
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/[\\[\]*_`$|~]/g, "\\$&");
const link = (label, url) => /^https?:\/\//i.test(url) ? `[${label}](<${url.replace(/[\s<>]/g, encodeURIComponent)}>)` : label;
const reading = value => text(value)
  .replace(/(\p{Script=Han})([A-Za-z0-9])/gu, "$1 $2")
  .replace(/([A-Za-z0-9%])(\p{Script=Han})/gu, "$1 $2");
const number = n => String(n).padStart(2, "0");
const stars = n => Number.isInteger(n) && n > 0 ? ` ★ ${n.toLocaleString("en-US")}` : "";
const repoLink = (repo, label) => link(label + stars(repo.stars), "https://github.com/" + repo.repository);

export function renderPapers(day, rows, locale) {
  const t = labels[locale];
  const base = `daily-papers/${day.slice(0, 4)}/${day}`;
  const groups = new Map();
  const originals = new Map();
  const repos = new Map();
  rows.forEach((paper, index) => {
    const topic = paper.topics[0];
    const slug = topic?.slug ?? "other";
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid topic anchor");
    if (!groups.has(slug)) {
      const [icon, en, ja] = Object.hasOwn(topics, slug) ? topics[slug] : ["📖", slug, slug];
      const zh = slug === "generation" ? "生成与 3D 建模" : topic?.name || slug;
      const name = topic ? { zh, en, ja }[locale] : t.other;
      groups.set(slug, { slug, icon, name: text(name), entries: [] });
    }
    const github = paper.metrics?.github;
    const repo = /^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(github?.repository) ? github : null;
    if (repo) repos.set(repo.repository.toLowerCase(), repo);
    const key = paper.url || paper.id;
    const first = originals.get(key);
    if (!first) originals.set(key, index + 1);
    groups.get(slug).entries.push({ paper, index: index + 1, repo, first });
  });

  const stats = [`${rows.length} ${t.picks}`];
  if (originals.size < rows.length) stats.push(`${originals.size} ${t.originals}`);
  stats.push(`${groups.size} ${t.topics}`, `${repos.size} ${t.repos}`);
  const lines = [
    `## 📚 ${t.title} · ${day}`, "",
    `**${stats.join(" · ")}**`, "",
    `[${t.list}](${base}.md) · [BibTeX](${base}.bib) · [JSON](${base}.json) · [${t.archive}](daily-papers/README.md)`, "",
  ];
  const popular = [...repos.values()].filter(repo => repo.stars > 0).sort((a, b) => b.stars - a.stars).slice(0, 3);
  if (popular.length) {
    lines.push(`> **${t.stars}**<br>`,
      "> " + popular.map(repo => repoLink(repo, text(repo.repository.split("/")[1]))).join(" · "), "");
  }
  lines.push([...groups.values()].map(g => `[${g.name}](#picks-${g.slug})`).join(" · "), "");
  for (const group of groups.values()) {
    lines.push(`<a id="picks-${group.slug}"></a>`, "", `### ${group.icon} ${group.name} · ${group.entries.length}`, "");
    for (const { paper, index, repo, first } of group.entries) {
      const site = locale === "zh" ? paper.site : paper.site.replace("/papers/", "/en/papers/");
      const meta = [text(paper.venue), text(paper.date), link(t.read, site)];
      if (repo) meta.push(repoLink(repo, "GitHub"));
      if (first) meta.push(`${t.same} #${number(first)}`);
      lines.push(`\`${number(index)}\` **${link(text(paper.title), paper.url)}**<br>`);
      if (locale === "zh" && (paper.line || paper.titleZh)) lines.push(reading(paper.line || paper.titleZh) + "<br>");
      lines.push(`<sub>${meta.filter(Boolean).join(" · ")}</sub>`, "");
    }
  }
  lines.push(`[↑ ${t.back}](#papers)`);
  return lines.join("\n");
}
