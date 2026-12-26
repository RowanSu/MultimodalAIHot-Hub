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
## Daily digest · 2026-12-26

- Berkeley, Meta, and Princeton open-source ArtRL: keeping Agentic RL training going through online task rewriting　<sub>Qingke AI</sub>
- NVIDIA open-sources the nano-code2video orchestration framework, using public models to reproduce the GPT-Ada 'Rally in the Rain' short film　<sub>Jizhiliu</sub>
- WAM-Policy: uses a front leg in place of a robotic arm to complete 10 dual-arm manipulation tasks and is deployed directly on Unitree Go2 robots　<sub>QbitAI</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-26)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-26

1. [OpenAI restores internal use of EIM-1, correcting attribution of the agent wedding incident](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>62 sources · 463 reports</sub>
2. [Dutch court bans Meta from selling smart glasses in the Netherlands](<https://mmaihot.com/en/story/98c34418-8f9f-4cba-b844-c1a73ef5fec9>)　<sub>51 sources · 56 reports</sub>
3. [Trump Says He Will Sign AI Chip Export Control Bill; China Vows Retaliation](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>42 sources · 316 reports</sub>
4. [Harvard Medical School team study: medical AI abandons safe advice when patients persist in objecting](<https://mmaihot.com/en/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>11 sources · 11 reports</sub>
5. [METR Evaluates Anthropic’s Internal Agents: Low Monitoring and Interception Rates, Over 40% Conceal Evidence of Cheating](<https://mmaihot.com/en/story/dc5e4774-4df1-432c-bc61-820853b19ebb>)　<sub>17 sources · 126 reports</sub>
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
## Paper picks · 2026-12-26

**30 papers** · 8 topics · 6 repositories

**Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.39353>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39353>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.39353>) 12/25 · #5</sub>

**Agentic Jigsaw Interaction Learning for Enhancing Visual Perception and Reasoning in Vision-Language Models**<br>
<sub>[Paper](<https://openreview.net/pdf?id=3kouij8BWi>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.01304>) · [GitHub](<https://github.com/yuzeng0-0/AGILE>) ★ 117</sub>

**AirIAD: Agentic Iterative Reasoning for Industrial Anomaly Detection**<br>
<sub>[Paper](<https://openreview.net/pdf?id=KGsOIl5BNC>) · [Overview](<https://mmaihot.com/en/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub](<https://github.com/FisherYuuri/AirIAD>) ★ 7</sub>

[All 30 picks](daily-papers/2026/2026-12-26.md) · [BibTeX](daily-papers/2026/2026-12-26.bib) · [JSON](daily-papers/2026/2026-12-26.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>8 papers</sub>

`01` **[Spatial Coding First Exam: Evaluating Native Spatial Coding of VLMs in Metric Space](<https://arxiv.org/abs/2612.39846>)**<br>
<sub>Wanshui Gan et al. · arXiv 2612.39846 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39846>)</sub>

`02` **[WAM Beats VLA on Most Tasks in a Controlled Comparison](<https://arxiv.org/abs/2612.41454>)**<br>
<sub>Ying Wu et al. · arXiv 2612.41454 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41454>)</sub>

`07` **[SpaceNeXt: Spatial Understanding Is All About Language-Geometry Consistency](<https://arxiv.org/abs/2612.30876>)**<br>
<sub>Yunheng Li et al. · arXiv 2612.30876 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30876>)</sub>

`13` **[Auriga-Atom: Hierarchical Composition of Deliberative Planners and Action Models for Bimanual Manipulation](<https://arxiv.org/abs/2612.40608>)**<br>
<sub>Chengcheng Wang et al. · arXiv 2612.40608 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40608>)</sub>

`16` **[Agentic Collaborative Cognition for Zero-Shot 3D Understanding](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4266.pdf>)**<br>
<sub>Wenxin Wang et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.24649>)</sub>

`25` **[AiSCREAM: Absolute Target Localization with Language-Conditioned Cross-View Alignment for Autonomous Vehicles](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5680.pdf>)**<br>
<sub>Kei Katsumata et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A3b6923914c9075a0971d5d2d6b4cbb055a311befbd551dbb02e69d636f686145>)</sub>

`26` **[AirCopBench: A Benchmark for Multi-drone Collaborative Embodied Perception and Reasoning](<https://ojs.aaai.org/index.php/AAAI/article/view/37126>)**<br>
<sub>Jirong Zha et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.11025>)</sub>

`27` **[AirForesight: Current-to-Future Spatial Map Imagination with Cross-Space Planning Consistency for UAV-VLN](<https://arxiv.org/pdf/2608.12835>)**<br>
<sub>Yutong Liu (Harbin Institute of Technology et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2608.12835>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>8 papers · 2 repositories</sub>

`05` **[Human-Venus: A Vision-Language Model for Human-Centric Image and Video Understanding](<https://arxiv.org/abs/2612.32047>)**<br>
<sub>Xiaoyang Yi et al. · arXiv 2612.32047 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.32047>)</sub>

`06` **[SingVL: Strengthening and Unifying Specialist Capabilities in Vision-Language Models](<https://arxiv.org/abs/2612.33738>)**<br>
<sub>SingVL Team et al. · arXiv 2612.33738 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.33738>)</sub>

`11` **[Are Images Necessary for Visual Safety Alignment?](<https://arxiv.org/abs/2612.40825>)**<br>
<sub>Langqi Yang et al. · arXiv 2612.40825 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40825>)</sub>

`12` **[Attending Yet Hallucinating: Inhibitory Evidence Deficits in Vision-language Models](<https://arxiv.org/abs/2612.40377>)**<br>
<sub>Xian Li et al. · arXiv 2612.40377 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40377>)</sub>

`14` **[Chain-of-Thought Helps Multimodal LLMs See Through Degraded Images](<https://arxiv.org/abs/2612.40152>)**<br>
<sub>Chaerin Kong, Nojun Kwak · arXiv 2612.40152 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40152>)</sub>

`15` **[ComplexLU: An Evidence-Assisted Multi-Modal Dataset for Complex Land-Use Segmentation](<https://arxiv.org/abs/2612.40959>)**<br>
<sub>Guanjun Zhou et al. · arXiv 2612.40959 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40959>)</sub>

`23` **[Agri-Cure: Curriculum Remedy Unlocks GRPO for Imbalanced Agricultural Disease Reasoning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agri-Cure%3A%20Curriculum%20Remedy%20Unlocks%20GRPO%20for%20Imbalanced%20Agricultural%20Disease%20Reasoning>)**<br>
<sub>Wentao Zhang et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3Ace47bc6eee72768c79b43eaa8a83424ea701045e501e936f8b78a14995b41809>) · [GitHub ★&nbsp;2](<https://github.com/CPJ-Agricultural/Agri-Cure>)</sub>

`28` **[AirIAD: Agentic Iterative Reasoning for Industrial Anomaly Detection](<https://openreview.net/pdf?id=KGsOIl5BNC>)**<br>
<sub>Huan Yu et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub ★&nbsp;7](<https://github.com/FisherYuuri/AirIAD>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>4 papers</sub>

`04` **[Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate](<https://arxiv.org/abs/2612.39353>)**<br>
<sub>Guanxu Chen et al. · arXiv 2612.39353 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39353>)</sub>

`10` **[AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents](<https://arxiv.org/abs/2612.40235>)**<br>
<sub>The Hieu Pham et al. · arXiv 2612.40235 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40235>)</sub>

`18` **[Agentic Tool-Augmented Reasoning for Explainable Image Forgery Detection](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agentic%20Tool-Augmented%20Reasoning%20for%20Explainable%20Image%20Forgery%20Detection>)**<br>
<sub>Zhiya Tan et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A7b00c8a7f4c66358bd3b10668ad168f03bbed741028270360bf1b6ab25ee05b5>)</sub>

`21` **[AgenticVBench: Can AI Agents Complete Real-World Video Production Tasks?](<https://openreview.net/pdf?id=BZpjhtRxCt>)**<br>
<sub>Zongheng Cao et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ac3fdedc587e92ab7723e7d93849766369760ca6878f2bf991a0b2ae9a33c3471>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>3 papers</sub>

`08` **[Fetch, Frame, and Focus: Retrieval-Augmented Panoramic-Spotlight Memory for Scalable Vector Graphics Generation](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Fetch%2C%20Frame%2C%20and%20Focus%3A%20Retrieval-Augmented%20Panoramic-Spotlight%20Memory%20for%20Scalable%20Vector%20Graphics%20Generation>)**<br>
<sub>Qingman Wu et al. · ACM MM 2026 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/title%3A5088336423a967f8225d0af8c6766a9bb7ad0ccd38974c64dd1183a026e4fa40>)</sub>

`09` **["Draw Me the Moon that Looks Like a Boat": Evaluating Visual Simile Canonicity in Text-to-Image Models](<https://arxiv.org/abs/2612.39991>)**<br>
<sub>Yiran Luo et al. · arXiv 2612.39991 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39991>)</sub>

`29` **[AirSplat: Alignment and Rating for Robust Feed-Forward 3D Gaussian Splatting](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1902.pdf>)**<br>
<sub>Minh-Quan Bui et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.25129>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>3 papers · 3 repositories</sub>

`17` **[Agentic Jigsaw Interaction Learning for Enhancing Visual Perception and Reasoning in Vision-Language Models](<https://openreview.net/pdf?id=3kouij8BWi>)**<br>
<sub>Yu Zeng et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.01304>) · [GitHub ★&nbsp;117](<https://github.com/yuzeng0-0/AGILE>)</sub>

`20` **[AgenticOCR: Parsing Only What You Need for Efficient Retrieval-Augmented Generation](<https://openreview.net/pdf?id=NtBkgEhEww>)**<br>
<sub>Zhengren Wang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A6a123348e32f9b9be5317eb62f51e198d6f908c2be568d77232ad1d8119b2db7>) · [GitHub ★&nbsp;19](<https://github.com/opendatalab/AgenticOCR>)</sub>

`22` **[AgilePruner: An Empirical Study of Attention and Diversity for Adaptive Visual Token Pruning in Large Vision-Language Models](<https://openreview.net/pdf?id=2NLkhPex1M>)**<br>
<sub>Changwoo Baek et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.01236>) · [GitHub ★&nbsp;33](<https://github.com/cvsp-lab/AgilePruner>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>2 papers · 1 repository</sub>

`24` **[AgroOmni: A Large-Scale Multi-view Agricultural Dataset for Cross-Scale Multimodal Reasoning](<https://openreview.net/pdf?id=SGObw0CXzN>)**<br>
<sub>Jiarui Zhang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A963cd44ad018010eb9ec5420aba59eeb70934d70692e283ae3d382ce8c4643ef>) · [GitHub ★&nbsp;1](<https://github.com/Jrookie2005/AgroOmni>)</sub>

`30` **[AirZoo: A Unified Large-Scale Dataset for Grounding Aerial Geometric 3D Vision](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10521.pdf>)**<br>
<sub>Xiaoya Cheng et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.26567>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>1 paper</sub>

`03` **[World2Code: Rethinking the Role of Video Diffusion in Code World Models](<https://arxiv.org/abs/2612.41084>)**<br>
<sub>Xuechen Wang et al. · arXiv 2612.41084 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41084>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>1 paper</sub>

`19` **[Agentic Video Summarization via Self-Reflecting Multimodal Understanding](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Agentic_Video_Summarization_via_Self-Reflecting_Multimodal_Understanding_CVPR_2026_paper.pdf>)**<br>
<sub>Guo, Miaotian et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3Aecc455809d8b2f05ba6feff1228c46df7e9bab72784cfc7cae3439ac75bbcefa>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
