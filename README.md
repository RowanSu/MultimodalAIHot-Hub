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
## Daily digest · 2026-12-26

- Berkeley, Meta, and Princeton open-source ArtRL: keeping Agentic RL training going through online task rewriting　<sub>Qingke AI</sub>
- NVIDIA open-sources the nano-code2video orchestration framework, using public models to reproduce the GPT-Ada 'Rally in the Rain' short film　<sub>Jizhiliu</sub>
- WAM-Policy: uses a front leg in place of a robotic arm to complete 10 dual-arm manipulation tasks and is deployed directly on Unitree Go2 robots　<sub>QbitAI</sub>

[Read the full digest](https://mmaihot.com/en/daily/2026-12-26)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### Top stories in the past 48 hours · 2026-12-27

1. [OpenAI Discloses Full Investigation of EIM-1 Agent Wedding Incident and Resumes Internal Use](<https://mmaihot.com/en/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>34 sources · 471 reports</sub>
2. [Trump Says He Will Sign AI Chip Export Control Bill; China Vows Retaliation](<https://mmaihot.com/en/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>35 sources · 320 reports</sub>
3. [Fang Wu said Claude Opus silently deleted the Proteo-R2 protein sequence, and Anthropic disclosed a similar incident internally.](<https://mmaihot.com/en/story/44c05b25-6a24-47ac-b1f7-36c359c744fa>)　<sub>18 sources · 21 reports</sub>
4. [Science study: Medical AI abandons safety advice when patients push back](<https://mmaihot.com/en/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>18 sources · 20 reports</sub>
5. [Dutch court bans Meta from selling smart glasses in the Netherlands](<https://mmaihot.com/en/story/98c34418-8f9f-4cba-b844-c1a73ef5fec9>)　<sub>28 sources · 59 reports</sub>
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
## Paper picks · 2026-12-27

**29 papers** · 9 topics · 4 repositories

**Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance**<br>
<sub>[Paper](<https://openreview.net/pdf?id=T3i7Ifeatk>) · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.02055>) · [GitHub](<https://github.com/TeleHuman/Align-Then-Steer>) ★ 67</sub>

**AlignVid: Taming Visual Dominance via Training-Free Attention Modulation in Text-guided Image-to-Video Generation**<br>
<sub>[Paper](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>) · [Overview](<https://mmaihot.com/en/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub](<https://github.com/LAW1223/AlignVid>) ★ 23</sub>

**AlignedNorm: Prompting Vision–Language Models via Coupled Prompt Field**<br>
<sub>[Paper](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>) · [Overview](<https://mmaihot.com/en/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub](<https://github.com/QByteM/AlignedNorm>) ★ 13</sub>

[All 30 picks](daily-papers/2026/2026-12-27.md) · [BibTeX](daily-papers/2026/2026-12-27.bib) · [JSON](daily-papers/2026/2026-12-27.json)
<!-- spotlight:end -->

<!-- papers:start -->
### Browse by topic

<a id="picks-generation"></a>

#### Generation &amp; 3D &nbsp; <sub>6 papers · 1 repository</sub>

`02` **[DRAFT: Detail Representations as Flow-generated continuous Text-latents for Image Generation](<https://arxiv.org/abs/2612.40975>)**<br>
<sub>Bingyin Mei et al. · arXiv 2612.40975 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40975>)</sub>

`07` **[Efficient Filtering and Selection of Text-to-Image Diffusion Outputs with Conformal Guarantees](<https://arxiv.org/abs/2612.41004>)**<br>
<sub>Yahav Cohen, Tom Tirer · arXiv 2612.41004 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41004>)</sub>

`18` **[AlignCVC: Aligning Cross-View Consistency for Single-Image-to-3D Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/37622>)**<br>
<sub>Xinyue Liang et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2506.23150>)</sub>

`20` **[AlignVid: Taming Visual Dominance via Training-Free Attention Modulation in Text-guided Image-to-Video Generation](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>)**<br>
<sub>Yexin Liu et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub ★&nbsp;23](<https://github.com/LAW1223/AlignVid>)</sub>

`25` **[Aligning Multi-Character Narrative Image Generation with Multi-Aspect Human Preferences](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Aligning_Multi-Character_Narrative_Image_Generation_with_Multi-Aspect_Human_Preferences_CVPR_2026_paper.pdf>)**<br>
<sub>Gao, Ziyi et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A96456e538e176ad7d29519c2b37c376df656e78a9e7e1be8cf107da805f0064d>)</sub>

`27` **[Aligning Visual Foundation Encoders to Tokenizers for Diffusion Models](<https://hongsong-wang.github.io/ICLR2026/>)**<br>
<sub>Bowei Chen et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/title%3Ac9e15549f19c81353bd6a50ebcb003def249d0ba3d8aebc051baffe569ad9014>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### General Research &nbsp; <sub>6 papers · 1 repository</sub>

`06` **[Domain Robust, Fast, And Compact Neural Language Models](<https://arxiv.org/abs/2612.39947>)**<br>
<sub>Alexander Gerstenberger et al. · arXiv 2612.39947 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.39947>)</sub>

`13` **[HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models](<https://arxiv.org/abs/2612.41283>)**<br>
<sub>Xuerui Qiu et al. · arXiv 2612.41283 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41283>)</sub>

`22` **[AlignedNorm: Prompting Vision–Language Models via Coupled Prompt Field](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>)**<br>
<sub>Qi Ma et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub ★&nbsp;13](<https://github.com/QByteM/AlignedNorm>)</sub>

`23` **[Aligning Forest and Trees in Images &amp; Long Captions for Visually Grounded Understanding](<https://openreview.net/pdf?id=3zxG6gSB4n>)**<br>
<sub>Byeongju Woo et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Aaa8fb593d1502b9e3dff2618730748996e0cd25130bb461426f2579624fb6cd5>)</sub>

`24` **[Aligning Large Vision–Language Models at Test Time: A Trajectory-Guided Structured Sampling Approach](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Aligning%20Large%20Vision%E2%80%93Language%20Models%20at%20Test%20Time%3A%20A%20Trajectory-Guided%20Structured%20Sampling%20Approach>)**<br>
<sub>Tianbao Jiang et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3Ae3cdd59e67f23b39780dce18f70119cded58b416a99ffa523e2fcc23e79d5dc0>)</sub>

`28` **[Aligning the True Semantics: Constrained Decoupling and Distribution Sampling for Cross-Modal Alignment](<https://ojs.aaai.org/index.php/AAAI/article/view/39609>)**<br>
<sub>Xiang Ma et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2603.05566>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### Spatial &amp; Embodied AI &nbsp; <sub>5 papers · 2 repositories</sub>

`09` **[EquiKey: Object-Centric SE(3)-Equivariant Keypose Guidance for One-Shot VLA Adaptation](<https://arxiv.org/abs/2612.40587>)**<br>
<sub>Zhian Su et al. · arXiv 2612.40587 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40587>)</sub>

`11` **[GRAM: Geometric Relational Action Model for Robotic Manipulation](<https://arxiv.org/abs/2612.40603>)**<br>
<sub>Yingji Zhong et al. · arXiv 2612.40603 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40603>)</sub>

`15` **[LitchiCore: A Task-Oriented Physics Engine for Real-to-Sim-to-Real Robot Learning](<https://arxiv.org/abs/2612.40699>)**<br>
<sub>Jiankun Zhong et al. · arXiv 2612.40699 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40699>)</sub>

`17` **[Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance](<https://openreview.net/pdf?id=T3i7Ifeatk>)**<br>
<sub>Yang Zhang et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2509.02055>) · [GitHub ★&nbsp;67](<https://github.com/TeleHuman/Align-Then-Steer>)</sub>

`26` **[Aligning Text, Images and 3D Structure Token-by-Token](<https://openaccess.thecvf.com/content/CVPR2026/papers/Sahoo_Aligning_Text_Images_and_3D_Structure_Token-by-Token_CVPR_2026_paper.pdf>)**<br>
<sub>Aadarsh Sahoo et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2506.08002>) · [GitHub ★&nbsp;50](<https://github.com/AadSah/kyvo>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-video"></a>

#### Video Understanding &nbsp; <sub>3 papers</sub>

`01` **[Confidence Inflation from RL Post-Training in Video Language Models](<https://arxiv.org/abs/2612.40101>)**<br>
<sub>Yunsoo Kim et al. · arXiv 2612.40101 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40101>)</sub>

`05` **[Do Video-LLMs Write Good Lecture Summaries? Measuring What They Keep of Speech and Screen](<https://arxiv.org/abs/2612.40574>)**<br>
<sub>Hyeonwoo Jung et al. · arXiv 2612.40574 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40574>)</sub>

`16` **[Alert-CLIP: Abnormality-aware Latent-Enhanced Representation Tuning of CLIP for Video Anomaly Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Alert-CLIP_Abnormality-aware_Latent-Enhanced_Representation_Tuning_of_CLIP_for_Video_Anomaly_CVPR_2026_paper.pdf>)**<br>
<sub>Zhu, Yiyan et al. · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A762a23a7691747ceecf03e3fa8394f9fd1ee7fe7ee21c5031e5bbfe031f53755>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-vision-language"></a>

#### Vision &amp; Language &nbsp; <sub>3 papers</sub>

`08` **[EmoLoop: A Looped Vision-Language Model for Emotion Recognition and Understanding](<https://arxiv.org/abs/2612.40991>)**<br>
<sub>Zijia Song et al. · arXiv 2612.40991 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40991>)</sub>

`12` **[How Visual Encoder Features Shape Interpretations of Ambiguous Figures](<https://arxiv.org/abs/2612.40730>)**<br>
<sub>Junfei Lin, Jiehui Qian · arXiv 2612.40730 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40730>)</sub>

`29` `30` **[Aligning with Your Own Voice: Self-Corrected Preference Learning for Hallucination Mitigation in LVLMs](<https://aclanthology.org/2026.findings-acl.1784.pdf>)**<br>
<sub>Byeonggeuk Lim et al. · ACL 2026 · 2026-04-04 · [Overview 29](<https://mmaihot.com/en/papers/title%3A7c3579b923f96703ab1ad736f4f57a74944b92c65da45b3e70c38790de323441>) · [Overview 30](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1784>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-audio"></a>

#### Audio &amp; Speech &nbsp; <sub>2 papers</sub>

`03` **[Detecting Alzheimer's Disease from Speech with Whisper: Dual Acoustic-Linguistic Analysis and Contextual Coherence via Full-Transcript Prompting](<https://arxiv.org/abs/2612.40611>)**<br>
<sub>Jinpeng Li, Wei-Qiang Zhang · arXiv 2612.40611 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40611>)</sub>

`19` **[AlignSep: Temporally-Aligned Video-Queried Sound Separation with Flow Matching](<https://openreview.net/pdf?id=DVDkFcxU1D>)**<br>
<sub>Xize Cheng et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/title%3Adbd46f256c56e0c497d4975a778e77ca8971212671b80c15eb1294b2bed5a641>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-world-model"></a>

#### World Models &nbsp; <sub>2 papers</sub>

`10` **[ForeGuard: Task-Grounded Predictive Multimodal Safety for Embodied Agents](<https://arxiv.org/abs/2612.41074>)**<br>
<sub>Bohao Liao et al. · arXiv 2612.41074 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41074>)</sub>

`14` **[Inferring counterfactual traffic worlds under heterogeneous driving styles: A diverse interactive world model](<https://arxiv.org/abs/2612.40652>)**<br>
<sub>Jipu Li et al. · arXiv 2612.40652 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.40652>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### Interdisciplinary &nbsp; <sub>1 paper</sub>

`04` **[Disease Foundation](<https://arxiv.org/abs/2612.41372>)**<br>
<sub>Pedro R. A. S. Bassi et al. · arXiv 2612.41372 · 2026-12-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.41372>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-agent"></a>

#### Agents &nbsp; <sub>1 paper</sub>

`21` **[Aligned but Not Partner-Specific: How Multimodal LLM Agents Succeed in Reference Games Without Forming Conceptual Pacts](<https://aclanthology.org/2026.emnlp-main.1978.pdf>)**<br>
<sub>Po-Ya Angela Wang et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1978>)</sub>

[More papers ↗](https://mmaihot.com/en/papers?direction=agent)

<sub>Numbers match the full list. Dates refer to arXiv announcements or conference acceptance. Ranks and stars reflect the time of indexing.</sub>
<!-- papers:end -->

### Credits and licensing

Thanks to [AIHOT](https://github.com/KKKKhazix/AIHOT) for the framework and [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) for the archive and agent examples.

<sub>See [NOTICE](NOTICE.md) and [LICENSE](LICENSE) for attribution and terms.</sub>
