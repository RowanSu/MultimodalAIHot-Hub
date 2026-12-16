<p align="center"><a href="https://mmaihot.com"><img src="assets/logo.png" width="76" alt="Multimodal AI HOT logo"></a></p>

<h1 align="center">Multimodal AI HOT Hub</h1>

**Follow multimodal AI research every day. Read the latest on the [website](https://mmaihot.com); use this Hub for published paper archives and local Agent skills.**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

The website collects and organizes research news, papers, and conference results. This Hub saves published daily paper picks as Markdown, JSON, and BibTeX. Its [topic index](daily-papers/topics/index.json) groups recommendations by research direction. The website handles live search; the Hub provides files your Agent can read locally.

## Use it with an Agent

Clone or download this repository and give your Agent its local path.

Ask it to read [the Agent guide](docs/agent.md) and the [daily brief](skills/multimodal-daily-brief/SKILL.md), [paper scout](skills/multimodal-paper-scout/SKILL.md), or [related work](skills/multimodal-related-work/SKILL.md) skill. For example:

> Read my local Multimodal AI HOT Hub at `<path>`. Find recent video understanding papers in the daily archive, include original paper links and recommendation dates, and identify where the archive ends.

With Node.js 24, you can search the local recommendations directly:

```sh
node scripts/read-papers.mjs --topic video --limit 10
```

## Archives

- [Daily picks](daily-papers/README.md): recommendation date, paper files, and BibTeX.
- [Topic index](daily-papers/topics/index.json): recommendations grouped by research direction.
- [Original-date papers](papers/README.md): arXiv papers organized by original publication date.
- [Chinese README](README.md): the latest paper list, updated automatically from the website's published API.

The Hub publishing workflow runs daily at 22:40 Beijing time and can also be triggered manually. It reads the website's published paper API and commits the archives directly to this repository. Published daily news digests are archived in [daily/](daily/README.md). Original papers remain the property of their authors and publishers; see [NOTICE.md](NOTICE.md).

## Acknowledgements

The website framework draws on [AIHOT](https://github.com/KKKKhazix/AIHOT) and its [website](https://aihot.news). The website-to-Hub publishing and Agent experience were informed by [AISafetyHot on GitHub](https://github.com/wuyoscar/AISafetyHot) and the [AI Safety HOT website](https://aisafetyhot.com/zh). Thank you to both projects for their public work and documentation. Multimodal AI HOT maintains its own research taxonomy, recommendations, archives, and skills. See [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE) for attribution and license scope.
