<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>マルチモーダル AI のニュース、論文、公開コードを毎日ピックアップ。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/en"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">English</a> · <a href="README.zh.md">简体中文</a> · <strong>日本語</strong></p>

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

読み取り専用の MCP サービスで、注目ニュースや出来事の経緯、論文を検索できます。お使いのクライアントに合わせて以下のコマンドを実行してください。API キーは不要です。

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

新しいセッションで、次のように依頼できます。

> multimodal で注目ニュースの上位 5 件を調べ、それぞれの情報源の数を示して。1 位の出来事について、主な進展を時系列にまとめて、報道へのリンクを添えて。

## アーカイブを使う

2026 年 12 月 1 日から、[中国語の日報](daily/README.md)を発行日ごとに、[論文一覧と引用情報](daily-papers/README.md)を推薦日ごとに保存しています。過去の号を直接読むことも、手元に保存して検索することもできます。

<a id="skills"></a>

### ローカルスキル

[ZIP をダウンロード](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)して展開するか、クローンしたリポジトリを開きます。ルートから該当のスキルとアーカイブを読むようエージェントに依頼します。日報と論文の要約は中国語です。

| スキル | 依頼例 |
| :--- | :--- |
| [日報](skills/multimodal-daily-brief/SKILL.md) | 最新号で紹介された新モデルを分野ごとに日本語でまとめ、出典を添えてください。 |
| [論文検索](skills/multimodal-paper-scout/SKILL.md) | コードを公開している身体性 AI の論文を 5 本探し、原文と GitHub へのリンクを添えてください。 |
| [関連研究](skills/multimodal-related-work/SKILL.md) | ストリーミング動画理解の低遅延化手法をアプローチ別に整理し、BibTeX を添えてください。 |

<a id="offline"></a>

### オフラインで検索して BibTeX を出力する

Git と Node.js 24 をインストールして次のコマンドを実行すると、検索結果から推薦日の新しい順に論文 3 本の引用情報を保存できます。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

別の分野を検索するには `video` を[分野 ID](topics.json) に置き換えます。`--date YYYY-MM-DD` を付けると指定日のみを検索し、`--format bibtex > streaming.bib` を省くと JSON が表示されます。

### アーカイブの日付と更新時刻

