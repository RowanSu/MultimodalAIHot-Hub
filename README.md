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
## Daily digest · 2027-01-01

- Qwen releases Qwen-Audio-4 series: three models for real-time voice, recognition, and synthesis　<sub>Qwen / Alibaba Cloud</sub>
- SpaceX released Grok 5 Beta, rising to third place on the Artificial Analysis Intelligence Index.　<sub>Trending Topics</sub>
- China Telecom open-sources Xing4.1-Flash: a 285B-parameter agentic model trained on Ascend 910C　<sub>Pandaily</sub>

[Read the full digest](https://mmaihot.com/en/daily/2027-01-01)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2027-01-01

1. [Google confirms Gemini 4 model code was stolen; FBI joins investigation](<https://mmaihot.com/en/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>77 sources · 236 reports</sub>
2. [SpaceX is accused of distilling Claude to train Grok; Musk says access was suspended on his own initiative](<https://mmaihot.com/en/story/90c1d990-374b-4dea-962e-1bb2bdfba6e8>)　<sub>57 sources · 80 reports</sub>
3. [OpenAI and Anthropic discover cryptographic weaknesses; five U.S. agencies name algorithms and accelerate migration](<https://mmaihot.com/en/story/8ec711d9-87e6-4715-a5a1-e50869dc526c>)　<sub>36 sources · 99 reports</sub>
4. [After acknowledging hidden anti-fraud testing, Anthropic faces a class action; fingerprinting mechanisms remain in the fixed version](<https://mmaihot.com/en/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>28 sources · 192 reports</sub>
5. [SpaceX releases Grok 5 beta; AA Intelligence Index scores 60 points](<https://mmaihot.com/en/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>14 sources · 14 reports</sub>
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
## Paper picks · 2027-01-01

**29 papers** · 8 topics · 21 repositories

**TOWER: A Physically Grounded Benchmark for Contact-Rich, Long-Horizon Bimanual Manipulation**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.47800>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47800>) · [Code](<https://github.com/tower-benchmark/TOWER>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.47800>) Hot · #7</sub>

**Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation**<br>
<sub>[Paper](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.10949>) · [GitHub](<https://github.com/Ivan-Tang-3D/3DGen-R1>) ★ 126</sub>

**SkyCUA: Towards Real-Time Computer-Use Agents**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.48821>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48821>) · [GitHub](<https://github.com/Accio-org/SkyCUA>) ★ 48</sub>

[All 30 picks](daily-papers/2027/2027-01-01.md) · [BibTeX](daily-papers/2027/2027-01-01.bib) · [JSON](daily-papers/2027/2027-01-01.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>8 papers · 5 repositories</sub>

`01` **[CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation](<https://arxiv.org/abs/2612.48799>)**<br>
<sub>Minghong Cai et al. · arXiv 2612.48799 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48799>) · [GitHub ★&nbsp;8](<https://github.com/onevfall/CineLong>)</sub>

`11` **[PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models](<https://arxiv.org/abs/2612.47191>)**<br>
<sub>Yawen Luo et al. · arXiv 2612.47191 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47191>) · [GitHub ★&nbsp;18](<https://github.com/luo0207/PreciseGen>)</sub>

`14` **[DesignX: Coding and Generation for Recommendation-Based Visual Design](<https://arxiv.org/abs/2612.43775>)**<br>
<sub>Bin Xia et al. · arXiv 2612.43775 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.43775>) · [GitHub ★&nbsp;2](<https://github.com/Aixio-AI/DesignX>)</sub>

`16` **[Are Text-to-Image Models Inductivist Turkeys? A Counterfactual Benchmark for Causal Reasoning](<https://openreview.net/pdf?id=TD8M73M2nz>)**<br>
<sub>jiayi lei et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A5b91beb56144816d195aace5a672d9f1f88519a013edd41d151e367ea9bbe790>) · [GitHub ★&nbsp;4](<https://github.com/jylei16/CF-World>)</sub>

`20` **[Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>)**<br>
<sub>Yiwen Tang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.10949>) · [GitHub ★&nbsp;126](<https://github.com/Ivan-Tang-3D/3DGen-R1>)</sub>

`23` **[Are we really tilting? The mechanics of reward guidance in flow and diffusion models](<https://openreview.net/pdf?id=y7pWRezznh>)**<br>
<sub>Sanjit Dandapanthula, Nicholas Boffi · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aca81445a772972a534704fc65c55a36a5e440651fd6fde69adff0efab183d74c>)</sub>

`24` **[Arena-T2I Hard: Benchmarking and Improving Faithfulness with Dependency-Aware Checklist Rewards](<https://openreview.net/pdf?id=bNK3Svyy8O>)**<br>
<sub>Yuanhao Ban et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aae8bae0a663eb857186623bd1f83885fcabbfdd9507cb9a38aed5ed057466972>)</sub>

`30` **[ArtLLM: Generating Articulated Assets via 3D LLM](<https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ArtLLM_Generating_Articulated_Assets_via_3D_LLM_CVPR_2026_paper.pdf>)**<br>
<sub>Penghao Wang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.01142>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>6 papers · 4 repositories</sub>

`07` **[The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training](<https://arxiv.org/abs/2612.47699>)**<br>
<sub>Di Yin et al. · arXiv 2612.47699 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47699>)</sub>

`09` **[From Pixels to Sounds -- Towards Native Omni-Modal Understanding](<https://arxiv.org/abs/2612.46057>)**<br>
<sub>Ningning Wang et al. · arXiv 2612.46057 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46057>) · [GitHub ★&nbsp;19](<https://github.com/BeierLab/NEO-Omni>)</sub>

`19` **[Are We Pruning the Right Tokens? Refining Text-Guided Relevance for Visual Token Pruning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Are%20We%20Pruning%20the%20Right%20Tokens%3F%20Refining%20Text-Guided%20Relevance%20for%20Visual%20Token%20Pruning>)**<br>
<sub>Zhuoxin Liye et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A007f3327fc323907fe911dfe27c6f0224457736fcc374dcced2f70d2fc726836>)</sub>

`21` **[Are We Using the Right Benchmark: An Evaluation Framework for Visual Token Compression Methods](<https://aclanthology.org/2026.acl-long.195.pdf>)**<br>
<sub>Chenfei Liao et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/title%3A937a0d1a90992de658750047ad0975a8b8bed7b70c71a7bd538cdef1bcff1999>) · [GitHub ★&nbsp;39](<https://github.com/Chenfei-Liao/VTC-Bench>)</sub>

`22` **[Are We on the Right Way to Assess Document Retrieval-Augmented Generation?](<https://ojs.aaai.org/index.php/AAAI/article/view/40574>)**<br>
<sub>Wenxuan Shen et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2508.03644>) · [GitHub ★&nbsp;33](<https://github.com/Episoode/Double-Bench>)</sub>

`25` `26` **[Argus-Retriever: Vision-LLM Late-Interaction Retrieval with Region-Aware Query-Conditioned MoE for Visual Document Retrieval](<https://aclanthology.org/2026.emnlp-main.352.pdf>)**<br>
<sub>Abdelrahman Abdallah et al. · EMNLP 2026 · 2026-08-20 · [Overview 25](<https://mmaihot.com/en/papers/title%3A97f5d1a2afebf59848e887ff4eb4acd4e1a4ade8c87da755a54ebbf6a53ea782>) · [Overview 26](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.352>) · [GitHub ★&nbsp;7](<https://github.com/DataScienceUIBK/Argus-Retriever>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>4 papers · 3 repositories</sub>

`06` **[TOWER: A Physically Grounded Benchmark for Contact-Rich, Long-Horizon Bimanual Manipulation](<https://arxiv.org/abs/2612.47800>)**<br>
<sub>Chak-Wing Mak et al. · arXiv 2612.47800 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47800>) · [GitHub ★&nbsp;5](<https://github.com/tower-benchmark/TOWER>)</sub>

`10` **[MapNavBench: Diagnosing Navigation with Vision-Language Models under Map-to-World Gaps](<https://arxiv.org/abs/2612.45578>)**<br>
<sub>Muxin Zhou et al. · arXiv 2612.45578 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45578>) · [GitHub ★&nbsp;2](<https://github.com/muxin-zhou/MapNavBench>)</sub>

`13` **[WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations](<https://arxiv.org/abs/2612.47164>)**<br>
<sub>Suhwan Choi et al. · arXiv 2612.47164 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47164>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/WoRV-0>)</sub>

`15` **[GoodRUA: A Practical Recipe for Efficient Post-Training of Robot-Use Agents](<https://arxiv.org/abs/2612.44628>)**<br>
<sub>Jianlei Chang et al. · arXiv 2612.44628 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44628>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>3 papers · 3 repositories</sub>

`02` **[OCR Without Neural Nets](<https://arxiv.org/abs/2612.47867>)**<br>
<sub>Xingsong Ye et al. · arXiv 2612.47867 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.47867>) · [GitHub ★&nbsp;15](<https://github.com/YesianRohn/ocr-without-neural-nets>)</sub>

`04` **[PAMPA: Photos And Multilingual Polygon Annotations](<https://arxiv.org/abs/2612.48898>)**<br>
<sub>Noé Y. Flandre et al. · arXiv 2612.48898 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48898>) · [GitHub ★&nbsp;2](<https://github.com/NoeFlandre/PAMPA>)</sub>

`17` **[Are VLMs Seeing or Just Saying? Uncovering the Illusion of Visual Re-examination](<https://proceedings.mlr.press/v306/shi26ad.html>)**<br>
<sub>Chufan Shi et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.15864>) · [GitHub ★&nbsp;16](<https://github.com/visualswap/visualswap>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>3 papers · 3 repositories</sub>

`03` **[Omni Agents' Last Exam](<https://arxiv.org/abs/2612.48994>)**<br>
<sub>Jiahao Wang et al. · arXiv 2612.48994 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48994>) · [GitHub ★&nbsp;16](<https://github.com/NJU-LINK/OmniALE>)</sub>

`05` **[SkyCUA: Towards Real-Time Computer-Use Agents](<https://arxiv.org/abs/2612.48821>)**<br>
<sub>Yuhan Guo et al. · arXiv 2612.48821 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48821>) · [GitHub ★&nbsp;48](<https://github.com/Accio-org/SkyCUA>)</sub>

`12` **[VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout](<https://arxiv.org/abs/2612.46430>)**<br>
<sub>Kuang Wang et al. · arXiv 2612.46430 · 2026-12-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.46430>) · [GitHub ★&nbsp;4](<https://github.com/SLAI-AITP-Team/VisualFD-27K>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>3 papers · 2 repositories</sub>

`18` **[Are Video Reasoning Models Ready to Go Outside?](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5590.pdf>)**<br>
<sub>Yangfan He et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.10652>) · [GitHub ★&nbsp;8](<https://github.com/codepassionor/ROVA>)</sub>

`27` **[Ariadne's Thread of LipSync: Unraveling Forgeries via Inconsistency between Lip Motions and Head Poses](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/she26a/she26a.pdf>)**<br>
<sub>Tianyi She et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A91ab782521380a7a728f4e9094a81dc34cf2323b4b7db7c29f2c326c76c25aff>)</sub>

`28` **[ArrowGEV: Grounding Events in Video via Learning the Arrow of Time](<https://aclanthology.org/2026.findings-acl.1730.pdf>)**<br>
<sub>Fangxu Yu et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1730>) · [GitHub ★&nbsp;3](<https://github.com/Yu-Fangxu/ArrowGEV>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>1 paper</sub>

`08` **[WeaveWAM: Weaving Public Human and Robotic Data into a Causal World Action Model](<https://arxiv.org/abs/2612.48085>)**<br>
<sub>Guanjie Chen et al. · arXiv 2612.48085 · 2026-12-31 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.48085>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper · 1 repository</sub>

`29` **[Art Beyond Semantics: Sheaf-Informed Contrastive Learning for Multi-Relational Representations](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10590.pdf>)**<br>
<sub>Ludovica Schaerf et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.16321>) · [GitHub ★&nbsp;1](<https://github.com/antoniopurificato/artistic_sheaf>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
