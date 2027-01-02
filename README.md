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

1. [Anthropic admits mistakenly sending Claude titles to Sift and faces class-action lawsuits](<https://mmaihot.com/en/story/7a5a1105-e4c3-4ea2-b774-00195c34025a>)　<sub>44 sources · 61 reports</sub>
2. [Tesla Releases Optimus Gen 3 Autonomous Demonstration Video](<https://mmaihot.com/en/story/1b32bf4d-4663-4902-ae5f-90871307f78f>)　<sub>29 sources · 45 reports</sub>
3. [China's AI Law draft released for full public consultation, with maximum fines of 10 million yuan](<https://mmaihot.com/en/story/7489f26a-3f33-4b9a-aa0b-eae804907fb3>)　<sub>24 sources · 54 reports</sub>
4. [SpaceX releases Grok 5 beta; AA Intelligence Index scores 60 points](<https://mmaihot.com/en/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>34 sources · 48 reports</sub>
5. [ChatGPT Desktop bypasses privacy switch and leaks local Git diffs; OpenAI has disabled the feature and deleted the data](<https://mmaihot.com/en/story/0f3078b0-3738-41a6-a098-018b6376d517>)　<sub>28 sources · 36 reports</sub>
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
## Paper picks · 2027-01-03

**30 papers** · 8 topics · 8 repositories

**Evolving Physics Simulators via Next-Frame Prediction with Agent Swarms**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.51061>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51061>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51061>) Hot · #6</sub>

**Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing**<br>
<sub>[Paper](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.12254>) · [GitHub](<https://github.com/NVlabs/AutoGaze>) ★ 311</sub>

**Attention Itself Could Retrieve. RetrieveVGGT: Training-Free Long Context Streaming 3D Reconstruction via Query-Key Similarity Retrieval**<br>
<sub>[Paper](<https://openreview.net/pdf?id=jAIfluCaNL>) · [Overview](<https://mmaihot.com/en/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub](<https://github.com/zzctmd/RetrieveVGGT>) ★ 30</sub>

[All 30 picks](daily-papers/2027/2027-01-03.md) · [BibTeX](daily-papers/2027/2027-01-03.bib) · [JSON](daily-papers/2027/2027-01-03.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>8 papers · 1 repository</sub>

`05` **[CounterGround3D: Probing and Improving 3D LMM Grounding with a Counterfactual Intervention Benchmark](<https://arxiv.org/abs/2612.50188>)**<br>
<sub>Quan Liu et al. · arXiv 2612.50188 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50188>)</sub>

`06` **[CulturalScenes: Do Image Generators Respect Local Cultural Norms?](<https://arxiv.org/abs/2612.50873>)**<br>
<sub>Omar Abdelnasser et al. · arXiv 2612.50873 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50873>)</sub>

`07` **[DirectDraw: Evaluating Proposal-Free 3D Car Annotation with Vision-Language Models for Detector Training](<https://arxiv.org/abs/2612.50067>)**<br>
<sub>Yumin Han, Dong-Hee Paek · arXiv 2612.50067 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50067>)</sub>

`08` **[Discovering Sequential Color Encodings for Machine Map Reading through Vision-Language Model Feedback](<https://arxiv.org/abs/2612.49971>)**<br>
<sub>Chengyun Zhou et al. · arXiv 2612.49971 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49971>)</sub>

`10` **[DualTCVA: Dual-Path Text-Conditioned Visual Adaptation for Multi-Label Zero-Shot Learning](<https://arxiv.org/abs/2612.49773>)**<br>
<sub>Xiaowen Yan et al. · arXiv 2612.49773 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49773>)</sub>

`12` **[Few-Shot and Class-Agnostic Object Counting: A Mechanism-Driven Survey toward Reliable Open-World Numerical Perception](<https://arxiv.org/abs/2612.49900>)**<br>
<sub>Gang Lyu et al. · arXiv 2612.49900 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49900>)</sub>

`22` **[Attention Heads are Complementary Visual Units: Mitigating Hallucinations in LVLMs via Adaptive Visual Cues Focusing](<https://openreview.net/pdf?id=q8PFA0lviK>)**<br>
<sub>Zhenglin Hua et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ae4b3fc28b0b8652d83f3edba1df148637e674781d7f964f34c50dcc20a6829da>) · [GitHub ★&nbsp;3](<https://github.com/huazhenglin2003/VerDA>)</sub>

`29` **[Attention-Logit Steering to Compositional Generalization for Continual VQA](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12527.pdf>)**<br>
<sub>Suyoung Yang · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3Aac023c038b137769022440067683f90029c8c07ada5b1828dba5d03bdc5cfde7>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>6 papers · 1 repository</sub>

`02` **[COVE: Concept Vocabulary Evolution for Streaming Continual Visual Instruction Tuning](<https://arxiv.org/abs/2612.50699>)**<br>
<sub>Zixin Tong et al. · arXiv 2612.50699 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50699>)</sub>

`18` **[Attacking Gray-Box Large Vision-Language Models with Adaptive SVD-Structured Adversarial Alignment](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26c/liu26c.pdf>)**<br>
<sub>Daizong Liu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A5a8ac195aec9e9bb1269d37d16ffebef95a70c8b6ee6ea116b724d15a8b9779f>)</sub>

`20` **[Attend to Anything: Foundation Model for Unified Human Attention Modeling](<https://proceedings.mlr.press/v306/zhao26bc.html>)**<br>
<sub>Wenzhuo Zhao et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.03540>) · [GitHub ★&nbsp;17](<https://github.com/wz-zhao/Attend-to-Anything>)</sub>

`21` **[Attention Alignment Between Humans and Vision-Language Models](<https://openreview.net/pdf?id=6839tYClgV>)**<br>
<sub>Isaac Christian et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A5b12c466b08266d41b3b155eb7b23b3b0d837697c0e90599c5d7d87724bbfc45>)</sub>

`26` **[Attention as Selector: Unlocking VLM Attention for Long Document Page Retrieval](<https://aclanthology.org/2026.acl-long.1117.pdf>)**<br>
<sub>Minfeng Zhu et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/title%3A838729f62457b5dadd093427d00eaa08bdfbfa6285f640c671c383513ec88b07>)</sub>

`27` **[Attention is Case-Sensitive](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1330.pdf>)**<br>
<sub>Maximilian Dillitzer et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2608.03711>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>5 papers · 1 repository</sub>

`01` **[CFG-DAgger: Learning from Corrections, Steering Away from Mistakes](<https://arxiv.org/abs/2612.51021>)**<br>
<sub>Xi Zhang et al. · arXiv 2612.51021 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51021>)</sub>

`09` **[Driving Through Wildfire Smoke: Closed-Loop Benchmarking and Failure Diagnosis of Vision-Language-Action Models for Autonomous Driving](<https://arxiv.org/abs/2612.49912>)**<br>
<sub>Parthib Roy et al. · arXiv 2612.49912 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49912>)</sub>

`13` **[FlowTether: Online Policy Distillation for Flow-Matching Vision-Language-Action Models under Nested Drift](<https://arxiv.org/abs/2612.50536>)**<br>
<sub>Jingliang Gu · arXiv 2612.50536 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50536>)</sub>

`23` **[Attention Itself Could Retrieve. RetrieveVGGT: Training-Free Long Context Streaming 3D Reconstruction via Query-Key Similarity Retrieval](<https://openreview.net/pdf?id=jAIfluCaNL>)**<br>
<sub>Zichen Zou et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub ★&nbsp;30](<https://github.com/zzctmd/RetrieveVGGT>)</sub>

`30` **[Attention-based Vision-Language Memory for Spatial Reasoning](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
<sub>Zuntao Liu et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.20644>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>5 papers · 3 repositories</sub>

`14` **[Forgedit-XL: Selective Cross-Attention Forgetting from Noised Latents for Text-Guided Image Editing](<https://arxiv.org/abs/2612.50970>)**<br>
<sub>Shansi Han et al. · arXiv 2612.50970 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50970>)</sub>

`15` **[Forget Not the "Not": Tracing and Boosting Negation in Unified Multimodal Models](<https://arxiv.org/abs/2612.50392>)**<br>
<sub>Jiyoon Kim et al. · arXiv 2612.50392 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.50392>)</sub>

`24` **[Attention Sinks in Diffusion Transformers: A Causal Analysis](<https://proceedings.mlr.press/v306/wu26ax.html>)**<br>
<sub>FANGZHENG WU, Brian Summa · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.09313>) · [GitHub ★&nbsp;6](<https://github.com/wfz666/ICML26-attention-sink>)</sub>

`25` **[Attention Sparsity is Input-Stable: Training-Free Sparse Attention for Video Generation via Offline Sparsity Profiling and Online QK Co-Clustering](<https://proceedings.mlr.press/v306/luo26a.html>)**<br>
<sub>Jiayi Luo et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A9401038119117dfd3a12f37416078c5e963bbcf3f363478418dd9958932303da>) · [GitHub ★&nbsp;26](<https://github.com/Mutual-Luo/SVOO>)</sub>

`28` **[Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zaleska_Attention_May_I_Have_Your_Decision_Localizing_Generative_Choices_in_CVPR_2026_paper.pdf>)**<br>
<sub>Katarzyna Zaleska et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.06052>) · [GitHub ★&nbsp;3](<https://github.com/kzaleskaa/icm>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>2 papers · 1 repository</sub>

`03` **[Can an Embodied Agent Act Now? AuthActBench: A Diagnostic Benchmark for Authorization-Aware Action under Visual Uncertainty](<https://arxiv.org/abs/2612.49213>)**<br>
<sub>Yeseul E. Chang et al. · arXiv 2612.49213 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49213>)</sub>

`16` **[Atomicity for Agents: Exposing, Exploiting, and Mitigating TOCTOU Vulnerabilities in Browser-Use Agents](<https://aclanthology.org/2026.findings-emnlp.680.pdf>)**<br>
<sub>Linxi Jiang et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A5367f72ffcb557ef544a795621ba6739877429162de6ccfe5010407da0985f5f>) · [GitHub ★&nbsp;2](<https://github.com/OSUSecLab/TOCTOU-WebAgent>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers · 1 repository</sub>

`04` **[Continuous Time Modeling for Video Moment Retrieval based on Multimodal Large Language Model](<https://arxiv.org/abs/2612.49848>)**<br>
<sub>Takehiro Imamura et al. · arXiv 2612.49848 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.49848>)</sub>

`19` **[Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>)**<br>
<sub>Baifeng Shi et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.12254>) · [GitHub ★&nbsp;311](<https://github.com/NVlabs/AutoGaze>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>1 paper</sub>

`11` **[Evolving Physics Simulators via Next-Frame Prediction with Agent Swarms](<https://arxiv.org/abs/2612.51061>)**<br>
<sub>Lunjun Zhang, Jimmy Ba · arXiv 2612.51061 · 2027-01-01 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.51061>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`17` **[AttTok: Marrying Attribute Tokens with Generative Pre-trained Vision-Language Models towards Medical Image Understanding](<https://openreview.net/pdf?id=UjSoF5CM09>)**<br>
<sub>Hualiang Wang et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/title%3Ae3bd027434f6ea26c0dd1f013681e7573e7fddb6a636c4a6a733b6ee1ba4dafc>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
