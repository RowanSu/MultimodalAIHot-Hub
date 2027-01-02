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
## おすすめ論文 · 2027-01-02

論文 **30 本** · 8 分野 · 10 リポジトリ

**DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models**<br>
<sub>[原文](<https://arxiv.org/abs/2612.51192>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51192>) · [コード](<https://github.com/jyzhang1208/DreamOne>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.51192>) 01/01 · #2</sub>

**It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers**<br>
<sub>[原文](<https://arxiv.org/abs/2612.51119>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51119>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51119>) Hot · #14</sub>

**Paidex: Dense Interaction Caption is All You Need**<br>
<sub>[原文](<https://arxiv.org/abs/2612.44304>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44304>) · [GitHub](<https://github.com/primotion-ai/Paidex>) ★ 133</sub>

[全 30 件](daily-papers/2027/2027-01-02.md) · [BibTeX](daily-papers/2027/2027-01-02.bib) · [JSON](daily-papers/2027/2027-01-02.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>9 本 · 1 リポジトリ</sub>

`02` **[It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers](<https://arxiv.org/abs/2612.51119>)**<br>
<sub>Zengyi Wo et al. · arXiv 2612.51119 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51119>)</sub>

`03` **[Reflex-RUA: Fast and Cost-Effective Robot Use Agents via Co-Evolved Wrappers and Mixture-of-Policies](<https://arxiv.org/abs/2612.47935>)**<br>
<sub>Weifeng Lin et al. · arXiv 2612.47935 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47935>)</sub>

`07` **[Paidex: Dense Interaction Caption is All You Need](<https://arxiv.org/abs/2612.44304>)**<br>
<sub>Primotion Team et al. · arXiv 2612.44304 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44304>) · [GitHub ★&nbsp;133](<https://github.com/primotion-ai/Paidex>)</sub>

`10` **[A Budget-Adaptive Deployment Framework for On-Device Vision-Language-Action Models with Mixed Precision](<https://arxiv.org/abs/2612.49644>)**<br>
<sub>Seongjin Yun et al. · arXiv 2612.49644 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49644>)</sub>

`12` **[ARMS: Alarm-triggered Routing with Matched Supervision for Frozen Vision-Language-Action Policies](<https://arxiv.org/abs/2612.50263>)**<br>
<sub>Jianyu Chen et al. · arXiv 2612.50263 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50263>)</sub>

`15` **[Beyond Task Routing: Conditional Feasible Motion Families for Humanoid Locomotion](<https://arxiv.org/abs/2612.50214>)**<br>
<sub>Xiaoyu Xu · arXiv 2612.50214 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50214>)</sub>

`16` **[Articulated Object Reconstruction from Rest-State Observation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5245.pdf>)**<br>
<sub>Daeun Lee et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.27749>)</sub>

`19` **[AssemblyBench: Physics-Aware Assembly of Complex Industrial Objects](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AssemblyBench_Physics-Aware_Assembly_of_Complex_Industrial_Objects_CVPR_2026_paper.pdf>)**<br>
<sub>Danrui Li et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.12845>)</sub>

`30` **[AtomicVLA: Unlocking the Potential of Atomic Skill Learning in Robots](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AtomicVLA_Unlocking_the_Potential_of_Atomic_Skill_Learning_in_Robots_CVPR_2026_paper.pdf>)**<br>
<sub>Likui Zhang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.07648>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>5 本 · 2 リポジトリ</sub>

`06` **[MoganOCR-TR and TurkishOCR-Bench: A Vision-Language OCR Model and a Page-Level Benchmark for Turkish Document Parsing](<https://arxiv.org/abs/2612.41708>)**<br>
<sub>Furkan Yilmaz et al. · arXiv 2612.41708 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41708>) · [GitHub ★&nbsp;1](<https://github.com/moganai/TurkishOCR-Bench>)</sub>

`11` **[ARISA: Adaptive Residual Image Sampling Architecture for UAV LiDAR Point Cloud Semantic Segmentation Using Multimodality](<https://arxiv.org/abs/2612.51029>)**<br>
<sub>Saqib Alam Ansari et al. · arXiv 2612.51029 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51029>)</sub>

`13` **[Awakening Verbalizer Forensics: Training-Free Readout Alignment for AI-Generated Image Detection in MLLMs](<https://arxiv.org/abs/2612.49913>)**<br>
<sub>Changshuo Wang et al. · arXiv 2612.49913 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49913>)</sub>

`14` **[Benchmarking vision-language models for coding iRAP road attributes from street imagery](<https://arxiv.org/abs/2612.50339>)**<br>
<sub>Zhi Hern Tom et al. · arXiv 2612.50339 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50339>)</sub>

`18` **[Asking like Socrates: Socrates helps VLMs understand remote sensing images](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_Asking_like_Socrates_Socrates_helps_VLMs_understand_remote_sensing_images_CVPR_2026_paper.pdf>)**<br>
<sub>Run Shao et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.22396>) · [GitHub ★&nbsp;27](<https://github.com/GeoX-Lab/Asking_like_Socrates>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>5 本 · 3 リポジトリ</sub>

`20` **[Astraea: A Token-wise Acceleration Framework for Video Diffusion Transformers](<https://openreview.net/pdf?id=e8P4Oo8S6U>)**<br>
<sub>Haosong Liu et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2506.05096>)</sub>

`22` **[AsymPipe: Accelerating Large-scale DiTs Image Editing via Asymmetry-Aware Pipeline Parallelism](<https://openreview.net/pdf?id=zvdQTz8byr>)**<br>
<sub>Huage Deng et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A10088a8b2b16ab25c86b7db755e4ac7bd976ef95da88fad3a94977ecd3eac4c0>) · [GitHub ★&nbsp;2](<https://github.com/Yaegaki1Erika/AsymPipe>)</sub>

`25` **[Asynchronous Denoising Diffusion Models for Aligning Text-to-Image Generation](<https://openreview.net/pdf?id=ZHb4bduWkM>)**<br>
<sub>Zijing Hu et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.04504>) · [GitHub ★&nbsp;19](<https://github.com/hu-zijing/AsynDM>)</sub>

`28` **[AtelierEval: Agentic Evaluation of Humans &amp; LLMs as Text-to-Image Prompters](<https://proceedings.mlr.press/v306/luo26k.html>)**<br>
<sub>Hanjun Luo et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.22645>) · [GitHub ★&nbsp;1](<https://github.com/Astarojth/AtelierEval>)</sub>

`29` **[AtlasVid: Efficient Ultra-High-Resolution Long Video Generation via Decoupled Global-Local Modeling](<https://openreview.net/pdf?id=i7HwynFyoG>)**<br>
<sub>Ziyang Mai et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad2a43379c9038e884007669f7c14b922ea1790fe30474b9cde7e530c3cc09067>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>4 本</sub>

`08` **[The Data Foundations of Multimodal Intelligence: Part 1 Constructing Text and Visual Data for Pretraining and Mid-training](<https://arxiv.org/abs/2612.39124>)**<br>
<sub>Di Yin et al. · arXiv 2612.39124 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39124>)</sub>

`21` **[AsymHP: Load-Balanced Sparse Attention for Video Diffusion Transformers](<https://openreview.net/pdf?id=XyeAckrYOC>)**<br>
<sub>Xinwei Qiang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ac7609f10f7b887e2f33e0cf6164fbb06ecc4673d0e868c6ef8e98080902b37e0>)</sub>

`23` **[Asymmetric Hierarchical Anchoring for Robust Audio–Visual Cross-Modal Generalization](<https://openreview.net/pdf?id=y12FDZrZbA>)**<br>
<sub>Bixing Wu et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A7d1da3d93a991cbeb9d041dcec2c83f8c2506219a3fd2b1b2c435fb4ca47d758>)</sub>

`26` **[Asynchronous Matching with Dynamic Sampling for Multimodal Dataset Distillation](<https://openreview.net/pdf?id=7SgSMKM2KF>)**<br>
<sub>Ding Qi et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3A6dc269bc742d5ccab63578792b0808fddcc13a13ba3bc515943724e85e35080f>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`04` **[Improving Audio Grounding in Referring Audio-Visual Segmentation via Counterfactual Audio-Text Intervention](<https://arxiv.org/abs/2612.44220>)**<br>
<sub>Jun-Chuan Chiew et al. · arXiv 2612.44220 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44220>) · [GitHub ★&nbsp;3](<https://github.com/kyoyachuan/CATI>)</sub>

`17` **[As the Story Unfolds: Watching a Film and Identifying Characters as a Human Does](<https://openreview.net/pdf?id=S1TjnedI67>)**<br>
<sub>Zhongrui Gui et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad89448dd9b3c74c23c36c59fe1e4d7aa24a91c88dee38c978f633a599f47d2d2>) · [GitHub ★&nbsp;3](<https://github.com/zhrgui/StreamCast>)</sub>

`27` **[Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Asynchronous_Temporal_Modeling_with_Two-Agent_Framework_for_Streaming_Dense_Video_CVPR_2026_paper.pdf>)**<br>
<sub>Yolo Y. Tang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A8af7ce6800e3183d56f53e090ec2a2b7c9158f7ed27a7f2958a2b48131952c32>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`01` **[DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models](<https://arxiv.org/abs/2612.51192>)**<br>
<sub>Junyu Zhang et al. · arXiv 2612.51192 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51192>) · [GitHub ★&nbsp;3](<https://github.com/jyzhang1208/DreamOne>)</sub>

`05` **[Kinvas: Grounding World Action Models with Kinematic Canvases](<https://arxiv.org/abs/2612.44926>)**<br>
<sub>Weirong Chen et al. · arXiv 2612.44926 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44926>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>1 本</sub>

`09` **[A 60.6 mW 0.386 mm^2 Automatic Speech Recognition Accelerator with K/V Local Token Merging and Phase-Aware Scheduling](<https://arxiv.org/abs/2612.50550>)**<br>
<sub>Tseng-Jen Li, Tian-Sheuan Chang · arXiv 2612.50550 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50550>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`24` **[AsyncWebRL: Efficient Asynchronous Reinforcement Learning for Multi-Step Visual Web Agents](<https://aclanthology.org/2026.findings-emnlp.1352.pdf>)**<br>
<sub>Hao Bai et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.findings-emnlp.1352>) · [GitHub ★&nbsp;50](<https://github.com/microsoft/webgym>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
