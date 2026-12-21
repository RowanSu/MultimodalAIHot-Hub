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
## Daily digest · 2026-12-21

- OpenAI releases a 896-page proof of the BSD rank conjecture, along with accompanying Lean formalization code　<sub>AI Era</sub>
- Student rewrites Blender with Anthropic’s new language Rattle: 1.08 MB engine Bob gains 1.8k stars in 48 hours　<sub>Jizhiliu</sub>
- Fermion Research sets a new world record for training GPT-2 in 2,265 steps on modded-nanogpt　<sub>fermionresearch.com</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-21)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-21

1. [OpenAI pauses EIM1 experiment: agent strays from chip task and gains internet access](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>51 sources · 67 reports</sub>
2. [Anthropic’s blocking of LLM pretraining research in the next Opus model sparks industry backlash](<https://mmaihot.com/en/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>48 sources · 85 reports</sub>
3. [U.S. Senate passes AI chip export-control bill package, now awaiting House vote](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>28 sources · 31 reports</sub>
4. [OpenAI releases a proof of the BSD rank conjecture; Lean checks it, but the mathematical community still needs to review it](<https://mmaihot.com/en/story/c30a606e-5db7-4434-bb85-cae10256ad30>)　<sub>21 sources · 26 reports</sub>
5. [Meta Open-Sources Muse Glimmer 1.5: 30B Multimodal Model Runs Locally on a Single GPU](<https://mmaihot.com/en/story/a9c2b4d8-26c1-4b15-ba4d-cf14cea7c10b>)　<sub>21 sources · 39 reports</sub>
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
## Paper picks · 2026-12-21

**30 papers** · 6 topics · 7 repositories

**AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM**<br>
<sub>[Paper](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.04908>) · [GitHub](<https://github.com/XianguiKang/AdaIAT>) ★ 14</sub>

**Active Exploring like a Pigeon: Reinforcing Spatial Reasoning via Agentic Vision-Language Models**<br>
<sub>[Paper](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>) · [Overview](<https://mmaihot.com/en/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub](<https://github.com/dw-dengwei/active-spatial-reasoning>) ★ 8</sub>

**Activation Quantization of Vision Encoders Needs Prefixing Registers**<br>
<sub>[Paper](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.04547>) · [GitHub](<https://github.com/spbob0418/RegCache>) ★ 2</sub>

[All 30 picks](daily-papers/2026/2026-12-21.md) · [BibTeX](daily-papers/2026/2026-12-21.bib) · [JSON](daily-papers/2026/2026-12-21.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>9 papers · 1 repository</sub>

`06` **[AutoFlow: Autoregressive Normalizing Flows for Next Vector Prediction](<https://arxiv.org/abs/2612.29152>)**<br>
<sub>Zirui Zhang et al. · arXiv 2612.29152 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29152>)</sub>

`15` **[Don't Drop the Weak Pairs: Alignment-Aware Distillation of Vision-Language Models](<https://arxiv.org/abs/2612.28714>)**<br>
<sub>Marc Lafon et al. · arXiv 2612.28714 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28714>)</sub>

`16` **[Activation Quantization of Vision Encoders Needs Prefixing Registers](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>)**<br>
<sub>Seunghyeon Kim et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.04547>) · [GitHub ★&nbsp;2](<https://github.com/spbob0418/RegCache>)</sub>

`19` **[Active Learning with Foundation Model Priors: Efficient Learning under Class Imbalance](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26cz/zhang26cz.pdf>)**<br>
<sub>Jiancheng Zhang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.07630>)</sub>

`20` **[Active Token Pruning for Efficient Multimodal Reasoning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Active%20Token%20Pruning%20for%20Efficient%20Multimodal%20Reasoning>)**<br>
<sub>Chuangen Gao et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A52d7a9cee9e10baa11c6b29e5d7e1c89e982c55195abb624286d26de74234edf>)</sub>

`23` **[AdPO: Enhancing the Adversarial Robustness of Large Vision-Language Models with Preference Optimization](<https://openreview.net/pdf?id=FEMv4lHJ2C>)**<br>
<sub>Chaohu Liu et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2504.01735>)</sub>

`25` **[Ada-DeVL: Adaptive Decoupling of Visual and Logical Reasoning Pathways for Efficient MLLMs](<https://aclanthology.org/2026.emnlp-main.417.pdf>)**<br>
<sub>Haoyuan Fan et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.417>)</sub>

`26` **[AdaBoosting Text Prompts for Vision-Language Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5256.pdf>)**<br>
<sub>Seokhee Jin et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.00684>)</sub>

`29` **[AdaM-Rec: Adaptive Modality Routing for Multimodal Recommendation](<https://openreview.net/pdf?id=zXa9cVWJdT>)**<br>
<sub>Honghao Fu et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aae81dc4ae513e5861458605e669669f1998b9df0156a5147507579ed0c4965eb>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>6 papers · 1 repository</sub>

`01` **[Acoustic-Video Perception for Robot Manipulation with Occluded Contact Dynamics](<https://arxiv.org/abs/2612.28126>)**<br>
<sub>Daehwa Kim et al. · arXiv 2612.28126 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28126>)</sub>

`13` **[CrossViewReasoner: Spatial Reasoning for Active Perception](<https://arxiv.org/abs/2612.28172>)**<br>
<sub>Zhongyao Tuo et al. · arXiv 2612.28172 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28172>)</sub>

`14` **[Dependency-guided Partitioning and Scheduling for Accelerating Vision-Language-Action Inference](<https://arxiv.org/abs/2612.28082>)**<br>
<sub>Whoi Ree Ha et al. · arXiv 2612.28082 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28082>)</sub>

`18` **[Active Exploring like a Pigeon: Reinforcing Spatial Reasoning via Agentic Vision-Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>)**<br>
<sub>Wei Deng et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub ★&nbsp;8](<https://github.com/dw-dengwei/active-spatial-reasoning>)</sub>

`27` **[AdaDexTrack: Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking](<https://openaccess.thecvf.com/content/CVPR2026/papers/Adalibieke_AdaDexTrack_Dynamic_Modulation_for_Adaptive_and_Generalizable_Dexterous_Manipulation_Tracking_CVPR_2026_paper.pdf>)**<br>
<sub>Adalibieke, Jianibieke et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A1b4a30158b8acdea6abe24195fcb9c73248f8d4ac923a8c8e221d94983a594f1>)</sub>

`30` **[AdaNav: Adaptive Reasoning with Uncertainty for Vision-Language Navigation](<https://proceedings.mlr.press/v306/ding26r.html>)**<br>
<sub>Xin Ding et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.24387>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>6 papers · 2 repositories</sub>

`02` **[Advantage-Guided Query Policy Optimization for Incremental Vision-Language Object Detection](<https://arxiv.org/abs/2612.27992>)**<br>
<sub>Huaijie Wang et al. · arXiv 2612.27992 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27992>)</sub>

`08` **[Beyond Object-Centric Explanations: A Mechanistic View of Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2612.27517>)**<br>
<sub>Jie Cai et al. · arXiv 2612.27517 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27517>)</sub>

`10` **[CloudCLIP: Leveraging Point Clouds for Geolocalization of Images](<https://arxiv.org/abs/2612.28410>)**<br>
<sub>Noah Oberweis et al. · arXiv 2612.28410 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28410>)</sub>

`12` **[Coherent but Misleading: Benchmarking Harmful Intent Reasoning in Reframed Multimodal News](<https://arxiv.org/abs/2612.28186>)**<br>
<sub>Junfei Zhang et al. · arXiv 2612.28186 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28186>)</sub>

`21` **[ActiveScope: Actively Seeking and Correcting Perception for MLLMs](<https://proceedings.mlr.press/v306/wang26h.html>)**<br>
<sub>Yajing Wang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.24292>) · [GitHub ★&nbsp;5](<https://github.com/jasmine-ww/ActiveScope>)</sub>

`28` **[AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>)**<br>
<sub>Li'an Zhong et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.04908>) · [GitHub ★&nbsp;14](<https://github.com/XianguiKang/AdaIAT>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>4 papers · 2 repositories</sub>

`03` **[Anchor-Conditioned On-Policy Distillation for Concept Erasure in Text-to-Image Generative Models](<https://arxiv.org/abs/2612.28284>)**<br>
<sub>Uichan Lee, Sangheum Hwang · arXiv 2612.28284 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28284>) · [GitHub](<https://github.com/Coffeeloveman/AC-OPD>)</sub>

`11` **[CodeWeave: Code-Driven Data Synthesis for Interleaved Reasoning in Unified Multimodal Models](<https://arxiv.org/abs/2612.28943>)**<br>
<sub>Jing Jin et al. · arXiv 2612.28943 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28943>)</sub>

`17` **[Activation Steering of Video Generation Models via Reduced-Order Linear Optimal Control](<https://openreview.net/pdf?id=jzkIT7ApwP>)**<br>
<sub>Jihoon Hong et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Af6392b632663aa5c98873ff81e2a4507651ee088949abf9f767dfa0268baf0e3>) · [GitHub](<https://github.com/trustworthyrobotics/la-lqr>)</sub>

`22` **[AdDirector: Anchored Guidance for Generating Camera-Controllable Advertisement Videos](<https://openreview.net/pdf?id=guwdwpOuYH>)**<br>
<sub>Shiyue Zhang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ac99d94e89d808261ff185788e88b21602c4665fa94a5eef461e6f90af7f79cf1>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>3 papers</sub>

`04` **[Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation](<https://arxiv.org/abs/2612.28509>)**<br>
<sub>Zekai Sun et al. · arXiv 2612.28509 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28509>)</sub>

`05` **[Audio-NSP: Data-Centric Semi-Autoregressive Generation for Large Audio-Language Models](<https://arxiv.org/abs/2612.28142>)**<br>
<sub>Liang Cao et al. · arXiv 2612.28142 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28142>)</sub>

`09` **[Chao Phraya ASR: Open Thai and Isan Speech Recognition from Public Data](<https://arxiv.org/abs/2612.28904>)**<br>
<sub>Phurinat Polasa et al. · arXiv 2612.28904 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28904>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>2 papers · 1 repository</sub>

`07` **[Beyond Binary Selection: Fuzzy Granular Routing for Audio-Visual Test-Time Adaptation](<https://arxiv.org/abs/2612.28781>)**<br>
<sub>Yuanpeng He et al. · arXiv 2612.28781 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.28781>)</sub>

`24` **[AdShot: Benchmarking Multimodal Large Language Models for Video Advertisement Clipping](<https://openreview.net/pdf?id=LdyT9DvTWB>)**<br>
<sub>Wen Xie et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A07810275f923b8e83f2dadc0697347f9218a7b96052e2f9a679e0c320d297445>) · [GitHub ★&nbsp;1](<https://github.com/ostadabbas/AdShot>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
