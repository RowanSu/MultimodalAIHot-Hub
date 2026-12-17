// Source numbers belong to the archive. Different IDs sometimes point to the same PDF.
const labels = {
  zh: {
    title: "每日论文推荐", picks: "条推荐", originals: "篇原文", topics: "个方向", repos: "个代码仓库",
    spotlight: "本期论文看点", signal: "社区", paper: "论文原文", list: "英文原题与完整作者", archive: "往期推荐",
    read: "速读", back: "论文目录", other: "其他", more: "更多论文",
    guide: "每天从近期 arXiv 新作和往期研究中选论文。点标题读原文，点「速读」可查看 AI 解读依据的是全文还是摘要。",
    note: "序号对应原清单，同一篇原文合并展示。★ 为收录时的 GitHub Star 数。",
  },
  en: {
    title: "Daily paper picks", picks: "picks", originals: "distinct papers", topics: "topics", repos: "GitHub repos",
    spotlight: "Paper highlights", signal: "Source", paper: "Paper", list: "Full author list", archive: "Archive",
    read: "Overview", back: "All topics", other: "Other", more: "More papers",
    guide: "Each edition pairs recent arXiv papers with earlier work. Titles open the originals. The overview labels AI guides based on the full paper or just the abstract.",
    note: "Numbers follow the original list. Shared links are grouped together. Stars reflect the count at indexing.",
  },
  ja: {
    title: "毎日のおすすめ論文", picks: "件の推薦", originals: "本の論文", topics: "分野", repos: "件のリポジトリ",
    spotlight: "注目論文", signal: "サイト", paper: "論文", list: "著者一覧", archive: "過去の推薦",
    read: "英語で読む", back: "分野一覧", other: "その他", more: "この分野の論文",
    guide: "最近の arXiv 論文に加え、過去の研究も紹介します。タイトルから原文へ移動できます。英語版では AI 解説の根拠が全文か要旨かを確認できます。",
    note: "分野別に掲載しています。番号は元の推薦リストに対応し、同じ原文はまとめています。★ は収録時のスター数です。",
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
const link = (label, url) => /^https?:\/\//i.test(url) ? `[${label}](<${url.replace(/[\s<>|]/g, encodeURIComponent)}>)` : label;
const reading = value => text(value)
  .replace(/(\p{Script=Han})([A-Za-z0-9])/gu, "$1 $2")
  .replace(/([A-Za-z0-9%])(\p{Script=Han})/gu, "$1 $2");
const number = n => String(n).padStart(2, "0");
function repoLink(repo, label = "") {
  const count = Number.isInteger(repo.stars) && repo.stars > 0 ? `★&nbsp;${repo.stars.toLocaleString("en-US")}` : "";
  return link([label, count].filter(Boolean).join(" ") || "GitHub", "https://github.com/" + repo.repository);
}
const title = (paper, locale) => locale === "zh" && paper.titleZh ? reading(paper.titleZh) : text(paper.title);

function indexPapers(rows) {
  const originals = new Map();
  rows.forEach((paper, index) => {
    const key = paper.url || paper.id;
    if (!originals.has(key)) originals.set(key, { paper, entries: [], repos: new Map() });
    const item = originals.get(key);
    // DOI metadata usually preserves spacing and capitalization better than a PDF text extraction.
    if (paper.id?.startsWith("doi:") || (!item.paper.line && paper.line)) item.paper = paper;
    item.entries.push({ number: number(index + 1), site: paper.site });
    const repo = paper.metrics?.github;
    if (/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo?.repository)) item.repos.set(repo.repository.toLowerCase(), repo);
  });
  return [...originals.values()];
}

// A chart position and a repository star count describe different things.
// Preserve each source's own scale, and never mix ranks from different HF daily charts.
export function renderSpotlight(day, rows, locale) {
  const t = labels[locale];
  const base = `daily-papers/${day.slice(0, 4)}/${day}`;
  const all = { zh: `全部 ${rows.length} 条 ↓`, en: `All ${rows.length} picks ↓`, ja: `全 ${rows.length} 件を見る ↓` }[locale];
  const originals = indexPapers(rows);
  const leads = new Map();
  const include = (item, signal) => {
    if (!leads.has(item)) leads.set(item, []);
    leads.get(item).push(signal);
  };
  const daily = item => item.paper.metrics?.huggingfaceLists?.daily;
  const alpha = item => item.paper.metrics?.alphaxivHot?.position;
  const validRank = n => Number.isInteger(n) && n > 0;
  const hf = originals.filter(item => validRank(daily(item)?.rank) && /^\d{4}-\d{2}-\d{2}$/.test(daily(item).key))
    .sort((a, b) => daily(b).key.localeCompare(daily(a).key) || daily(a).rank - daily(b).rank)[0];
  if (hf) {
    const { key, rank } = daily(hf);
    include(hf, link("Hugging&nbsp;Face", hf.paper.metrics.huggingface?.url) + `<br><sub>${key.slice(5).replace("-", "/")} · #${rank}</sub>`);
  }
  const hot = originals.filter(item => validRank(alpha(item))).sort((a, b) => alpha(a) - alpha(b))[0];
  if (hot) {
    include(hot, link("alphaXiv", hot.paper.metrics.alphaxiv?.url) + `<br><sub>Hot · #${alpha(hot)}</sub>`);
  }
  const projects = originals.flatMap(item => [...item.repos.values()].map(repo => ({ item, repo })))
    .sort((a, b) => (b.repo.stars ?? 0) - (a.repo.stars ?? 0));
  const topicsSeen = new Set();
  const reposSeen = new Set();
  for (const { item, repo } of projects) {
    if (leads.size === 3) break;
    const topic = item.paper.topics[0]?.slug;
    const key = repo.repository.toLowerCase();
    if (topicsSeen.has(topic) || reposSeen.has(key)) continue;
    topicsSeen.add(topic);
    reposSeen.add(key);
    const stars = Number.isInteger(repo.stars) && repo.stars > 0 ? `<br><sub>★ ${repo.stars.toLocaleString("en-US")}</sub>` : "";
    include(item, link("GitHub", "https://github.com/" + repo.repository) + stars);
  }

  const lines = [];
  if (leads.size) {
    const note = {
      zh: "名次取自收录时的社区榜单，GitHub 显示当时的 Star 总数。日榜日期可能早于推荐日。",
      en: "Ranks and star counts are snapshots. A daily chart may predate the picks.",
      ja: "順位とスター数は収録時点の値です。ランキングの日付と推薦日は異なる場合があります。",
    }[locale];
    lines.push(`## 🔥 ${t.spotlight} · ${day}`, "", `<sub>${note}</sub>`, "", `| ${t.signal} | ${t.paper} |`, "| :--- | :--- |");
    for (const [{ paper }, signals] of leads) {
      lines.push(`| ${signals.join("<br>")} | **${link(title(paper, locale), paper.url)}** |`);
    }
    lines.push("");
  }
  lines.push(`**[${all}](#papers)** · [BibTeX](${base}.bib) · [JSON](${base}.json) · [${t.archive}](daily-papers/README.md)`);
  return lines.join("\n");
}

export function renderPapers(day, rows, locale, site = "https://mmaihot.com") {
  const t = labels[locale];
  const base = `daily-papers/${day.slice(0, 4)}/${day}`;
  const groups = new Map();
  const originals = indexPapers(rows);
  const projects = new Set();
  for (const item of originals) {
    const topic = item.paper.topics[0];
    const slug = topic?.slug ?? "other";
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid topic anchor");
    if (!groups.has(slug)) {
      const [icon, en, ja] = Object.hasOwn(topics, slug) ? topics[slug] : ["📖", slug, slug];
      const zh = slug === "generation" ? "生成与 3D 建模" : topic?.name || slug;
      const name = topic ? { zh, en, ja }[locale] : t.other;
      groups.set(slug, { slug, icon, name: text(name), items: [] });
    }
    groups.get(slug).items.push(item);
    for (const repo of item.repos.keys()) projects.add(repo);
  }
  const stats = [`${rows.length} ${t.picks}`];
  if (originals.length < rows.length) stats.push(`${originals.length} ${t.originals}`);
  stats.push(`${groups.size} ${t.topics}`, `${projects.size} ${t.repos}`);
  const lines = [
    `## 📚 ${t.title} · ${day}`, "",
    `**${stats.join(" · ")}**`, "",
    t.guide, "",
    [...groups.values()].map(g => `[${g.name} ${g.items.length}](#picks-${g.slug})`).join(" · "), "",
    `[${t.list}](${base}.md) · [BibTeX](${base}.bib) · [JSON](${base}.json) · [${t.archive}](daily-papers/README.md)`, "",
    `<sub>${t.note}</sub>`, "",
  ];
  for (const group of groups.values()) {
    const more = group.slug === "other" ? "" : `[${t.more}](${site}/${locale === "zh" ? "zh" : "en"}/papers?direction=${group.slug}) · `;
    lines.push(`<a id="picks-${group.slug}"></a>`, "", `### ${group.icon} ${group.name}　<sub>${more}[↑](#papers)</sub>`, "");
    for (const { paper, entries, repos } of group.items) {
      const numbers = entries.map(entry => `\`${entry.number}\``).join(" ");
      const authors = paper.authors ?? [];
      const author = authors.length > 2 ? text(authors[0]) + " et al." : authors.map(text).join(", ");
      const meta = [author, text(paper.venue), text(paper.date)];
      for (const entry of entries) {
        const url = locale === "zh" ? entry.site : entry.site.replace("/papers/", "/en/papers/");
        meta.push(link(t.read + (entries.length > 1 ? " " + entry.number : ""), url));
      }
      for (const repo of repos.values()) meta.push(repoLink(repo, "GitHub"));
      lines.push(`${numbers} **${link(title(paper, locale), paper.url)}**<br>`);
      if (locale === "zh" && paper.line) lines.push(reading(paper.line) + "<br>");
      lines.push(`<sub>${meta.filter(Boolean).join(" · ")}</sub>`, "");
    }
  }
  lines.push(`[↑ ${t.back}](#papers)`);
  return lines.join("\n");
}

// Take one story per desk before filling any empty slots with the digest highlights.
export function renderDigest(report, locale, site) {
  const en = locale === "en";
  if (!report) return en ? "The next digest will appear here when published." : "日报归档将在网站发布后自动出现在这里。";
  const day = report.key;
  const latest = `${site}/${locale}/daily/${day}`;
  const stories = new Map();
  const leads = report.sections.map(section => section.items[0]).filter(Boolean);
  for (const item of [...leads, ...report.highlights]) {
    const key = item.itemId || item.sourceUrl;
    if (!key || stories.has(key) || !item.title) continue;
    const href = item.available && item.itemId ? `${site}/${locale}/items/${encodeURIComponent(item.itemId)}` : item.sourceUrl;
    const source = text(item.sourceName?.split(" · ")[0]);
    stories.set(key, `- ${link(text(item.title), href)}${source ? "　<sub>" + source + "</sub>" : ""}`);
    if (stories.size === 5) break;
  }
  const links = en
    ? `[Read this issue](${latest}) · [All digests](${site}/en/daily) · [Daily RSS](${site}/feed/daily.xml)`
    : `[阅读完整日报](${latest}) · [本期 Markdown](daily/${day.slice(0, 4)}/${day}.md) · [往期日报](daily/README.md) · [订阅 RSS](${site}/feed/daily.xml)`;
  return [`## 🗞️ ${en ? "Multimodal Daily" : "多模日报"} · ${day}`, "", ...stories.values(), "", links].join("\n");
}

export function renderArchive(editions) {
  const sorted = [...editions].sort(([a], [b]) => b.localeCompare(a));
  const total = sorted.reduce((count, [, rows]) => count + rows.length, 0);
  return [
    "# Multimodal AI HOT · 每日论文", "",
    `**${sorted.length} 期 · ${total} 条推荐**　[最新一期](../README.md#papers) · [方向索引](topics/index.json) · [按 arXiv 公告日查找](../papers/)`, "",
    "日期为北京时间的推荐日。点击日期查看原题和作者，引用论文时请核对原文。", "",
    "| 推荐日 | 推荐数 | 下载 |",
    "| :--- | ---: | :--- |",
    ...sorted.map(([day, rows]) => {
      const base = `./${day.slice(0, 4)}/${day}`;
      return `| [${day}](${base}.md) | ${rows.length} | [BibTeX](${base}.bib) · [JSON](${base}.json) |`;
    }), "",
  ].join("\n");
}
