<h1 align="center"><img src="assets/logo.png" width="36" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT</h1>

<p align="center"><strong>マルチモーダル AI の注目ニュース 5 件と、コードや引用情報を添えた毎日の論文リスト。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb?labelColor=111c34" alt="Multimodal AI HOT"></a>
  <a href="#agent"><img src="https://img.shields.io/badge/MCP-10_tools-7c3aed?labelColor=111c34" alt="MCP · 10 tools"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub Stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <strong>日本語</strong><br>
  <a href="#papers">論文</a> · <a href="#news">日報</a> · <a href="#agent">エージェント</a> · <a href="https://mmaihot.com/feed/daily.xml">RSS</a></p>

<div align="center">

<!-- spotlight:start -->
| 🔥 コード付き論文 · 2026-12-18 | GitHub |
| :--- | ---: |
| **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)** | [★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>) |
| **[Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams](<https://arxiv.org/abs/2612.12697>)** | [★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>) |
| **[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](<https://arxiv.org/abs/2612.14829>)** | [★&nbsp;47](<https://github.com/HengtaoWu/xlive>) |

**[全 30 件を見る ↓](#papers)** · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [過去の推薦](daily-papers/README.md)
<!-- spotlight:end -->

</div>

<a id="news"></a>

## 🗞️ ニュースから論文へ

[中国語版](https://mmaihot.com/zh)と[英語版](https://mmaihot.com/en)で、過去 48 時間の注目ニュースを読めます。[世界モデルのニュース](https://mmaihot.com/zh/all?direction=world-model)を選ぶと、同じ分野の[論文](https://mmaihot.com/zh/papers?direction=world-model)も探せます。

[日報](https://mmaihot.com/zh/daily) · [過去の日報](daily/README.md) · [学会論文](https://mmaihot.com/zh/conferences) · [日報の RSS](https://mmaihot.com/feed/daily.xml)

<a id="agent"></a>

## 🤖 輪読会で 2 本の論文を比べる

ウェブを閲覧できるエージェントに次の依頼を送ってみてください。

```text
次の論文の要旨を読み、どの計算を省くのか比較してください。
https://mmaihot.com/api/research/papers/arxiv:2612.24502
https://mmaihot.com/api/research/papers/arxiv:2612.17232
入力、キャッシュ、応答のタイミングを表にし、原文とコードのリンクを添えてください。
要旨で確認できない点には「未確認」と記してください。
```

[TileStream](https://arxiv.org/abs/2612.24502) は予測しやすい領域をまとめて視覚トークンを減らします。[EfficientStream](https://arxiv.org/abs/2612.17232) は過去の映像のキャッシュをディスクから読み戻し、再エンコードを省きます。

Streamable HTTP 対応のクライアントには `https://mmaihot.com/api/mcp` を登録できます。読み取り専用で API キーは不要です。[接続方法](https://mmaihot.com/en/agent)

<details>
<summary>オフラインで論文を検索する</summary>

[Hub をダウンロード](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)し、展開したフォルダーをエージェントで開きます。[日報の要約](skills/multimodal-daily-brief/SKILL.md)、[論文検索](skills/multimodal-paper-scout/SKILL.md)、[関連研究の整理](skills/multimodal-related-work/SKILL.md)の 3 つのスキルがあります。

Git と Node.js 24 を使うと、動画理解の推薦論文を 5 本検索できます。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic video --limit 5
```

</details>

<a id="papers"></a>

<!-- papers:start -->
## 📚 毎日のおすすめ論文 · 2026-12-18

**30 件の推薦 · 28 本の論文 · 7 分野 · 16 件のリポジトリ**

[生成と 3D 8](#picks-generation) · [動画理解 5](#picks-video) · [エージェント 3](#picks-agent) · [基礎研究 3](#picks-foundation) · [世界モデル 1](#picks-world-model) · [空間理解と身体性 4](#picks-embodied) · [音声・音響 4](#picks-audio)

[著者一覧](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [過去の推薦](daily-papers/README.md)

<sub>分野別に掲載しています。番号は元の推薦リストに対応し、同じ原文はまとめています。★ は収録時のスター数です。</sub>

<a id="picks-generation"></a>

### 🎨 生成と 3D　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=generation) · [↑](#papers)</sub>

`01` **[Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation](<https://arxiv.org/abs/2612.25958>)**<br>
<sub>Lionel Deng et al. · arXiv 2612.25958 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.25958>) · [GitHub ★&nbsp;6](<https://github.com/DAGroup-PKU/PixVerse-Omni>)</sub>

`02` **[Causal Parallel Decoding Distillation for Few-Step Autoregressive Video Generation](<https://arxiv.org/abs/2612.27215>)**<br>
<sub>Chao Liu et al. · arXiv 2612.27215 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27215>)</sub>

`07` **[IDEdit: IDentity-Preserving Post-Training for Faithful Video Editing](<https://arxiv.org/abs/2612.25016>)**<br>
<sub>Yidong Huang et al. · arXiv 2612.25016 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.25016>)</sub>

`14` **[Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams](<https://arxiv.org/abs/2612.12697>)**<br>
<sub>Dingcheng Zhen et al. · arXiv 2612.12697 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.12697>) · [GitHub ★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>)</sub>

`15` **[MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion](<https://arxiv.org/abs/2612.13005>)**<br>
<sub>Minkyung Kwon et al. · arXiv 2612.13005 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13005>) · [GitHub ★&nbsp;40](<https://github.com/naver-ai/metro-mesh>)</sub>

`16` **[AV-Edit: Multimodal Generative Sound Effect Editing via Audio-Visual Semantic Joint Control](<https://ojs.aaai.org/index.php/AAAI/article/view/39298>)**<br>
<sub>Xinyue Guo et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.21146>)</sub>

`23` **[AVGen-Bench: A Task-Driven Benchmark for Multi-Granular Evaluation of Text-to-Audio-Video Generation](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26t/zhou26t.pdf>)**<br>
<sub>Ziwei Zhou et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.08540>) · [GitHub ★&nbsp;39](<https://github.com/microsoft/AVGen-Bench>)</sub>

`30` **[AVTok: 1D Unified Tokenization for Holistic Audio-Video Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf>)**<br>
<sub>Trung Kien Pham et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.30811>) · [GitHub ★&nbsp;13](<https://github.com/HKUST-LongGroup/AVTok>)</sub>

<a id="picks-video"></a>

### 🎬 動画理解　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=video) · [↑](#papers)</sub>

`03` **[Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation](<https://arxiv.org/abs/2612.26075>)**<br>
<sub>Junwei Chen et al. · arXiv 2612.26075 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.26075>) · [GitHub ★&nbsp;1](<https://github.com/PolyU-VCLab/StreamDuo>)</sub>

`11` **[StreamJIT: Duplex inference for Timely Proactive Video Interaction](<https://arxiv.org/abs/2612.15490>)**<br>
<sub>Xuyi Yang et al. · arXiv 2612.15490 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15490>) · [GitHub ★&nbsp;16](<https://github.com/YXY0807/StreamJIT>)</sub>

`18` **[AV-SyncME: Physics-Driven Audio-Visual Gating for In-the-Wild Micro-Expression Spotting](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AV-SyncME%3A%20Physics-Driven%20Audio-Visual%20Gating%20for%20In-the-Wild%20Micro-Expression%20Spotting>)**<br>
<sub>Yigui Feng et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A8fbbeca527b9a919b01c195b947bb86073096b96652b19419764a76e960bfe1a>)</sub>

`21` **[AVATAR: Reinforcement Learning to See, Hear, and Reason Over Video](<https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_AVATAR_Reinforcement_Learning_to_See_Hear_and_Reason_Over_Video_CVPR_2026_paper.pdf>)**<br>
<sub>Yogesh Kulkarni, Pooyan Fazli · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5ef7accea4911ad8a4678445d3e78badce55c4f08ddaa5738bf419bd45dc38cb>)</sub>

`29` **[AVSC ap: Orchestrating Audio-Visual Synergy for Omni-modal Video Captioning](<https://aclanthology.org/2026.emnlp-main.1433.pdf>)**<br>
<sub>Yanghai Wang et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5771bd7198036315af9087f8deafc490a312495856d3cea06f60b026e92b50cf>)</sub>

<a id="picks-agent"></a>

### 🤖 エージェント　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=agent) · [↑](#papers)</sub>

`04` **[JevAgent: Bringing Decision Models into Agent Systems](<https://arxiv.org/abs/2612.26255>)**<br>
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;3](<https://github.com/taoszhang/JevAgent>)</sub>

`13` **[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](<https://arxiv.org/abs/2612.14829>)**<br>
<sub>Hengtao Wu et al. · arXiv 2612.14829 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.14829>) · [GitHub ★&nbsp;47](<https://github.com/HengtaoWu/xlive>)</sub>

`19` `20` **[AVA: Attentive VLM Agent for Mastering StarCraft II](<https://aclanthology.org/2026.findings-acl.208.pdf>)**<br>
<sub>Weiyu Ma et al. · ACL 2026 · 2026-04-04 · [英語で読む 19](<https://mmaihot.com/en/papers/title%3Af8b2483be83bd01ac301fe17eca15ae4ccf7af4289a411adfa76b2c36d4048ce>) · [英語で読む 20](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.208>) · [GitHub ★&nbsp;42](<https://github.com/camel-ai/VLM-Play-StarCraft2>)</sub>

<a id="picks-foundation"></a>

### 🧠 基礎研究　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=foundation) · [↑](#papers)</sub>

`05` **[Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis](<https://arxiv.org/abs/2612.27231>)**<br>
<sub>Shilong Zhang et al. · arXiv 2612.27231 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27231>)</sub>

`12` **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)**<br>
<sub>Junjie Zhou et al. · arXiv 2612.15097 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15097>) · [GitHub ★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>)</sub>

`27` **[AVIS: Adaptive Test-Time Scaling for Vision–Language Models](<https://openreview.net/pdf?id=k6TG2sm2Hc>)**<br>
<sub>Ahmadreza Jeddi et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae73589f672b42950639f9519a39b86e8c2f7f8605af31e2ccea42c618451b66f>) · [GitHub ★&nbsp;5](<https://github.com/SamsungLabs/avis>)</sub>

<a id="picks-world-model"></a>

### 🌍 世界モデル　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=world-model) · [↑](#papers)</sub>

`06` **[Grounding Dexterous World Action Models in Physical Representations](<https://arxiv.org/abs/2612.24998>)**<br>
<sub>Chaojian Shi et al. · arXiv 2612.24998 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.24998>) · [GitHub ★&nbsp;4](<https://github.com/Sage-PhysicalAI/Sage-DexMan>)</sub>

<a id="picks-embodied"></a>

### 🦾 空間理解と身体性　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=embodied) · [↑](#papers)</sub>

`08` **[What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models](<https://arxiv.org/abs/2612.23105>)**<br>
<sub>Shuai Liu et al. · arXiv 2612.23105 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.23105>) · [GitHub ★&nbsp;2](<https://github.com/choiszt/context-for-vla>)</sub>

`09` **[Knowing When to Stop: Risk-Controlled Internal Stopping for Vision-Language-Action Policies](<https://arxiv.org/abs/2612.19947>)**<br>
<sub>Zerui Yang et al. · arXiv 2612.19947 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.19947>)</sub>

`10` **[PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](<https://arxiv.org/abs/2612.19034>)**<br>
<sub>Sara Pieri et al. · arXiv 2612.19034 · 2026-12-14 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.19034>) · [GitHub ★&nbsp;3](<https://github.com/sarapieri/plami>)</sub>

`25` `26` **[AVI-HT: Adaptive Vision-IMU Fusion for 3D Hand Tracking](<https://openreview.net/pdf?id=CzwKVs3kov>)**<br>
<sub>Ziyi Kou et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む 25](<https://mmaihot.com/en/papers/title%3Ac0f86739f7b04b34931495e7766d31b424f6646aa3507acda458e744006a31b3>) · [英語で読む 26](<https://mmaihot.com/en/papers/title%3A066df914b42928fd5876970ff7055999b3a8f89f61b8920dace454e8fe8156da>)</sub>

<a id="picks-audio"></a>

### 🎧 音声・音響　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=audio) · [↑](#papers)</sub>

`17` **[AV-SSAN: Audio-Visual Selective DOA Estimation Through Explicit Multi-Band Semantic-Spatial Alignment](<https://ojs.aaai.org/index.php/AAAI/article/view/39175>)**<br>
<sub>Yu Chen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2507.07384>)</sub>

`22` **[AVERE: Improving Audiovisual Emotion Reasoning with Preference Optimization](<https://openreview.net/pdf?id=td682AAuPr>)**<br>
<sub>Ashutosh Chaubey et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.07054>)</sub>

`24` **[AVI-Bench: Toward Human-like Audio-Visual Intelligence of Omni-MLLMs](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ks/wang26ks.pdf>)**<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.07643>)</sub>

`28` **[AVOC: Enhancing Hour-Level Audio-Video Understanding in Omni-Modal LLMs via Retrieval-Inspired Token Compression](<https://openreview.net/pdf?id=FW6UJyDapH>)**<br>
<sub>Yijing Chen et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A75de5a12973ff6b92a998e500a526d9b9be4e366a48bb1cfd36abed69232c798>) · [GitHub ★&nbsp;1](<https://github.com/YJCX330/AVOC>)</sub>

[↑ 分野一覧](#papers)
<!-- papers:end -->

## アーカイブ

[GitHub Actions](.github/workflows/publish-research-hub.yml) が公開済みの日報と論文を毎日同期します。推薦日は北京時間です。[分野別索引](daily-papers/topics/)の `pushedOn` は推薦日、[arXiv アーカイブ](papers/)の日付は告知日です。リンク切れや訂正は[こちら](https://mmaihot.com/zh/feedback)からお知らせください。

## 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) を参考にしました。実装と資料を公開してくださった両チームに感謝します。

論文の選定と解説は Multimodal AI HOT が独自に行っています。記事、論文、画像の権利は各著者と出版社に帰属します。出典とライセンスの適用範囲は [NOTICE.md](NOTICE.md) と [LICENSE](LICENSE) をご確認ください。
