<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>A daily digest of multimodal AI news, papers and open-source releases.</strong></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong> · <a href="README.ja.md">日本語</a></p>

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
## Daily digest · 2026-12-19

- Meta releases Muse Glimmer 1.5: a multimodal coding model that can run locally on a Mac or a single consumer GPU　<sub>The New Stack AI</sub>
- 360°-JEPA: Transforming spherical projection distortion into self-supervised signals for panoramic vision.　<sub>Extreme Vision Platform</sub>
- In-Depth Analysis of the Mistral 5 Architecture and Weights: Hybrid Linear Attention, Parallel Residual Streams, and Shortcut MoE　<sub>elie</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-19)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-19

1. [Google released Gemini Helium, replacing Hydrogen as the default model.](<https://mmaihot.com/en/story/a7dc5f28-1f59-446f-834e-459fbe38321f>)　<sub>42 sources · 52 reports</sub>
2. [Anthropic releases Claude Conjectures catalog and offers up to \$100 million in verification funding](<https://mmaihot.com/en/story/8e39efbf-488c-407e-b4c0-a0609c2dbf17>)　<sub>52 sources · 75 reports</sub>
3. [Mistral and NVIDIA release Mistral 5 Nano/Flash open-weight models](<https://mmaihot.com/en/story/d4cb08d6-f0ac-4ace-92cb-7adcb2ee5eca>)　<sub>51 sources · 70 reports</sub>
4. [OpenAI discontinues the legacy voice mode migration to GPT-Live, then releases GPT-Live-1.2 with real-time video support](<https://mmaihot.com/en/story/1ca70e22-f0c1-4099-8b44-170ad6841a08>)　<sub>30 sources · 39 reports</sub>
5. [Anthropic introduces Quick Write dictation and real-time translation beta for Claude](<https://mmaihot.com/en/story/ddcbd795-3364-4a5c-b67e-32b35fbd7347>)　<sub>37 sources · 51 reports</sub>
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
## Paper picks · 2026-12-19

**30 papers** · 8 topics · 19 repositories

**WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.29238>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29238>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.29238>) 12/18 · #4 · [alphaXiv](<https://www.alphaxiv.org/abs/2612.29238>) Hot · #7 · [GitHub](<https://github.com/OpenEnvision/WorldAtlas>) ★ 166</sub>

**Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.13193>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13193>) · [GitHub](<https://github.com/robota-ai/robota>) ★ 77</sub>

**AVoCaDO: An Audiovisual Video Captioner Driven by Temporal Orchestration**<br>
<sub>[Paper](<https://openreview.net/pdf?id=vjEl1PuIDE>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.10395>) · [GitHub](<https://github.com/AVoCaDO-Captioner/AVoCaDO>) ★ 42</sub>

[All 30 picks](daily-papers/2026/2026-12-19.md) · [BibTeX](daily-papers/2026/2026-12-19.bib) · [JSON](daily-papers/2026/2026-12-19.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>8 papers · 4 repositories</sub>

`05` **[PixelPrism: Efficient High-Res Pixel Diffusion with High-Fidelity Preview](<https://arxiv.org/abs/2612.27478>)**<br>
<sub>Lehan Yang et al. · arXiv 2612.27478 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27478>) · [GitHub](<https://github.com/Hansxsourse/PixelPrism>)</sub>

`07` **[StereoGraft: Training-Free Text-To-Stereo Video Generation Via Stereo Branching](<https://arxiv.org/abs/2612.29130>)**<br>
<sub>Israel Ben David et al. · arXiv 2612.29130 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29130>) · [GitHub ★&nbsp;1](<https://github.com/IsraelBenDavid/StereoGraft>)</sub>

`08` **[Understudy: Training-Free IP Protection for Text-to-Image Generation by Reference-Based Early Audit and Escalating Repair](<https://arxiv.org/abs/2612.27258>)**<br>
<sub>Akio Hayakawa et al. · arXiv 2612.27258 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27258>) · [GitHub](<https://github.com/SonyResearch/Understudy>)</sub>

`22` **[AccelAes: Accelerating Diffusion Transformers for Training-Free Aesthetic-Enhanced Image Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6955.pdf>)**<br>
<sub>Xuanhua Yin et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.12575>) · [GitHub ★&nbsp;3](<https://github.com/xuanhuayin/AccelAes>)</sub>

`23` **[Accelerated Image Editing via Consistency-Aware Source Token Pruning](<https://openreview.net/pdf?id=mrTRzrrt4V>)**<br>
<sub>Jeongsol Kim et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A22c2f89083481a2214871444f7c5dad6b2a4ca635bc7616c00aafcb2f031bb49>)</sub>

`25` **[Accelerating Text-to-Video Generation with Calibrated Sparse Attention](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1429.pdf>)**<br>
<sub>Shai Yehezkel et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.05503>)</sub>

`27` **[AceTone: Bridging Words and Colors for Conditional Image Grading](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AceTone_Bridging_Words_and_Colors_for_Conditional_Image_Grading_CVPR_2026_paper.pdf>)**<br>
<sub>Tianren Ma et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.00530>)</sub>

`28` **[Achieving Subcategorical Erasure in Text-to-Image Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6326.pdf>)**<br>
<sub>Pranav Singh Chib, Pravendra Singh · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A2153da706678eb90f0983c0d26a9cb50e666cc5e93952655b7b69870dfaef3ec>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>5 papers · 5 repositories</sub>

`02` **[COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks](<https://arxiv.org/abs/2612.27404>)**<br>
<sub>Jin Hyeon Kim et al. · arXiv 2612.27404 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27404>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/COOK-E>)</sub>

`03` **[DirectAct: Action Experts Can Just Predict the Action Chunk without Denoising](<https://arxiv.org/abs/2612.29037>)**<br>
<sub>Yuanhao Guo et al. · arXiv 2612.29037 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29037>) · [GitHub ★&nbsp;6](<https://github.com/iPPLab/DirectAct>)</sub>

`11` **[ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree](<https://arxiv.org/abs/2612.24235>)**<br>
<sub>Mu Huang et al. · arXiv 2612.24235 · 2026-12-16 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.24235>) · [GitHub](<https://github.com/Wrioste/ARISE>)</sub>

`12` **[ActAlign: Action-Aware Representation Alignment for Generalizable Vision-Language-Action Models](<https://arxiv.org/abs/2612.21677>)**<br>
<sub>Yiyuan Yang et al. · arXiv 2612.21677 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.21677>) · [GitHub](<https://github.com/Lydia-yang/ActAlign>)</sub>

`13` **[Rethinking Exploration in Online RL with Diffusion-Based Robot Policies](<https://arxiv.org/abs/2612.17766>)**<br>
<sub>Zeeshan Khan et al. · arXiv 2612.17766 · 2026-12-14 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.17766>) · [GitHub ★&nbsp;6](<https://github.com/zeeshank95/PACE-GRPO>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>4 papers · 2 repositories</sub>

`01` **[AMoMo: The Future as a Query for World Motion Models](<https://arxiv.org/abs/2612.29449>)**<br>
<sub>Xiaoqian Liang et al. · arXiv 2612.29449 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29449>)</sub>

`06` **[RoboForcing: Streaming Action-Conditioned World Models across Embodiments](<https://arxiv.org/abs/2612.28590>)**<br>
<sub>Runjia Qian et al. · arXiv 2612.28590 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28590>) · [GitHub](<https://github.com/UNIA0735/roboforcing-code>)</sub>

`09` **[WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence](<https://arxiv.org/abs/2612.29238>)**<br>
<sub>Juanxi Tian et al. · arXiv 2612.29238 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29238>) · [GitHub ★&nbsp;166](<https://github.com/OpenEnvision/WorldAtlas>)</sub>

`10` **[Correlation Is Not Agreement: Rethinking World Models as Robot Policy Evaluators](<https://arxiv.org/abs/2612.26425>)**<br>
<sub>Qin Zhao et al. · arXiv 2612.26425 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.26425>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>3 papers · 2 repositories</sub>

`04` **[In-Context Learning as a Rehearsal of Recovery for Depth Pruning](<https://arxiv.org/abs/2612.29360>)**<br>
<sub>Geewook Kim, Sangdoo Yun · arXiv 2612.29360 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29360>) · [GitHub](<https://github.com/naver-ai/ICL4DepthPruning>)</sub>

`21` **[AccKV: Towards Efficient Audio-Video LLMs Inference via Adaptive-Focusing and Cross-Calibration KV Cache Optimization](<https://ojs.aaai.org/index.php/AAAI/article/view/37467>)**<br>
<sub>Zhonghua Jiang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.11106>)</sub>

`24` **[Accelerating Multimodal Large Language Models with Prior-Corrected Token Reduction](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2299.pdf>)**<br>
<sub>Zengjie Chen et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.24156>) · [GitHub ★&nbsp;11](<https://github.com/CodeChildCZJ/PriorTR>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>3 papers · 3 repositories</sub>

`14` **[Look Ahead, Speak Once: Latent Reasoning Distilled from Privileged Solver Plans for Long-Horizon Visual Puzzles](<https://arxiv.org/abs/2612.15943>)**<br>
<sub>Amirhossein Abaskohi et al. · arXiv 2612.15943 · 2026-12-11 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.15943>) · [GitHub ★&nbsp;2](<https://github.com/AmirAbaskohi/PLAR>)</sub>

`15` **[Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents](<https://arxiv.org/abs/2612.13193>)**<br>
<sub>Yunze Liu et al. · arXiv 2612.13193 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13193>) · [GitHub ★&nbsp;77](<https://github.com/robota-ai/robota>)</sub>

`18` **[AWM : Answerable Working Memory for Long-Document VQA Agents](<https://aclanthology.org/2026.findings-emnlp.1915.pdf>)**<br>
<sub>Dongzhuoran Zhou et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A3717d0159e0b3b8093a6905bf53fdc2e65203d2a5db6dfc8d11b77cb4fa60230>) · [GitHub](<https://github.com/DongzhuoranZhou/AWM>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>3 papers · 2 repositories</sub>

`16` **[AVTrack: Audio-Visual Tracking in Human-centric Complex Scenes](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26lr/wang26lr.pdf>)**<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.02724>)</sub>

`17` **[AVoCaDO: An Audiovisual Video Captioner Driven by Temporal Orchestration](<https://openreview.net/pdf?id=vjEl1PuIDE>)**<br>
<sub>Xinlong Chen et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.10395>) · [GitHub ★&nbsp;42](<https://github.com/AVoCaDO-Captioner/AVoCaDO>)</sub>

`26` **[Accuracy Without Grounding: Measuring the Visual Dependency Gap in Video LLM Benchmarks](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Accuracy%20Without%20Grounding%3A%20Measuring%20the%20Visual%20Dependency%20Gap%20in%20Video%20LLM%20Benchmarks>)**<br>
<sub>Jae Joong Lee · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A0c8dd3ae69265e8eef1d7117349f85612bd74de9be9e245480037d9047c46762>) · [GitHub ★&nbsp;1](<https://github.com/JaeLee18/accuracy-without-grounding>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>2 papers · 1 repository</sub>

`19` **[Abstract the Layout, Focus the Detail: A Dual-Granularity Representation Framework for Zero-Shot 3D Visual Grounding](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12553.pdf>)**<br>
<sub>Zeyuan Lin et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3Ab70727e4fde8951243587e109dec80cf51056aadb0e0337a3d8952712aaf8cc7>)</sub>

`20` **[Abstraction Induces the Brain Alignment of Language and Speech Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/cheng26l/cheng26l.pdf>)**<br>
<sub>Emily Cheng et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.04081>) · [GitHub ★&nbsp;2](<https://github.com/chengemily1/brain-id-abstract>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>2 papers</sub>

`29` **[Acoustic Interference: A New Paradigm Weaponizing Acoustic Latent Semantic for Universal Jailbreak against Large Audio Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26cf/wang26cf.pdf>)**<br>
<sub>Yanyun Wang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.18168>)</sub>

`30` **[AcousticBench: Measuring Acoustic Perception in Large Audio Language Models](<https://openreview.net/pdf?id=JstO542VtE>)**<br>
<sub>Anirudh Rahul et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A9953b1c3a76dbafbbc216cdcf4c2e55d8e24b7c58995228c4cd11dc39e8c9bbf>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
