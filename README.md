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
## Daily digest · 2026-12-29

- Research shows that AI agents are influencing the choice of statistical methods in scientific research and may form a feedback loop between authors and reviewers.　<sub>The Decoder</sub>
- Tencent Hunyuan releases Hypa: Reusing Coding Agents to Build Physical-World Agents　<sub>Tencent Hunyuan</sub>
- Researchers from Shanghai Jiao Tong University and other institutions propose M-WAM: robots rehearse three-dimensional trajectories, generating actions in 81 milliseconds on a single RTX 4090　<sub>Machine Heart</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-29)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-29

1. [Anthropic Disables and Removes Claude Desktop Device Detection Module Umber Finch](<https://mmaihot.com/en/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>63 sources · 86 reports</sub>
2. [Trump refuses to sign the China chip-control bill, which will take effect automatically.](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>61 sources · 401 reports</sub>
3. [OpenAI Codex Cloud launches real-time browser previews of iPhone/iPad apps.](<https://mmaihot.com/en/story/1051afa3-1c47-4952-bebe-1f16bc9a4897>)　<sub>23 sources · 30 reports</sub>
4. [Singapore charges Megaspeed: accused of conspiring to transfer 576 Nvidia servers](<https://mmaihot.com/en/story/9c015fc6-4d71-412b-a564-ec42bb96a8d5>)　<sub>27 sources · 49 reports</sub>
5. [U.S. Defense Department removes ChangXin Memory from 1260H military-linked list](<https://mmaihot.com/en/story/4d243db0-1af0-4b72-9dea-8a7bc20d97d9>)　<sub>17 sources · 18 reports</sub>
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
## Paper picks · 2026-12-29

**30 papers** · 9 topics · 5 repositories

**RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.41437>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41437>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41437>) Hot · #13</sub>

**Anatomy of a Lie: A Multi-Stage Diagnostic Framework for Tracing Hallucinations in Vision-Language Models**<br>
<sub>[Paper](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.15557>) · [GitHub](<https://github.com/Lexiang-Xiong/CAD>) ★ 27</sub>

**Anchor-Final Self-Supervision Drives Hallucination-Aware Optimization in Large Vision-Language Models**<br>
<sub>[Paper](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>) · [Overview](<https://mmaihot.com/en/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub](<https://github.com/guavayew/AFS>) ★ 7</sub>

[All 30 picks](daily-papers/2026/2026-12-29.md) · [BibTeX](daily-papers/2026/2026-12-29.bib) · [JSON](daily-papers/2026/2026-12-29.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>6 papers · 2 repositories</sub>

`01` **[UniLatent: Scalable Latent Alignment Across Heterogeneous Image and Video VAEs](<https://arxiv.org/abs/2612.40750>)**<br>
<sub>Zihao He, Songhua Liu · arXiv 2612.40750 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40750>)</sub>

`12` **[TokenBox: Reusing Vision Tokens for Fast and Efficient VLM Serving](<https://arxiv.org/abs/2612.40534>)**<br>
<sub>Jinyeong Lim et al. · arXiv 2612.40534 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40534>)</sub>

`16` **[An Image Is Worth Ten Thousand Words: Verbose-Text Induction Attacks on VLMs](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1496>)</sub>

`17` **[An Inverse-Adversarial and Difficulty-Adaptive Robust Vision-Language Model](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1211.pdf>)**<br>
<sub>Ruobing Xu et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3Ac62c73eef6572ac7349673223bcdac063c7f4a5d7b0a1c5499a1d7048f8e8a76>)</sub>

`25` **[Anatomy of a Lie: A Multi-Stage Diagnostic Framework for Tracing Hallucinations in Vision-Language Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>)**<br>
<sub>Lexiang Xiong et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.15557>) · [GitHub ★&nbsp;27](<https://github.com/Lexiang-Xiong/CAD>)</sub>

`28` **[Anchor-Guided Gradient Alignment for Incomplete Multimodal Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_Anchor-Guided_Gradient_Alignment_for_Incomplete_Multimodal_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Guan, Zhi-Hao et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3Ab569cda4b01c59db09e4d1e05a998a7522d1f66810731043007d0e42013c44c1>) · [GitHub](<https://github.com/guanzh1997/CVPR26-ANGA>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>5 papers · 1 repository</sub>

`02` **[Plan Where You Can Predict: Continuous Visual Semantics for Video Generation](<https://arxiv.org/abs/2612.41068>)**<br>
<sub>Ye Tian et al. · arXiv 2612.41068 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41068>)</sub>

`14` **[VideoGEAR: Do Video Generation and Editing Models Obey the Algebra of Their Instructions?](<https://arxiv.org/abs/2612.41416>)**<br>
<sub>Tafheem Ul Islam Malik et al. · arXiv 2612.41416 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41416>)</sub>

`20` **[Analyzing and Improving Training-Free Fast Sampling of Text-to-Image Diffusion Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3672.pdf>)**<br>
<sub>Zhenyu Zhou et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3Af2b73d623aa3b8367e0b202ad5581eb3410c9fd9b04f9652c34daa53c0b55fc8>) · [GitHub ★&nbsp;4](<https://github.com/zju-pi/TORS>)</sub>

`26` **[Anchor Watermark: Robust Attribution for Diffusion-based Text-to-Audio Model](<https://ojs.aaai.org/index.php/AAAI/article/view/40561>)**<br>
<sub>Xianjin Rong, Donghui Hu · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A664477fbe01f522fbedc650b9558c2ae1538e8fba5082b0c591ee1fc1ee04298>)</sub>

`29` **[AnchorDS: Anchoring Dynamic Sources for Semantically Consistent Text-to-3D Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/38404>)**<br>
<sub>Jiayin Zhu et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.11692>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>5 papers · 1 repository</sub>

`03` **[PlanePruner: Plane-Guided Visual Token Compression for 3D Spatial Reasoning](<https://arxiv.org/abs/2612.40503>)**<br>
<sub>Yu Zhou et al. · arXiv 2612.40503 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40503>)</sub>

`05` **[QSPrompt: Quotient-Spectral Soft Prompt for Jailbreak Defense in Vision-Language Models](<https://arxiv.org/abs/2612.40649>)**<br>
<sub>Ziyang Dou et al. · arXiv 2612.40649 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40649>)</sub>

`18` **[An image is worth a thousand tasks: Verifiable Compositional Reasoning over Images for VLMs](<https://openreview.net/pdf?id=4tXzMne4ZB>)**<br>
<sub>Arnas Uselis et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ad310a96dccaa3e78bea986c768330acc45b1f6cc39f012e3bac52c6855b59f6e>)</sub>

`22` **[Analyzing and Mitigating Object Hallucination: A Training Bias Perspective](<https://ojs.aaai.org/index.php/AAAI/article/view/37594>)**<br>
<sub>Yifan Li et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2508.04567>)</sub>

`27` **[Anchor-Final Self-Supervision Drives Hallucination-Aware Optimization in Large Vision-Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>)**<br>
<sub>Jiaxi Liu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub ★&nbsp;7](<https://github.com/guavayew/AFS>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>4 papers</sub>

`04` **[Polarity-Aware Interactive Routing for VLA-Based Autonomous Driving](<https://arxiv.org/abs/2612.40282>)**<br>
<sub>Xin Li, Changmook Kang · arXiv 2612.40282 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40282>)</sub>

`06` **[RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents](<https://arxiv.org/abs/2612.41437>)**<br>
<sub>Zhexuan Xu et al. · arXiv 2612.41437 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41437>)</sub>

`09` **[SuTaR: Surrogate-Guided Tactile Residual Learning for Vision-Language-Action Models](<https://arxiv.org/abs/2612.40558>)**<br>
<sub>Bo Yin et al. · arXiv 2612.40558 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40558>)</sub>

`15` **[Virtual Hand: Test-Time Grasp Canonicalization for Sim-Trained VLAs in Precision Insertion](<https://arxiv.org/abs/2612.40013>)**<br>
<sub>Kai Pei et al. · arXiv 2612.40013 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40013>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>3 papers</sub>

`07` **[Self-Evolving Agentic Verification of Driving VLAs via Action-Level Prior Corrections](<https://arxiv.org/abs/2612.41273>)**<br>
<sub>Jiho Choi et al. · arXiv 2612.41273 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41273>)</sub>

`11` **[Tango-Realtime: Adapting Turn-Based Models to Full-Duplex Streaming Interaction](<https://arxiv.org/abs/2612.40543>)**<br>
<sub>Mengze Hong et al. · arXiv 2612.40543 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40543>)</sub>

`30` **[AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5286.pdf>)**<br>
<sub>Shengjie Jin et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A56e7d92cfed5e971f42f6c779e6b83056155d69993df5a3bb0da554864d440f5>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>3 papers</sub>

`21` **[Analyzing and Mitigating Cross-Lingual Degradation in Multilingual Medical VQA](<https://aclanthology.org/2026.emnlp-main.920.pdf>)**<br>
<sub>Jingbo Wang et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A649d7a2dafc740529ea09cdc94b003d1eea5990477a6d8b085a5acf5e1370e7e>)</sub>

`23` **[Anatomical Knowledge-Guided Semantic Conditioning for Medical Referring Expression Segmentation](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Anatomical%20Knowledge-Guided%20Semantic%20Conditioning%20for%20Medical%20Referring%20Expression%20Segmentation>)**<br>
<sub>Ruiyang Li et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A0f3b7cef618f12140f5e523a37c27ff4809101ad748ee77a94ad74400e0fe851>)</sub>

`24` **[Anatomical Region-Guided Contrastive Decoding: A Plug-and-Play Strategy for Mitigating Hallucinations in Medical VLMs](<https://ojs.aaai.org/index.php/AAAI/article/view/37620>)**<br>
<sub>Xiao Liang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.17189>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>2 papers</sub>

`08` **[SplatWorlds: Scaling Visual Environment Diversity with 3D Gaussian Splatting World Model for Generalizable Robot Manipulation](<https://arxiv.org/abs/2612.40948>)**<br>
<sub>Wenzhi He, Yang Li · arXiv 2612.40948 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40948>)</sub>

`10` **[SwiftRTC: Accelerating Real-Time Chunking in World Action Models Without Retraining](<https://arxiv.org/abs/2612.39884>)**<br>
<sub>Jiaming Tan et al. · arXiv 2612.39884 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39884>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>1 paper</sub>

`13` **[Turning Sampling Uncertainty into Risk Guarantees for MLLM-Based Video Temporal Grounding](<https://arxiv.org/abs/2612.41065>)**<br>
<sub>Ao Li et al. · arXiv 2612.41065 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41065>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>1 paper · 1 repository</sub>

`19` **[Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks](<https://aclanthology.org/2026.findings-emnlp.739.pdf>)**<br>
<sub>Binh Nguyen et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A7dd35e6d55eb5586076b11c8058d995c11b87ea3abd44ac6d477856417bc455a>) · [GitHub ★&nbsp;1](<https://github.com/nqbinh17/sara_reasoning_shifts>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
