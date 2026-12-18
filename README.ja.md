<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>マルチモーダル AI のニュース、論文、公開コードを毎日ピックアップ。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <strong>日本語</strong></p>

**Multimodal AI HOT** は、同じ出来事を扱う複数の報道を時系列にまとめます。公式サイトは英語と中国語で読めます。このリポジトリには日報、論文リスト、引用データを日付別に保存しており、オフライン検索やエージェントでの利用が可能です。

## 使い方

| 目的 | 公式サイトでの操作 |
| :--- | :--- |
| **経緯** | [注目ニュース](https://mmaihot.com/en/hot)で出来事を選び、第一報と続報を時系列で読み比べます。 |
| **分野** | Multimodal Astrolabe で軌道を選ぶと、関連の深い分野がわかります。左下の ◈ で過去 48 時間の複数分野にまたがる話題に絞れます。 |
| **論文** | All Papers で分野とキーワードを選択します。[動画のストリーミング理解](https://mmaihot.com/en/papers?direction=video&q=streaming)を例に、論文の解説や原文、公開コードを確認できます。 |
| **日報** | [メール購読](https://mmaihot.com/en/subscribe)を申し込み、アドレスを確認すると最新号が届きます。 |

<a id="news"></a>

## 日報

[英語で最新号を読む](https://mmaihot.com/en/daily)

<a id="agent"></a>

## エージェントでニュースを追う

Codex や Claude Code を公式サイトに接続すると、注目ニュース、出来事の経緯、論文を検索できます。例えば、次のように依頼できます。

> multimodal で注目ニュースの上位 5 件を調べ、それぞれの情報源の数を示して。1 位の出来事について、主な進展を時系列にまとめて、報道へのリンクを添えて。

<details>
<summary><strong>Codex または Claude Code に接続する</strong></summary>

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

使用するクライアントのコマンドを実行し、新しいセッションで上の質問を送ってください。MCP サービスは読み取り専用で、API キーは不要です。

</details>

## アーカイブを使う

2026 年 12 月 1 日から、[中国語の日報](daily/README.md)を発行日ごとに、[論文一覧と引用情報](daily-papers/README.md)を推薦日ごとに保存しています。過去の号を直接読むことも、手元に保存して検索することもできます。

<a id="skills"></a>

<details>
<summary><strong>日報、論文検索、関連研究の整理に 3 つのスキルを使う</strong></summary>

[ZIP をダウンロード](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)して展開するか、クローンしたリポジトリを開きます。ルートから該当のスキルとアーカイブを読むようエージェントに依頼します。日報と論文の要約は中国語です。

| スキル | 依頼例 |
| :--- | :--- |
| [日報](skills/multimodal-daily-brief/SKILL.md) | 最新号で紹介された新モデルを分野ごとに日本語でまとめ、出典を添えてください。 |
| [論文検索](skills/multimodal-paper-scout/SKILL.md) | コードを公開している身体性 AI の論文を 5 本探し、原文と GitHub へのリンクを添えてください。 |
| [関連研究](skills/multimodal-related-work/SKILL.md) | ストリーミング動画理解の低遅延化手法をアプローチ別に整理し、BibTeX を添えてください。 |

</details>

<a id="offline"></a>

<details>
<summary><strong>オフラインで検索して BibTeX を出力する</strong></summary>

Git と Node.js 24 をインストールして次のコマンドを実行すると、検索結果から推薦日の新しい順に論文 3 本の引用情報を保存できます。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

別の分野を検索するには `video` を[分野 ID](topics.json) に置き換えます。`--date YYYY-MM-DD` を付けると指定日のみを検索し、`--format bibtex > streaming.bib` を省くと JSON が表示されます。

</details>

<details>
<summary><strong>アーカイブの日付と更新時刻</strong></summary>

日報と論文はそれぞれの公開に合わせて更新します。毎時のほか、北京時間の 00:35 と 08:35 にも新しい号を確認します。日報は [RSS](https://mmaihot.com/feed/daily.xml) でも購読できます。

推薦日は論文の公開日と異なる場合があります。arXiv の論文は[告知日ごと](papers/README.md)に検索できます。会議論文の採択日は各項目を参照してください。

</details>

<a id="papers"></a>

<!-- spotlight:start -->
## おすすめ論文 · 2026-12-18

論文 **28 本** · 7 分野 · 16 リポジトリ

**Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation**<br>
<sub>[原文](<https://arxiv.org/abs/2612.25958>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.25958>) · [コード](<https://github.com/DAGroup-PKU/PixVerse-Omni>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.25958>) 12/17 · #3</sub>

**Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis**<br>
<sub>[原文](<https://arxiv.org/abs/2612.27231>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27231>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.27231>) Hot · #6</sub>

**WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales**<br>
<sub>[原文](<https://arxiv.org/abs/2612.15097>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15097>) · [GitHub](<https://github.com/Tencent/WeMM-Embedding>) ★ 1,976</sub>

[全 30 件](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

<details>
<summary><strong>生成と 3D</strong> &nbsp; <sub>8 本 · 5 リポジトリ</sub></summary>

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

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

</details>

<a id="picks-video"></a>

<details>
<summary><strong>動画理解</strong> &nbsp; <sub>5 本 · 2 リポジトリ</sub></summary>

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

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

</details>

<a id="picks-embodied"></a>

<details>
<summary><strong>空間理解と身体性</strong> &nbsp; <sub>4 本 · 2 リポジトリ</sub></summary>

`08` **[What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models](<https://arxiv.org/abs/2612.23105>)**<br>
<sub>Shuai Liu et al. · arXiv 2612.23105 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.23105>) · [GitHub ★&nbsp;2](<https://github.com/choiszt/context-for-vla>)</sub>

`09` **[Knowing When to Stop: Risk-Controlled Internal Stopping for Vision-Language-Action Policies](<https://arxiv.org/abs/2612.19947>)**<br>
<sub>Zerui Yang et al. · arXiv 2612.19947 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.19947>)</sub>

`10` **[PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](<https://arxiv.org/abs/2612.19034>)**<br>
<sub>Sara Pieri et al. · arXiv 2612.19034 · 2026-12-14 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.19034>) · [GitHub ★&nbsp;3](<https://github.com/sarapieri/plami>)</sub>

`25` `26` **[AVI-HT: Adaptive Vision-IMU Fusion for 3D Hand Tracking](<https://openreview.net/pdf?id=CzwKVs3kov>)**<br>
<sub>Ziyi Kou et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む 25](<https://mmaihot.com/en/papers/title%3Ac0f86739f7b04b34931495e7766d31b424f6646aa3507acda458e744006a31b3>) · [英語で読む 26](<https://mmaihot.com/en/papers/title%3A066df914b42928fd5876970ff7055999b3a8f89f61b8920dace454e8fe8156da>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

</details>

<a id="picks-audio"></a>

<details>
<summary><strong>音声・音響</strong> &nbsp; <sub>4 本 · 1 リポジトリ</sub></summary>

`17` **[AV-SSAN: Audio-Visual Selective DOA Estimation Through Explicit Multi-Band Semantic-Spatial Alignment](<https://ojs.aaai.org/index.php/AAAI/article/view/39175>)**<br>
<sub>Yu Chen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2507.07384>)</sub>

`22` **[AVERE: Improving Audiovisual Emotion Reasoning with Preference Optimization](<https://openreview.net/pdf?id=td682AAuPr>)**<br>
<sub>Ashutosh Chaubey et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.07054>)</sub>

`24` **[AVI-Bench: Toward Human-like Audio-Visual Intelligence of Omni-MLLMs](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ks/wang26ks.pdf>)**<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.07643>)</sub>

`28` **[AVOC: Enhancing Hour-Level Audio-Video Understanding in Omni-Modal LLMs via Retrieval-Inspired Token Compression](<https://openreview.net/pdf?id=FW6UJyDapH>)**<br>
<sub>Yijing Chen et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A75de5a12973ff6b92a998e500a526d9b9be4e366a48bb1cfd36abed69232c798>) · [GitHub ★&nbsp;1](<https://github.com/YJCX330/AVOC>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

</details>

<a id="picks-agent"></a>

<details>
<summary><strong>エージェント</strong> &nbsp; <sub>3 本 · 3 リポジトリ</sub></summary>

`04` **[JevAgent: Bringing Decision Models into Agent Systems](<https://arxiv.org/abs/2612.26255>)**<br>
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;5](<https://github.com/taoszhang/JevAgent>)</sub>

`13` **[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](<https://arxiv.org/abs/2612.14829>)**<br>
<sub>Hengtao Wu et al. · arXiv 2612.14829 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.14829>) · [GitHub ★&nbsp;47](<https://github.com/HengtaoWu/xlive>)</sub>

`19` `20` **[AVA: Attentive VLM Agent for Mastering StarCraft II](<https://aclanthology.org/2026.findings-acl.208.pdf>)**<br>
<sub>Weiyu Ma et al. · ACL 2026 · 2026-04-04 · [英語で読む 19](<https://mmaihot.com/en/papers/title%3Af8b2483be83bd01ac301fe17eca15ae4ccf7af4289a411adfa76b2c36d4048ce>) · [英語で読む 20](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.208>) · [GitHub ★&nbsp;42](<https://github.com/camel-ai/VLM-Play-StarCraft2>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

</details>

<a id="picks-foundation"></a>

<details>
<summary><strong>基礎研究</strong> &nbsp; <sub>3 本 · 2 リポジトリ</sub></summary>

`05` **[Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis](<https://arxiv.org/abs/2612.27231>)**<br>
<sub>Shilong Zhang et al. · arXiv 2612.27231 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27231>)</sub>

`12` **[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](<https://arxiv.org/abs/2612.15097>)**<br>
<sub>Junjie Zhou et al. · arXiv 2612.15097 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15097>) · [GitHub ★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>)</sub>

`27` **[AVIS: Adaptive Test-Time Scaling for Vision–Language Models](<https://openreview.net/pdf?id=k6TG2sm2Hc>)**<br>
<sub>Ahmadreza Jeddi et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae73589f672b42950639f9519a39b86e8c2f7f8605af31e2ccea42c618451b66f>) · [GitHub ★&nbsp;5](<https://github.com/SamsungLabs/avis>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

</details>

<a id="picks-world-model"></a>

<details>
<summary><strong>世界モデル</strong> &nbsp; <sub>1 本 · 1 リポジトリ</sub></summary>

`06` **[Grounding Dexterous World Action Models in Physical Representations](<https://arxiv.org/abs/2612.24998>)**<br>
<sub>Chaojian Shi et al. · arXiv 2612.24998 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.24998>) · [GitHub ★&nbsp;4](<https://github.com/Sage-PhysicalAI/Sage-DexMan>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

</details>

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
