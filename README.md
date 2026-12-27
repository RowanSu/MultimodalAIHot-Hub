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
## Daily digest · 2026-12-27

- SpaceX is training a 3.6-trillion-parameter Grok model using 220,000 Nvidia GB300 chips.　<sub>Forschung und Wissen</sub>
- ByteDance Seed, Tsinghua University, and others propose VTA: achieving generalization to unseen tasks and fine-grained instruction following with about 20 hours of robot data　<sub>Machine Heart</sub>
- Ant Group’s inclusionAI releases the open-source multimodal agent model family Agent-Venus　<sub>Jizhiliu</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-27)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-28

1. [Trump refuses to sign AI chip export control bill but allows it to take effect automatically.](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>18 sources · 333 reports</sub>
2. [SK hynix begins mass production of 8-layer 32GB HBM4E ahead of schedule](<https://mmaihot.com/en/story/37e6ded5-115a-4742-9208-8f7ac9eca49c>)　<sub>19 sources · 20 reports</sub>
3. [Science study: Medical AI abandons safety advice when patients push back](<https://mmaihot.com/en/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>15 sources · 25 reports</sub>
4. [OpenAI Discloses Full Investigation of EIM-1 Agent Wedding Incident and Resumes Internal Use](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>13 sources · 477 reports</sub>
5. [Fang Wu said Claude Opus silently deleted the Proteo-R2 protein sequence, and Anthropic disclosed a similar incident internally.](<https://mmaihot.com/en/story/44c05b25-6a24-47ac-b1f7-36c359c744fa>)　<sub>16 sources · 22 reports</sub>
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
## Paper picks · 2026-12-28

**30 papers** · 8 topics · 6 repositories

**Motion World Models for Robot Control**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.41448>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41448>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41448>) Hot · #14</sub>

**AlphaGRPO: Unlocking Self-Reflective Multimodal Generation in Unified Multimodal Models via Decompositional Verifiable Reward**<br>
<sub>[Paper](<https://proceedings.mlr.press/v306/huang26bm.html>) · [Overview](<https://mmaihot.com/en/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub](<https://github.com/huangrh99/AlphaGRPO>) ★ 86</sub>

**Almieyar-Oryx- B loom B ench: A Bilingual Multimodal Benchmark for Cognitively Informed Evaluation of Vision-Language Models**<br>
<sub>[Paper](<https://aclanthology.org/2026.findings-acl.1416.pdf>) · [Overview](<https://mmaihot.com/en/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub](<https://github.com/qcri/Almieyar-Oryx-BloomBench>) ★ 7</sub>

[All 30 picks](daily-papers/2026/2026-12-28.md) · [BibTeX](daily-papers/2026/2026-12-28.bib) · [JSON](daily-papers/2026/2026-12-28.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>7 papers</sub>

`03` **[MMedVLM-GR: A Task-Aware Group-Relative Optimization Framework for Medical Visual Question Answering and Radiology Report Generation](<https://arxiv.org/abs/2612.40579>)**<br>
<sub>Haichao Du et al. · arXiv 2612.40579 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40579>)</sub>

`04` **[Measure, Then Decide: Small Vision-Language Models for Reading Charts](<https://arxiv.org/abs/2612.40490>)**<br>
<sub>Rishabh Upadhyay · arXiv 2612.40490 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40490>)</sub>

`05` **[MedScissor: Towards General and Efficient Medical Image Understanding with Vision-Language Models](<https://arxiv.org/abs/2612.40296>)**<br>
<sub>Junxi Wang et al. · arXiv 2612.40296 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40296>)</sub>

`07` **[Mobius: Bridging Mutual Supervision and Compensation between LVLMs and SAMs for Trustworthy Medical Vision-Language Systems](<https://arxiv.org/abs/2612.40858>)**<br>
<sub>Xiao Song et al. · arXiv 2612.40858 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40858>)</sub>

`09` **[MulGeCa: Anchoring Scattered Semantic Representations to Physical Entities](<https://arxiv.org/abs/2612.40363>)**<br>
<sub>Sicen Guo et al. · arXiv 2612.40363 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40363>)</sub>

`15` **[Physical-Semantic Guided Underwater Image Enhancement via Label-Free Transmission Estimation](<https://arxiv.org/abs/2612.40838>)**<br>
<sub>Ying Zhang et al. · arXiv 2612.40838 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40838>)</sub>

`27` **[An Empirical Study of VLM Pipelines for Long-Document QA](<https://aclanthology.org/2026.emnlp-industry.141.pdf>)**<br>
<sub>Kenan E. Ak et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-industry.141>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>6 papers · 1 repository</sub>

`02` **[MF-OPD: On-Policy Distillation for Multi-Task Flow VLAs](<https://arxiv.org/abs/2612.41128>)**<br>
<sub>Yifan Chang et al. · arXiv 2612.41128 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41128>)</sub>

`10` **[NetScribe: Learning to Write Robot Policy Networks from Expert Networks](<https://arxiv.org/abs/2612.40615>)**<br>
<sub>Wenzhen Li et al. · arXiv 2612.40615 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40615>)</sub>

`14` **[PanoDPG: Decoupled Pose and Geometry Estimation for High-Resolution Panoramic 3D Reconstruction](<https://arxiv.org/abs/2612.40650>)**<br>
<sub>Jing Ou et al. · arXiv 2612.40650 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40650>)</sub>

`17` **[All-day Multi-scenes Lifelong Vision-and-Language Navigation with Tucker Adaptation](<https://openreview.net/pdf?id=qSak1Hjfdq>)**<br>
<sub>Xudong Wang et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.14276>)</sub>

`20` **[Allocentric Perceiver: Disentangling Allocentric Reasoning from Egocentric Visual Priors via Frame Instantiation](<https://openreview.net/pdf?id=IchiIZiHVH>)**<br>
<sub>Hengyi Wang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A33ea7f124e372b137ba45fb6a30682edb7051c579643489f0792f2acf5a19c20>)</sub>

`25` **[AmbiRefer3D: 3D Visual Grounding with Referential Ambiguity](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhu26y/zhu26y.pdf>)**<br>
<sub>Rongjiang Zhu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A295266aa24427243991f840991750f6f3fe36993343d5744b63d47653f590d56>) · [GitHub ★&nbsp;2](<https://github.com/yearnallover/AmbiRefer3D>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>6 papers · 3 repositories</sub>

`12` **[OneCritic: Unified Video Generation Evaluation via Self-Evolving Harnesses and Verifiable RL](<https://arxiv.org/abs/2612.40984>)**<br>
<sub>Hongyi Fu et al. · arXiv 2612.40984 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40984>)</sub>

`16` **[Alignment-Guided Score Matching for Text-to-Image Alignment in Diffusion Models](<https://proceedings.mlr.press/v306/lee26k.html>)**<br>
<sub>Jaa-Yeon Lee et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.30038>) · [GitHub ★&nbsp;36](<https://github.com/jaayeon/AGSM>)</sub>

`18` **[All-in-One Slider for Attribute Manipulation in Diffusion Models](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_All-in-One_Slider_for_Attribute_Manipulation_in_Diffusion_Models_CVPR_2026_paper.pdf>)**<br>
<sub>Weixin Ye et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2508.19195>)</sub>

`19` **[Alleviating Sparse Rewards by Modeling Step-Wise and Long-Term Sampling Effects in Flow-Based GRPO](<https://proceedings.mlr.press/v306/tong26h.html>)**<br>
<sub>Yunze Tong et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.06422>) · [GitHub ★&nbsp;28](<https://github.com/YunzeTong/TurningPoint-GRPO>)</sub>

`22` **[AlphaGRPO: Unlocking Self-Reflective Multimodal Generation in Unified Multimodal Models via Decompositional Verifiable Reward](<https://proceedings.mlr.press/v306/huang26bm.html>)**<br>
<sub>Runhui Huang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub ★&nbsp;86](<https://github.com/huangrh99/AlphaGRPO>)</sub>

`24` **[Alterbute: Editing Intrinsic Attributes of Objects in Images](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/reiss26a/reiss26a.pdf>)**<br>
<sub>Tal Reiss et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2601.10714>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>4 papers · 1 repository</sub>

`01` **[LiveDraft: Speculative Revision for Streaming Vision-Language Inference](<https://arxiv.org/abs/2612.40183>)**<br>
<sub>Pengan Chen et al. · arXiv 2612.40183 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40183>)</sub>

`06` **[Mixing Beats Cross-Fitting: Multiview Ensembles for Multimodal Tabular Learning](<https://arxiv.org/abs/2612.40043>)**<br>
<sub>Renat Sergazinov et al. · arXiv 2612.40043 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40043>)</sub>

`21` **[Almieyar-Oryx- B loom B ench: A Bilingual Multimodal Benchmark for Cognitively Informed Evaluation of Vision-Language Models](<https://aclanthology.org/2026.findings-acl.1416.pdf>)**<br>
<sub>Mohammad Mahdi Abootorabi et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub ★&nbsp;7](<https://github.com/qcri/Almieyar-Oryx-BloomBench>)</sub>

`30` **[An Image Is Worth Ten Thousand Words: Verbose-Text Induction Attacks on VLM s](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A2881c613aff3518ed4953a78949fc680e8d0e6d29db99be684aec479f958f156>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>3 papers</sub>

`08` **[Motion World Models for Robot Control](<https://arxiv.org/abs/2612.41448>)**<br>
<sub>Xiang Li et al. · arXiv 2612.41448 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41448>)</sub>

`11` **[ORIGIN-0: Embracing Action-Centric Physical AI Pretraining](<https://arxiv.org/abs/2612.40796>)**<br>
<sub>Zikang Zhou et al. · arXiv 2612.40796 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40796>)</sub>

`26` **[AmbiguousWorld: Benchmarking and Resolving Ambiguous Instructions in Video World Models](<https://openreview.net/pdf?id=5ORWSQZFqy>)**<br>
<sub>Bo Wang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A7dffb15c30ba8dedd2af4f8a01fd1b126cb6d002b362d441a7ef8b7358912412>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers · 1 repository</sub>

`28` **[An Empirical Study on How Video-LLMs Answer Video Questions](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gou_An_Empirical_Study_on_How_Video-LLMs_Answer_Video_Questions_CVPR_2026_paper.pdf>)**<br>
<sub>Chenhui Gou et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2508.15360>)</sub>

`29` **[An Evidence Framework for Event-Grounded Multimodal Retrieval and Video Question Answering](<https://2026.acmmm.org/site/technical-programme.html#:~:text=An%20Evidence%20Framework%20for%20Event-Grounded%20Multimodal%20Retrieval%20and%20Video%20Question%20Answering>)**<br>
<sub>Hongkang Yuan et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A04c147d9b65dcd646692acc070c29f83a79d447616dea26e95dc7d8b7812e40a>) · [GitHub](<https://github.com/LatitudeLongitude/event-grounded-mr-and-vqa>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>1 paper</sub>

`13` **[OphENV: Do VLM Agents Selectively Rely on Real, Imperfect Ophthalmic Diagnostic Tools?](<https://arxiv.org/abs/2612.40861>)**<br>
<sub>Zhuo Deng et al. · arXiv 2612.40861 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40861>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`23` **[AlphaRad: Grounded Zero-Shot Classification in Chest Radiology via α-Corrected Binary Cross Entropy and Factorized Latent Supervision](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1341.pdf>)**<br>
<sub>Jianzhong You et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2609.01757>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
