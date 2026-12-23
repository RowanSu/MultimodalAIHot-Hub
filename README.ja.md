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
## おすすめ論文 · 2026-12-24

論文 **30 本** · 9 分野 · 7 リポジトリ

**MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction**<br>
<sub>[原文](<https://arxiv.org/abs/2612.35593>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35593>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.35593>) 12/23 · #2</sub>

**AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control**<br>
<sub>[原文](<https://hongsong-wang.github.io/ECCV2026/>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.14363>) · [GitHub](<https://github.com/XuPeng23/AeroVLA>) ★ 220</sub>

**Advancing Narrative Long Video Generation via Training-Free Identity-Aware Memory**<br>
<sub>[原文](<https://openreview.net/pdf?id=W66Ni14uAk>) · [英語で読む](<https://mmaihot.com/en/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub](<https://github.com/Eddie0521/IAMFlow>) ★ 33</sub>

[全 30 件](daily-papers/2026/2026-12-24.md) · [BibTeX](daily-papers/2026/2026-12-24.bib) · [JSON](daily-papers/2026/2026-12-24.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>9 本 · 2 リポジトリ</sub>

`04` **[Scene-to-Scene Translation in 3D with Video Generative Priors](<https://arxiv.org/abs/2612.36757>)**<br>
<sub>Yuheng Liu et al. · arXiv 2612.36757 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.36757>)</sub>

`05` **[VOVR: Effective Vision-Only Video Restoration](<https://arxiv.org/abs/2612.37737>)**<br>
<sub>Yujing Sun et al. · arXiv 2612.37737 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.37737>)</sub>

`07` **[States Before Pixels: Large-scale Text-to-Video Generation in Representation Space](<https://arxiv.org/abs/2612.35523>)**<br>
<sub>Tianxing Wu et al. · arXiv 2612.35523 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35523>)</sub>

`08` **[VS-Code Bench: Evaluating Coding Agents as General-Purpose Visual Problem Solvers](<https://arxiv.org/abs/2612.34255>)**<br>
<sub>Lai Wei et al. · arXiv 2612.34255 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.34255>)</sub>

`11` **[ProxyEditor: Learning Task-Agnostic Video Editing via Edit-Local Executable 3D Proxies](<https://arxiv.org/abs/2612.10888>)**<br>
<sub>Yuanhong Zheng et al. · arXiv 2612.10888 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.10888>)</sub>

`12` **[SAX: Advancing Video Diffusion Models for Sequential Action Execution](<https://openreview.net/pdf?id=prR73XRZtV>)**<br>
<sub>Haoyu Wang et al. · NeurIPS 2026 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aa297b79897f88454ab43e12a2c79adbec77a25f1bfb3256954727f0cf9cf0ea8>)</sub>

`19` **[Advancing Narrative Long Video Generation via Training-Free Identity-Aware Memory](<https://openreview.net/pdf?id=W66Ni14uAk>)**<br>
<sub>Jinzhuo Liu et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub ★&nbsp;33](<https://github.com/Eddie0521/IAMFlow>)</sub>

`23` **[Adversarial Score Distillation for Stable One-Step Diffusion in Real-World Image Super-Resolution](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4144.pdf>)**<br>
<sub>Wei Zhu et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A4bc001c9322cbb934adc50dd69c3cf4f4a994e8689fe4e69dcfb2c03f6e55b78>)</sub>

`27` **[AesX: Enhance Your Images with Stunning Aesthetic Beauty](<https://aclanthology.org/2026.acl-industry.135.pdf>)**<br>
<sub>Yuyan Chen et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.135>) · [GitHub](<https://github.com/Yukyin/AesX>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>5 本 · 2 リポジトリ</sub>

`13` **[Alignment-Keyed Replay: Retrieving by Execution Phase to Specialize Vision-Language-Action Models](<https://arxiv.org/abs/2612.36454>)**<br>
<sub>Mateo Andrés Valcárcel Ríos et al. · arXiv 2612.36454 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.36454>)</sub>

`16` **[AdvNav: Behavior-Guided Black-Box Adversarial Attacks on Vision-Language Navigation](<https://arxiv.org/pdf/2607.11063>)**<br>
<sub>Chenyang Li (The Hong Kong University of Science and Technology (Guangzhou)) et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.11063>)</sub>

`25` **[AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)**<br>
<sub>Jinyu Chen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A4d459b3128768a4ca83c91a182821b090833ae51e1f8b32b003f9c426624d6cc>)</sub>

`26` **[AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
<sub>Peng Xu et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.14363>) · [GitHub ★&nbsp;220](<https://github.com/XuPeng23/AeroVLA>)</sub>

`28` **[AffIn-Space: Learning Affine-Invariant Representations for 3D Spatial Understanding with MLLMs](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/lu26r/lu26r.pdf>)**<br>
<sub>Zhenyu Lu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ab5a1843581c6a9a4fb264d021cb040a1c01bb8e7ac650a09e8a6a4ee6ad14ced>) · [GitHub ★&nbsp;2](<https://github.com/ZhenyuLU-Heliodore/AffIn-Space>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>4 本 · 1 リポジトリ</sub>

`06` **[The Cost of Sounding Different: Accent Bias in Audio Language Models](<https://aclanthology.org/2026.emnlp-main.1612.pdf>)**<br>
<sub>Aruna Srivastava et al. · EMNLP 2026 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/title%3Acc5450c6975243f89cf4ee223c85ee0a03097685c74435bb8a43d918bcd7ea54>) · [GitHub ★&nbsp;4](<https://github.com/arunasrivastava/ImplicitAccentBias>)</sub>

`14` **[An end-to-end speech accent recognition method based on hybrid CTC/attention transformer ASR](<https://arxiv.org/abs/2612.37259>)**<br>
<sub>Qiang Gao et al. · arXiv 2612.37259 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.37259>)</sub>

`29` **[AffectAgent: Collaborative Multi-Agent Reasoning for Retrieval-Augmented Multimodal Emotion Recognition](<https://arxiv.org/pdf/2604.12735>)**<br>
<sub>Zeheng Wang (Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)) et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.12735>)</sub>

`30` **[AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks](<https://aclanthology.org/2026.emnlp-main.1806.pdf>)**<br>
<sub>Aurosweta Mahapatra et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1806>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>3 本</sub>

`10` **[Video-CER: Annotation-Free Grounded Video Understanding via Counterfactual Evidence Rewards](<https://arxiv.org/abs/2612.16076>)**<br>
<sub>Yeyao Tao et al. · arXiv 2612.16076 · 2026-12-11 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.16076>)</sub>

`20` **[Advancing Video Anomaly Retrieval via Action-Focused Temporal Reasoning and Query-Adaptive Routing](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Advancing%20Video%20Anomaly%20Retrieval%20via%20Action-Focused%20Temporal%20Reasoning%20and%20Query-Adaptive%20Routing>)**<br>
<sub>Xinyi Wang et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A779c714e58401cd9cecbf97069ef783f63d1e86ea2d020c6664d08c74205b561>)</sub>

`24` **[AerialMind: Towards Referring Multi-Object Tracking in UAV Scenarios](<https://ojs.aaai.org/index.php/AAAI/article/view/37270>)**<br>
<sub>Chenglizhao Chen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.21053>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`01` **[MedTrace: Step-Verifiable Data and Reinforcement Learning for Medical Image Reasoning](<https://arxiv.org/abs/2612.36561>)**<br>
<sub>Yifan Lu et al. · arXiv 2612.36561 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.36561>)</sub>

`21` **[Advancing WordArt-Oriented Scene Text Recognition: Datasets and Methods](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2573.pdf>)**<br>
<sub>Xingsong Ye et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.24484>) · [GitHub ★&nbsp;17](<https://github.com/YesianRohn/WATER>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>2 本</sub>

`02` **[MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](<https://arxiv.org/abs/2612.35593>)**<br>
<sub>Chang Nie et al. · arXiv 2612.35593 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35593>)</sub>

`15` **[Bandera: A Cascaded Multimodal Full-Duplex System with Audio-Visual Turn-Taking](<https://arxiv.org/abs/2612.37717>)**<br>
<sub>Zeyuan Yang et al. · arXiv 2612.37717 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.37717>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>2 本</sub>

`03` **[Mira-Action: Canonical Visual Action Maps for Robotic World Models](<https://arxiv.org/abs/2612.36781>)**<br>
<sub>Zeyuan He et al. · arXiv 2612.36781 · 2026-12-23 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.36781>)</sub>

`09` **[WAMology: What Matters in World Action Modeling](<https://arxiv.org/abs/2612.29375>)**<br>
<sub>Elie Aljalbout et al. · arXiv 2612.29375 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29375>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`17` **[Advancing Analytic Class-Incremental Learning through Vision-Language Calibration](<https://proceedings.mlr.press/v306/zhao26ca.html>)**<br>
<sub>Binyu Zhao et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.13670>) · [GitHub ★&nbsp;10](<https://github.com/byzhaoAI/VILA>)</sub>

`22` **[Adversarial Attacks Already Tell the Answer: Directional Bias-Guided Test-time Defense for Vision-Language Models](<https://openreview.net/pdf?id=UqC2oFRRyc>)**<br>
<sub>Liangsheng Liu et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.06186>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`18` **[Advancing Multimodal Teacher Sentiment Analysis: The Large-Scale T-MED Dataset &amp; the Effective AAM-TSA Model](<https://ojs.aaai.org/index.php/AAAI/article/view/37157>)**<br>
<sub>Zhiyi Duan et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.20548>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
