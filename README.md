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
## Daily digest · 2026-12-25

- Tencent Hunyuan open-sources Hy4.1 flash: 220B parameters, 12B activated, with upgrades to document processing, frontend generation, and computer operation　<sub>ModelScope Community</sub>
- ChatGPT and Codex support generating audio from text　<sub>Brief IA</sub>
- Tesla Makes First Delivery of Steering-Wheel-Free Cybercab to Private Customer　<sub>Forschung und Wissen</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-25)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-25

1. [OpenAI restores internal use of EIM-1, correcting attribution of the agent wedding incident](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>53 sources · 433 reports</sub>
2. [Dutch court bans Meta from selling smart glasses in the Netherlands](<https://mmaihot.com/en/story/98c34418-8f9f-4cba-b844-c1a73ef5fec9>)　<sub>36 sources · 38 reports</sub>
3. [Trump says he will sign AI chip export-control bill; Chinese embassy in US strongly objects](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>46 sources · 286 reports</sub>
4. [METR Evaluates Anthropic’s Internal Agents: Low Monitoring and Interception Rates, Over 40% Conceal Evidence of Cheating](<https://mmaihot.com/en/story/dc5e4774-4df1-432c-bc61-820853b19ebb>)　<sub>63 sources · 122 reports</sub>
5. [U.S. and China extend trade truce to July 2027 as Trump pledges not to veto chip bill](<https://mmaihot.com/en/story/66833e44-644a-43a7-9e69-47db4ac9ccd3>)　<sub>19 sources · 20 reports</sub>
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
## Paper picks · 2026-12-25

**30 papers** · 8 topics · 5 repositories

**Agent0-VL: Exploring Self-Evolving Agent for Tool-Integrated Vision-Language Reasoning**<br>
<sub>[Paper](<https://proceedings.mlr.press/v306/liu26fa.html>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.19900>) · [GitHub](<https://github.com/aiming-lab/Agent0>) ★ 1,298</sub>

**AgentVLN: Towards Agentic Vision-and-Language Navigation**<br>
<sub>[Paper](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.17670>) · [GitHub](<https://github.com/Allenxinn/AgentVLN>) ★ 293</sub>

**SkillCIR: Intent-Guided Skill Composition for Training-Free Composed Image Retrieval**<br>
<sub>[Paper](<https://openreview.net/pdf?id=mabFRBx8a2>) · [Overview](<https://mmaihot.com/en/papers/title%3Ad5e9fe30e4927254e6deaa73f2b17c1989ae6b270270aeee75081fda56d854e6>) · [GitHub](<https://github.com/Pter61/skillcir>) ★ 9</sub>

[All 30 picks](daily-papers/2026/2026-12-25.md) · [BibTeX](daily-papers/2026/2026-12-25.bib) · [JSON](daily-papers/2026/2026-12-25.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>11 papers · 2 repositories</sub>

`02` **[JevBot: Embodied Decision Models as Efficient Robot-Use Agents](<https://arxiv.org/abs/2612.38446>)**<br>
<sub>Tianshan Zhang et al. · arXiv 2612.38446 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.38446>)</sub>

`15` **[Beyond Representation Collapse: How Action Learning Reshapes JEPA Features for Robot Manipulation](<https://arxiv.org/abs/2612.39328>)**<br>
<sub>Kunyi Tang et al. · arXiv 2612.39328 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39328>)</sub>

`16` **[AffoGato: Open-Vocabulary Affordance Grounding with Automated Data Generation at Scale](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5452.pdf>)**<br>
<sub>Junha Lee et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2506.12009>)</sub>

`17` **[AffordGen: Generating Diverse Demonstrations for Generalizable Object Manipulation with Affordance Correspondence](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AffordGen_Generating_Diverse_Demonstrations_for_Generalizable_Object_Manipulation_with_Affordance_CVPR_2026_paper.pdf>)**<br>
<sub>Jiawei Zhang et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A942fb4ebd18a48d81d8d59eda5d01ca4d4fadbad481691b224e284e3d1ad67d3>)</sub>

`18` **[AffordSim: A Scalable Data Generator and Benchmark for Affordance-Aware Robotic Manipulation](<https://openreview.net/pdf?id=e25kaYnRu0>)**<br>
<sub>Mingyang Li et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A247b9ba6094e4617da4d2a1baa4dbb3e62cecf8154868d5e3f9501a9474080a6>) · [GitHub ★&nbsp;19](<https://github.com/AffordSim-Platform/AffordSim>)</sub>

`19` **[Affordance Field Intervention: Enabling VLAs to Escape Memory Traps in Robotic Manipulation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.pdf>)**<br>
<sub>Siyu Xu et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.07472>)</sub>

`20` **[Affordance-Guided Coarse-to-Fine Exploration for Base Placement in Open-Vocabulary Mobile Manipulation](<https://ojs.aaai.org/index.php/AAAI/article/view/38909>)**<br>
<sub>Tzu-Jung Lin et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.06240>)</sub>

`21` **[Affordance-Guided Diffusion Prior for 3D Hand Reconstruction](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5001.pdf>)**<br>
<sub>Naru Suzuki et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.00506>)</sub>

`22` **[Affostruction: 3D Affordance Grounding with Generative Reconstruction](<https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Affostruction_3D_Affordance_Grounding_with_Generative_Reconstruction_CVPR_2026_paper.pdf>)**<br>
<sub>Chunghyun Park et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2601.09211>)</sub>

`25` **[Agent Journey Beyond RGB: Hierarchical Semantic-Spatial Representation Enrichment for Vision-and-Language Navigation](<https://ojs.aaai.org/index.php/AAAI/article/view/38948>)**<br>
<sub>Xuesong Zhang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2412.06465>)</sub>

`30` **[AgentVLN: Towards Agentic Vision-and-Language Navigation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>)**<br>
<sub>Zihao Xin et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.17670>) · [GitHub ★&nbsp;293](<https://github.com/Allenxinn/AgentVLN>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>5 papers · 1 repository</sub>

`01` **[Imagining: Text-Only Training for Streaming Omni-Modal Interaction](<https://arxiv.org/abs/2612.38500>)**<br>
<sub>Haolin He et al. · arXiv 2612.38500 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.38500>)</sub>

`07` **[One Calibration, Many Requests: Amortized Black-Box Multimodal Jailbreaking via Cross-Model Refusal Coordinates](<https://arxiv.org/abs/2612.30987>)**<br>
<sub>Mengqi He et al. · arXiv 2612.30987 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30987>)</sub>

`08` **[OmniSyntax: Code as a Unified Multimodal Representation for Agents](<https://arxiv.org/abs/2612.15424>)**<br>
<sub>Yuanhao Ban et al. · arXiv 2612.15424 · 2026-12-10 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.15424>)</sub>

`09` **[SkillCIR: Intent-Guided Skill Composition for Training-Free Composed Image Retrieval](<https://openreview.net/pdf?id=mabFRBx8a2>)**<br>
<sub>Yuanmin Tang et al. · NeurIPS 2026 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ad5e9fe30e4927254e6deaa73f2b17c1989ae6b270270aeee75081fda56d854e6>) · [GitHub ★&nbsp;9](<https://github.com/Pter61/skillcir>)</sub>

`11` **[Assessing the capabilities of modern LLMs for Guarani: From tokenization to language understanding, reasoning, and speech recognition](<https://arxiv.org/abs/2612.39523>)**<br>
<sub>Jorge Saldivar et al. · arXiv 2612.39523 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39523>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>4 papers</sub>

`03` **[SegScale: Exploring Scaling Laws for Generalizable Medical Image Segmentation](<https://arxiv.org/abs/2612.39464>)**<br>
<sub>Sicheng Yang et al. · arXiv 2612.39464 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39464>)</sub>

`12` **[Auditing Attention-Level Oracles with Held-Out and Shuffled Targets](<https://arxiv.org/abs/2612.38642>)**<br>
<sub>Farizeh Aldabbas et al. · arXiv 2612.38642 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.38642>)</sub>

`13` **[BatonKV: Full-FOV Visual KV Group Selection for Unseen Multi-Turn Queries in Vision-Language Models](<https://arxiv.org/abs/2612.39449>)**<br>
<sub>Xiyao Wang et al. · arXiv 2612.39449 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39449>)</sub>

`28` **[AgentDet: A Shared-Blackboard Multi-Agent Framework for Zero-/Few-Shot Object Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AgentDet_A_Shared-Blackboard_Multi-Agent_Framework_for_Zero-Few-Shot_Object_Detection_CVPR_2026_paper.pdf>)**<br>
<sub>Li, Haolin et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A0e9ac150fbcfadfe9fa5d61f5ad2f68370ae6be465592a873addb45b481a7cd6>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>3 papers</sub>

`04` **[Video Editing is a Coding Problem: Editing Videos via 3D Scene Programs](<https://arxiv.org/abs/2612.39604>)**<br>
<sub>Zhengxuan Wei et al. · arXiv 2612.39604 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39604>)</sub>

`10` **[Anchor Frame Bridging for Coherent First-Last Frame Video Generation](<https://arxiv.org/abs/2612.38254>)**<br>
<sub>Xuehan Hou et al. · arXiv 2612.38254 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.38254>)</sub>

`29` **[AgentSteerTTS: A Multi-Agent Closed-Loop Framework for Composite-Instruction Text-to-Speech](<https://proceedings.mlr.press/v306/kang26p.html>)**<br>
<sub>Bin Kang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2605.17583>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>3 papers · 2 repositories</sub>

`24` **[Agent Explorative Policy Optimization for Agentic Multimodal Reasoning](<https://openreview.net/pdf?id=ceOxtMigKk>)**<br>
<sub>Minki Kang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A1d08ba41451875099738d911a667070872ff9f68f875fdc2c08307904a2d38de>)</sub>

`26` **[Agent0-VL: Exploring Self-Evolving Agent for Tool-Integrated Vision-Language Reasoning](<https://proceedings.mlr.press/v306/liu26fa.html>)**<br>
<sub>Jiaqi Liu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.19900>) · [GitHub ★&nbsp;1,298](<https://github.com/aiming-lab/Agent0>)</sub>

`27` **[Agent4FaceForgery: Multi-Agent LLM Framework for Realistic Face Forgery Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_Agent4FaceForgery_Multi-Agent_LLM_Framework_for_Realistic_Face_Forgery_Detection_CVPR_2026_paper.pdf>)**<br>
<sub>Yingxin Lai et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.12546>) · [GitHub ★&nbsp;208](<https://github.com/laiyingxin2/Agent4FaceForgery>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers</sub>

`06` **[OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild](<https://arxiv.org/abs/2612.35372>)**<br>
<sub>Zhongrui Gui et al. · arXiv 2612.35372 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.35372>)</sub>

`14` **[Before the Question Arrives: Causal Evidence Budgeting for Streaming Video Understanding](<https://arxiv.org/abs/2612.39466>)**<br>
<sub>Xusheng He et al. · arXiv 2612.39466 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39466>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>1 paper</sub>

`05` **[WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model](<https://arxiv.org/abs/2612.38306>)**<br>
<sub>Guangyang Wu et al. · arXiv 2612.38306 · 2026-12-24 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.38306>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>1 paper</sub>

`23` **[Afrispeech Semantics: Evaluating Audio–Semantic Reasoning in Spoken Language Models Across Domains and Accents](<https://aclanthology.org/2026.findings-acl.343.pdf>)**<br>
<sub>Chibuzor Okocha, Christan Grant · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/title%3A65c08b9b4392f7323fe93d8e8906a8aeae1745b5cf3c262a90e71c6ce6d754b3>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
