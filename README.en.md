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
### Top stories in the past 48 hours · 2026-12-20

1. [Google releases Gemini Helium to succeed Hydrogen as the default model](<https://mmaihot.com/en/story/a7dc5f28-1f59-446f-834e-459fbe38321f>)　<sub>58 sources · 76 reports</sub>
2. [OpenAI releases GPT-Live-1.2: Voice model adds real-time video and screen sharing](<https://mmaihot.com/en/story/1ca70e22-f0c1-4099-8b44-170ad6841a08>)　<sub>43 sources · 57 reports</sub>
3. [Anthropic's next-generation Opus blocks LLM pretraining research](<https://mmaihot.com/en/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>26 sources · 31 reports</sub>
4. [Anthropic releases Claude Conjectures catalog and offers up to \$100 million in verification funding](<https://mmaihot.com/en/story/8e39efbf-488c-407e-b4c0-a0609c2dbf17>)　<sub>44 sources · 83 reports</sub>
5. [Local-run evaluation of Mistral 5 Flash: QIA-Bench compares Chinese and American open models](<https://mmaihot.com/en/story/d4cb08d6-f0ac-4ace-92cb-7adcb2ee5eca>)　<sub>37 sources · 74 reports</sub>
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
## Paper picks · 2026-12-20

**29 papers** · 8 topics · 16 repositories

**LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.09152>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.09152>) · [Code](<https://github.com/YeyingLab/LoopHR>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.09152>) 12/18 · #42</sub>

**WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.13700>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13700>) · [GitHub](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>) ★ 541</sub>

**WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.11702>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.11702>) · [GitHub](<https://github.com/TencentARC/WorldRender>) ★ 152</sub>

[All 30 picks](daily-papers/2026/2026-12-20.md) · [BibTeX](daily-papers/2026/2026-12-20.bib) · [JSON](daily-papers/2026/2026-12-20.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>10 papers · 5 repositories</sub>

`02` **[State-Aware Adaptive Task Synthesis for Goal-Oriented Multimodal Planning](<https://arxiv.org/abs/2612.12715>)**<br>
<sub>Barry Menglong Yao et al. · arXiv 2612.12715 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.12715>)</sub>

`08` **[JEV-WAM: In-Context Learning from Human Ego Demonstrations](<https://arxiv.org/abs/2612.09104>)**<br>
<sub>Wenzhen Li et al. · arXiv 2612.09104 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.09104>) · [GitHub ★&nbsp;18](<https://github.com/primorLee/JEV-WAM>)</sub>

`10` **[ManyUp: Multi-View Any Feature Upsampling](<https://arxiv.org/abs/2612.10935>)**<br>
<sub>Hyeonseo Yu et al. · arXiv 2612.10935 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.10935>) · [GitHub ★&nbsp;29](<https://github.com/cvlab-kaist/ManyUp>)</sub>

`15` **[Residual Ordered Action Tokenization](<https://arxiv.org/abs/2612.00919>)**<br>
<sub>Kai Zhao et al. · arXiv 2612.00919 · 2026-12-02 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.00919>) · [GitHub](<https://github.com/intcomp/roat>)</sub>

`20` **[ActDistill: General Action-Guided Self-Derived Distillation for Efficient Vision-Language-Action Models](<https://arxiv.org/pdf/2511.18082>)**<br>
<sub>Wencheng Ye et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.18082>)</sub>

`22` `23` **[ActQuant: Sub-4-bit Action-Guided Quantization for Vision-Language-Action Models](<https://openreview.net/pdf?id=7qAjVpGyah>)**<br>
<sub>Arash Akbari et al. · NeurIPS 2026 · 2026-09-24 · [Overview 22](<https://mmaihot.com/en/papers/title%3A5cb9d5e200d2bbb8be87c80368c27b2dea9fba068bcabfa5a57aec8f1afd4b71>) · [Overview 23](<https://mmaihot.com/en/papers/title%3A8252201a22c1c41fbe425d28ebab2ef6760c174f9f288ac537a574bb5bffc264>) · [GitHub ★&nbsp;23](<https://github.com/arashakb/ActQuant>)</sub>

`25` **[Action-Sketcher: From Reasoning to Action via Visual Sketches for Robotic Manipulation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Action-Sketcher_From_Reasoning_to_Action_via_Visual_Sketches_for_Robotic_CVPR_2026_paper.pdf>)**<br>
<sub>Tan, Huajie et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3Af08a085732121d705667fc6c3f7f48e9f1e56f3adb2d3dd4f40f6e861f0cdd60>)</sub>

`27` **[Action-aware Dynamic Pruning for Efficient Vision-Language-Action Manipulation](<https://openreview.net/pdf?id=ea6j8k8Rnw>)**<br>
<sub>Xiaohuan Pei et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.22093>)</sub>

`28` **[ActionUNet: Improving Robustness of VLA Models with Efficient Multi-scale Fine-tuning](<https://openreview.net/pdf?id=t3p8yqEZl7>)**<br>
<sub>Di Zhu et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A2b159c7602d4e951789fa368ff08cae1163c2131949bf0c28ff7b34d0b141a05>) · [GitHub ★&nbsp;8](<https://github.com/Di-Zhu123/ActionUNet>)</sub>

`29` **[Actions as Language: Fine-Tuning VLMs into VLAs Without Catastrophic Forgetting](<https://openreview.net/pdf?id=sFO9d6XSlf>)**<br>
<sub>Asher James Hancock et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.22195>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>5 papers · 3 repositories</sub>

`01` **[Surround: Camera-Controllable 360° Video Generation from Sparse Views via Persistent 3D Conditioning](<https://arxiv.org/abs/2612.22924>)**<br>
<sub>Khiem Vuong et al. · arXiv 2612.22924 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.22924>) · [GitHub ★&nbsp;83](<https://github.com/facebookresearch/surround>)</sub>

`04` **[WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On](<https://arxiv.org/abs/2612.13700>)**<br>
<sub>Mengting Chen et al. · arXiv 2612.13700 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13700>) · [GitHub ★&nbsp;541](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>)</sub>

`09` **[LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation](<https://arxiv.org/abs/2612.09152>)**<br>
<sub>Chao Liu et al. · arXiv 2612.09152 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.09152>) · [GitHub ★&nbsp;2](<https://github.com/YeyingLab/LoopHR>)</sub>

`11` **[SuperArt: Articulated Object Decomposition with Consistent Superquadrics](<https://arxiv.org/abs/2612.10413>)**<br>
<sub>Daeun Lee et al. · arXiv 2612.10413 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.10413>)</sub>

`19` **[ActAvatar: Temporally-Aware Precise Action Control for Talking Avatars](<https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_ActAvatar_Temporally-Aware_Precise_Action_Control_for_Talking_Avatars_CVPR_2026_paper.pdf>)**<br>
<sub>Ziqiao Peng et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.19546>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>5 papers · 3 repositories</sub>

`03` **[Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation](<https://arxiv.org/abs/2612.13532>)**<br>
<sub>Moyang Liu et al. · arXiv 2612.13532 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13532>) · [GitHub ★&nbsp;53](<https://github.com/bl9cksheep/touch-in-the-loop-code>)</sub>

`12` **[WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling](<https://arxiv.org/abs/2612.11702>)**<br>
<sub>Chaofan Luo et al. · arXiv 2612.11702 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.11702>) · [GitHub ★&nbsp;152](<https://github.com/TencentARC/WorldRender>)</sub>

`13` **[\$Φ\$-WAM: A Latent World Action Model Conditioned on Control-Relevant Transitions for Vision-Language Manipulation](<https://arxiv.org/abs/2612.06836>)**<br>
<sub>Shuaiyang Xie et al. · arXiv 2612.06836 · 2026-12-07 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.06836>) · [GitHub ★&nbsp;1](<https://github.com/xieshuaiyang02/Phi-WAM>)</sub>

`21` **[ActO: Extracting Action Representations from MLLM Embeddings for Video World Models](<https://neurips.cc/virtual/2026/poster/149590>)**<br>
<sub>Runjia Li et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aa090b2d132d0c225f9ceb0d04a94a8028b84c81e1f397c527b4c92e5a9906a03>)</sub>

`24` **[Action Images: End-to-End Policy Learning via Multiview Video Generation](<https://openreview.net/pdf?id=dvcWzyuusE>)**<br>
<sub>Haoyu Zhen et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ae392f9c67638286315bc22a7ed2d59dc8f4e2eb2f2d74a28d3a7ffbea5f816cf>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>3 papers</sub>

`06` **[CausalViT: A Native Causal Vision Encoder at Million-Token Scale](<https://arxiv.org/abs/2612.11463>)**<br>
<sub>Muxi Diao et al. · arXiv 2612.11463 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.11463>)</sub>

`14` **[Flux Learns to Write](<https://arxiv.org/abs/2612.06439>)**<br>
<sub>Onkar Susladkar et al. · arXiv 2612.06439 · 2026-12-07 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.06439>)</sub>

`30` **[Activation Manipulation Attack: Penetrating and Harmful Jailbreak Attack Against Large Vision-Language Models](<https://ojs.aaai.org/index.php/AAAI/article/view/40858>)**<br>
<sub>Haojie Hao et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3Ae05fd54db7b1e953de07c90f59991bbfd90e34cdddf5d1439836886753bc9d83>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>2 papers · 2 repositories</sub>

`05` **[AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue](<https://arxiv.org/abs/2612.11004>)**<br>
<sub>Yijing Chen et al. · arXiv 2612.11004 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.11004>) · [GitHub ★&nbsp;16](<https://github.com/SeerRay-Lab/AV-DuplexBench>)</sub>

`16` **[Acoustically Grounded Cost Learning for Open-Vocabulary Audio-Visual Semantic Segmentation](<https://arxiv.org/pdf/2608.29121>)**<br>
<sub>Tianrui Hui (Hefei University of Technology) et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2608.29121>) · [GitHub](<https://github.com/spyflying/AGCL>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers · 1 repository</sub>

`18` **[Act2See: Emergent Active Visual Perception for Video Reasoning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Q._Act2See_Emergent_Active_Visual_Perception_for_Video_Reasoning_CVPR_2026_paper.pdf>)**<br>
<sub>Martin Q. Ma et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.01657>) · [GitHub ★&nbsp;4](<https://github.com/martinmamql/act2see>)</sub>

`26` **[Action-and-object Aware Alignment for Partially Relevant Video Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37271>)**<br>
<sub>Chuanshen Chen et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A3e6af66874594038d4abbd5786275ae8cb0d3de5d9211024693474c282a7d82b>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>1 paper · 1 repository</sub>

`07` **[ClickWise: From Target Presence to Actionability in GUI Grounding](<https://arxiv.org/abs/2612.11116>)**<br>
<sub>Yoonsik Park et al. · arXiv 2612.11116 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.11116>) · [GitHub ★&nbsp;3](<https://github.com/yoonsik-park/clickwise>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper · 1 repository</sub>

`17` **[Act Like a Pathologist: Tissue-Aware Whole Slide Image Reasoning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Act_Like_a_Pathologist_Tissue-Aware_Whole_Slide_Image_Reasoning_CVPR_2026_paper.pdf>)**<br>
<sub>Wentao Huang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.00667>) · [GitHub ★&nbsp;31](<https://github.com/winston52/HistoSelect>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
