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
### Top stories in the past 48 hours · 2026-12-22

1. [The U.S. House of Representatives passes AI chip export control bill 331-0 and sends it to the president.](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>49 sources · 71 reports</sub>
2. [Anthropic releases Opus 5.6 and restricts external pretraining research](<https://mmaihot.com/en/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>47 sources · 120 reports</sub>
3. [Anthropic releases Claude Opus 5.6 and Sonnet 5.6, topping evaluations but raising controversy over safety testing](<https://mmaihot.com/en/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>27 sources · 36 reports</sub>
4. [OpenAI releases a proof of the BSD rank conjecture; Lean checks it, but the mathematical community still needs to review it](<https://mmaihot.com/en/story/c30a606e-5db7-4434-bb85-cae10256ad30>)　<sub>31 sources · 38 reports</sub>
5. [OpenAI Skydive Launches on Windows, Free Trial for Plus Users for a Limited Time](<https://mmaihot.com/en/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182>)　<sub>17 sources · 277 reports</sub>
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
## Paper picks · 2026-12-22

**30 papers** · 6 topics · 9 repositories

**WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.30758>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30758>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.30758>) 12/21 · #8</sub>

**AdaReasoner: Dynamic Tool Orchestration for Iterative Visual Reasoning**<br>
<sub>[Paper](<https://openreview.net/pdf?id=nUGPEmQ2ut>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2601.18631>) · [GitHub](<https://github.com/ssmisya/AdaReasoner>) ★ 84</sub>

**AdaOcc: Adaptive 3D Occupancy Prediction for Embodied Tasks**<br>
<sub>[Paper](<https://openreview.net/pdf?id=QlTrxoZXUR>) · [Overview](<https://mmaihot.com/en/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub](<https://github.com/wangjl-nb/AdaOcc>) ★ 18</sub>

[All 30 picks](daily-papers/2026/2026-12-22.md) · [BibTeX](daily-papers/2026/2026-12-22.bib) · [JSON](daily-papers/2026/2026-12-22.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>8 papers · 3 repositories</sub>

`03` **[WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention](<https://arxiv.org/abs/2612.30758>)**<br>
<sub>Pengfei Wang et al. · arXiv 2612.30758 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30758>)</sub>

`06` **[Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents](<https://arxiv.org/abs/2612.22483>)**<br>
<sub>Zhaolin Sun et al. · arXiv 2612.22483 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.22483>) · [GitHub ★&nbsp;4](<https://github.com/zhaolin-Sun-AI/Uni-MapX>)</sub>

`09` **[AeroDive: Skydive as a Zero-Shot Pilot for Aerial Vision-Language Navigation](<https://arxiv.org/abs/2612.30655>)**<br>
<sub>Jiabin Lou et al. · arXiv 2612.30655 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30655>) · [GitHub ★&nbsp;14](<https://github.com/Admire-ljb/AeroDive>)</sub>

`11` **[AnchorPoint: Approach, Verify, and Commit for Zero-Shot Goal Navigation](<https://arxiv.org/abs/2612.30018>)**<br>
<sub>Jimmy Chiun et al. · arXiv 2612.30018 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30018>)</sub>

`13` **[AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning](<https://arxiv.org/abs/2612.31345>)**<br>
<sub>Rui Li et al. · arXiv 2612.31345 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.31345>)</sub>

`14` **[CHARM: Benchmarking Capability-to-Harm Generalization in Generalist Robot Policies](<https://arxiv.org/abs/2612.30271>)**<br>
<sub>Zhengxian Huang et al. · arXiv 2612.30271 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30271>)</sub>

`20` **[AdaOcc: Adaptive 3D Occupancy Prediction for Embodied Tasks](<https://openreview.net/pdf?id=QlTrxoZXUR>)**<br>
<sub>Jinglong Wang et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub ★&nbsp;18](<https://github.com/wangjl-nb/AdaOcc>)</sub>

`29` **[Adaptive Agent Selection and Interaction Network for Image-to-Point Cloud Registration](<https://ojs.aaai.org/index.php/AAAI/article/view/37329>)**<br>
<sub>Zhixin Cheng et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.05965>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>6 papers · 1 repository</sub>

`02` **[PITA: Unified Multimodal Flow Modeling in Raw Pixel Space](<https://arxiv.org/abs/2612.30448>)**<br>
<sub>Yi Zhang et al. · arXiv 2612.30448 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30448>) · [GitHub ★&nbsp;16](<https://github.com/yizhangagi/PITA>)</sub>

`05` **[RankGPO: Efficient Reward Alignment for Video Flow Models via Listwise Ranking](<https://arxiv.org/abs/2612.29448>)**<br>
<sub>Connor Dunlop, Pinar Yanardag · arXiv 2612.29448 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29448>)</sub>

`16` **[3D Point Splatting for mmWave Radar Novel View Synthesis](<https://openreview.net/pdf?id=d7DxwkjIJi>)**<br>
<sub>Adnan Armouti et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A45fe3c1570371bad418dfff01362c2c54597512f4b32f70ec62870768c225275>)</sub>

`17` **[ARGUS: Stacked Multi-View Identity Mosaic Injection for Subject-Preserving Video Generation](<https://openreview.net/pdf?id=Qlic1VUQ6h>)**<br>
<sub>Zijie Meng et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aff1f511cf8aa80ab5b1b1d798c961d6323c44154662399af7fb1c7878f050b98>)</sub>

`18` **[AVENUE: Audio-Video Editing Understanding and Evaluation](<https://openreview.net/pdf?id=yhjWPeN5lp>)**<br>
<sub>Hayeon Kim et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ae7017150344f8be3d330894a21fc48c23c17a276ee6392fadad688762201d540>)</sub>

`30` **[Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Adaptive_Auxiliary_Prompt_Blending_for_Target-Faithful_Diffusion_Generation_CVPR_2026_paper.pdf>)**<br>
<sub>Kwanyoung Lee et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.19158>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>5 papers · 3 repositories</sub>

`04` **[WorldWalker: Embodied Navigation as a Subtask for General-Purpose Agents](<https://arxiv.org/abs/2612.30215>)**<br>
<sub>Yang Zhou et al. · arXiv 2612.30215 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30215>) · [GitHub ★&nbsp;2](<https://github.com/ZYT-AIM/WorldWalker>)</sub>

`08` **[ARDrive: Adaptive Retrieval-Augmented Generation for Autonomous Driving](<https://arxiv.org/abs/2612.29987>)**<br>
<sub>Xiaohan Zhang et al. · arXiv 2612.29987 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29987>)</sub>

`10` **[Agentic Proofreading for Live-Cell Microscopy Tracking](<https://arxiv.org/abs/2612.30657>)**<br>
<sub>Yu Zhou et al. · arXiv 2612.30657 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.30657>)</sub>

`21` **[AdaReasoner: Dynamic Tool Orchestration for Iterative Visual Reasoning](<https://openreview.net/pdf?id=nUGPEmQ2ut>)**<br>
<sub>Mingyang Song et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2601.18631>) · [GitHub ★&nbsp;84](<https://github.com/ssmisya/AdaReasoner>)</sub>

`22` **[AdaTooler-V: Adaptive Tool-Use for Images and Videos](<https://aclanthology.org/2026.findings-acl.898.pdf>)**<br>
<sub>Chaoyang Wang et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.898>) · [GitHub ★&nbsp;73](<https://github.com/CYWang735/AdaTooler-V>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>5 papers · 1 repository</sub>

`12` **[Ansight: Answer-Sensitive, Spatially Diverse Visual Token Pruning](<https://arxiv.org/abs/2612.29796>)**<br>
<sub>Peyman Gholami et al. · arXiv 2612.29796 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29796>)</sub>

`24` **[Adapt-As-You-Walk Through the Clouds: Training-Free Online Test-Time Adaptation of 3D Vision-Language Foundation Models](<https://ojs.aaai.org/index.php/AAAI/article/view/37888>)**<br>
<sub>Mehran Tamjidi et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.15311>)</sub>

`25` **[Adapting In-context Generation for Enhanced Composed Image Retrieval](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Adapting_In-context_Generation_for_Enhanced_Composed_Image_Retrieval_CVPR_2026_paper.pdf>)**<br>
<sub>Li, Haiwen et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3Ab5e7b57d83df0f3764040ae213f2462887cc4a5ee4d071dab134893c173fe0ee>) · [GitHub ★&nbsp;2](<https://github.com/JThuge/DAIG>)</sub>

`26` **[Adapting MLLMs for Nuanced Video Retrieval](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4382.pdf>)**<br>
<sub>Piyush Nitin Bagad, Andrew Zisserman · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2512.13511>)</sub>

`27` **[Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Adapting_Point_Cloud_Analysis_via_Multimodal_Bayesian_Distribution_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Xingyu Zhu et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.22070>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>3 papers · 1 repository</sub>

`01` **[Drift-WAM: Tailoring Video and Action Objectives for One-Step World-Action Models](<https://arxiv.org/abs/2612.29867>)**<br>
<sub>Juil Koo et al. · arXiv 2612.29867 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.29867>)</sub>

`19` **[ActWorld: From Explorable to Interactive World Model via Action-Aware Memory](<https://openreview.net/pdf?id=DisAMFjByQ>)**<br>
<sub>Zhexiao Xiong et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aaea6a444a2c63946be122d90735fc757ecc248fa77a9e2f7f6572ef0f52e4675>) · [GitHub ★&nbsp;5](<https://github.com/Steven-Xiong/ActWorld>)</sub>

`23` **[AdaViewPlanner: Adapting Video Diffusion Models for Viewpoint Planning in 4D Scenes](<https://openreview.net/pdf?id=c2EfS9E5CJ>)**<br>
<sub>Yu Li et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2510.10670>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>3 papers</sub>

`07` **[A VLM and SAM 3 Pipeline for the VistaQA Zero-Shot Grounding Challenge](<https://arxiv.org/abs/2612.31126>)**<br>
<sub>Beomjin Ahn · arXiv 2612.31126 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.31126>)</sub>

`15` **[CaRP: Confidence and Reliability in Parsing](<https://arxiv.org/abs/2612.31361>)**<br>
<sub>Morgan Fung et al. · arXiv 2612.31361 · 2026-12-21 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.31361>)</sub>

`28` **[Adaptive Action Unit Injection for Context-Based Emotion Recognition with Large Vision-Language Models](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Action%20Unit%20Injection%20for%20Context-Based%20Emotion%20Recognition%20with%20Large%20Vision-Language%20Models>)**<br>
<sub>Jialin Guo et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3Afbad582f162fadf5e7e7fcad60898861745a2a2e9a4c40140a41b06958ef5093>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
