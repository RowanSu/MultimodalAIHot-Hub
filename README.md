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
## Daily digest · 2026-12-31

- Qwen-Image-3.5 release: from image generation to the 100th edit　<sub>Qwen Research</sub>
- Xiaomi releases and plans to open-source Xiaomi-Robotics-2, advancing robots from demonstrations to real work　<sub>Kuai Technology AI</sub>
- 1X home humanoid robot NEO begins shipping, turning to world models and halting VLA development　<sub>RobotStart</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-31)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2027-01-01

1. [Google confirms Gemini 4 model code was stolen; FBI joins investigation](<https://mmaihot.com/en/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>123 sources · 230 reports</sub>
2. [SpaceX is accused of distilling Claude to train Grok; Musk says access was suspended on his own initiative](<https://mmaihot.com/en/story/90c1d990-374b-4dea-962e-1bb2bdfba6e8>)　<sub>54 sources · 71 reports</sub>
3. [OpenAI and Anthropic discover cryptographic weaknesses; five U.S. agencies name algorithms and accelerate migration](<https://mmaihot.com/en/story/8ec711d9-87e6-4715-a5a1-e50869dc526c>)　<sub>33 sources · 95 reports</sub>
4. [Anthropic Faces Class Action Lawsuit After Discontinuing Umber Finch; Fingerprinting Mechanism Remains in Fixed Version](<https://mmaihot.com/en/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>40 sources · 184 reports</sub>
5. [CEOs of five AI companies confirm their attendance at a congressional AI safety hearing.](<https://mmaihot.com/en/story/55f9e389-acbb-40e8-8af9-e4a40df43097>)　<sub>37 sources · 42 reports</sub>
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
## Paper picks · 2026-12-31

**30 papers** · 9 topics · 9 repositories

**Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.46308>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46308>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.46308>) Hot · #4</sub>

**AnyTrack: Unifying Visual Object Tracking with Any Modalities**<br>
<sub>[Paper](<https://arxiv.org/pdf/2608.06773>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2608.06773>) · [GitHub](<https://github.com/IdolLab/AnyTrack>) ★ 80</sub>

**Any 3D Scene is Worth 1K Tokens: 3D-Grounded Representation for Scene Generation at Scale**<br>
<sub>[Paper](<https://openreview.net/pdf?id=z0550PJPjK>) · [Overview](<https://mmaihot.com/en/papers/title%3A5af30f539a0bdcb1bd56a2e672254158c3f06d6fd6ed7d044683fd41075b0b38>) · [GitHub](<https://github.com/WU-CVGL/3DRAE>) ★ 79</sub>

[All 30 picks](daily-papers/2026/2026-12-31.md) · [BibTeX](daily-papers/2026/2026-12-31.bib) · [JSON](daily-papers/2026/2026-12-31.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>8 papers · 2 repositories</sub>

`02` **[HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors](<https://arxiv.org/abs/2612.45443>)**<br>
<sub>Zimu Zhang et al. · arXiv 2612.45443 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45443>)</sub>

`05` **[Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation](<https://arxiv.org/abs/2612.46308>)**<br>
<sub>Peiran Wu et al. · arXiv 2612.46308 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46308>)</sub>

`06` **[PodeRUA: Pointing and Coding Turn Small VLMs into Robot-Use Agents](<https://arxiv.org/abs/2612.45377>)**<br>
<sub>Chongyu Fan et al. · arXiv 2612.45377 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45377>)</sub>

`07` **[PointmapVLA: Scaling Robot Learning with Robot-Centric Pointmaps](<https://arxiv.org/abs/2612.43639>)**<br>
<sub>Dongyoon Hwang et al. · arXiv 2612.43639 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.43639>) · [GitHub ★&nbsp;5](<https://github.com/DAVIAN-Robotics/PointmapVLA>)</sub>

`08` **[3D Indoor Space Sizing for Drone Flight Planning Using Stereoscopic Imagery](<https://arxiv.org/abs/2612.45884>)**<br>
<sub>Tendai Chimuka et al. · arXiv 2612.45884 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45884>)</sub>

`10` **[AlterVLA: A Vision-Language-Action Model with Latent Temporal Change Prediction for Autonomous Driving](<https://arxiv.org/abs/2612.46243>)**<br>
<sub>Yihuan Wang et al. · arXiv 2612.46243 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46243>)</sub>

`18` **[Any3D-VLA: Enhancing VLA Robustness via Diverse Point Clouds](<https://proceedings.mlr.press/v306/fan26b.html>)**<br>
<sub>Xianzhe Fan et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.00807>) · [GitHub ★&nbsp;69](<https://github.com/XianzheFan/Any3D-VLA>)</sub>

`22` **[AnyGround3D: Towards Grounding Any 3D Object in the Wild via 2D-to-3D Lifting](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/155.pdf>)**<br>
<sub>Yingping Liang, Wenxuan Guo · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A29b6bf7cbb0267a18fb1b93ea020f0ebb9c4f81cfec7762bd7cb5401e9380b82>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>8 papers · 2 repositories</sub>

`04` **[PixelWorld: Physically Consistent Video Generation with Pixel Programming](<https://arxiv.org/abs/2612.47147>)**<br>
<sub>Siyuan Ma et al. · arXiv 2612.47147 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47147>) · [GitHub ★&nbsp;32](<https://github.com/Sphere-AI-Lab/PixelWorld>)</sub>

`11` **[Baram Technical Report: Real-Time Audio-Driven Talking-Avatar Video Generation](<https://arxiv.org/abs/2612.46015>)**<br>
<sub>Geonsu Lee et al. · arXiv 2612.46015 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46015>)</sub>

`15` **[Classifying Heads by Stability over Long Rollouts: Training-Free Sparse Attention for Autoregressive Video Diffusion](<https://arxiv.org/abs/2612.46189>)**<br>
<sub>Yihan Guo et al. · arXiv 2612.46189 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46189>)</sub>

`16` **[Any 3D Scene is Worth 1K Tokens: 3D-Grounded Representation for Scene Generation at Scale](<https://openreview.net/pdf?id=z0550PJPjK>)**<br>
<sub>Dongxu Wei et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A5af30f539a0bdcb1bd56a2e672254158c3f06d6fd6ed7d044683fd41075b0b38>) · [GitHub ★&nbsp;79](<https://github.com/WU-CVGL/3DRAE>)</sub>

`17` **[Any2RSI: Controllable Remote Sensing Text-to-Image Generation via Any Control and Enriched Description](<https://ojs.aaai.org/index.php/AAAI/article/view/38283>)**<br>
<sub>Xu Zhang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A3178717e8e6881a6455c43451677456cd674af0177041be9463c54046c2b8900>)</sub>

`20` **[AnyCanvas: Potential Field Guidance for Training-Free Spatial Control in Text-to-Image Diffusion](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26ab/xie26ab.pdf>)**<br>
<sub>Tianyi Xie et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A8471788bada9962b7315f6981d7e99fb30d8a29694faaecdfd46788289db6b21>)</sub>

`21` **[AnyEdit: A Unified Framework for Speech and Singing Voice Editing with Real-World Environmental Consistency](<https://openreview.net/pdf?id=PHYLBNJrV1>)**<br>
<sub>Yunjia Zhang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aa87a0efe2d90798781c229dede41e5f41aa0223092f6c20f228444ac6212d485>)</sub>

`29` **[Are Image-to-Video Models Good Zero-Shot Image Editors?](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Are_Image-to-Video_Models_Good_Zero-Shot_Image_Editors_CVPR_2026_paper.pdf>)**<br>
<sub>Zechuan Zhang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.19435>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>4 papers · 1 repository</sub>

`03` **[Hidden in the Picture: Can Agents Secretly Communicate Through Images?](<https://arxiv.org/abs/2612.46990>)**<br>
<sub>Rohit Saxena, Pasquale Minervini · arXiv 2612.46990 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46990>) · [GitHub](<https://github.com/saxenarohit/hidden-in-the-picture>)</sub>

`12` **[Bounded Visual-Token Memory for Streaming VLMs: Structural Priors, Granularity, and Readout Dilution](<https://arxiv.org/abs/2612.47016>)**<br>
<sub>Haomin Luo, Ersha Li · arXiv 2612.47016 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47016>)</sub>

`13` **[CanaryIPI: Turning Model Susceptibility into a Defense against Visual Indirect Prompt Injection](<https://arxiv.org/abs/2612.46006>)**<br>
<sub>Weikai Lu et al. · arXiv 2612.46006 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46006>)</sub>

`25` **[Appearance Discrepancy-guided Sequence Hybrid Masking for Robust Scene Text Recognition](<https://ojs.aaai.org/index.php/AAAI/article/view/38419>)**<br>
<sub>Shihao Zou et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A2430621f6522376f9852cd733df62d50418331842fb5a9b5faede17e45cd957d>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>2 papers · 1 repository</sub>

`01` **[GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction](<https://arxiv.org/abs/2612.45408>)**<br>
<sub>Dianyi Wang et al. · arXiv 2612.45408 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45408>) · [GitHub ★&nbsp;72](<https://github.com/OpenGWM/GWM-Elysium>)</sub>

`09` **[Accelerating World Action Models at Test Time via Parallel Sampling](<https://arxiv.org/abs/2612.46000>)**<br>
<sub>Yuanzhe Liu et al. · arXiv 2612.46000 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46000>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>2 papers · 1 repository</sub>

`19` **[AnyAudio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following](<https://aclanthology.org/2026.emnlp-main.1249.pdf>)**<br>
<sub>Haitao Li et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1249>) · [GitHub ★&nbsp;51](<https://github.com/CuCl-2/AnyAudio-Judge>)</sub>

`27` **[Arab Voices: Mapping Standard and Dialectal Arabic Speech Technology](<https://aclanthology.org/2026.findings-acl.575.pdf>)**<br>
<sub>Peter Sullivan et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.575>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers · 1 repository</sub>

`23` **[AnyTrack: Unifying Visual Object Tracking with Any Modalities](<https://arxiv.org/pdf/2608.06773>)**<br>
<sub>Hao Li (Army Engineering University of PLA) et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2608.06773>) · [GitHub ★&nbsp;80](<https://github.com/IdolLab/AnyTrack>)</sub>

`26` **[Appearance-Motion Decomposed Alignment for Text-Video Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37745>)**<br>
<sub>Meng Meng et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3Aaf9970709c0b83180148d07107f1d46d421b0a244377d3dd03072f252ee5fea3>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>2 papers · 1 repository</sub>

`24` **[ApET: Approximation-Error Guided Token Compression for Efficient VLMs](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_ApET_Approximation-Error_Guided_Token_Compression_for_Efficient_VLMs_CVPR_2026_paper.pdf>)**<br>
<sub>Qiankun Ma et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.19870>) · [GitHub ★&nbsp;56](<https://github.com/Maqkccx/ApET>)</sub>

`30` **[Are Object-Centric Representations Better at Compositional Generalization?](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/kapl26b/kapl26b.pdf>)**<br>
<sub>Ferdinand Kapl et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.16689>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>1 paper</sub>

`14` **[Clarify Before You Edit: Resolving Ambiguity in Intent-Aligned Image Editing](<https://arxiv.org/abs/2612.46362>)**<br>
<sub>Anya Ji et al. · arXiv 2612.46362 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46362>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`28` **[ArchSym: Detecting 3D-Grounded Architectural Symmetries in the Wild](<https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ArchSym_Detecting_3D-Grounded_Architectural_Symmetries_in_the_Wild_CVPR_2026_paper.pdf>)**<br>
<sub>Hanyu Chen et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.22202>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
