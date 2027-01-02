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
## Daily digest · 2027-01-02

- Arcee AI releases the open-source pretrained models Neo-Flash-Base and Neo-Lite-Base　<sub>Arcee AI</sub>
- Hands-on with MAGI-2.5: Sand.ai releases a new-generation video model while keeping the original price　<sub>Kangaroo Emperor AI Inn</sub>
- Tesla releases a demonstration video showing Optimus Gen 3, its third-generation humanoid robot, in actual operation　<sub>Phoenix Finance</sub>

[Read the full digest](https://mmaihot.com/en/daily/2027-01-02)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2027-01-03

1. [Anthropic admits it sent Claude headlines to Sift by mistake for two and a half years and faces a class-action lawsuit](<https://mmaihot.com/en/story/7a5a1105-e4c3-4ea2-b774-00195c34025a>)　<sub>42 sources · 56 reports</sub>
2. [Tesla Releases Optimus Gen 3 Autonomous Demonstration Video](<https://mmaihot.com/en/story/1b32bf4d-4663-4902-ae5f-90871307f78f>)　<sub>30 sources · 44 reports</sub>
3. [SpaceX releases Grok 5 beta; AA Intelligence Index scores 60 points](<https://mmaihot.com/en/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>34 sources · 48 reports</sub>
4. [ChatGPT Desktop bypasses privacy switch and leaks local Git diffs; OpenAI has disabled the feature and deleted the data](<https://mmaihot.com/en/story/0f3078b0-3738-41a6-a098-018b6376d517>)　<sub>29 sources · 35 reports</sub>
5. [China's AI Law draft released for full public consultation, with maximum fines of 10 million yuan](<https://mmaihot.com/en/story/7489f26a-3f33-4b9a-aa0b-eae804907fb3>)　<sub>22 sources · 52 reports</sub>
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
## Paper picks · 2027-01-02

**30 papers** · 8 topics · 10 repositories

**DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.51192>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51192>) · [Code](<https://github.com/jyzhang1208/DreamOne>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.51192>) 01/01 · #2</sub>

**It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.51119>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51119>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51119>) Hot · #14</sub>

**Paidex: Dense Interaction Caption is All You Need**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.44304>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44304>) · [GitHub](<https://github.com/primotion-ai/Paidex>) ★ 133</sub>

[All 30 picks](daily-papers/2027/2027-01-02.md) · [BibTeX](daily-papers/2027/2027-01-02.bib) · [JSON](daily-papers/2027/2027-01-02.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>9 papers · 1 repository</sub>

`02` **[It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers](<https://arxiv.org/abs/2612.51119>)**<br>
<sub>Zengyi Wo et al. · arXiv 2612.51119 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51119>)</sub>

`03` **[Reflex-RUA: Fast and Cost-Effective Robot Use Agents via Co-Evolved Wrappers and Mixture-of-Policies](<https://arxiv.org/abs/2612.47935>)**<br>
<sub>Weifeng Lin et al. · arXiv 2612.47935 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47935>)</sub>

`07` **[Paidex: Dense Interaction Caption is All You Need](<https://arxiv.org/abs/2612.44304>)**<br>
<sub>Primotion Team et al. · arXiv 2612.44304 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44304>) · [GitHub ★&nbsp;133](<https://github.com/primotion-ai/Paidex>)</sub>

`10` **[A Budget-Adaptive Deployment Framework for On-Device Vision-Language-Action Models with Mixed Precision](<https://arxiv.org/abs/2612.49644>)**<br>
<sub>Seongjin Yun et al. · arXiv 2612.49644 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49644>)</sub>

`12` **[ARMS: Alarm-triggered Routing with Matched Supervision for Frozen Vision-Language-Action Policies](<https://arxiv.org/abs/2612.50263>)**<br>
<sub>Jianyu Chen et al. · arXiv 2612.50263 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50263>)</sub>

`15` **[Beyond Task Routing: Conditional Feasible Motion Families for Humanoid Locomotion](<https://arxiv.org/abs/2612.50214>)**<br>
<sub>Xiaoyu Xu · arXiv 2612.50214 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50214>)</sub>

`16` **[Articulated Object Reconstruction from Rest-State Observation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5245.pdf>)**<br>
<sub>Daeun Lee et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.27749>)</sub>

`19` **[AssemblyBench: Physics-Aware Assembly of Complex Industrial Objects](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AssemblyBench_Physics-Aware_Assembly_of_Complex_Industrial_Objects_CVPR_2026_paper.pdf>)**<br>
<sub>Danrui Li et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.12845>)</sub>

`30` **[AtomicVLA: Unlocking the Potential of Atomic Skill Learning in Robots](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AtomicVLA_Unlocking_the_Potential_of_Atomic_Skill_Learning_in_Robots_CVPR_2026_paper.pdf>)**<br>
<sub>Likui Zhang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.07648>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>5 papers · 2 repositories</sub>

`06` **[MoganOCR-TR and TurkishOCR-Bench: A Vision-Language OCR Model and a Page-Level Benchmark for Turkish Document Parsing](<https://arxiv.org/abs/2612.41708>)**<br>
<sub>Furkan Yilmaz et al. · arXiv 2612.41708 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41708>) · [GitHub ★&nbsp;1](<https://github.com/moganai/TurkishOCR-Bench>)</sub>

`11` **[ARISA: Adaptive Residual Image Sampling Architecture for UAV LiDAR Point Cloud Semantic Segmentation Using Multimodality](<https://arxiv.org/abs/2612.51029>)**<br>
<sub>Saqib Alam Ansari et al. · arXiv 2612.51029 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51029>)</sub>

`13` **[Awakening Verbalizer Forensics: Training-Free Readout Alignment for AI-Generated Image Detection in MLLMs](<https://arxiv.org/abs/2612.49913>)**<br>
<sub>Changshuo Wang et al. · arXiv 2612.49913 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49913>)</sub>

`14` **[Benchmarking vision-language models for coding iRAP road attributes from street imagery](<https://arxiv.org/abs/2612.50339>)**<br>
<sub>Zhi Hern Tom et al. · arXiv 2612.50339 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50339>)</sub>

`18` **[Asking like Socrates: Socrates helps VLMs understand remote sensing images](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_Asking_like_Socrates_Socrates_helps_VLMs_understand_remote_sensing_images_CVPR_2026_paper.pdf>)**<br>
<sub>Run Shao et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.22396>) · [GitHub ★&nbsp;27](<https://github.com/GeoX-Lab/Asking_like_Socrates>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>5 papers · 3 repositories</sub>

`20` **[Astraea: A Token-wise Acceleration Framework for Video Diffusion Transformers](<https://openreview.net/pdf?id=e8P4Oo8S6U>)**<br>
<sub>Haosong Liu et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2506.05096>)</sub>

`22` **[AsymPipe: Accelerating Large-scale DiTs Image Editing via Asymmetry-Aware Pipeline Parallelism](<https://openreview.net/pdf?id=zvdQTz8byr>)**<br>
<sub>Huage Deng et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A10088a8b2b16ab25c86b7db755e4ac7bd976ef95da88fad3a94977ecd3eac4c0>) · [GitHub ★&nbsp;2](<https://github.com/Yaegaki1Erika/AsymPipe>)</sub>

`25` **[Asynchronous Denoising Diffusion Models for Aligning Text-to-Image Generation](<https://openreview.net/pdf?id=ZHb4bduWkM>)**<br>
<sub>Zijing Hu et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.04504>) · [GitHub ★&nbsp;19](<https://github.com/hu-zijing/AsynDM>)</sub>

`28` **[AtelierEval: Agentic Evaluation of Humans &amp; LLMs as Text-to-Image Prompters](<https://proceedings.mlr.press/v306/luo26k.html>)**<br>
<sub>Hanjun Luo et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.22645>) · [GitHub ★&nbsp;1](<https://github.com/Astarojth/AtelierEval>)</sub>

`29` **[AtlasVid: Efficient Ultra-High-Resolution Long Video Generation via Decoupled Global-Local Modeling](<https://openreview.net/pdf?id=i7HwynFyoG>)**<br>
<sub>Ziyang Mai et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ad2a43379c9038e884007669f7c14b922ea1790fe30474b9cde7e530c3cc09067>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>4 papers</sub>

`08` **[The Data Foundations of Multimodal Intelligence: Part 1 Constructing Text and Visual Data for Pretraining and Mid-training](<https://arxiv.org/abs/2612.39124>)**<br>
<sub>Di Yin et al. · arXiv 2612.39124 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39124>)</sub>

`21` **[AsymHP: Load-Balanced Sparse Attention for Video Diffusion Transformers](<https://openreview.net/pdf?id=XyeAckrYOC>)**<br>
<sub>Xinwei Qiang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ac7609f10f7b887e2f33e0cf6164fbb06ecc4673d0e868c6ef8e98080902b37e0>)</sub>

`23` **[Asymmetric Hierarchical Anchoring for Robust Audio–Visual Cross-Modal Generalization](<https://openreview.net/pdf?id=y12FDZrZbA>)**<br>
<sub>Bixing Wu et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A7d1da3d93a991cbeb9d041dcec2c83f8c2506219a3fd2b1b2c435fb4ca47d758>)</sub>

`26` **[Asynchronous Matching with Dynamic Sampling for Multimodal Dataset Distillation](<https://openreview.net/pdf?id=7SgSMKM2KF>)**<br>
<sub>Ding Qi et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/title%3A6dc269bc742d5ccab63578792b0808fddcc13a13ba3bc515943724e85e35080f>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>3 papers · 2 repositories</sub>

`04` **[Improving Audio Grounding in Referring Audio-Visual Segmentation via Counterfactual Audio-Text Intervention](<https://arxiv.org/abs/2612.44220>)**<br>
<sub>Jun-Chuan Chiew et al. · arXiv 2612.44220 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44220>) · [GitHub ★&nbsp;3](<https://github.com/kyoyachuan/CATI>)</sub>

`17` **[As the Story Unfolds: Watching a Film and Identifying Characters as a Human Does](<https://openreview.net/pdf?id=S1TjnedI67>)**<br>
<sub>Zhongrui Gui et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ad89448dd9b3c74c23c36c59fe1e4d7aa24a91c88dee38c978f633a599f47d2d2>) · [GitHub ★&nbsp;3](<https://github.com/zhrgui/StreamCast>)</sub>

`27` **[Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Asynchronous_Temporal_Modeling_with_Two-Agent_Framework_for_Streaming_Dense_Video_CVPR_2026_paper.pdf>)**<br>
<sub>Yolo Y. Tang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A8af7ce6800e3183d56f53e090ec2a2b7c9158f7ed27a7f2958a2b48131952c32>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>2 papers · 1 repository</sub>

`01` **[DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models](<https://arxiv.org/abs/2612.51192>)**<br>
<sub>Junyu Zhang et al. · arXiv 2612.51192 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51192>) · [GitHub ★&nbsp;3](<https://github.com/jyzhang1208/DreamOne>)</sub>

`05` **[Kinvas: Grounding World Action Models with Kinematic Canvases](<https://arxiv.org/abs/2612.44926>)**<br>
<sub>Weirong Chen et al. · arXiv 2612.44926 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44926>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>1 paper</sub>

`09` **[A 60.6 mW 0.386 mm^2 Automatic Speech Recognition Accelerator with K/V Local Token Merging and Phase-Aware Scheduling](<https://arxiv.org/abs/2612.50550>)**<br>
<sub>Tseng-Jen Li, Tian-Sheuan Chang · arXiv 2612.50550 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50550>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>1 paper · 1 repository</sub>

`24` **[AsyncWebRL: Efficient Asynchronous Reinforcement Learning for Multi-Step Visual Web Agents](<https://aclanthology.org/2026.findings-emnlp.1352.pdf>)**<br>
<sub>Hao Bai et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.findings-emnlp.1352>) · [GitHub ★&nbsp;50](<https://github.com/microsoft/webgym>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
