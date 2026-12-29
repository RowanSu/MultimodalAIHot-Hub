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
## おすすめ論文 · 2026-12-29

論文 **30 本** · 9 分野 · 5 リポジトリ

**RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents**<br>
<sub>[原文](<https://arxiv.org/abs/2612.41437>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41437>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41437>) Hot · #13</sub>

**Anatomy of a Lie: A Multi-Stage Diagnostic Framework for Tracing Hallucinations in Vision-Language Models**<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.15557>) · [GitHub](<https://github.com/Lexiang-Xiong/CAD>) ★ 27</sub>

**Anchor-Final Self-Supervision Drives Hallucination-Aware Optimization in Large Vision-Language Models**<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub](<https://github.com/guavayew/AFS>) ★ 7</sub>

[全 30 件](daily-papers/2026/2026-12-29.md) · [BibTeX](daily-papers/2026/2026-12-29.bib) · [JSON](daily-papers/2026/2026-12-29.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>6 本 · 2 リポジトリ</sub>

`01` **[UniLatent: Scalable Latent Alignment Across Heterogeneous Image and Video VAEs](<https://arxiv.org/abs/2612.40750>)**<br>
<sub>Zihao He, Songhua Liu · arXiv 2612.40750 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40750>)</sub>

`12` **[TokenBox: Reusing Vision Tokens for Fast and Efficient VLM Serving](<https://arxiv.org/abs/2612.40534>)**<br>
<sub>Jinyeong Lim et al. · arXiv 2612.40534 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40534>)</sub>

`16` **[An Image Is Worth Ten Thousand Words: Verbose-Text Induction Attacks on VLMs](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1496>)</sub>

`17` **[An Inverse-Adversarial and Difficulty-Adaptive Robust Vision-Language Model](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1211.pdf>)**<br>
<sub>Ruobing Xu et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ac62c73eef6572ac7349673223bcdac063c7f4a5d7b0a1c5499a1d7048f8e8a76>)</sub>

`25` **[Anatomy of a Lie: A Multi-Stage Diagnostic Framework for Tracing Hallucinations in Vision-Language Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>)**<br>
<sub>Lexiang Xiong et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.15557>) · [GitHub ★&nbsp;27](<https://github.com/Lexiang-Xiong/CAD>)</sub>

`28` **[Anchor-Guided Gradient Alignment for Incomplete Multimodal Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_Anchor-Guided_Gradient_Alignment_for_Incomplete_Multimodal_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Guan, Zhi-Hao et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ab569cda4b01c59db09e4d1e05a998a7522d1f66810731043007d0e42013c44c1>) · [GitHub](<https://github.com/guanzh1997/CVPR26-ANGA>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>5 本 · 1 リポジトリ</sub>

`02` **[Plan Where You Can Predict: Continuous Visual Semantics for Video Generation](<https://arxiv.org/abs/2612.41068>)**<br>
<sub>Ye Tian et al. · arXiv 2612.41068 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41068>)</sub>

`14` **[VideoGEAR: Do Video Generation and Editing Models Obey the Algebra of Their Instructions?](<https://arxiv.org/abs/2612.41416>)**<br>
<sub>Tafheem Ul Islam Malik et al. · arXiv 2612.41416 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41416>)</sub>

`20` **[Analyzing and Improving Training-Free Fast Sampling of Text-to-Image Diffusion Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3672.pdf>)**<br>
<sub>Zhenyu Zhou et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3Af2b73d623aa3b8367e0b202ad5581eb3410c9fd9b04f9652c34daa53c0b55fc8>) · [GitHub ★&nbsp;4](<https://github.com/zju-pi/TORS>)</sub>

`26` **[Anchor Watermark: Robust Attribution for Diffusion-based Text-to-Audio Model](<https://ojs.aaai.org/index.php/AAAI/article/view/40561>)**<br>
<sub>Xianjin Rong, Donghui Hu · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A664477fbe01f522fbedc650b9558c2ae1538e8fba5082b0c591ee1fc1ee04298>)</sub>

`29` **[AnchorDS: Anchoring Dynamic Sources for Semantically Consistent Text-to-3D Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/38404>)**<br>
<sub>Jiayin Zhu et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.11692>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>5 本 · 1 リポジトリ</sub>

`03` **[PlanePruner: Plane-Guided Visual Token Compression for 3D Spatial Reasoning](<https://arxiv.org/abs/2612.40503>)**<br>
<sub>Yu Zhou et al. · arXiv 2612.40503 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40503>)</sub>

`05` **[QSPrompt: Quotient-Spectral Soft Prompt for Jailbreak Defense in Vision-Language Models](<https://arxiv.org/abs/2612.40649>)**<br>
<sub>Ziyang Dou et al. · arXiv 2612.40649 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40649>)</sub>

`18` **[An image is worth a thousand tasks: Verifiable Compositional Reasoning over Images for VLMs](<https://openreview.net/pdf?id=4tXzMne4ZB>)**<br>
<sub>Arnas Uselis et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad310a96dccaa3e78bea986c768330acc45b1f6cc39f012e3bac52c6855b59f6e>)</sub>

`22` **[Analyzing and Mitigating Object Hallucination: A Training Bias Perspective](<https://ojs.aaai.org/index.php/AAAI/article/view/37594>)**<br>
<sub>Yifan Li et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2508.04567>)</sub>

`27` **[Anchor-Final Self-Supervision Drives Hallucination-Aware Optimization in Large Vision-Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>)**<br>
<sub>Jiaxi Liu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub ★&nbsp;7](<https://github.com/guavayew/AFS>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>4 本</sub>

`04` **[Polarity-Aware Interactive Routing for VLA-Based Autonomous Driving](<https://arxiv.org/abs/2612.40282>)**<br>
<sub>Xin Li, Changmook Kang · arXiv 2612.40282 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40282>)</sub>

`06` **[RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents](<https://arxiv.org/abs/2612.41437>)**<br>
<sub>Zhexuan Xu et al. · arXiv 2612.41437 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41437>)</sub>

`09` **[SuTaR: Surrogate-Guided Tactile Residual Learning for Vision-Language-Action Models](<https://arxiv.org/abs/2612.40558>)**<br>
<sub>Bo Yin et al. · arXiv 2612.40558 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40558>)</sub>

`15` **[Virtual Hand: Test-Time Grasp Canonicalization for Sim-Trained VLAs in Precision Insertion](<https://arxiv.org/abs/2612.40013>)**<br>
<sub>Kai Pei et al. · arXiv 2612.40013 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40013>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>3 本</sub>

`07` **[Self-Evolving Agentic Verification of Driving VLAs via Action-Level Prior Corrections](<https://arxiv.org/abs/2612.41273>)**<br>
<sub>Jiho Choi et al. · arXiv 2612.41273 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41273>)</sub>

`11` **[Tango-Realtime: Adapting Turn-Based Models to Full-Duplex Streaming Interaction](<https://arxiv.org/abs/2612.40543>)**<br>
<sub>Mengze Hong et al. · arXiv 2612.40543 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40543>)</sub>

`30` **[AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5286.pdf>)**<br>
<sub>Shengjie Jin et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A56e7d92cfed5e971f42f6c779e6b83056155d69993df5a3bb0da554864d440f5>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>3 本</sub>

`21` **[Analyzing and Mitigating Cross-Lingual Degradation in Multilingual Medical VQA](<https://aclanthology.org/2026.emnlp-main.920.pdf>)**<br>
<sub>Jingbo Wang et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A649d7a2dafc740529ea09cdc94b003d1eea5990477a6d8b085a5acf5e1370e7e>)</sub>

`23` **[Anatomical Knowledge-Guided Semantic Conditioning for Medical Referring Expression Segmentation](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Anatomical%20Knowledge-Guided%20Semantic%20Conditioning%20for%20Medical%20Referring%20Expression%20Segmentation>)**<br>
<sub>Ruiyang Li et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A0f3b7cef618f12140f5e523a37c27ff4809101ad748ee77a94ad74400e0fe851>)</sub>

`24` **[Anatomical Region-Guided Contrastive Decoding: A Plug-and-Play Strategy for Mitigating Hallucinations in Medical VLMs](<https://ojs.aaai.org/index.php/AAAI/article/view/37620>)**<br>
<sub>Xiao Liang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.17189>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>2 本</sub>

`08` **[SplatWorlds: Scaling Visual Environment Diversity with 3D Gaussian Splatting World Model for Generalizable Robot Manipulation](<https://arxiv.org/abs/2612.40948>)**<br>
<sub>Wenzhi He, Yang Li · arXiv 2612.40948 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40948>)</sub>

`10` **[SwiftRTC: Accelerating Real-Time Chunking in World Action Models Without Retraining](<https://arxiv.org/abs/2612.39884>)**<br>
<sub>Jiaming Tan et al. · arXiv 2612.39884 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39884>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>1 本</sub>

`13` **[Turning Sampling Uncertainty into Risk Guarantees for MLLM-Based Video Temporal Grounding](<https://arxiv.org/abs/2612.41065>)**<br>
<sub>Ao Li et al. · arXiv 2612.41065 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41065>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`19` **[Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks](<https://aclanthology.org/2026.findings-emnlp.739.pdf>)**<br>
<sub>Binh Nguyen et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A7dd35e6d55eb5586076b11c8058d995c11b87ea3abd44ac6d477856417bc455a>) · [GitHub ★&nbsp;1](<https://github.com/nqbinh17/sara_reasoning_shifts>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
