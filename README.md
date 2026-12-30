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
## Daily digest · 2026-12-30

- Anonymous upload of 18 million lines of Lean code claims to solve the main parts of the Langlands Program and the Grand Riemann Hypothesis　<sub>X</sub>
- Sand.ai open-sources 482B video-generation model MAGI-2; SGLang lowers the self-hosting cost of 10-second 720p audio-video clips to as little as \$0.031 per second　<sub>Jizhiliu</sub>
- 1X releases its 2026 update: NEO shifts to on-device autonomy and begins delivery　<sub>1X Research</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-30)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-30

1. [Google Confirms Gemini 4 Hydrogen and Carbon Code Were Stolen; FBI Joins Investigation](<https://mmaihot.com/en/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>114 sources · 166 reports</sub>
2. [Anthropic Disables Claude Hidden Device-Detection Module Umber Finch](<https://mmaihot.com/en/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>80 sources · 160 reports</sub>
3. [OpenAI Codex Cloud launches real-time browser previews of iPhone/iPad apps.](<https://mmaihot.com/en/story/1051afa3-1c47-4952-bebe-1f16bc9a4897>)　<sub>36 sources · 46 reports</sub>
4. [Trump refuses to sign the China chip-control bill, which will take effect automatically on January 1](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>31 sources · 416 reports</sub>
5. [Oracle reportedly arranges a \$15.7 billion loan from Broadcom to purchase OpenAI chips, the Jalapeño](<https://mmaihot.com/en/story/7452e395-1862-4f95-96da-36ed35efa0e3>)　<sub>13 sources · 13 reports</sub>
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
## Paper picks · 2026-12-30

**30 papers** · 8 topics · 9 repositories

**Gamma-Zero (\$γ\_0\$): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation**<br>
<sub>[Paper](<https://arxiv.org/abs/2612.44265>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44265>) · [Code](<https://github.com/Gamma-Robot/Gamma-Zero>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.44265>) Hot · #9</sub>

**AniCrafter: Customizing Realistic Human-Centric Animation via Avatar-Background Conditioning in Video Diffusion Models**<br>
<sub>[Paper](<https://arxiv.org/pdf/2505.20255>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2505.20255>) · [GitHub](<https://github.com/MyNiuuu/AniCrafter>) ★ 145</sub>

**AnchorSeg: Language Grounded Query Banks for Reasoning Segmentation**<br>
<sub>[Paper](<https://aclanthology.org/2026.acl-long.938.pdf>) · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub](<https://github.com/rui-qian/AnchorSeg>) ★ 20</sub>

[All 30 picks](daily-papers/2026/2026-12-30.md) · [BibTeX](daily-papers/2026/2026-12-30.bib) · [JSON](daily-papers/2026/2026-12-30.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>9 papers · 1 repository</sub>

`04` **[TerraWeld: Persistent 3D Worlds from Imperfect Generated Views](<https://arxiv.org/abs/2612.42213>)**<br>
<sub>Yuning Gong et al. · arXiv 2612.42213 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.42213>)</sub>

`21` **[Anchoring and Steering Diffusion: Enhancing the Faithfulness of Text-to-Image Generation at Inference Time](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10390.pdf>)**<br>
<sub>Xinyi Wang et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.26647>)</sub>

`23` **[AniCrafter: Customizing Realistic Human-Centric Animation via Avatar-Background Conditioning in Video Diffusion Models](<https://arxiv.org/pdf/2505.20255>)**<br>
<sub>Muyao Niu (The University of Tokyo) et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2505.20255>) · [GitHub ★&nbsp;145](<https://github.com/MyNiuuu/AniCrafter>)</sub>

`24` **[AniTales: End-to-End Multimodal Story Generation Through Natural Language Prompting (Student Abstract)](<https://doi.org/10.1609/aaai.v40i48.42181>)**<br>
<sub>Mrigendra Agrawal, Yunze Xiao · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.1609%2Faaai.v40i48.42181>)</sub>

`25` **[Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models](<https://openreview.net/pdf?id=DIPeQTxpe7>)**<br>
<sub>Marc Benedí San Millán et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2503.15996>)</sub>

`27` **[Anomagic: Crossmodal Prompt-driven Zero-shot Anomaly Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/37466>)**<br>
<sub>Yuxin Jiang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.10020>)</sub>

`28` **[AnomalyBrush: Highly-Aligned Anomaly Image Generation with a Dual-Branch Diffusion Model](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AnomalyBrush%3A%20Highly-Aligned%20Anomaly%20Image%20Generation%20with%20a%20Dual-Branch%20Diffusion%20Model>)**<br>
<sub>Gaoxiang Li et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A0ec42c1589d3bb9123451eaeb4c989c08175cb7d1c2de27eda675c8b69e1e34d>)</sub>

`29` **[AnomalyPainter: Vision-Language-Diffusion Synergy for Realistic and Diverse Unseen Industrial Anomaly Synthesis](<https://hongsong-wang.github.io/AAAI2026_Abstract/>)**<br>
<sub>Zhangyu Lai et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2503.07253>)</sub>

`30` **[Anti-Prompt: Image Protection against Text-Guided Image-to-Video Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/869.pdf>)**<br>
<sub>Yeonghwan Song et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.01499>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>5 papers · 2 repositories</sub>

`10` **[AGE: Aggregating Generations as Evidence for Composed Image Retrieval](<https://arxiv.org/abs/2612.41543>)**<br>
<sub>Yizheng Huang et al. · arXiv 2612.41543 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41543>)</sub>

`17` **[AnchorSeg: Language Grounded Query Banks for Reasoning Segmentation](<https://aclanthology.org/2026.acl-long.938.pdf>)**<br>
<sub>Rui Qian et al. · ACL 2026 · 2026-04-04 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub ★&nbsp;20](<https://github.com/rui-qian/AnchorSeg>)</sub>

`18` **[Anchored by an Afterthought: Cross-Modal Numerical Anchoring in VLM s](<https://aclanthology.org/2026.findings-emnlp.1999.pdf>)**<br>
<sub>Taehyeon Park et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3Ab540b808480d6786a5eb21c08341ca6ccf74227ffdcfc837e6729f0e6cb04977>) · [GitHub](<https://github.com/SNU-PI/vlm-anchoring>)</sub>

`19` **[Anchored, Not Graded: How Vision-Language Models Fail at Slant-from-Texture Perception](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6465.pdf>)**<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/title%3A9b52c4920ffa84ab1af8532f3389ac4ce7e59f2bee827c8bce5d34b37703df2b>)</sub>

`20` **[Anchored, Not Graded: Vision-Language Models Fail at Slant-from-Texture Perception](<https://doi.org/10.1007/978-3-032-37393-9_18>)**<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.1007%2F978-3-032-37393-9_18>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>4 papers · 2 repositories</sub>

`01` **[Chronicle: A Unified Data, Post-Training, and Evaluation Framework for Real-Time Dual-Brain Voice Agents](<https://arxiv.org/abs/2612.41890>)**<br>
<sub>Yangzhuo Li et al. · arXiv 2612.41890 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41890>) · [GitHub ★&nbsp;16](<https://github.com/NARUTO-2024/Chronicle>)</sub>

`05` **[Learning Transferable Interaction Capabilities in Omni-modal LLMs](<https://arxiv.org/abs/2612.31986>)**<br>
<sub>Xingrui Wang et al. · arXiv 2612.31986 · 2026-12-22 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.31986>) · [GitHub ★&nbsp;7](<https://github.com/facebookresearch/Omnistream>)</sub>

`12` **[ActBridge Agent: Task-Agnostic Code-as-Action for Bimanual Manipulation](<https://arxiv.org/abs/2612.44558>)**<br>
<sub>Honggang Jiang et al. · arXiv 2612.44558 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44558>)</sub>

`13` **[AdMuse Playable: An Agent for Automated Interactive Ad Production](<https://arxiv.org/abs/2612.42888>)**<br>
<sub>Tianyu Chang et al. · arXiv 2612.42888 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.42888>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>4 papers · 2 repositories</sub>

`02` **[Code2World2Action: Code-Guided World Action Models](<https://arxiv.org/abs/2612.42338>)**<br>
<sub>Wenrui Bao et al. · arXiv 2612.42338 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.42338>) · [GitHub ★&nbsp;4](<https://github.com/BWR-hhh/Coding-WAM>)</sub>

`03` **[Gamma-Zero (\$γ\_0\$): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation](<https://arxiv.org/abs/2612.44265>)**<br>
<sub>Jiakun Zheng et al. · arXiv 2612.44265 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44265>) · [GitHub ★&nbsp;5](<https://github.com/Gamma-Robot/Gamma-Zero>)</sub>

`14` **[AerialWAM: Reconstructive Aerial World Action Model for Open-world Semantic-level Object-goal Search](<https://arxiv.org/abs/2612.42894>)**<br>
<sub>Tongtong Feng et al. · arXiv 2612.42894 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.42894>)</sub>

`15` **[AeroEVA: Unified World Modeling and VLM Policy Learning for Embodied Aerial Search](<https://arxiv.org/abs/2612.44292>)**<br>
<sub>Tianyi Gao et al. · arXiv 2612.44292 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44292>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>3 papers · 1 repository</sub>

`06` **[Improving Generalist Policies via Contrastive Flow at Test-Time](<https://arxiv.org/abs/2612.27445>)**<br>
<sub>Dwip Dalal et al. · arXiv 2612.27445 · 2026-12-18 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27445>) · [GitHub ★&nbsp;12](<https://github.com/dwipddalal/ContrastFlow>)</sub>

`08` **[ABot-Sim 0: From Sim-Ready 3D Assets to Real-World Robotic Manipulation](<https://arxiv.org/abs/2612.45318>)**<br>
<sub>Yumin Liu et al. · arXiv 2612.45318 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.45318>)</sub>

`09` **[ACA: Adaptive Action Chunking for Efficient Vision-Language-Action Asynchronous Inference](<https://arxiv.org/abs/2612.44403>)**<br>
<sub>Sifan Zhou et al. · arXiv 2612.44403 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.44403>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>3 papers · 1 repository</sub>

`07` **[Simmer: A Scalable Pretraining Recipe for Video-Text Encoders](<https://openreview.net/pdf?id=EYFTk3vtZR>)**<br>
<sub>Bingliang Zhang et al. · NeurIPS 2026 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/title%3Ae7e1c1ec977de433bc4a51d78cbbc1d0f785c6b204e332038ce7e23b24f59272>)</sub>

`16` **[AnchorPrune: Relevance-Anchored Contextual Expansion for Visual Token Pruning](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4783.pdf>)**<br>
<sub>Kyuan Oh, Bumsoo Kim · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2607.07033>) · [GitHub ★&nbsp;3](<https://github.com/MULTI-cau/AnchorPrune>)</sub>

`22` **[Angular Networks: Low-Bit Learning from Randomized Similarity Estimators](<https://openreview.net/pdf?id=ArO2Yj6xnL>)**<br>
<sub>Ali Ahmed et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A3e50965cf1eea670ee8c93d820513fe53b66fd551267563e5d19a4072d368a62>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>1 paper</sub>

`11` **[Accent Bias in Automatic Speech Recognition for South and Southeast Asian English Speakers](<https://arxiv.org/abs/2612.41478>)**<br>
<sub>Hasini Jasthi et al. · arXiv 2612.41478 · 2026-12-29 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41478>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>1 paper</sub>

`26` **[Animation2Code: Evaluating Temporal Visual Reasoning in Video-to-Code Generation](<https://openreview.net/pdf?id=veADXfstkO>)**<br>
<sub>Anya Ji et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A13cd04224738bee03c56ad0814eee7cd56038dcf50bc9d8e070c16e6bd68c4fb>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
