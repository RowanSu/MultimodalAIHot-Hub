// Source numbers belong to the archive. Different IDs sometimes point to the same PDF.
const labels = {
  zh: {
    title: "每日论文推荐", original: "原文",
    read: "速读", code: "代码", other: "其他", more: "更多论文",
    guide: "按研究方向浏览", note: "编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。",
  },
  en: {
    title: "Paper picks", original: "Paper",
    read: "Overview", code: "Code", other: "Other", more: "More papers",
    guide: "Browse by topic", note: "Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.",
  },
  ja: {
    title: "おすすめ論文", original: "原文",
    read: "英語で読む", code: "コード", other: "その他", more: "この分野の論文",
    guide: "分野別に論文を読む", note: "同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。",
  },
};

const topics = {
  "world-model": ["World Models", "世界モデル"],
  video: ["Video Understanding", "動画理解"],
  "vision-language": ["Vision & Language", "画像と言語"],
  generation: ["Generation & 3D", "生成と 3D"],
  embodied: ["Spatial & Embodied AI", "空間理解と身体性"],
  interdisciplinary: ["Interdisciplinary", "学際研究"],
  audio: ["Audio & Speech", "音声・音響"],
  foundation: ["General Research", "基礎研究"],
  agent: ["Agents", "エージェント"],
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
const papersLabel = (n, locale) => ({ zh: `${n} 篇`, en: n === 1 ? "1 paper" : `${n} papers`, ja: `${n} 本` })[locale];
const reposLabel = (n, locale) => ({
  zh: `${n} 个代码仓库`, en: n === 1 ? "1 repository" : `${n} repositories`, ja: `${n} リポジトリ`,
})[locale];
const repoCount = items => new Set(items.flatMap(item => [...item.repos.keys()])).size;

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
    item.entries.push({ number: number(index + 1), site: paper.site, pushedOn: paper.pushedOn });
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
  const all = { zh: "完整清单与作者", en: `All ${rows.length} picks`, ja: `全 ${rows.length} 件` }[locale];
  const originals = indexPapers(rows);
  const leads = new Map();
  const include = (item, signal, project) => {
    if (!leads.has(item)) leads.set(item, { signals: [], projects: new Set() });
    const lead = leads.get(item);
    if (signal) lead.signals.push(signal);
    if (project) lead.projects.add(project);
  };
  const daily = item => item.paper.metrics?.huggingfaceLists?.daily;
  const alpha = item => item.paper.metrics?.alphaxivHot?.position;
  const validRank = n => Number.isInteger(n) && n > 0;
  const hf = originals.filter(item => validRank(daily(item)?.rank) && /^\d{4}-\d{2}-\d{2}$/.test(daily(item).key))
    .sort((a, b) => daily(b).key.localeCompare(daily(a).key) || daily(a).rank - daily(b).rank)[0];
  if (hf) {
    const { key, rank } = daily(hf);
    include(hf, link("Hugging&nbsp;Face", hf.paper.metrics.huggingface?.url) + ` ${key.slice(5).replace("-", "/")} · #${rank}`);
  }
  const hot = originals.filter(item => validRank(alpha(item))).sort((a, b) => alpha(a) - alpha(b))[0];
  if (hot) {
    include(hot, link("alphaXiv", hot.paper.metrics.alphaxiv?.url) + ` Hot · #${alpha(hot)}`);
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
    const stars = Number.isInteger(repo.stars) && repo.stars > 0 ? ` ★ ${repo.stars.toLocaleString("en-US")}` : "";
    include(item, link("GitHub", "https://github.com/" + repo.repository) + stars, key);
  }

  // Chart data may arrive after the daily issue. Fill open slots in editorial order.
  for (const item of originals) {
    if (leads.size === 3) break;
    if (!leads.has(item)) include(item);
  }

  const topicCount = new Set(originals.map(item => item.paper.topics[0]?.slug ?? "other")).size;
  const count = papersLabel(originals.length, locale);
  const repos = repoCount(originals);
  const code = reposLabel(repos, locale);
  const intro = rows.length > originals.length ? `本期 ${rows.length} 条推荐去重后共` : "本期收录";
  const stats = {
    zh: `${intro} **${count}论文**，覆盖 ${topicCount} 个方向${repos ? "，附 " + code : ""}。`,
    en: [`**${count}**`, topicCount === 1 ? "1 topic" : `${topicCount} topics`, code].join(" · "),
    ja: `論文 **${count}** · ${topicCount} 分野 · ${code}`,
  };
  const lines = [`## ${t.title} · ${day}`, "", stats[locale], ""];
  for (const [{ paper, entries, repos }, { signals, projects }] of leads) {
    const actions = [link(t.original, paper.url), link(t.read, readerUrl(entries[0], locale))];
    for (const [key, repo] of repos) {
      if (!projects.has(key)) actions.push(link(t.code, "https://github.com/" + repo.repository));
    }
    lines.push(`**${title(paper, locale)}**<br>`);
    if (locale === "zh" && paper.line) lines.push(reading(paper.line) + "<br>");
    lines.push(`<sub>${[...actions, ...signals].join(" · ")}</sub>`, "");
  }
  lines.push(`[${all}](${base}.md) · [BibTeX](${base}.bib) · [JSON](${base}.json)`);
  return lines.join("\n");
}

