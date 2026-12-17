<h1 align="center"><img src="assets/logo.png" width="40" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center">
  <strong>73 sources. 223 reports. One story.</strong><br>
  See the top five multimodal AI stories of the past 48 hours. <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip">Download digests, paper lists and BibTeX</a>
</p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Live-mmaihot.com-2563eb?style=for-the-badge&amp;labelColor=111c34" alt="Visit Multimodal AI HOT"></a>
  <a href="https://mmaihot.com/en/hot"><img src="https://img.shields.io/badge/Hot-Top%2010-e84d26?style=for-the-badge&amp;labelColor=111c34" alt="Top ten stories"></a>
  <a href="daily-papers/README.md"><img src="https://img.shields.io/badge/Papers-BibTeX-7354dc?style=for-the-badge&amp;labelColor=111c34" alt="Daily papers and BibTeX"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=for-the-badge&amp;logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong> · <a href="README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="assets/overview-en.png" width="100%" alt="Multimodal AI HOT in English. The top five stories appear beside the Multimodal Astrolabe and live scan."></a>
</p>

<p align="center"><a href="https://mmaihot.com/en"><strong>Astrolabe ↗</strong></a> · <a href="https://mmaihot.com/en/all">Live feed</a> · <a href="#papers">Papers</a> · <a href="#agent">Skills</a></p>

## 🔥 Trace a story to its sources

[OpenAI Skydive](https://mmaihot.com/en/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182) ranks second in the screenshot above. Those 223 reports share a timeline. Start with the earliest coverage, jump to the latest development or check the original reporting.

- Drag the time slider on the [top ten chart](https://mmaihot.com/en/hot) to compare the top three stories at the same hour.
- Select **World Models** on the [Multimodal Astrolabe](https://mmaihot.com/en) to focus on one orbit. Open the [live feed](https://mmaihot.com/en/all?direction=world-model) for individual reports.
- Read the [daily digest](https://mmaihot.com/en/daily) or browse [archived editions](daily/README.md) in Markdown and JSON. Each digest keeps its publication date.

<a id="papers"></a>

## 📚 Explore the research

Start with [world model papers](https://mmaihot.com/en/papers?direction=world-model) or browse [conference proceedings](https://mmaihot.com/en/conferences) by venue and year. The [daily picks](https://mmaihot.com/en/papers?view=daily) aim for 30 papers per edition and skip IDs recommended on previous days.

| Archive | What you get |
| --- | --- |
| [Daily picks](daily-papers/README.md) | Markdown, JSON and BibTeX by recommendation date in Beijing time |
| [Topic index](daily-papers/topics/index.json) | All picks by research area, each with a recommendation date in `pushedOn` |
| [arXiv archive](papers/) | Papers by original arXiv announcement date |
| [Latest list](README.md#papers) | Paper links and short readings in Chinese |

<a id="agent"></a>

## 🤖 Plan a lab meeting with an agent

[Download the Hub](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip), unzip it and open the folder in your agent. Try this prompt.

> Read `docs/agent.md` and the skills under `skills/`. Find three recent world model picks that predict what a robot will see after it acts.
>
> Compare inputs, prediction targets and evaluation tasks in a table. Include original links and BibTeX. Separate recommendation dates from publication dates and flag anything you couldn't verify.

Choose a skill to [summarize a digest](skills/multimodal-daily-brief/SKILL.md), [find papers](skills/multimodal-paper-scout/SKILL.md) or [compare related work](skills/multimodal-related-work/SKILL.md). For broader coverage, search the [paper library](https://mmaihot.com/en/papers) or use the [live API, MCP and RSS feeds](https://mmaihot.com/en/agent).

<details>
<summary>💻 Find five world model papers from the command line</summary>

With Git and Node.js 24, you can search the local picks without an API key.

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic world-model --limit 5
```

[GitHub Actions](.github/workflows/publish-research-hub.yml) syncs published editions daily. Run `git pull` to refresh a clone. See the [installation guide](docs/install.md) and [agent guide](docs/agent.md) for local setup.

</details>

## Credits and licensing

The site draws on [AIHOT](https://github.com/KKKKhazix/AIHOT) ([website](https://aihot.news)). [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) ([website](https://aisafetyhot.com/zh)) inspired the archive and agent integration. Thanks to both teams for sharing their work.

Multimodal AI HOT curates its own picks and readings. Original articles, papers and images belong to their respective authors and publishers. See [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE) for attribution and scope.
