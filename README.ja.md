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
## おすすめ論文 · 2026-12-20

論文 **29 本** · 8 分野 · 16 リポジトリ

**LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation**<br>
<sub>[原文](<https://arxiv.org/abs/2612.09152>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.09152>) · [コード](<https://github.com/YeyingLab/LoopHR>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.09152>) 12/18 · #43</sub>

**WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On**<br>
<sub>[原文](<https://arxiv.org/abs/2612.13700>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13700>) · [GitHub](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>) ★ 590</sub>

**WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling**<br>
<sub>[原文](<https://arxiv.org/abs/2612.11702>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.11702>) · [GitHub](<https://github.com/TencentARC/WorldRender>) ★ 155</sub>

[全 30 件](daily-papers/2026/2026-12-20.md) · [BibTeX](daily-papers/2026/2026-12-20.bib) · [JSON](daily-papers/2026/2026-12-20.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>10 本 · 5 リポジトリ</sub>

`02` **[State-Aware Adaptive Task Synthesis for Goal-Oriented Multimodal Planning](<https://arxiv.org/abs/2612.12715>)**<br>
<sub>Barry Menglong Yao et al. · arXiv 2612.12715 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.12715>)</sub>

`08` **[JEV-WAM: In-Context Learning from Human Ego Demonstrations](<https://arxiv.org/abs/2612.09104>)**<br>
<sub>Wenzhen Li et al. · arXiv 2612.09104 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.09104>) · [GitHub ★&nbsp;18](<https://github.com/primorLee/JEV-WAM>)</sub>

`10` **[ManyUp: Multi-View Any Feature Upsampling](<https://arxiv.org/abs/2612.10935>)**<br>
<sub>Hyeonseo Yu et al. · arXiv 2612.10935 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.10935>) · [GitHub ★&nbsp;32](<https://github.com/cvlab-kaist/ManyUp>)</sub>

`15` **[Residual Ordered Action Tokenization](<https://arxiv.org/abs/2612.00919>)**<br>
<sub>Kai Zhao et al. · arXiv 2612.00919 · 2026-12-02 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.00919>) · [GitHub](<https://github.com/intcomp/roat>)</sub>

`20` **[ActDistill: General Action-Guided Self-Derived Distillation for Efficient Vision-Language-Action Models](<https://arxiv.org/pdf/2511.18082>)**<br>
<sub>Wencheng Ye et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.18082>)</sub>

`22` `23` **[ActQuant: Sub-4-bit Action-Guided Quantization for Vision-Language-Action Models](<https://openreview.net/pdf?id=7qAjVpGyah>)**<br>
<sub>Arash Akbari et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む 22](<https://mmaihot.com/en/papers/title%3A5cb9d5e200d2bbb8be87c80368c27b2dea9fba068bcabfa5a57aec8f1afd4b71>) · [英語で読む 23](<https://mmaihot.com/en/papers/title%3A8252201a22c1c41fbe425d28ebab2ef6760c174f9f288ac537a574bb5bffc264>) · [GitHub ★&nbsp;23](<https://github.com/arashakb/ActQuant>)</sub>

`25` **[Action-Sketcher: From Reasoning to Action via Visual Sketches for Robotic Manipulation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Action-Sketcher_From_Reasoning_to_Action_via_Visual_Sketches_for_Robotic_CVPR_2026_paper.pdf>)**<br>
<sub>Tan, Huajie et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3Af08a085732121d705667fc6c3f7f48e9f1e56f3adb2d3dd4f40f6e861f0cdd60>)</sub>

`27` **[Action-aware Dynamic Pruning for Efficient Vision-Language-Action Manipulation](<https://openreview.net/pdf?id=ea6j8k8Rnw>)**<br>
<sub>Xiaohuan Pei et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.22093>)</sub>

`28` **[ActionUNet: Improving Robustness of VLA Models with Efficient Multi-scale Fine-tuning](<https://openreview.net/pdf?id=t3p8yqEZl7>)**<br>
<sub>Di Zhu et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2b159c7602d4e951789fa368ff08cae1163c2131949bf0c28ff7b34d0b141a05>) · [GitHub ★&nbsp;8](<https://github.com/Di-Zhu123/ActionUNet>)</sub>

`29` **[Actions as Language: Fine-Tuning VLMs into VLAs Without Catastrophic Forgetting](<https://openreview.net/pdf?id=sFO9d6XSlf>)**<br>
<sub>Asher James Hancock et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.22195>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>5 本 · 3 リポジトリ</sub>

`01` **[Surround: Camera-Controllable 360° Video Generation from Sparse Views via Persistent 3D Conditioning](<https://arxiv.org/abs/2612.22924>)**<br>
<sub>Khiem Vuong et al. · arXiv 2612.22924 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.22924>) · [GitHub ★&nbsp;83](<https://github.com/facebookresearch/surround>)</sub>

`04` **[WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On](<https://arxiv.org/abs/2612.13700>)**<br>
<sub>Mengting Chen et al. · arXiv 2612.13700 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13700>) · [GitHub ★&nbsp;590](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>)</sub>

`09` **[LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation](<https://arxiv.org/abs/2612.09152>)**<br>
<sub>Chao Liu et al. · arXiv 2612.09152 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.09152>) · [GitHub ★&nbsp;2](<https://github.com/YeyingLab/LoopHR>)</sub>

`11` **[SuperArt: Articulated Object Decomposition with Consistent Superquadrics](<https://arxiv.org/abs/2612.10413>)**<br>
<sub>Daeun Lee et al. · arXiv 2612.10413 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.10413>)</sub>

`19` **[ActAvatar: Temporally-Aware Precise Action Control for Talking Avatars](<https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_ActAvatar_Temporally-Aware_Precise_Action_Control_for_Talking_Avatars_CVPR_2026_paper.pdf>)**<br>
<sub>Ziqiao Peng et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.19546>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>5 本 · 3 リポジトリ</sub>

`03` **[Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation](<https://arxiv.org/abs/2612.13532>)**<br>
<sub>Moyang Liu et al. · arXiv 2612.13532 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13532>) · [GitHub ★&nbsp;53](<https://github.com/bl9cksheep/touch-in-the-loop-code>)</sub>

`12` **[WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling](<https://arxiv.org/abs/2612.11702>)**<br>
<sub>Chaofan Luo et al. · arXiv 2612.11702 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.11702>) · [GitHub ★&nbsp;155](<https://github.com/TencentARC/WorldRender>)</sub>

`13` **[\$Φ\$-WAM: A Latent World Action Model Conditioned on Control-Relevant Transitions for Vision-Language Manipulation](<https://arxiv.org/abs/2612.06836>)**<br>
<sub>Shuaiyang Xie et al. · arXiv 2612.06836 · 2026-12-07 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.06836>) · [GitHub ★&nbsp;1](<https://github.com/xieshuaiyang02/Phi-WAM>)</sub>

`21` **[ActO: Extracting Action Representations from MLLM Embeddings for Video World Models](<https://neurips.cc/virtual/2026/poster/149590>)**<br>
<sub>Runjia Li et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aa090b2d132d0c225f9ceb0d04a94a8028b84c81e1f397c527b4c92e5a9906a03>)</sub>

`24` **[Action Images: End-to-End Policy Learning via Multiview Video Generation](<https://openreview.net/pdf?id=dvcWzyuusE>)**<br>
<sub>Haoyu Zhen et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae392f9c67638286315bc22a7ed2d59dc8f4e2eb2f2d74a28d3a7ffbea5f816cf>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>3 本</sub>

`06` **[CausalViT: A Native Causal Vision Encoder at Million-Token Scale](<https://arxiv.org/abs/2612.11463>)**<br>
<sub>Muxi Diao et al. · arXiv 2612.11463 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.11463>)</sub>

`14` **[Flux Learns to Write](<https://arxiv.org/abs/2612.06439>)**<br>
<sub>Onkar Susladkar et al. · arXiv 2612.06439 · 2026-12-07 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.06439>)</sub>

`30` **[Activation Manipulation Attack: Penetrating and Harmful Jailbreak Attack Against Large Vision-Language Models](<https://ojs.aaai.org/index.php/AAAI/article/view/40858>)**<br>
<sub>Haojie Hao et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae05fd54db7b1e953de07c90f59991bbfd90e34cdddf5d1439836886753bc9d83>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>2 本 · 2 リポジトリ</sub>

`05` **[AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue](<https://arxiv.org/abs/2612.11004>)**<br>
<sub>Yijing Chen et al. · arXiv 2612.11004 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.11004>) · [GitHub ★&nbsp;16](<https://github.com/SeerRay-Lab/AV-DuplexBench>)</sub>

`16` **[Acoustically Grounded Cost Learning for Open-Vocabulary Audio-Visual Semantic Segmentation](<https://arxiv.org/pdf/2608.29121>)**<br>
<sub>Tianrui Hui (Hefei University of Technology) et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2608.29121>) · [GitHub](<https://github.com/spyflying/AGCL>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`18` **[Act2See: Emergent Active Visual Perception for Video Reasoning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Q._Act2See_Emergent_Active_Visual_Perception_for_Video_Reasoning_CVPR_2026_paper.pdf>)**<br>
<sub>Martin Q. Ma et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.01657>) · [GitHub ★&nbsp;4](<https://github.com/martinmamql/act2see>)</sub>

`26` **[Action-and-object Aware Alignment for Partially Relevant Video Retrieval](<https://ojs.aaai.org/index.php/AAAI/article/view/37271>)**<br>
<sub>Chuanshen Chen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/title%3A3e6af66874594038d4abbd5786275ae8cb0d3de5d9211024693474c282a7d82b>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`07` **[ClickWise: From Target Presence to Actionability in GUI Grounding](<https://arxiv.org/abs/2612.11116>)**<br>
<sub>Yoonsik Park et al. · arXiv 2612.11116 · 2026-12-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.11116>) · [GitHub ★&nbsp;3](<https://github.com/yoonsik-park/clickwise>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`17` **[Act Like a Pathologist: Tissue-Aware Whole Slide Image Reasoning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Act_Like_a_Pathologist_Tissue-Aware_Whole_Slide_Image_Reasoning_CVPR_2026_paper.pdf>)**<br>
<sub>Wentao Huang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.00667>) · [GitHub ★&nbsp;31](<https://github.com/winston52/HistoSelect>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