日報と論文はそれぞれの公開に合わせて更新します。毎時のほか、北京時間の 00:35 と 08:35 にも新しい号を確認します。日報は [RSS](https://mmaihot.com/feed/daily.xml) でも購読できます。

推薦日は論文の公開日と異なる場合があります。arXiv の論文は[告知日ごと](papers/README.md)に検索できます。会議論文の採択日は各項目を参照してください。

<a id="papers"></a>

<!-- spotlight:start -->
## おすすめ論文 · 2026-12-28

論文 **30 本** · 8 分野 · 6 リポジトリ

**Motion World Models for Robot Control**<br>
<sub>[原文](<https://arxiv.org/abs/2612.41448>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41448>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41448>) Hot · #17</sub>

**AlphaGRPO: Unlocking Self-Reflective Multimodal Generation in Unified Multimodal Models via Decompositional Verifiable Reward**<br>
<sub>[原文](<https://proceedings.mlr.press/v306/huang26bm.html>) · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub](<https://github.com/huangrh99/AlphaGRPO>) ★ 86</sub>

**Almieyar-Oryx- B loom B ench: A Bilingual Multimodal Benchmark for Cognitively Informed Evaluation of Vision-Language Models**<br>
<sub>[原文](<https://aclanthology.org/2026.findings-acl.1416.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub](<https://github.com/qcri/Almieyar-Oryx-BloomBench>) ★ 7</sub>

[全 30 件](daily-papers/2026/2026-12-28.md) · [BibTeX](daily-papers/2026/2026-12-28.bib) · [JSON](daily-papers/2026/2026-12-28.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>7 本</sub>

`03` **[MMedVLM-GR: A Task-Aware Group-Relative Optimization Framework for Medical Visual Question Answering and Radiology Report Generation](<https://arxiv.org/abs/2612.40579>)**<br>
<sub>Haichao Du et al. · arXiv 2612.40579 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40579>)</sub>

`04` **[Measure, Then Decide: Small Vision-Language Models for Reading Charts](<https://arxiv.org/abs/2612.40490>)**<br>
<sub>Rishabh Upadhyay · arXiv 2612.40490 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40490>)</sub>

`05` **[MedScissor: Towards General and Efficient Medical Image Understanding with Vision-Language Models](<https://arxiv.org/abs/2612.40296>)**<br>
<sub>Junxi Wang et al. · arXiv 2612.40296 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40296>)</sub>

`07` **[Mobius: Bridging Mutual Supervision and Compensation between LVLMs and SAMs for Trustworthy Medical Vision-Language Systems](<https://arxiv.org/abs/2612.40858>)**<br>
<sub>Xiao Song et al. · arXiv 2612.40858 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40858>)</sub>

`09` **[MulGeCa: Anchoring Scattered Semantic Representations to Physical Entities](<https://arxiv.org/abs/2612.40363>)**<br>
<sub>Sicen Guo et al. · arXiv 2612.40363 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40363>)</sub>

`15` **[Physical-Semantic Guided Underwater Image Enhancement via Label-Free Transmission Estimation](<https://arxiv.org/abs/2612.40838>)**<br>
<sub>Ying Zhang et al. · arXiv 2612.40838 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40838>)</sub>

`27` **[An Empirical Study of VLM Pipelines for Long-Document QA](<https://aclanthology.org/2026.emnlp-industry.141.pdf>)**<br>
<sub>Kenan E. Ak et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-industry.141>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`02` **[MF-OPD: On-Policy Distillation for Multi-Task Flow VLAs](<https://arxiv.org/abs/2612.41128>)**<br>
<sub>Yifan Chang et al. · arXiv 2612.41128 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41128>)</sub>

`10` **[NetScribe: Learning to Write Robot Policy Networks from Expert Networks](<https://arxiv.org/abs/2612.40615>)**<br>
<sub>Wenzhen Li et al. · arXiv 2612.40615 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40615>)</sub>

`14` **[PanoDPG: Decoupled Pose and Geometry Estimation for High-Resolution Panoramic 3D Reconstruction](<https://arxiv.org/abs/2612.40650>)**<br>
<sub>Jing Ou et al. · arXiv 2612.40650 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40650>)</sub>

`17` **[All-day Multi-scenes Lifelong Vision-and-Language Navigation with Tucker Adaptation](<https://openreview.net/pdf?id=qSak1Hjfdq>)**<br>
<sub>Xudong Wang et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.14276>)</sub>

`20` **[Allocentric Perceiver: Disentangling Allocentric Reasoning from Egocentric Visual Priors via Frame Instantiation](<https://openreview.net/pdf?id=IchiIZiHVH>)**<br>
<sub>Hengyi Wang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A33ea7f124e372b137ba45fb6a30682edb7051c579643489f0792f2acf5a19c20>)</sub>

`25` **[AmbiRefer3D: 3D Visual Grounding with Referential Ambiguity](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhu26y/zhu26y.pdf>)**<br>
<sub>Rongjiang Zhu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A295266aa24427243991f840991750f6f3fe36993343d5744b63d47653f590d56>) · [GitHub ★&nbsp;2](<https://github.com/yearnallover/AmbiRefer3D>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>6 本 · 3 リポジトリ</sub>

`12` **[OneCritic: Unified Video Generation Evaluation via Self-Evolving Harnesses and Verifiable RL](<https://arxiv.org/abs/2612.40984>)**<br>
<sub>Hongyi Fu et al. · arXiv 2612.40984 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40984>)</sub>

`16` **[Alignment-Guided Score Matching for Text-to-Image Alignment in Diffusion Models](<https://proceedings.mlr.press/v306/lee26k.html>)**<br>
<sub>Jaa-Yeon Lee et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.30038>) · [GitHub ★&nbsp;36](<https://github.com/jaayeon/AGSM>)</sub>

`18` **[All-in-One Slider for Attribute Manipulation in Diffusion Models](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_All-in-One_Slider_for_Attribute_Manipulation_in_Diffusion_Models_CVPR_2026_paper.pdf>)**<br>
<sub>Weixin Ye et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2508.19195>)</sub>

`19` **[Alleviating Sparse Rewards by Modeling Step-Wise and Long-Term Sampling Effects in Flow-Based GRPO](<https://proceedings.mlr.press/v306/tong26h.html>)**<br>
<sub>Yunze Tong et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.06422>) · [GitHub ★&nbsp;28](<https://github.com/YunzeTong/TurningPoint-GRPO>)</sub>

`22` **[AlphaGRPO: Unlocking Self-Reflective Multimodal Generation in Unified Multimodal Models via Decompositional Verifiable Reward](<https://proceedings.mlr.press/v306/huang26bm.html>)**<br>
<sub>Runhui Huang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub ★&nbsp;86](<https://github.com/huangrh99/AlphaGRPO>)</sub>

`24` **[Alterbute: Editing Intrinsic Attributes of Objects in Images](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/reiss26a/reiss26a.pdf>)**<br>
<sub>Tal Reiss et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2601.10714>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>4 本 · 1 リポジトリ</sub>

`01` **[LiveDraft: Speculative Revision for Streaming Vision-Language Inference](<https://arxiv.org/abs/2612.40183>)**<br>
<sub>Pengan Chen et al. · arXiv 2612.40183 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40183>)</sub>

`06` **[Mixing Beats Cross-Fitting: Multiview Ensembles for Multimodal Tabular Learning](<https://arxiv.org/abs/2612.40043>)**<br>
<sub>Renat Sergazinov et al. · arXiv 2612.40043 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40043>)</sub>

`21` **[Almieyar-Oryx- B loom B ench: A Bilingual Multimodal Benchmark for Cognitively Informed Evaluation of Vision-Language Models](<https://aclanthology.org/2026.findings-acl.1416.pdf>)**<br>
<sub>Mohammad Mahdi Abootorabi et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub ★&nbsp;7](<https://github.com/qcri/Almieyar-Oryx-BloomBench>)</sub>

`30` **[An Image Is Worth Ten Thousand Words: Verbose-Text Induction Attacks on VLM s](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2881c613aff3518ed4953a78949fc680e8d0e6d29db99be684aec479f958f156>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>3 本</sub>

`08` **[Motion World Models for Robot Control](<https://arxiv.org/abs/2612.41448>)**<br>
<sub>Xiang Li et al. · arXiv 2612.41448 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41448>)</sub>

`11` **[ORIGIN-0: Embracing Action-Centric Physical AI Pretraining](<https://arxiv.org/abs/2612.40796>)**<br>
<sub>Zikang Zhou et al. · arXiv 2612.40796 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40796>)</sub>

`26` **[AmbiguousWorld: Benchmarking and Resolving Ambiguous Instructions in Video World Models](<https://openreview.net/pdf?id=5ORWSQZFqy>)**<br>
<sub>Bo Wang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A7dffb15c30ba8dedd2af4f8a01fd1b126cb6d002b362d441a7ef8b7358912412>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`28` **[An Empirical Study on How Video-LLMs Answer Video Questions](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gou_An_Empirical_Study_on_How_Video-LLMs_Answer_Video_Questions_CVPR_2026_paper.pdf>)**<br>
<sub>Chenhui Gou et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2508.15360>)</sub>

`29` **[An Evidence Framework for Event-Grounded Multimodal Retrieval and Video Question Answering](<https://2026.acmmm.org/site/technical-programme.html#:~:text=An%20Evidence%20Framework%20for%20Event-Grounded%20Multimodal%20Retrieval%20and%20Video%20Question%20Answering>)**<br>
<sub>Hongkang Yuan et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A04c147d9b65dcd646692acc070c29f83a79d447616dea26e95dc7d8b7812e40a>) · [GitHub](<https://github.com/LatitudeLongitude/event-grounded-mr-and-vqa>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>1 本</sub>

`13` **[OphENV: Do VLM Agents Selectively Rely on Real, Imperfect Ophthalmic Diagnostic Tools?](<https://arxiv.org/abs/2612.40861>)**<br>
<sub>Zhuo Deng et al. · arXiv 2612.40861 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40861>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`23` **[AlphaRad: Grounded Zero-Shot Classification in Chest Radiology via α-Corrected Binary Cross Entropy and Factorized Latent Supervision](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1341.pdf>)**<br>
<sub>Jianzhong You et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2609.01757>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
