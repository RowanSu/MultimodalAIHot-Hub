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
## Daily digest · 2026-12-22

- Anthropic Releases Opus 5.6 and Sonnet 5.6　<sub>Box Blog</sub>
- OpenAI releases GPT-6.2 Cyber to discover exploits and patch the flaws behind them　<sub>SiliconANGLE</sub>
- World Labs releases Martel: generating editable persistent 3D worlds directly from a single image　<sub>World Labs Blog</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-22)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-23

1. [OpenAI launches the Voyager program to open GPT-Ada while pausing EIM1 experiments](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>163 sources · 343 reports</sub>
2. [U.S. Congress Passes AI Chip Export Control Bill Awaiting Signature; China Vows Retaliation](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>83 sources · 181 reports</sub>
3. [Anthropic Releases Claude Opus 5.6 and Sonnet 5.6: Same-Price Upgrade Tops Benchmarks, but Safety Restrictions Spark Controversy](<https://mmaihot.com/en/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>77 sources · 116 reports</sub>
4. [OpenAI releases cybersecurity model GPT-6.2 Cyber and internal model GPT-Ada](<https://mmaihot.com/en/story/2177279d-a8ec-4214-936f-2a27fe50c89e>)　<sub>35 sources · 41 reports</sub>
5. [Anthropic releases Opus 5.6 and restricts external pretraining research](<https://mmaihot.com/en/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>42 sources · 137 reports</sub>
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
## Paper picks · 2026-12-23

**30 papers** · 7 topics · 15 repositories

**Keep Moving, Robot**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.35234>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35234>) · [Code](<https://github.com/SuhZhang/AsyncRUA>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.35234>) 12/22 · #4</sub>

**Where Thought Meets the World: Anatomy of Embodied Agent Harnesses**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.33998>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.33998>) · [Code](<https://github.com/xiarunyang/awesome-Rua-Harness>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.33998>) Hot · #18</sub>

**GenMap: Scaling Feed-Forward 3D Reconstruction with Video Generative Priors**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.22925>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.22925>) · [GitHub](<https://github.com/szqwu/GenMap>) ★ 43</sub>

[All 30 picks](daily-papers/2026/2026-12-23.md) · [BibTeX](daily-papers/2026/2026-12-23.bib) · [JSON](daily-papers/2026/2026-12-23.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>12 papers · 4 repositories</sub>

`12` **[Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models](<https://arxiv.org/abs/2612.19105>)**<br>
<sub>Wenxu Jia et al. · arXiv 2612.19105 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.19105>)</sub>

`13` **[Privacy-Preserving Video Understanding with Small Vision-Language Models](<https://arxiv.org/abs/2612.08468>)**<br>
<sub>Carlos Hinojosa et al. · arXiv 2612.08468 · 2026-12-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.08468>) · [GitHub](<https://github.com/carlosh93/ppvlm>)</sub>

`14` **[Fewer Tokens, Fewer Layers: Efficient Vision Token Pruning and On-Policy Distillation to Accelerate VLMs](<https://openreview.net/pdf?id=T7WbWqjpqm>)**<br>
<sub>Shuai Wang et al. · NeurIPS 2026 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/title%3A1516054f96b45ddb6d485cdf65bd94d59126b6a043bddc3e6346f12a9a1f7211>)</sub>

`16` **[Adaptive Debiasing Tsallis Entropy for Test-Time Adaptation](<https://openreview.net/pdf?id=dHj8hC081K>)**<br>
<sub>Xiangyu Wu et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.11743>) · [GitHub ★&nbsp;7](<https://github.com/Jinx630/ADTE>)</sub>

`18` **[Adaptive Gated Simplicial Propagation for Node Classification in Multimodal Graphs](<https://openreview.net/pdf?id=ggQrbEi624>)**<br>
<sub>Linlin Ye et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A52be8220d6b29a15e695b601685cf6d5445dd1aaea7eff34aa6528da93d8aa79>)</sub>

`19` **[Adaptive Hyperbolic Kernels: Modulated Embedding in de Branges-Rovnyak Spaces](<https://ojs.aaai.org/index.php/AAAI/article/view/39738>)**<br>
<sub>Leping Si et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.09921>)</sub>

`20` **[Adaptive Internal Readout for Native Multimodal Models](<https://openreview.net/pdf?id=OqX7hyaqf9>)**<br>
<sub>Yunpeng Zhou · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A156249bee06cff497e8ee05a4ae27f6a2d0787ada61a7ad19a3250803376b332>)</sub>

`22` **[Adaptive Logit Adjustment for Debiasing Multimodal Language Models](<https://openreview.net/pdf?id=u02Tgg4UYg>)**<br>
<sub>Hoin Jung et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/title%3Abbceb6044e99a03b2b076f8e0c35f36bfdaafc0e852d1b99520b2163d9bbeec3>)</sub>

`24` **[Adaptive Robust Estimator for Policy Optimization in Reinforcement Learning](<https://openreview.net/pdf?id=H47ygC2MKi>)**<br>
<sub>Zhongyi Li et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A4c8ac6e267057f5bb32c8130961a51ddab95d50dfd0b3a0454dfa9b19c4087b6>)</sub>

`26` **[Adaptive Time Series Reasoning via Segment Selection](<https://proceedings.mlr.press/v306/messica26a.html>)**<br>
<sub>Shvat Messica et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.18645>) · [GitHub ★&nbsp;10](<https://github.com/mims-harvard/ARTIST>)</sub>

`27` **[Adaptive Token Refinement in Long-Tailed Large Vision-Language Models Fine-Tuning](<https://proceedings.mlr.press/v306/miao26c.html>)**<br>
<sub>Wenjun Miao et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A67990e9dc7445670c822d3d0291698eac44ee4fda02479c36a9aeb8a25d28e7c>)</sub>

`30` **[Addressing Exacerbated Attention Sink for Source-Free Cross-Domain Few-Shot Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Yi_Addressing_Exacerbated_Attention_Sink_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Yi, Shuai et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A7a81334150d8e7e2de89ccf7a859c2952ddfcaf7b70692ae7be9507e9893e4b2>) · [GitHub ★&nbsp;1](<https://github.com/shuaiyi308/TIR>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>8 papers · 5 repositories</sub>

`01` **[CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation](<https://arxiv.org/abs/2612.34071>)**<br>
<sub>Yongwei Chen et al. · arXiv 2612.34071 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.34071>) · [GitHub ★&nbsp;10](<https://github.com/cyw-3d/CoSiT>)</sub>

`03` **[Datum: A Simple yet Surprisingly Strong Baseline for Native Robot-Use Agents](<https://arxiv.org/abs/2612.35146>)**<br>
<sub>Chubin Zhang et al. · arXiv 2612.35146 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35146>) · [GitHub ★&nbsp;19](<https://github.com/bennidict23/Datum-4B>)</sub>

`05` **[Keep Moving, Robot](<https://arxiv.org/abs/2612.35234>)**<br>
<sub>Shihua Zhang et al. · arXiv 2612.35234 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35234>) · [GitHub ★&nbsp;33](<https://github.com/SuhZhang/AsyncRUA>)</sub>

`08` **[Where Thought Meets the World: Anatomy of Embodied Agent Harnesses](<https://arxiv.org/abs/2612.33998>)**<br>
<sub>Runyang Xia et al. · arXiv 2612.33998 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.33998>) · [GitHub ★&nbsp;9](<https://github.com/xiarunyang/awesome-Rua-Harness>)</sub>

`09` **[Etak: General Embodied Navigation with Evolving Associative Memory and Agentic Harness](<https://arxiv.org/abs/2612.30218>)**<br>
<sub>Yuxuan Yan et al. · arXiv 2612.30218 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30218>)</sub>

`10` **[SwiftWAM: Rolling Multi-Horizon Latent World-Action Models from Scratch for Real-Time Manipulation](<https://arxiv.org/abs/2612.29342>)**<br>
<sub>Hao Chen et al. · arXiv 2612.29342 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29342>) · [GitHub ★&nbsp;3](<https://github.com/DAGroup-PKU/SwiftWAM>)</sub>

`21` **[Adaptive LiDAR Scanning: Harnessing Temporal Cues for Efficient 3D Object Detection via Multi-Modal Fusion](<https://ojs.aaai.org/index.php/AAAI/article/view/39735>)**<br>
<sub>Sara Shoouri et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2508.01562>)</sub>

`29` **[Adaptive-Smooth LiDAR-Camera Knowledge Distillation with Heterogeneous Fusion for Multi-View 3D Object Detection](<https://ojs.aaai.org/index.php/AAAI/article/view/38323>)**<br>
<sub>Rui Zhao et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/title%3A2f7f9fe6943fff058f1aca07d92cdbea56978baf6dde6c1c1000367fabac58ce>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>3 papers · 2 repositories</sub>

`02` **[DNPMorph: Direct Noise-Path Optimization for Smooth and Consistent Diffusion Morphing](<https://arxiv.org/abs/2612.33102>)**<br>
<sub>Harel Mendelman et al. · arXiv 2612.33102 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.33102>) · [GitHub ★&nbsp;2](<https://github.com/harel147/DNPMorph>)</sub>

`06` **[Pixel Perceiver: Turning Latent Video Diffusion Transformers into Pixel-Space Generators](<https://arxiv.org/abs/2612.32684>)**<br>
<sub>Quan Dao et al. · arXiv 2612.32684 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.32684>)</sub>

`11` **[GenMap: Scaling Feed-Forward 3D Reconstruction with Video Generative Priors](<https://arxiv.org/abs/2612.22925>)**<br>
<sub>Qi Wu et al. · arXiv 2612.22925 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.22925>) · [GitHub ★&nbsp;43](<https://github.com/szqwu/GenMap>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>3 papers · 1 repository</sub>

`23` **[Adaptive Residual-Update Steering for Low-Overhead Hallucination Mitigation in Large Vision-Language Models](<https://proceedings.mlr.press/v306/zou26e.html>)**<br>
<sub>Zhengtao Zou et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.10292>) · [GitHub ★&nbsp;3](<https://github.com/Akko000/RUDDER-Residual-Update-Directed-DEcoding-Regulation->)</sub>

`25` **[Adaptive Semantic Topological Alignment for Class-Incremental Facial Expression Recognition](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Semantic%20Topological%20Alignment%20for%20Class-Incremental%20Facial%20Expression%20Recognition>)**<br>
<sub>Leying Jiang et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3Af3f329a3639a7a6428b6318259ff7836fa691b3ea14f9879e1a97f65b4bb0cda>)</sub>

`28` **[Adaptive Weighted Proxy Tuning: Efficient Gray-Box Steering for Image Captioning.](<https://aclanthology.org/2026.acl-industry.85.pdf>)**<br>
<sub>Nafew Azim et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.85>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>2 papers · 2 repositories</sub>

`04` **[Embodied Studio: Benchmarking Robot-Use Agents with Agent-Driven Task Generation](<https://arxiv.org/abs/2612.33569>)**<br>
<sub>Shuai Yang et al. · arXiv 2612.33569 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.33569>) · [GitHub ★&nbsp;5](<https://github.com/YS-IMTech/EmbodiedStudio>)</sub>

`07` **[Reframing GUI Grounding as Intent-Level Object Detection](<https://arxiv.org/abs/2612.32063>)**<br>
<sub>Sunqi Fan et al. · arXiv 2612.32063 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.32063>) · [GitHub ★&nbsp;1](<https://github.com/fansunqi/IntentLoc>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`15` **[MindShape: Superquadric-Constrained High-Fidelity 3D Reconstruction from fMRI](<https://openreview.net/pdf?id=t5aqllPnlD>)**<br>
<sub>Xiaoquan Shen et al. · NeurIPS 2026 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/title%3A2ca8556636cfef3764f20c84ebb23e8b1f592708476303913dbe718cc3c23647>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>1 paper · 1 repository</sub>

`17` **[Adaptive Evidential Learning for Temporal-Semantic Robustness in Moment Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37414>)**<br>
<sub>Haojian Huang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.00953>) · [GitHub ★&nbsp;12](<https://github.com/KaijingOfficial/DEMR>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
