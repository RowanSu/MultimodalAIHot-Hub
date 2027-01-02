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
## おすすめ論文 · 2027-01-03

論文 **30 本** · 8 分野 · 8 リポジトリ

**Evolving Physics Simulators via Next-Frame Prediction with Agent Swarms**<br>
<sub>[原文](<https://arxiv.org/abs/2612.51061>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51061>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51061>) Hot · #6</sub>

**Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing**<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.12254>) · [GitHub](<https://github.com/NVlabs/AutoGaze>) ★ 311</sub>

**Attention Itself Could Retrieve. RetrieveVGGT: Training-Free Long Context Streaming 3D Reconstruction via Query-Key Similarity Retrieval**<br>
<sub>[原文](<https://openreview.net/pdf?id=jAIfluCaNL>) · [英語で読む](<https://mmaihot.com/en/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub](<https://github.com/zzctmd/RetrieveVGGT>) ★ 30</sub>

[全 30 件](daily-papers/2027/2027-01-03.md) · [BibTeX](daily-papers/2027/2027-01-03.bib) · [JSON](daily-papers/2027/2027-01-03.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>8 本 · 1 リポジトリ</sub>

`05` **[CounterGround3D: Probing and Improving 3D LMM Grounding with a Counterfactual Intervention Benchmark](<https://arxiv.org/abs/2612.50188>)**<br>
<sub>Quan Liu et al. · arXiv 2612.50188 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50188>)</sub>

`06` **[CulturalScenes: Do Image Generators Respect Local Cultural Norms?](<https://arxiv.org/abs/2612.50873>)**<br>
<sub>Omar Abdelnasser et al. · arXiv 2612.50873 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50873>)</sub>

`07` **[DirectDraw: Evaluating Proposal-Free 3D Car Annotation with Vision-Language Models for Detector Training](<https://arxiv.org/abs/2612.50067>)**<br>
<sub>Yumin Han, Dong-Hee Paek · arXiv 2612.50067 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50067>)</sub>

`08` **[Discovering Sequential Color Encodings for Machine Map Reading through Vision-Language Model Feedback](<https://arxiv.org/abs/2612.49971>)**<br>
<sub>Chengyun Zhou et al. · arXiv 2612.49971 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49971>)</sub>

`10` **[DualTCVA: Dual-Path Text-Conditioned Visual Adaptation for Multi-Label Zero-Shot Learning](<https://arxiv.org/abs/2612.49773>)**<br>
<sub>Xiaowen Yan et al. · arXiv 2612.49773 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49773>)</sub>

`12` **[Few-Shot and Class-Agnostic Object Counting: A Mechanism-Driven Survey toward Reliable Open-World Numerical Perception](<https://arxiv.org/abs/2612.49900>)**<br>
<sub>Gang Lyu et al. · arXiv 2612.49900 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49900>)</sub>

`22` **[Attention Heads are Complementary Visual Units: Mitigating Hallucinations in LVLMs via Adaptive Visual Cues Focusing](<https://openreview.net/pdf?id=q8PFA0lviK>)**<br>
<sub>Zhenglin Hua et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae4b3fc28b0b8652d83f3edba1df148637e674781d7f964f34c50dcc20a6829da>) · [GitHub ★&nbsp;3](<https://github.com/huazhenglin2003/VerDA>)</sub>

`29` **[Attention-Logit Steering to Compositional Generalization for Continual VQA](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12527.pdf>)**<br>
<sub>Suyoung Yang · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aac023c038b137769022440067683f90029c8c07ada5b1828dba5d03bdc5cfde7>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`02` **[COVE: Concept Vocabulary Evolution for Streaming Continual Visual Instruction Tuning](<https://arxiv.org/abs/2612.50699>)**<br>
<sub>Zixin Tong et al. · arXiv 2612.50699 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50699>)</sub>

`18` **[Attacking Gray-Box Large Vision-Language Models with Adaptive SVD-Structured Adversarial Alignment](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26c/liu26c.pdf>)**<br>
<sub>Daizong Liu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5a8ac195aec9e9bb1269d37d16ffebef95a70c8b6ee6ea116b724d15a8b9779f>)</sub>

`20` **[Attend to Anything: Foundation Model for Unified Human Attention Modeling](<https://proceedings.mlr.press/v306/zhao26bc.html>)**<br>
<sub>Wenzhuo Zhao et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.03540>) · [GitHub ★&nbsp;17](<https://github.com/wz-zhao/Attend-to-Anything>)</sub>

`21` **[Attention Alignment Between Humans and Vision-Language Models](<https://openreview.net/pdf?id=6839tYClgV>)**<br>
<sub>Isaac Christian et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5b12c466b08266d41b3b155eb7b23b3b0d837697c0e90599c5d7d87724bbfc45>)</sub>

`26` **[Attention as Selector: Unlocking VLM Attention for Long Document Page Retrieval](<https://aclanthology.org/2026.acl-long.1117.pdf>)**<br>
<sub>Minfeng Zhu et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/title%3A838729f62457b5dadd093427d00eaa08bdfbfa6285f640c671c383513ec88b07>)</sub>

`27` **[Attention is Case-Sensitive](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1330.pdf>)**<br>
<sub>Maximilian Dillitzer et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2608.03711>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>5 本 · 1 リポジトリ</sub>

`01` **[CFG-DAgger: Learning from Corrections, Steering Away from Mistakes](<https://arxiv.org/abs/2612.51021>)**<br>
<sub>Xi Zhang et al. · arXiv 2612.51021 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51021>)</sub>

`09` **[Driving Through Wildfire Smoke: Closed-Loop Benchmarking and Failure Diagnosis of Vision-Language-Action Models for Autonomous Driving](<https://arxiv.org/abs/2612.49912>)**<br>
<sub>Parthib Roy et al. · arXiv 2612.49912 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49912>)</sub>

`13` **[FlowTether: Online Policy Distillation for Flow-Matching Vision-Language-Action Models under Nested Drift](<https://arxiv.org/abs/2612.50536>)**<br>
<sub>Jingliang Gu · arXiv 2612.50536 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50536>)</sub>

`23` **[Attention Itself Could Retrieve. RetrieveVGGT: Training-Free Long Context Streaming 3D Reconstruction via Query-Key Similarity Retrieval](<https://openreview.net/pdf?id=jAIfluCaNL>)**<br>
<sub>Zichen Zou et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub ★&nbsp;30](<https://github.com/zzctmd/RetrieveVGGT>)</sub>

`30` **[Attention-based Vision-Language Memory for Spatial Reasoning](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
<sub>Zuntao Liu et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.20644>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>5 本 · 3 リポジトリ</sub>

`14` **[Forgedit-XL: Selective Cross-Attention Forgetting from Noised Latents for Text-Guided Image Editing](<https://arxiv.org/abs/2612.50970>)**<br>
<sub>Shansi Han et al. · arXiv 2612.50970 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50970>)</sub>

`15` **[Forget Not the "Not": Tracing and Boosting Negation in Unified Multimodal Models](<https://arxiv.org/abs/2612.50392>)**<br>
<sub>Jiyoon Kim et al. · arXiv 2612.50392 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.50392>)</sub>

`24` **[Attention Sinks in Diffusion Transformers: A Causal Analysis](<https://proceedings.mlr.press/v306/wu26ax.html>)**<br>
<sub>FANGZHENG WU, Brian Summa · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.09313>) · [GitHub ★&nbsp;6](<https://github.com/wfz666/ICML26-attention-sink>)</sub>

`25` **[Attention Sparsity is Input-Stable: Training-Free Sparse Attention for Video Generation via Offline Sparsity Profiling and Online QK Co-Clustering](<https://proceedings.mlr.press/v306/luo26a.html>)**<br>
<sub>Jiayi Luo et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A9401038119117dfd3a12f37416078c5e963bbcf3f363478418dd9958932303da>) · [GitHub ★&nbsp;26](<https://github.com/Mutual-Luo/SVOO>)</sub>

`28` **[Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zaleska_Attention_May_I_Have_Your_Decision_Localizing_Generative_Choices_in_CVPR_2026_paper.pdf>)**<br>
<sub>Katarzyna Zaleska et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.06052>) · [GitHub ★&nbsp;3](<https://github.com/kzaleskaa/icm>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`03` **[Can an Embodied Agent Act Now? AuthActBench: A Diagnostic Benchmark for Authorization-Aware Action under Visual Uncertainty](<https://arxiv.org/abs/2612.49213>)**<br>
<sub>Yeseul E. Chang et al. · arXiv 2612.49213 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49213>)</sub>

`16` **[Atomicity for Agents: Exposing, Exploiting, and Mitigating TOCTOU Vulnerabilities in Browser-Use Agents](<https://aclanthology.org/2026.findings-emnlp.680.pdf>)**<br>
<sub>Linxi Jiang et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5367f72ffcb557ef544a795621ba6739877429162de6ccfe5010407da0985f5f>) · [GitHub ★&nbsp;2](<https://github.com/OSUSecLab/TOCTOU-WebAgent>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`04` **[Continuous Time Modeling for Video Moment Retrieval based on Multimodal Large Language Model](<https://arxiv.org/abs/2612.49848>)**<br>
<sub>Takehiro Imamura et al. · arXiv 2612.49848 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.49848>)</sub>

`19` **[Attend Before Attention: Efficient and Scalable Video Understanding via Autoregressive Gazing](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>)**<br>
<sub>Baifeng Shi et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.12254>) · [GitHub ★&nbsp;311](<https://github.com/NVlabs/AutoGaze>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>1 本</sub>

`11` **[Evolving Physics Simulators via Next-Frame Prediction with Agent Swarms](<https://arxiv.org/abs/2612.51061>)**<br>
<sub>Lunjun Zhang, Jimmy Ba · arXiv 2612.51061 · 2027-01-01 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.51061>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`17` **[AttTok: Marrying Attribute Tokens with Generative Pre-trained Vision-Language Models towards Medical Image Understanding](<https://openreview.net/pdf?id=UjSoF5CM09>)**<br>
<sub>Hualiang Wang et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae3bd027434f6ea26c0dd1f013681e7573e7fddb6a636c4a6a733b6ee1ba4dafc>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