function readerUrl(entry, locale) {
  return entry.site?.replace(/\/(?:zh\/|en\/)?papers\//, locale === "zh" ? "/zh/papers/" : "/en/papers/");
}

export function renderPapers(rows, locale, site = "https://mmaihot.com") {
  const t = labels[locale];
  const groups = new Map();
  const originals = indexPapers(rows);
  for (const item of originals) {
    const topic = item.paper.topics[0];
    const slug = topic?.slug ?? "other";
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid topic anchor");
    if (!groups.has(slug)) {
      const [en, ja] = Object.hasOwn(topics, slug) ? topics[slug] : [slug, slug];
      const zh = slug === "generation" ? "生成与 3D 建模" : topic?.name || slug;
      const name = topic ? { zh, en, ja }[locale] : t.other;
      groups.set(slug, { slug, name: text(name), items: [] });
    }
    groups.get(slug).items.push(item);
  }
  const lines = [`### ${t.guide}`, ""];
  for (const group of [...groups.values()].sort((a, b) => b.items.length - a.items.length)) {
    const total = papersLabel(group.items.length, locale);
    const more = group.slug === "other" ? "" : `[${t.more} ↗](${site}/${locale === "zh" ? "zh" : "en"}/papers?direction=${group.slug})`;
    const count = repoCount(group.items);
    const summary = count ? `${total} · ${reposLabel(count, locale)}` : total;
    lines.push(`<a id="picks-${group.slug}"></a>`, "", "<details>",
      `<summary><strong>${group.name}</strong> &nbsp; <sub>${summary}</sub></summary>`, "");
    for (const { paper, entries, repos } of group.items) {
      const numbers = entries.map(entry => `\`${entry.number}\``).join(" ");
      const authors = paper.authors ?? [];
      const author = authors.length > 2 ? text(authors[0]) + " et al." : authors.map(text).join(", ");
      const meta = [author, text(paper.venue), text(paper.date)];
      for (const entry of entries) {
        const url = readerUrl(entry, locale);
        meta.push(link(t.read + (entries.length > 1 ? " " + entry.number : ""), url));
      }
      for (const repo of repos.values()) meta.push(repoLink(repo, "GitHub"));
      lines.push(`${numbers} **${link(title(paper, locale), paper.url)}**<br>`);
      if (locale === "zh" && paper.line) lines.push(reading(paper.line) + "<br>");
      lines.push(`<sub>${meta.filter(Boolean).join(" · ")}</sub>`, "");
    }
    if (more) lines.push(more, "");
    lines.push("</details>", "");
  }
  lines.push(`<sub>${t.note}</sub>`);
  return lines.join("\n");
}

// This is a snapshot of the site's rolling leaderboard, independent of its daily digest.
export function renderTrending(board, locale, site) {
  if (board?.windowHours !== 48 || !Array.isArray(board.entries) ||
      typeof board.computedAt !== "string" || !Number.isFinite(Date.parse(board.computedAt))) return null;
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date(board.computedAt));
  const en = locale === "en";
  const stories = new Map();
  for (const item of board.entries) {
    const { publicId, title } = item?.story ?? {};
    if (!publicId || !title?.trim() || title === "Read the story" || stories.has(publicId)) continue;
    const sources = item.sourceCount;
    const reports = item.progress?.reportCount;
    const counts = Number.isInteger(sources) && Number.isInteger(reports)
      ? en ? `${sources} sources · ${reports} reports` : `${sources} 个来源 · ${reports} 篇报道`
      : "";
    const headline = link(en ? text(title) : reading(title), `${site}/${locale}/story/${encodeURIComponent(publicId)}`);
    stories.set(publicId, `${stories.size + 1}. ${headline}${counts ? "　<sub>" + counts + "</sub>" : ""}`);
    if (stories.size === 5) break;
  }
  if (!stories.size) return null;
  const heading = en ? "Top stories in the past 48 hours" : "近 48 小时热榜";
  return ["<details>", `<summary><strong>${heading}</strong> &nbsp; <sub>${day}</sub></summary>`, "",
    ...stories.values(), "", "</details>"].join("\n");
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
    const headline = en ? text(item.title) : reading(item.title);
    const source = text(item.sourceName?.split(" · ")[0]);
    stories.set(key, `- ${headline}${source ? "　<sub>" + source + "</sub>" : ""}`);
    if (stories.size === 3) break;
  }
  // All source links and remaining stories are in the dated issue.
  const more = en ? "Read the full digest" : "阅读完整日报";
  return [`## ${en ? "Daily digest" : "多模日报"} · ${day}`, "", ...stories.values(), "",
    `[${more}](${latest})`].join("\n");
}

