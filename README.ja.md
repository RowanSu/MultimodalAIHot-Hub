<p align="center"><img src="assets/logo.png" width="44" alt=""></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center">
  <strong>毎日更新するマルチモーダル AI の日報と論文アーカイブ</strong><br>
  分野別に論文とコードを探し、複数の日付をまたいで BibTeX を書き出せます。
</p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb?labelColor=111c34" alt="Multimodal AI HOT"></a>
  <a href="#skills"><img src="https://img.shields.io/badge/Skills-3-239466?labelColor=111c34" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub Stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <strong>日本語</strong></p>

<div align="center">

<!-- quickstart:start -->
| 使い方 | すぐに開く |
| :--- | :--- |
| **話題** | [直近 48 時間のランキング（英語）](https://mmaihot.com/en/hot) |
| **日報** | [中国語版 · 2026-12-18](daily/2026/2026-12-18.md) · [英語版](https://mmaihot.com/en/daily/2026-12-18) · [過去の日報](daily/README.md) · [RSS](https://mmaihot.com/feed/daily.xml) |
| **論文** | [2026-12-18 · 30 件](#papers) · [分野別](daily-papers/README.md#topics) · [日付別](daily-papers/README.md#dates) |
| **引用** | [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [Markdown](daily-papers/2026/2026-12-18.md) · [絞り込み](#offline) |
| **AI** | [MCP 検索](#agent) · [スキル](#skills) · [ZIP](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) |
<!-- quickstart:end -->

</div>

<p align="center"><a href="daily-papers/README.md#topic-video">動画理解</a> · <a href="daily-papers/README.md#topic-world-model">世界モデル</a> · <a href="daily-papers/README.md#topic-embodied">身体性 AI</a> · <a href="daily-papers/README.md#topics">全分野</a></p>

日報のアーカイブと論文の要約は中国語です。[英語版のサイト](https://mmaihot.com/en)も利用できます。

<!-- spotlight:start -->
## 🔥 注目論文 · 2026-12-18

<sub>順位とスター数は収録時点の値です。ランキングの日付と推薦日は異なる場合があります。</sub>

| サイト | 論文 |
| :--- | :--- |
| [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.25958>)<br><sub>12/17 · #3</sub> | **[Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation](<https://arxiv.org/abs/2612.25958>)** |
| [alphaXiv](<https://www.alphaxiv.org/abs/2612.27231>)<br><sub>Hot · #6</sub> | **[Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis](<https://arxiv.org/abs/2612.27231>)** |
| [GitHub](<https://github.com/Tencent/WeMM-Embedding>)<br><sub>★ 1,976</sub> | **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)** |

**[全 30 件を見る ↓](#papers)** · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [過去の推薦](daily-papers/README.md)
<!-- spotlight:end -->

<a id="news"></a>

## 日報

[中国語版](https://mmaihot.com/zh/daily) · [英語版](https://mmaihot.com/en/daily) · [日報のアーカイブ](daily/README.md) · [RSS](https://mmaihot.com/feed/daily.xml)

<a id="agent"></a>

## 🤖 エージェントでニュースや論文を検索

公開 MCP サービスは読み取り専用で、API キーは不要です。利用するクライアントに合わせて、どちらかのコマンドを実行してください。

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

ほかのクライアントでは **Streamable HTTP** を選び、`https://mmaihot.com/api/mcp` を登録します。[接続ガイド](https://mmaihot.com/en/agent)

新しいセッションを開いて、次のように依頼できます。

```text
multimodal で動画理解の streaming に関する論文を検索し、
先頭の 3 件のタイトル、著者、日付、原文リンクを教えてください。
```

接続確認には `multimodal_get_research_topics` を使います。結果に `video` と `world-model` が含まれるか確認してください。

<a id="skills"></a>

## 📦 3 つのスキルでアーカイブを読む

[Hub をダウンロード](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)して解凍し、フォルダー全体をローカルファイルが読めるエージェントで開きます。

| スキル | 依頼例 |
| :--- | :--- |
| [日報](skills/multimodal-daily-brief/SKILL.md) | `multimodal-daily-brief` で最新の日報を分野ごとに日本語で要約し、日付と出典を添えてください。 |
| [論文検索](skills/multimodal-paper-scout/SKILL.md) | `multimodal-paper-scout` でコードを公開している身体性 AI の論文を 5 件探してください。 |
| [関連研究](skills/multimodal-related-work/SKILL.md) | `multimodal-related-work` で動画理解の低遅延化手法を分類し、BibTeX を添えてください。 |

認識されない場合は、対応する `skills/<名前>/SKILL.md` を先に読むよう依頼してください。

<a id="offline"></a>

## 🔍 オフライン検索と引用の書き出し

1 日分の引用は[日付別の一覧](daily-papers/README.md#dates)で **BibTeX** を選び、GitHub の **Download raw file** からダウンロードできます。

複数の日付を横断して探すには、Git と Node.js 24 を使います。ZIP を展開した場合は、そのフォルダーで最後の行だけを実行します。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic video --q streaming --limit 3
```

通常は JSON を返します。以下は同じ条件で 3 件の引用を `streaming.bib` に保存する例です。

```sh
node scripts/read-papers.mjs --topic video --q streaming --limit 3 --format bibtex > streaming.bib
```

`--topic` には[分野 ID](topics.json)、`--q` には検索語、`--date` には北京時間の推薦日を指定できます。更新には `git pull` を実行するか、ZIP を再度ダウンロードしてください。

<a id="papers"></a>

<!-- papers:start -->
## 📚 毎日のおすすめ論文 · 2026-12-18

**30 件の推薦 · 28 本の論文 · 7 分野 · 17 件のリポジトリ**

最近の arXiv 論文に加え、過去の研究も紹介します。タイトルから原文へ移動できます。英語版では AI 解説の根拠が全文か要旨かを確認できます。

[生成と 3D 8](#picks-generation) · [動画理解 5](#picks-video) · [エージェント 3](#picks-agent) · [基礎研究 3](#picks-foundation) · [世界モデル 1](#picks-world-model) · [空間理解と身体性 4](#picks-embodied) · [音声・音響 4](#picks-audio)

[著者一覧](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [過去の推薦](daily-papers/README.md)

<sub>見出しは推薦日、各論文の日付は arXiv の告知日または採択日です。同じ原文は番号を残してまとめています。★ は収録時のスター数です。</sub>

<a id="picks-generation"></a>

### 🎨 生成と 3D　<sub>[この分野の論文](https://mmaihot.com/en/papers?direction=generation) · [↑](#papers)</sub>

`01` **[Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation](<https://arxiv.org/abs/2612.25958>)**<br>
<sub>Lionel Deng et al. · arXiv 2612.25958 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.25958>) · [GitHub ★&nbsp;6](<https://github.com/DAGroup-PKU/PixVerse-Omni>)</sub>

`02` **[Causal Parallel Decoding Distillation for Few-Step Autoregressive Video Generation](<https://arxiv.org/abs/2612.27215>)**<br>
<sub>Chao Liu et al. · arXiv 2612.27215 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27215>) · [GitHub ★&nbsp;1,155](<https://github.com/NVlabs/FastGen>)</sub>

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
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;5](<https://github.com/taoszhang/JevAgent>)</sub>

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

[日報](daily/README.md)は 2026 年 12 月 1 日からの発行日別、[論文](daily-papers/README.md)は推薦日別、[arXiv](papers/README.md)は告知日別です。[分野別 JSON](daily-papers/topics/index.json) も利用できます。

[GitHub Actions](.github/workflows/publish-research-hub.yml) は毎時 7 分に更新を確認し、北京時間の 00:35 と 08:35 にも再確認します。リンク切れや訂正は[こちら](https://mmaihot.com/zh/feedback)からお知らせください。

## 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) を参考にしました。実装と資料を公開してくださった両チームに感謝します。

論文の選定と解説は Multimodal AI HOT が独自に行っています。記事、論文、画像の権利は各著者と出版社に帰属します。出典とライセンスの適用範囲は [NOTICE.md](NOTICE.md) と [LICENSE](LICENSE) をご確認ください。
