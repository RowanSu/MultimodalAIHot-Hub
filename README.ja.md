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
## おすすめ論文 · 2026-12-31

論文 **30 本** · 9 分野 · 9 リポジトリ

**Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation**<br>
<sub>[原文](<https://arxiv.org/abs/2612.46308>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46308>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.46308>) Hot · #4</sub>

**AnyTrack: Unifying Visual Object Tracking with Any Modalities**<br>
<sub>[原文](<https://arxiv.org/pdf/2608.06773>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2608.06773>) · [GitHub](<https://github.com/IdolLab/AnyTrack>) ★ 80</sub>

**Any 3D Scene is Worth 1K Tokens: 3D-Grounded Representation for Scene Generation at Scale**<br>
<sub>[原文](<https://openreview.net/pdf?id=z0550PJPjK>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A5af30f539a0bdcb1bd56a2e672254158c3f06d6fd6ed7d044683fd41075b0b38>) · [GitHub](<https://github.com/WU-CVGL/3DRAE>) ★ 79</sub>

[全 30 件](daily-papers/2026/2026-12-31.md) · [BibTeX](daily-papers/2026/2026-12-31.bib) · [JSON](daily-papers/2026/2026-12-31.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>8 本 · 2 リポジトリ</sub>

`02` **[HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors](<https://arxiv.org/abs/2612.45443>)**<br>
<sub>Zimu Zhang et al. · arXiv 2612.45443 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45443>)</sub>

`05` **[Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation](<https://arxiv.org/abs/2612.46308>)**<br>
<sub>Peiran Wu et al. · arXiv 2612.46308 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46308>)</sub>

`06` **[PodeRUA: Pointing and Coding Turn Small VLMs into Robot-Use Agents](<https://arxiv.org/abs/2612.45377>)**<br>
<sub>Chongyu Fan et al. · arXiv 2612.45377 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45377>)</sub>

`07` **[PointmapVLA: Scaling Robot Learning with Robot-Centric Pointmaps](<https://arxiv.org/abs/2612.43639>)**<br>
<sub>Dongyoon Hwang et al. · arXiv 2612.43639 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.43639>) · [GitHub ★&nbsp;5](<https://github.com/DAVIAN-Robotics/PointmapVLA>)</sub>

`08` **[3D Indoor Space Sizing for Drone Flight Planning Using Stereoscopic Imagery](<https://arxiv.org/abs/2612.45884>)**<br>
<sub>Tendai Chimuka et al. · arXiv 2612.45884 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45884>)</sub>

`10` **[AlterVLA: A Vision-Language-Action Model with Latent Temporal Change Prediction for Autonomous Driving](<https://arxiv.org/abs/2612.46243>)**<br>
<sub>Yihuan Wang et al. · arXiv 2612.46243 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46243>)</sub>

`18` **[Any3D-VLA: Enhancing VLA Robustness via Diverse Point Clouds](<https://proceedings.mlr.press/v306/fan26b.html>)**<br>
<sub>Xianzhe Fan et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.00807>) · [GitHub ★&nbsp;69](<https://github.com/XianzheFan/Any3D-VLA>)</sub>

`22` **[AnyGround3D: Towards Grounding Any 3D Object in the Wild via 2D-to-3D Lifting](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/155.pdf>)**<br>
<sub>Yingping Liang, Wenxuan Guo · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A29b6bf7cbb0267a18fb1b93ea020f0ebb9c4f81cfec7762bd7cb5401e9380b82>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>8 本 · 2 リポジトリ</sub>

`04` **[PixelWorld: Physically Consistent Video Generation with Pixel Programming](<https://arxiv.org/abs/2612.47147>)**<br>
<sub>Siyuan Ma et al. · arXiv 2612.47147 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47147>) · [GitHub ★&nbsp;32](<https://github.com/Sphere-AI-Lab/PixelWorld>)</sub>

`11` **[Baram Technical Report: Real-Time Audio-Driven Talking-Avatar Video Generation](<https://arxiv.org/abs/2612.46015>)**<br>
<sub>Geonsu Lee et al. · arXiv 2612.46015 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46015>)</sub>

`15` **[Classifying Heads by Stability over Long Rollouts: Training-Free Sparse Attention for Autoregressive Video Diffusion](<https://arxiv.org/abs/2612.46189>)**<br>
<sub>Yihan Guo et al. · arXiv 2612.46189 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46189>)</sub>

`16` **[Any 3D Scene is Worth 1K Tokens: 3D-Grounded Representation for Scene Generation at Scale](<https://openreview.net/pdf?id=z0550PJPjK>)**<br>
<sub>Dongxu Wei et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5af30f539a0bdcb1bd56a2e672254158c3f06d6fd6ed7d044683fd41075b0b38>) · [GitHub ★&nbsp;79](<https://github.com/WU-CVGL/3DRAE>)</sub>

`17` **[Any2RSI: Controllable Remote Sensing Text-to-Image Generation via Any Control and Enriched Description](<https://ojs.aaai.org/index.php/AAAI/article/view/38283>)**<br>
<sub>Xu Zhang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A3178717e8e6881a6455c43451677456cd674af0177041be9463c54046c2b8900>)</sub>

`20` **[AnyCanvas: Potential Field Guidance for Training-Free Spatial Control in Text-to-Image Diffusion](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26ab/xie26ab.pdf>)**<br>
<sub>Tianyi Xie et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A8471788bada9962b7315f6981d7e99fb30d8a29694faaecdfd46788289db6b21>)</sub>

`21` **[AnyEdit: A Unified Framework for Speech and Singing Voice Editing with Real-World Environmental Consistency](<https://openreview.net/pdf?id=PHYLBNJrV1>)**<br>
<sub>Yunjia Zhang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aa87a0efe2d90798781c229dede41e5f41aa0223092f6c20f228444ac6212d485>)</sub>

`29` **[Are Image-to-Video Models Good Zero-Shot Image Editors?](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Are_Image-to-Video_Models_Good_Zero-Shot_Image_Editors_CVPR_2026_paper.pdf>)**<br>
<sub>Zechuan Zhang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.19435>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>4 本 · 1 リポジトリ</sub>

`03` **[Hidden in the Picture: Can Agents Secretly Communicate Through Images?](<https://arxiv.org/abs/2612.46990>)**<br>
<sub>Rohit Saxena, Pasquale Minervini · arXiv 2612.46990 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46990>) · [GitHub](<https://github.com/saxenarohit/hidden-in-the-picture>)</sub>

`12` **[Bounded Visual-Token Memory for Streaming VLMs: Structural Priors, Granularity, and Readout Dilution](<https://arxiv.org/abs/2612.47016>)**<br>
<sub>Haomin Luo, Ersha Li · arXiv 2612.47016 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47016>)</sub>

`13` **[CanaryIPI: Turning Model Susceptibility into a Defense against Visual Indirect Prompt Injection](<https://arxiv.org/abs/2612.46006>)**<br>
<sub>Weikai Lu et al. · arXiv 2612.46006 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46006>)</sub>

`25` **[Appearance Discrepancy-guided Sequence Hybrid Masking for Robust Scene Text Recognition](<https://ojs.aaai.org/index.php/AAAI/article/view/38419>)**<br>
<sub>Shihao Zou et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2430621f6522376f9852cd733df62d50418331842fb5a9b5faede17e45cd957d>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`01` **[GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction](<https://arxiv.org/abs/2612.45408>)**<br>
<sub>Dianyi Wang et al. · arXiv 2612.45408 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45408>) · [GitHub ★&nbsp;72](<https://github.com/OpenGWM/GWM-Elysium>)</sub>

`09` **[Accelerating World Action Models at Test Time via Parallel Sampling](<https://arxiv.org/abs/2612.46000>)**<br>
<sub>Yuanzhe Liu et al. · arXiv 2612.46000 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46000>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`19` **[AnyAudio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following](<https://aclanthology.org/2026.emnlp-main.1249.pdf>)**<br>
<sub>Haitao Li et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1249>) · [GitHub ★&nbsp;51](<https://github.com/CuCl-2/AnyAudio-Judge>)</sub>

`27` **[Arab Voices: Mapping Standard and Dialectal Arabic Speech Technology](<https://aclanthology.org/2026.findings-acl.575.pdf>)**<br>
<sub>Peter Sullivan et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.575>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`23` **[AnyTrack: Unifying Visual Object Tracking with Any Modalities](<https://arxiv.org/pdf/2608.06773>)**<br>
<sub>Hao Li (Army Engineering University of PLA) et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2608.06773>) · [GitHub ★&nbsp;80](<https://github.com/IdolLab/AnyTrack>)</sub>

`26` **[Appearance-Motion Decomposed Alignment for Text-Video Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37745>)**<br>
<sub>Meng Meng et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aaf9970709c0b83180148d07107f1d46d421b0a244377d3dd03072f252ee5fea3>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`24` **[ApET: Approximation-Error Guided Token Compression for Efficient VLMs](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_ApET_Approximation-Error_Guided_Token_Compression_for_Efficient_VLMs_CVPR_2026_paper.pdf>)**<br>
<sub>Qiankun Ma et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.19870>) · [GitHub ★&nbsp;56](<https://github.com/Maqkccx/ApET>)</sub>

`30` **[Are Object-Centric Representations Better at Compositional Generalization?](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/kapl26b/kapl26b.pdf>)**<br>
<sub>Ferdinand Kapl et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.16689>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>1 本</sub>

`14` **[Clarify Before You Edit: Resolving Ambiguity in Intent-Aligned Image Editing](<https://arxiv.org/abs/2612.46362>)**<br>
<sub>Anya Ji et al. · arXiv 2612.46362 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46362>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`28` **[ArchSym: Detecting 3D-Grounded Architectural Symmetries in the Wild](<https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ArchSym_Detecting_3D-Grounded_Architectural_Symmetries_in_the_Wild_CVPR_2026_paper.pdf>)**<br>
<sub>Hanyu Chen et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.22202>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