export function renderArchive(editions, byTopic = new Map()) {
  const sorted = [...editions].sort(([a], [b]) => b.localeCompare(a));
  const total = sorted.reduce((count, [, rows]) => count + rows.length, 0);
  const lines = [
    "# Multimodal AI HOT · 每日论文", "",
    `**${sorted.length} 期 · ${total} 条推荐**　[本期速读](../README.md#papers) · [按推荐日下载](#dates) · [arXiv 公告日归档](../papers/README.md)`, "",
  ];
  if (byTopic.size) {
    const groups = [...byTopic].map(([slug, rows]) => {
      if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid topic anchor");
      const name = slug === "generation" ? "生成与 3D 建模" : rows[0].topics.find(topic => topic.slug === slug)?.name ?? slug;
      return { slug, name: text(name), rows };
    });
    lines.push('<a id="topics"></a>', "", "## 按研究方向浏览", "",
      "各方向列出最近推荐的 3 篇不同原文。点击标题读论文，点击 JSON 获取该方向的全部记录。", "",
      groups.map(({ slug, name }) => `[${name}](#topic-${slug})`).join(" · "), "");
    for (const { slug, name, rows } of groups) {
      lines.push(`<a id="topic-${slug}"></a>`, "", `### ${name}　<sub>[${rows.length} 条 · JSON](topics/${slug}.json)</sub>`, "");
      for (const { paper, entries, repos } of indexPapers(rows).slice(0, 3)) {
        const code = [...repos.values()].map(repo => repoLink(repo, "GitHub"));
        lines.push(`- ${[entries[0].pushedOn, link(title(paper, "zh"), paper.url), ...code].join(" · ")}`);
      }
      lines.push("");
    }
  }
  lines.push('<a id="dates"></a>', "", "## 按推荐日下载", "",
    "日期为北京时间的推荐日。点击日期查看原题和作者，引用论文时请核对原文。", "",
    "| 推荐日 | 推荐数 | 本期文件 |", "| :--- | ---: | :--- |",
    ...sorted.map(([day, rows]) => {
      const base = `./${day.slice(0, 4)}/${day}`;
      return `| [${day}](${base}.md) | ${rows.length} | [BibTeX](${base}.bib) · [JSON](${base}.json) |`;
    }), "");
  return lines.join("\n");
}
