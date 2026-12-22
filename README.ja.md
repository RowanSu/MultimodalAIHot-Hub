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
## おすすめ論文 · 2026-12-23

論文 **30 本** · 7 分野 · 15 リポジトリ

**Keep Moving, Robot**<br>
<sub>[原文](<https://arxiv.org/abs/2612.35234>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35234>) · [コード](<https://github.com/SuhZhang/AsyncRUA>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.35234>) 12/22 · #5</sub>

**Where Thought Meets the World: Anatomy of Embodied Agent Harnesses**<br>
<sub>[原文](<https://arxiv.org/abs/2612.33998>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.33998>) · [コード](<https://github.com/xiarunyang/awesome-Rua-Harness>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.33998>) Hot · #18</sub>

**GenMap: Scaling Feed-Forward 3D Reconstruction with Video Generative Priors**<br>
<sub>[原文](<https://arxiv.org/abs/2612.22925>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.22925>) · [GitHub](<https://github.com/szqwu/GenMap>) ★ 43</sub>

[全 30 件](daily-papers/2026/2026-12-23.md) · [BibTeX](daily-papers/2026/2026-12-23.bib) · [JSON](daily-papers/2026/2026-12-23.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>12 本 · 4 リポジトリ</sub>

`12` **[Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models](<https://arxiv.org/abs/2612.19105>)**<br>
<sub>Wenxu Jia et al. · arXiv 2612.19105 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.19105>)</sub>

`13` **[Privacy-Preserving Video Understanding with Small Vision-Language Models](<https://arxiv.org/abs/2612.08468>)**<br>
<sub>Carlos Hinojosa et al. · arXiv 2612.08468 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.08468>) · [GitHub](<https://github.com/carlosh93/ppvlm>)</sub>

`14` **[Fewer Tokens, Fewer Layers: Efficient Vision Token Pruning and On-Policy Distillation to Accelerate VLMs](<https://openreview.net/pdf?id=T7WbWqjpqm>)**<br>
<sub>Shuai Wang et al. · NeurIPS 2026 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/title%3A1516054f96b45ddb6d485cdf65bd94d59126b6a043bddc3e6346f12a9a1f7211>)</sub>

`16` **[Adaptive Debiasing Tsallis Entropy for Test-Time Adaptation](<https://openreview.net/pdf?id=dHj8hC081K>)**<br>
<sub>Xiangyu Wu et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.11743>) · [GitHub ★&nbsp;7](<https://github.com/Jinx630/ADTE>)</sub>

`18` **[Adaptive Gated Simplicial Propagation for Node Classification in Multimodal Graphs](<https://openreview.net/pdf?id=ggQrbEi624>)**<br>
<sub>Linlin Ye et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A52be8220d6b29a15e695b601685cf6d5445dd1aaea7eff34aa6528da93d8aa79>)</sub>

`19` **[Adaptive Hyperbolic Kernels: Modulated Embedding in de Branges-Rovnyak Spaces](<https://ojs.aaai.org/index.php/AAAI/article/view/39738>)**<br>
<sub>Leping Si et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.09921>)</sub>

`20` **[Adaptive Internal Readout for Native Multimodal Models](<https://openreview.net/pdf?id=OqX7hyaqf9>)**<br>
<sub>Yunpeng Zhou · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A156249bee06cff497e8ee05a4ae27f6a2d0787ada61a7ad19a3250803376b332>)</sub>

`22` **[Adaptive Logit Adjustment for Debiasing Multimodal Language Models](<https://openreview.net/pdf?id=u02Tgg4UYg>)**<br>
<sub>Hoin Jung et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3Abbceb6044e99a03b2b076f8e0c35f36bfdaafc0e852d1b99520b2163d9bbeec3>)</sub>

`24` **[Adaptive Robust Estimator for Policy Optimization in Reinforcement Learning](<https://openreview.net/pdf?id=H47ygC2MKi>)**<br>
<sub>Zhongyi Li et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A4c8ac6e267057f5bb32c8130961a51ddab95d50dfd0b3a0454dfa9b19c4087b6>)</sub>

`26` **[Adaptive Time Series Reasoning via Segment Selection](<https://proceedings.mlr.press/v306/messica26a.html>)**<br>
<sub>Shvat Messica et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.18645>) · [GitHub ★&nbsp;10](<https://github.com/mims-harvard/ARTIST>)</sub>

`27` **[Adaptive Token Refinement in Long-Tailed Large Vision-Language Models Fine-Tuning](<https://proceedings.mlr.press/v306/miao26c.html>)**<br>
<sub>Wenjun Miao et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A67990e9dc7445670c822d3d0291698eac44ee4fda02479c36a9aeb8a25d28e7c>)</sub>

`30` **[Addressing Exacerbated Attention Sink for Source-Free Cross-Domain Few-Shot Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Yi_Addressing_Exacerbated_Attention_Sink_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Yi, Shuai et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A7a81334150d8e7e2de89ccf7a859c2952ddfcaf7b70692ae7be9507e9893e4b2>) · [GitHub ★&nbsp;1](<https://github.com/shuaiyi308/TIR>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>8 本 · 5 リポジトリ</sub>

`01` **[CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation](<https://arxiv.org/abs/2612.34071>)**<br>
<sub>Yongwei Chen et al. · arXiv 2612.34071 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.34071>) · [GitHub ★&nbsp;10](<https://github.com/cyw-3d/CoSiT>)</sub>

`03` **[Datum: A Simple yet Surprisingly Strong Baseline for Native Robot-Use Agents](<https://arxiv.org/abs/2612.35146>)**<br>
<sub>Chubin Zhang et al. · arXiv 2612.35146 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35146>) · [GitHub ★&nbsp;19](<https://github.com/bennidict23/Datum-4B>)</sub>

`05` **[Keep Moving, Robot](<https://arxiv.org/abs/2612.35234>)**<br>
<sub>Shihua Zhang et al. · arXiv 2612.35234 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35234>) · [GitHub ★&nbsp;33](<https://github.com/SuhZhang/AsyncRUA>)</sub>

`08` **[Where Thought Meets the World: Anatomy of Embodied Agent Harnesses](<https://arxiv.org/abs/2612.33998>)**<br>
<sub>Runyang Xia et al. · arXiv 2612.33998 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.33998>) · [GitHub ★&nbsp;9](<https://github.com/xiarunyang/awesome-Rua-Harness>)</sub>

`09` **[Etak: General Embodied Navigation with Evolving Associative Memory and Agentic Harness](<https://arxiv.org/abs/2612.30218>)**<br>
<sub>Yuxuan Yan et al. · arXiv 2612.30218 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30218>)</sub>

`10` **[SwiftWAM: Rolling Multi-Horizon Latent World-Action Models from Scratch for Real-Time Manipulation](<https://arxiv.org/abs/2612.29342>)**<br>
<sub>Hao Chen et al. · arXiv 2612.29342 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29342>) · [GitHub ★&nbsp;3](<https://github.com/DAGroup-PKU/SwiftWAM>)</sub>

`21` **[Adaptive LiDAR Scanning: Harnessing Temporal Cues for Efficient 3D Object Detection via Multi-Modal Fusion](<https://ojs.aaai.org/index.php/AAAI/article/view/39735>)**<br>
<sub>Sara Shoouri et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2508.01562>)</sub>

`29` **[Adaptive-Smooth LiDAR-Camera Knowledge Distillation with Heterogeneous Fusion for Multi-View 3D Object Detection](<https://ojs.aaai.org/index.php/AAAI/article/view/38323>)**<br>
<sub>Rui Zhao et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2f7f9fe6943fff058f1aca07d92cdbea56978baf6dde6c1c1000367fabac58ce>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`02` **[DNPMorph: Direct Noise-Path Optimization for Smooth and Consistent Diffusion Morphing](<https://arxiv.org/abs/2612.33102>)**<br>
<sub>Harel Mendelman et al. · arXiv 2612.33102 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.33102>) · [GitHub ★&nbsp;2](<https://github.com/harel147/DNPMorph>)</sub>

`06` **[Pixel Perceiver: Turning Latent Video Diffusion Transformers into Pixel-Space Generators](<https://arxiv.org/abs/2612.32684>)**<br>
<sub>Quan Dao et al. · arXiv 2612.32684 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.32684>)</sub>

`11` **[GenMap: Scaling Feed-Forward 3D Reconstruction with Video Generative Priors](<https://arxiv.org/abs/2612.22925>)**<br>
<sub>Qi Wu et al. · arXiv 2612.22925 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.22925>) · [GitHub ★&nbsp;43](<https://github.com/szqwu/GenMap>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>3 本 · 1 リポジトリ</sub>

`23` **[Adaptive Residual-Update Steering for Low-Overhead Hallucination Mitigation in Large Vision-Language Models](<https://proceedings.mlr.press/v306/zou26e.html>)**<br>
<sub>Zhengtao Zou et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.10292>) · [GitHub ★&nbsp;3](<https://github.com/Akko000/RUDDER-Residual-Update-Directed-DEcoding-Regulation->)</sub>

`25` **[Adaptive Semantic Topological Alignment for Class-Incremental Facial Expression Recognition](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Semantic%20Topological%20Alignment%20for%20Class-Incremental%20Facial%20Expression%20Recognition>)**<br>
<sub>Leying Jiang et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3Af3f329a3639a7a6428b6318259ff7836fa691b3ea14f9879e1a97f65b4bb0cda>)</sub>

`28` **[Adaptive Weighted Proxy Tuning: Efficient Gray-Box Steering for Image Captioning.](<https://aclanthology.org/2026.acl-industry.85.pdf>)**<br>
<sub>Nafew Azim et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.85>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>2 本 · 2 リポジトリ</sub>

`04` **[Embodied Studio: Benchmarking Robot-Use Agents with Agent-Driven Task Generation](<https://arxiv.org/abs/2612.33569>)**<br>
<sub>Shuai Yang et al. · arXiv 2612.33569 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.33569>) · [GitHub ★&nbsp;5](<https://github.com/YS-IMTech/EmbodiedStudio>)</sub>

`07` **[Reframing GUI Grounding as Intent-Level Object Detection](<https://arxiv.org/abs/2612.32063>)**<br>
<sub>Sunqi Fan et al. · arXiv 2612.32063 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.32063>) · [GitHub ★&nbsp;1](<https://github.com/fansunqi/IntentLoc>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`15` **[MindShape: Superquadric-Constrained High-Fidelity 3D Reconstruction from fMRI](<https://openreview.net/pdf?id=t5aqllPnlD>)**<br>
<sub>Xiaoquan Shen et al. · NeurIPS 2026 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2ca8556636cfef3764f20c84ebb23e8b1f592708476303913dbe718cc3c23647>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`17` **[Adaptive Evidential Learning for Temporal-Semantic Robustness in Moment Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37414>)**<br>
<sub>Haojian Huang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.00953>) · [GitHub ★&nbsp;12](<https://github.com/KaijingOfficial/DEMR>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
