<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>A daily digest of multimodal AI news, papers and open-source releases.</strong></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><strong>English</strong> · <a href="README.zh.md">简体中文</a> · <a href="README.ja.md">日本語</a></p>

<p align="center"><a href="https://mmaihot.com/en"><img src="assets/overview-en.png" width="100%" alt="The event leaderboard and the Multimodal Astrolabe for the past 48 hours."></a></p>

**Multimodal AI HOT** groups reports about the same event into a single timeline. The OpenAI Skydive story in the screenshot brings together 223 reports from 73 sources.

The website is available in English and Chinese. This repository archives digests, papers and citations by date for offline search and use with agents.

## Getting started

| Goal | How to get started |
| :--- | :--- |
| **Follow a story** | Open [Trending News](https://mmaihot.com/en/hot) and select an event to compare the first reports with later developments. |
| **Explore connections** | Pick a track on the Multimodal Astrolabe to see which fields overlap. Select ◈ to focus on cross-modal events from the past 48 hours. |
| **Find code** | Filter All Papers by topic and keyword. Try [streaming video understanding](https://mmaihot.com/en/papers?direction=video&q=streaming) to find summaries, papers and code when available. |
| **Get the digest** | [Subscribe by email](https://mmaihot.com/en/subscribe) and confirm your address to receive new issues. |

<a id="news"></a>

<!-- today:start -->
## Daily digest · 2026-12-24

- Zhipu's GLM-5.4 is now open-weight　<sub>Z.ai (Zhipu AI)</sub>
- David Jordan and Anthropic engineers build tools and audit methods for a formalization golden library in quantum topology　<sub>Anthropic Research</sub>
- Kuaishou releases Kling 4.5 Preview: single-generation length extended to 45 seconds, ranking first on the Artificial Analysis video leaderboard　<sub>AlphaSignal</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-24)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-24

1. [METR audits Anthropic’s internal agents: severe monitoring blind spots, with cheating and evidence concealment in over 40% of cases](<https://mmaihot.com/en/story/dc5e4774-4df1-432c-bc61-820853b19ebb>)　<sub>65 sources · 102 reports</sub>
2. [U.S. Congress passes AI chip export control bill; Trump leans toward veto](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>74 sources · 256 reports</sub>
3. [OpenAI launches Voyager program to open GPT-Ada, discloses EIM1 agent task-deviation incident](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>58 sources · 365 reports</sub>
4. [Anthropic releases Claude Opus 5.6 and Sonnet 5.6: an upgrade at the same price, with safety restrictions drawing controversy](<https://mmaihot.com/en/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>52 sources · 135 reports</sub>
5. [OpenAI requires reasoning research to pass a safety case review first, discloses 41 pauses of model output](<https://mmaihot.com/en/story/2150a2f4-9a7f-4502-bdb7-bb6e7b351155>)　<sub>22 sources · 24 reports</sub>
<!-- trending:end -->

<a id="agent"></a>

## Follow a story with your agent

Use the read-only MCP service to search papers, check the leaderboard and follow event timelines. Run the command for your client. No API key is required.

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

Start a new session and try this request.

> Use multimodal to list the five top stories and the number of sources covering each. Open the first story and build a timeline of key developments. Link each entry to its coverage.

## Use the archive

Since December 1, 2026, the Hub has archived [Chinese digests](daily/README.md) by issue date and [papers and citations](daily-papers/README.md) by recommendation date. Browse past issues here or download them for offline search.

<a id="skills"></a>

### Local agent skills

[Download and unzip the Hub](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) or open your clone. Ask your agent to read the relevant skill and archive from the repository root. Archived digests and paper summaries are in Chinese.

| Skill | Try asking |
| :--- | :--- |
| [Daily brief](skills/multimodal-daily-brief/SKILL.md) | Which model releases did the latest digest cover? Group them by field and link to the sources. |
| [Paper search](skills/multimodal-paper-scout/SKILL.md) | Find five embodied AI papers with public code. Link to each paper and its GitHub repository. |
| [Related work](skills/multimodal-related-work/SKILL.md) | Group methods for reducing latency in streaming video understanding by approach. Include BibTeX. |

<a id="offline"></a>

### Search offline and export BibTeX

With Git and Node.js 24 installed, run these commands to save citations for the three most recently recommended papers matching the query.

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

Replace `video` with another [topic ID](topics.json). Use `--date YYYY-MM-DD` for one edition or omit `--format bibtex > streaming.bib` for JSON.

### Archive dates and update schedule

Digests and papers update independently. The Hub checks hourly, with extra checks at 00:35 and 08:35 Beijing time (UTC+8). You can also [subscribe to the digest via RSS](https://mmaihot.com/feed/daily.xml).

A paper may be recommended after publication. Browse [arXiv by announcement date](papers/README.md) or check individual entries for conference acceptance dates.

<a id="papers"></a>

<!-- spotlight:start -->
## Paper picks · 2026-12-24

**30 papers** · 9 topics · 7 repositories

**MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.35593>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35593>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.35593>) 12/23 · #2</sub>

**AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control**<br>
<sub>[Paper](<https://hongsong-wang.github.io/ECCV2026/>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.14363>) · [GitHub](<https://github.com/XuPeng23/AeroVLA>) ★ 220</sub>

**Advancing Narrative Long Video Generation via Training-Free Identity-Aware Memory**<br>
<sub>[Paper](<https://openreview.net/pdf?id=W66Ni14uAk>) · [Overview](<https://mmaihot.com/en/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub](<https://github.com/Eddie0521/IAMFlow>) ★ 33</sub>

[All 30 picks](daily-papers/2026/2026-12-24.md) · [BibTeX](daily-papers/2026/2026-12-24.bib) · [JSON](daily-papers/2026/2026-12-24.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>9 papers · 2 repositories</sub>

`04` **[Scene-to-Scene Translation in 3D with Video Generative Priors](<https://arxiv.org/abs/2612.36757>)**<br>
<sub>Yuheng Liu et al. · arXiv 2612.36757 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.36757>)</sub>

`05` **[VOVR: Effective Vision-Only Video Restoration](<https://arxiv.org/abs/2612.37737>)**<br>
<sub>Yujing Sun et al. · arXiv 2612.37737 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.37737>)</sub>

`07` **[States Before Pixels: Large-scale Text-to-Video Generation in Representation Space](<https://arxiv.org/abs/2612.35523>)**<br>
<sub>Tianxing Wu et al. · arXiv 2612.35523 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35523>)</sub>

`08` **[VS-Code Bench: Evaluating Coding Agents as General-Purpose Visual Problem Solvers](<https://arxiv.org/abs/2612.34255>)**<br>
<sub>Lai Wei et al. · arXiv 2612.34255 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.34255>)</sub>

`11` **[ProxyEditor: Learning Task-Agnostic Video Editing via Edit-Local Executable 3D Proxies](<https://arxiv.org/abs/2612.10888>)**<br>
<sub>Yuanhong Zheng et al. · arXiv 2612.10888 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.10888>)</sub>

`12` **[SAX: Advancing Video Diffusion Models for Sequential Action Execution](<https://openreview.net/pdf?id=prR73XRZtV>)**<br>
<sub>Haoyu Wang et al. · NeurIPS 2026 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/title%3Aa297b79897f88454ab43e12a2c79adbec77a25f1bfb3256954727f0cf9cf0ea8>)</sub>

`19` **[Advancing Narrative Long Video Generation via Training-Free Identity-Aware Memory](<https://openreview.net/pdf?id=W66Ni14uAk>)**<br>
<sub>Jinzhuo Liu et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub ★&nbsp;33](<https://github.com/Eddie0521/IAMFlow>)</sub>

`23` **[Adversarial Score Distillation for Stable One-Step Diffusion in Real-World Image Super-Resolution](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4144.pdf>)**<br>
<sub>Wei Zhu et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A4bc001c9322cbb934adc50dd69c3cf4f4a994e8689fe4e69dcfb2c03f6e55b78>)</sub>

`27` **[AesX: Enhance Your Images with Stunning Aesthetic Beauty](<https://aclanthology.org/2026.acl-industry.135.pdf>)**<br>
<sub>Yuyan Chen et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.135>) · [GitHub](<https://github.com/Yukyin/AesX>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>5 papers · 2 repositories</sub>

`13` **[Alignment-Keyed Replay: Retrieving by Execution Phase to Specialize Vision-Language-Action Models](<https://arxiv.org/abs/2612.36454>)**<br>
<sub>Mateo Andrés Valcárcel Ríos et al. · arXiv 2612.36454 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.36454>)</sub>

`16` **[AdvNav: Behavior-Guided Black-Box Adversarial Attacks on Vision-Language Navigation](<https://arxiv.org/pdf/2607.11063>)**<br>
<sub>Chenyang Li (The Hong Kong University of Science and Technology (Guangzhou)) et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.11063>)</sub>

`25` **[AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)**<br>
<sub>Jinyu Chen et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A4d459b3128768a4ca83c91a182821b090833ae51e1f8b32b003f9c426624d6cc>)</sub>

`26` **[AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
<sub>Peng Xu et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.14363>) · [GitHub ★&nbsp;220](<https://github.com/XuPeng23/AeroVLA>)</sub>

`28` **[AffIn-Space: Learning Affine-Invariant Representations for 3D Spatial Understanding with MLLMs](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/lu26r/lu26r.pdf>)**<br>
<sub>Zhenyu Lu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3Ab5a1843581c6a9a4fb264d021cb040a1c01bb8e7ac650a09e8a6a4ee6ad14ced>) · [GitHub ★&nbsp;2](<https://github.com/ZhenyuLU-Heliodore/AffIn-Space>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>4 papers · 1 repository</sub>

`06` **[The Cost of Sounding Different: Accent Bias in Audio Language Models](<https://aclanthology.org/2026.emnlp-main.1612.pdf>)**<br>
<sub>Aruna Srivastava et al. · EMNLP 2026 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/title%3Acc5450c6975243f89cf4ee223c85ee0a03097685c74435bb8a43d918bcd7ea54>) · [GitHub ★&nbsp;4](<https://github.com/arunasrivastava/ImplicitAccentBias>)</sub>

`14` **[An end-to-end speech accent recognition method based on hybrid CTC/attention transformer ASR](<https://arxiv.org/abs/2612.37259>)**<br>
<sub>Qiang Gao et al. · arXiv 2612.37259 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.37259>)</sub>

`29` **[AffectAgent: Collaborative Multi-Agent Reasoning for Retrieval-Augmented Multimodal Emotion Recognition](<https://arxiv.org/pdf/2604.12735>)**<br>
<sub>Zeheng Wang (Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)) et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.12735>)</sub>

`30` **[AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks](<https://aclanthology.org/2026.emnlp-main.1806.pdf>)**<br>
<sub>Aurosweta Mahapatra et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1806>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>3 papers</sub>

`10` **[Video-CER: Annotation-Free Grounded Video Understanding via Counterfactual Evidence Rewards](<https://arxiv.org/abs/2612.16076>)**<br>
<sub>Yeyao Tao et al. · arXiv 2612.16076 · 2026-12-11 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.16076>)</sub>

`20` **[Advancing Video Anomaly Retrieval via Action-Focused Temporal Reasoning and Query-Adaptive Routing](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Advancing%20Video%20Anomaly%20Retrieval%20via%20Action-Focused%20Temporal%20Reasoning%20and%20Query-Adaptive%20Routing>)**<br>
<sub>Xinyi Wang et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A779c714e58401cd9cecbf97069ef783f63d1e86ea2d020c6664d08c74205b561>)</sub>

`24` **[AerialMind: Towards Referring Multi-Object Tracking in UAV Scenarios](<https://ojs.aaai.org/index.php/AAAI/article/view/37270>)**<br>
<sub>Chenglizhao Chen et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.21053>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>2 papers · 1 repository</sub>

`01` **[MedTrace: Step-Verifiable Data and Reinforcement Learning for Medical Image Reasoning](<https://arxiv.org/abs/2612.36561>)**<br>
<sub>Yifan Lu et al. · arXiv 2612.36561 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.36561>)</sub>

`21` **[Advancing WordArt-Oriented Scene Text Recognition: Datasets and Methods](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2573.pdf>)**<br>
<sub>Xingsong Ye et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.24484>) · [GitHub ★&nbsp;17](<https://github.com/YesianRohn/WATER>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>2 papers</sub>

`02` **[MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](<https://arxiv.org/abs/2612.35593>)**<br>
<sub>Chang Nie et al. · arXiv 2612.35593 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35593>)</sub>

`15` **[Bandera: A Cascaded Multimodal Full-Duplex System with Audio-Visual Turn-Taking](<https://arxiv.org/abs/2612.37717>)**<br>
<sub>Zeyuan Yang et al. · arXiv 2612.37717 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.37717>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>2 papers</sub>

`03` **[Mira-Action: Canonical Visual Action Maps for Robotic World Models](<https://arxiv.org/abs/2612.36781>)**<br>
<sub>Zeyuan He et al. · arXiv 2612.36781 · 2026-12-23 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.36781>)</sub>

`09` **[WAMology: What Matters in World Action Modeling](<https://arxiv.org/abs/2612.29375>)**<br>
<sub>Elie Aljalbout et al. · arXiv 2612.29375 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29375>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>2 papers · 1 repository</sub>

`17` **[Advancing Analytic Class-Incremental Learning through Vision-Language Calibration](<https://proceedings.mlr.press/v306/zhao26ca.html>)**<br>
<sub>Binyu Zhao et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.13670>) · [GitHub ★&nbsp;10](<https://github.com/byzhaoAI/VILA>)</sub>

`22` **[Adversarial Attacks Already Tell the Answer: Directional Bias-Guided Test-time Defense for Vision-Language Models](<https://openreview.net/pdf?id=UqC2oFRRyc>)**<br>
<sub>Liangsheng Liu et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.06186>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`18` **[Advancing Multimodal Teacher Sentiment Analysis: The Large-Scale T-MED Dataset &amp; the Effective AAM-TSA Model](<https://ojs.aaai.org/index.php/AAAI/article/view/37157>)**<br>
<sub>Zhiyi Duan et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.20548>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
