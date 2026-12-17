<h1 align="center"><img src="assets/logo.png" width="36" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT</h1>

<p align="center"><strong>Five stories to catch up on multimodal AI. Daily papers with code and citations.</strong></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb?labelColor=111c34" alt="Multimodal AI HOT"></a>
  <a href="#agent"><img src="https://img.shields.io/badge/MCP-10_tools-7c3aed?labelColor=111c34" alt="MCP · 10 tools"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub Stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong> · <a href="README.ja.md">日本語</a><br>
  <a href="#papers">Papers</a> · <a href="#news">Daily digest</a> · <a href="#agent">Agents</a> · <a href="https://mmaihot.com/feed/daily.xml">RSS</a></p>

<div align="center">

<!-- spotlight:start -->
| 🔥 Code picks · 2026-12-18 | GitHub |
| :--- | ---: |
| **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)** | [★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>) |
| **[Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams](<https://arxiv.org/abs/2612.12697>)** | [★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>) |
| **[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](<https://arxiv.org/abs/2612.14829>)** | [★&nbsp;47](<https://github.com/HengtaoWu/xlive>) |

**[All 30 picks ↓](#papers)** · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [Archive](daily-papers/README.md)
<!-- spotlight:end -->

</div>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="assets/overview-en.png" width="100%" alt="The top five stories of the past 48 hours alongside the Multimodal Astrolabe and live news feed."></a>
</p>

**223 reports. One spot on the chart.** Open [OpenAI Skydive](https://mmaihot.com/en/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182), the second story above, to compare coverage from 73 sources or go straight to the [MacStories hands-on review](https://mmaihot.com/en/items/r78zptyxt391v2iicti00f7e6).

On the [Multimodal Astrolabe](https://mmaihot.com/en), select **World Models** to see events from the past 48 hours. Follow the [live reports](https://mmaihot.com/en/all?direction=world-model) or browse [world model papers](https://mmaihot.com/en/papers?direction=world-model).

<a id="news"></a>

<!-- today:start -->
## 🗞️ Multimodal Daily · 2026-12-17

- [GPT-6.3 Astra multimodal tests: shredded paper, redacted screenshots, and handwriting restoration](<https://mmaihot.com/en/items/lie1418rz0y56sqn8zk9yqeed>)　<sub>AI Era</sub>
- [Meta released Muse Image 2 and Muse Video 2 and made them available through Muse and the Meta API.](<https://mmaihot.com/en/items/es2jmwg3326if5azffes808dj>)　<sub>TestingCatalog</sub>
- [Chelsea Finn announces that training of Physical Intelligence's π₁ multimodal model is complete](<https://mmaihot.com/en/items/j96rpcrbot11y9pqvwn6uw3rl>)　<sub>Chelsea Finn</sub>
- [Google Releases Gemini Live 1 and Full-Duplex Gemini Live Duplex 1](<https://mmaihot.com/en/items/tw16qxl2g02d3l031cdeqnhmv>)　<sub>9to5Google</sub>
- [Epoch AI tests the limits of mathematical reasoning scaling: experiments with GPT-6 Astra and GPT-6.2 Astra on FrontierMath Erdős](<https://mmaihot.com/en/items/wrzkyjla5g7hbou03f8t1qn6r>)　<sub>Epoch AI</sub>

[Read this issue](https://mmaihot.com/en/daily/2026-12-17) · [All digests](https://mmaihot.com/en/daily) · [Daily RSS](https://mmaihot.com/feed/daily.xml)
<!-- today:end -->

<a id="agent"></a>

## 🤖 Bring two papers to your reading group

**How does a model keep up with a live video stream?** Give this prompt to an agent with web access.

```text
Compare the abstracts. What work does each model skip in a live stream?
https://mmaihot.com/api/research/papers/arxiv:2612.24502
https://mmaihot.com/api/research/papers/arxiv:2612.17232
Make a table of inputs, caching and response timing. Link to both papers
and their code. Flag anything the abstracts leave open.
```

| Paper | What changes | Code |
| --- | --- | --- |
| [TileStream](https://arxiv.org/abs/2612.24502) | Merges predictable regions into larger tiles so each frame needs fewer visual tokens. | [GitHub](https://github.com/kcz358/TileStream) |
| [EfficientStream](https://arxiv.org/abs/2612.17232) | Caches older chunks on disk. A question about the past can reuse that cache without encoding the frames again. | [GitHub](https://github.com/ahmedheakl/EfficientStream) |

**For regular searches**, add `https://mmaihot.com/api/mcp` to a client that supports Streamable HTTP. The tools are read-only and require no API key. [MCP setup and API examples](https://mmaihot.com/en/agent)

<details>
<summary><b>Search the archive offline</b></summary>

[Download the Hub](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) and open the extracted folder with a local agent. Pick a skill to [summarize a digest](skills/multimodal-daily-brief/SKILL.md), [find papers](skills/multimodal-paper-scout/SKILL.md) or [compare related work](skills/multimodal-related-work/SKILL.md).

With Git and Node.js 24, run the following commands to find five recent video papers.

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic video --limit 5
```

</details>

<a id="papers"></a>

<!-- papers:start -->
## 📚 Daily paper picks · 2026-12-18

**30 picks · 28 distinct papers · 7 topics · 16 GitHub repos**

[Generation &amp; 3D 8](#picks-generation) · [Video Understanding 5](#picks-video) · [Agents 3](#picks-agent) · [General Research 3](#picks-foundation) · [World Models 1](#picks-world-model) · [Spatial &amp; Embodied AI 4](#picks-embodied) · [Audio &amp; Speech 4](#picks-audio)

[Full author list](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [Archive](daily-papers/README.md)

<sub>Numbers follow the original list. Shared links are grouped together. Stars reflect the count at indexing.</sub>

<a id="picks-generation"></a>

### 🎨 Generation &amp; 3D　<sub>[More papers](https://mmaihot.com/en/papers?direction=generation) · [↑](#papers)</sub>

`01` **[Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation](<https://arxiv.org/abs/2612.25958>)**<br>
<sub>Lionel Deng et al. · arXiv 2612.25958 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.25958>) · [GitHub ★&nbsp;6](<https://github.com/DAGroup-PKU/PixVerse-Omni>)</sub>

`02` **[Causal Parallel Decoding Distillation for Few-Step Autoregressive Video Generation](<https://arxiv.org/abs/2612.27215>)**<br>
<sub>Chao Liu et al. · arXiv 2612.27215 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27215>)</sub>

`07` **[IDEdit: IDentity-Preserving Post-Training for Faithful Video Editing](<https://arxiv.org/abs/2612.25016>)**<br>
<sub>Yidong Huang et al. · arXiv 2612.25016 · 2026-12-16 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.25016>)</sub>

`14` **[Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams](<https://arxiv.org/abs/2612.12697>)**<br>
<sub>Dingcheng Zhen et al. · arXiv 2612.12697 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.12697>) · [GitHub ★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>)</sub>

`15` **[MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion](<https://arxiv.org/abs/2612.13005>)**<br>
<sub>Minkyung Kwon et al. · arXiv 2612.13005 · 2026-12-09 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.13005>) · [GitHub ★&nbsp;40](<https://github.com/naver-ai/metro-mesh>)</sub>

`16` **[AV-Edit: Multimodal Generative Sound Effect Editing via Audio-Visual Semantic Joint Control](<https://ojs.aaai.org/index.php/AAAI/article/view/39298>)**<br>
<sub>Xinyue Guo et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2511.21146>)</sub>

`23` **[AVGen-Bench: A Task-Driven Benchmark for Multi-Granular Evaluation of Text-to-Audio-Video Generation](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26t/zhou26t.pdf>)**<br>
<sub>Ziwei Zhou et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2604.08540>) · [GitHub ★&nbsp;39](<https://github.com/microsoft/AVGen-Bench>)</sub>

`30` **[AVTok: 1D Unified Tokenization for Holistic Audio-Video Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf>)**<br>
<sub>Trung Kien Pham et al. · ECCV 2026 · 2026-06-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.30811>) · [GitHub ★&nbsp;13](<https://github.com/HKUST-LongGroup/AVTok>)</sub>

<a id="picks-video"></a>

### 🎬 Video Understanding　<sub>[More papers](https://mmaihot.com/en/papers?direction=video) · [↑](#papers)</sub>

`03` **[Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation](<https://arxiv.org/abs/2612.26075>)**<br>
<sub>Junwei Chen et al. · arXiv 2612.26075 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.26075>) · [GitHub ★&nbsp;1](<https://github.com/PolyU-VCLab/StreamDuo>)</sub>

`11` **[StreamJIT: Duplex inference for Timely Proactive Video Interaction](<https://arxiv.org/abs/2612.15490>)**<br>
<sub>Xuyi Yang et al. · arXiv 2612.15490 · 2026-12-10 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.15490>) · [GitHub ★&nbsp;16](<https://github.com/YXY0807/StreamJIT>)</sub>

`18` **[AV-SyncME: Physics-Driven Audio-Visual Gating for In-the-Wild Micro-Expression Spotting](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AV-SyncME%3A%20Physics-Driven%20Audio-Visual%20Gating%20for%20In-the-Wild%20Micro-Expression%20Spotting>)**<br>
<sub>Yigui Feng et al. · ACM MM 2026 · 2026-07-09 · [Overview](<https://mmaihot.com/en/papers/title%3A8fbbeca527b9a919b01c195b947bb86073096b96652b19419764a76e960bfe1a>)</sub>

`21` **[AVATAR: Reinforcement Learning to See, Hear, and Reason Over Video](<https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_AVATAR_Reinforcement_Learning_to_See_Hear_and_Reason_Over_Video_CVPR_2026_paper.pdf>)**<br>
<sub>Yogesh Kulkarni, Pooyan Fazli · CVPR 2026 · 2026-02-20 · [Overview](<https://mmaihot.com/en/papers/title%3A5ef7accea4911ad8a4678445d3e78badce55c4f08ddaa5738bf419bd45dc38cb>)</sub>

`29` **[AVSC ap: Orchestrating Audio-Visual Synergy for Omni-modal Video Captioning](<https://aclanthology.org/2026.emnlp-main.1433.pdf>)**<br>
<sub>Yanghai Wang et al. · EMNLP 2026 · 2026-08-20 · [Overview](<https://mmaihot.com/en/papers/title%3A5771bd7198036315af9087f8deafc490a312495856d3cea06f60b026e92b50cf>)</sub>

<a id="picks-agent"></a>

### 🤖 Agents　<sub>[More papers](https://mmaihot.com/en/papers?direction=agent) · [↑](#papers)</sub>

`04` **[JevAgent: Bringing Decision Models into Agent Systems](<https://arxiv.org/abs/2612.26255>)**<br>
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;3](<https://github.com/taoszhang/JevAgent>)</sub>

`13` **[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](<https://arxiv.org/abs/2612.14829>)**<br>
<sub>Hengtao Wu et al. · arXiv 2612.14829 · 2026-12-10 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.14829>) · [GitHub ★&nbsp;47](<https://github.com/HengtaoWu/xlive>)</sub>

`19` `20` **[AVA: Attentive VLM Agent for Mastering StarCraft II](<https://aclanthology.org/2026.findings-acl.208.pdf>)**<br>
<sub>Weiyu Ma et al. · ACL 2026 · 2026-04-04 · [Overview 19](<https://mmaihot.com/en/papers/title%3Af8b2483be83bd01ac301fe17eca15ae4ccf7af4289a411adfa76b2c36d4048ce>) · [Overview 20](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.208>) · [GitHub ★&nbsp;42](<https://github.com/camel-ai/VLM-Play-StarCraft2>)</sub>

<a id="picks-foundation"></a>

### 🧠 General Research　<sub>[More papers](https://mmaihot.com/en/papers?direction=foundation) · [↑](#papers)</sub>

`05` **[Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis](<https://arxiv.org/abs/2612.27231>)**<br>
<sub>Shilong Zhang et al. · arXiv 2612.27231 · 2026-12-17 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.27231>)</sub>

`12` **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)**<br>
<sub>Junjie Zhou et al. · arXiv 2612.15097 · 2026-12-10 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.15097>) · [GitHub ★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>)</sub>

`27` **[AVIS: Adaptive Test-Time Scaling for Vision–Language Models](<https://openreview.net/pdf?id=k6TG2sm2Hc>)**<br>
<sub>Ahmadreza Jeddi et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3Ae73589f672b42950639f9519a39b86e8c2f7f8605af31e2ccea42c618451b66f>) · [GitHub ★&nbsp;5](<https://github.com/SamsungLabs/avis>)</sub>

<a id="picks-world-model"></a>

### 🌍 World Models　<sub>[More papers](https://mmaihot.com/en/papers?direction=world-model) · [↑](#papers)</sub>

`06` **[Grounding Dexterous World Action Models in Physical Representations](<https://arxiv.org/abs/2612.24998>)**<br>
<sub>Chaojian Shi et al. · arXiv 2612.24998 · 2026-12-16 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.24998>) · [GitHub ★&nbsp;4](<https://github.com/Sage-PhysicalAI/Sage-DexMan>)</sub>

<a id="picks-embodied"></a>

### 🦾 Spatial &amp; Embodied AI　<sub>[More papers](https://mmaihot.com/en/papers?direction=embodied) · [↑](#papers)</sub>

`08` **[What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models](<https://arxiv.org/abs/2612.23105>)**<br>
<sub>Shuai Liu et al. · arXiv 2612.23105 · 2026-12-16 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.23105>) · [GitHub ★&nbsp;2](<https://github.com/choiszt/context-for-vla>)</sub>

`09` **[Knowing When to Stop: Risk-Controlled Internal Stopping for Vision-Language-Action Policies](<https://arxiv.org/abs/2612.19947>)**<br>
<sub>Zerui Yang et al. · arXiv 2612.19947 · 2026-12-15 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.19947>)</sub>

`10` **[PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](<https://arxiv.org/abs/2612.19034>)**<br>
<sub>Sara Pieri et al. · arXiv 2612.19034 · 2026-12-14 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2612.19034>) · [GitHub ★&nbsp;3](<https://github.com/sarapieri/plami>)</sub>

`25` `26` **[AVI-HT: Adaptive Vision-IMU Fusion for 3D Hand Tracking](<https://openreview.net/pdf?id=CzwKVs3kov>)**<br>
<sub>Ziyi Kou et al. · NeurIPS 2026 · 2026-09-24 · [Overview 25](<https://mmaihot.com/en/papers/title%3Ac0f86739f7b04b34931495e7766d31b424f6646aa3507acda458e744006a31b3>) · [Overview 26](<https://mmaihot.com/en/papers/title%3A066df914b42928fd5876970ff7055999b3a8f89f61b8920dace454e8fe8156da>)</sub>

<a id="picks-audio"></a>

### 🎧 Audio &amp; Speech　<sub>[More papers](https://mmaihot.com/en/papers?direction=audio) · [↑](#papers)</sub>

`17` **[AV-SSAN: Audio-Visual Selective DOA Estimation Through Explicit Multi-Band Semantic-Spatial Alignment](<https://ojs.aaai.org/index.php/AAAI/article/view/39175>)**<br>
<sub>Yu Chen et al. · AAAI 2026 · 2025-11-08 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2507.07384>)</sub>

`22` **[AVERE: Improving Audiovisual Emotion Reasoning with Preference Optimization](<https://openreview.net/pdf?id=td682AAuPr>)**<br>
<sub>Ashutosh Chaubey et al. · ICLR 2026 · 2026-01-25 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2602.07054>)</sub>

`24` **[AVI-Bench: Toward Human-like Audio-Visual Intelligence of Omni-MLLMs](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ks/wang26ks.pdf>)**<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [Overview](<https://mmaihot.com/en/papers/arxiv%3A2606.07643>)</sub>

`28` **[AVOC: Enhancing Hour-Level Audio-Video Understanding in Omni-Modal LLMs via Retrieval-Inspired Token Compression](<https://openreview.net/pdf?id=FW6UJyDapH>)**<br>
<sub>Yijing Chen et al. · NeurIPS 2026 · 2026-09-24 · [Overview](<https://mmaihot.com/en/papers/title%3A75de5a12973ff6b92a998e500a526d9b9be4e366a48bb1cfd36abed69232c798>) · [GitHub ★&nbsp;1](<https://github.com/YJCX330/AVOC>)</sub>

[↑ All topics](#papers)
<!-- papers:end -->

## ⭐ Follow a research topic

- **Track a release** on the [48-hour chart](https://mmaihot.com/en/hot) or follow individual reports in the [live feed](https://mmaihot.com/en/all).
- **Find implementations** by [GitHub stars gained in the past week](https://mmaihot.com/en/papers?sort=github-growth) or browse [CVPR 2026 papers](https://mmaihot.com/en/conferences?venue=CVPR&year=2026).
- **Subscribe** by [email](https://mmaihot.com/en/subscribe), [daily RSS](https://mmaihot.com/feed/daily.xml) or [selected stories](https://mmaihot.com/feed.xml).

Star the repository to find the next edition. For missing papers, broken links or corrections, [send feedback with a source](https://mmaihot.com/en/feedback).

<details>
<summary>Archive dates and downloads</summary>

[GitHub Actions](.github/workflows/publish-research-hub.yml) syncs published [digests](daily/README.md) and [daily picks](daily-papers/README.md) twice a day. Each paper edition targets 30 recommendations. Its date is the recommendation date in Beijing, also recorded as `pushedOn` in each [topic file](daily-papers/topics/). The [arXiv archive](papers/) uses announcement dates. [Edition checksums](status.json) cover paper IDs.

</details>

## Credits and licensing

[AIHOT](https://github.com/KKKKhazix/AIHOT) inspired the website and [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) inspired the archive and agent integration. Thanks to both teams for sharing their work.

Multimodal AI HOT curates its own picks and readings. Articles, papers and images belong to their respective authors and publishers. See [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE) for attribution and scope.
