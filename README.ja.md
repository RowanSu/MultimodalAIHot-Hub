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
## おすすめ論文 · 2026-12-21

論文 **30 本** · 6 分野 · 7 リポジトリ

**AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM**<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.04908>) · [GitHub](<https://github.com/XianguiKang/AdaIAT>) ★ 14</sub>

**Active Exploring like a Pigeon: Reinforcing Spatial Reasoning via Agentic Vision-Language Models**<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub](<https://github.com/dw-dengwei/active-spatial-reasoning>) ★ 8</sub>

**Activation Quantization of Vision Encoders Needs Prefixing Registers**<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.04547>) · [GitHub](<https://github.com/spbob0418/RegCache>) ★ 2</sub>

[全 30 件](daily-papers/2026/2026-12-21.md) · [BibTeX](daily-papers/2026/2026-12-21.bib) · [JSON](daily-papers/2026/2026-12-21.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>9 本 · 1 リポジトリ</sub>

`06` **[AutoFlow: Autoregressive Normalizing Flows for Next Vector Prediction](<https://arxiv.org/abs/2612.29152>)**<br>
<sub>Zirui Zhang et al. · arXiv 2612.29152 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29152>)</sub>

`15` **[Don't Drop the Weak Pairs: Alignment-Aware Distillation of Vision-Language Models](<https://arxiv.org/abs/2612.28714>)**<br>
<sub>Marc Lafon et al. · arXiv 2612.28714 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28714>)</sub>

`16` **[Activation Quantization of Vision Encoders Needs Prefixing Registers](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>)**<br>
<sub>Seunghyeon Kim et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.04547>) · [GitHub ★&nbsp;2](<https://github.com/spbob0418/RegCache>)</sub>

`19` **[Active Learning with Foundation Model Priors: Efficient Learning under Class Imbalance](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26cz/zhang26cz.pdf>)**<br>
<sub>Jiancheng Zhang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.07630>)</sub>

`20` **[Active Token Pruning for Efficient Multimodal Reasoning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Active%20Token%20Pruning%20for%20Efficient%20Multimodal%20Reasoning>)**<br>
<sub>Chuangen Gao et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A52d7a9cee9e10baa11c6b29e5d7e1c89e982c55195abb624286d26de74234edf>)</sub>

`23` **[AdPO: Enhancing the Adversarial Robustness of Large Vision-Language Models with Preference Optimization](<https://openreview.net/pdf?id=FEMv4lHJ2C>)**<br>
<sub>Chaohu Liu et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2504.01735>)</sub>

`25` **[Ada-DeVL: Adaptive Decoupling of Visual and Logical Reasoning Pathways for Efficient MLLMs](<https://aclanthology.org/2026.emnlp-main.417.pdf>)**<br>
<sub>Haoyuan Fan et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.417>)</sub>

`26` **[AdaBoosting Text Prompts for Vision-Language Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5256.pdf>)**<br>
<sub>Seokhee Jin et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.00684>)</sub>

`29` **[AdaM-Rec: Adaptive Modality Routing for Multimodal Recommendation](<https://openreview.net/pdf?id=zXa9cVWJdT>)**<br>
<sub>Honghao Fu et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aae81dc4ae513e5861458605e669669f1998b9df0156a5147507579ed0c4965eb>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`01` **[Acoustic-Video Perception for Robot Manipulation with Occluded Contact Dynamics](<https://arxiv.org/abs/2612.28126>)**<br>
<sub>Daehwa Kim et al. · arXiv 2612.28126 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28126>)</sub>

`13` **[CrossViewReasoner: Spatial Reasoning for Active Perception](<https://arxiv.org/abs/2612.28172>)**<br>
<sub>Zhongyao Tuo et al. · arXiv 2612.28172 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28172>)</sub>

`14` **[Dependency-guided Partitioning and Scheduling for Accelerating Vision-Language-Action Inference](<https://arxiv.org/abs/2612.28082>)**<br>
<sub>Whoi Ree Ha et al. · arXiv 2612.28082 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28082>)</sub>

`18` **[Active Exploring like a Pigeon: Reinforcing Spatial Reasoning via Agentic Vision-Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>)**<br>
<sub>Wei Deng et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub ★&nbsp;8](<https://github.com/dw-dengwei/active-spatial-reasoning>)</sub>

`27` **[AdaDexTrack: Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking](<https://openaccess.thecvf.com/content/CVPR2026/papers/Adalibieke_AdaDexTrack_Dynamic_Modulation_for_Adaptive_and_Generalizable_Dexterous_Manipulation_Tracking_CVPR_2026_paper.pdf>)**<br>
<sub>Adalibieke, Jianibieke et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A1b4a30158b8acdea6abe24195fcb9c73248f8d4ac923a8c8e221d94983a594f1>)</sub>

`30` **[AdaNav: Adaptive Reasoning with Uncertainty for Vision-Language Navigation](<https://proceedings.mlr.press/v306/ding26r.html>)**<br>
<sub>Xin Ding et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.24387>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>6 本 · 2 リポジトリ</sub>

`02` **[Advantage-Guided Query Policy Optimization for Incremental Vision-Language Object Detection](<https://arxiv.org/abs/2612.27992>)**<br>
<sub>Huaijie Wang et al. · arXiv 2612.27992 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27992>)</sub>

`08` **[Beyond Object-Centric Explanations: A Mechanistic View of Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2612.27517>)**<br>
<sub>Jie Cai et al. · arXiv 2612.27517 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27517>)</sub>

`10` **[CloudCLIP: Leveraging Point Clouds for Geolocalization of Images](<https://arxiv.org/abs/2612.28410>)**<br>
<sub>Noah Oberweis et al. · arXiv 2612.28410 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28410>)</sub>

`12` **[Coherent but Misleading: Benchmarking Harmful Intent Reasoning in Reframed Multimodal News](<https://arxiv.org/abs/2612.28186>)**<br>
<sub>Junfei Zhang et al. · arXiv 2612.28186 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28186>)</sub>

`21` **[ActiveScope: Actively Seeking and Correcting Perception for MLLMs](<https://proceedings.mlr.press/v306/wang26h.html>)**<br>
<sub>Yajing Wang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.24292>) · [GitHub ★&nbsp;5](<https://github.com/jasmine-ww/ActiveScope>)</sub>

`28` **[AdaIAT: Adaptively Increasing Attention to Generated Text to Alleviate Hallucinations in LVLM](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>)**<br>
<sub>Li'an Zhong et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.04908>) · [GitHub ★&nbsp;14](<https://github.com/XianguiKang/AdaIAT>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>4 本 · 2 リポジトリ</sub>

`03` **[Anchor-Conditioned On-Policy Distillation for Concept Erasure in Text-to-Image Generative Models](<https://arxiv.org/abs/2612.28284>)**<br>
<sub>Uichan Lee, Sangheum Hwang · arXiv 2612.28284 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28284>) · [GitHub](<https://github.com/Coffeeloveman/AC-OPD>)</sub>

`11` **[CodeWeave: Code-Driven Data Synthesis for Interleaved Reasoning in Unified Multimodal Models](<https://arxiv.org/abs/2612.28943>)**<br>
<sub>Jing Jin et al. · arXiv 2612.28943 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28943>)</sub>

`17` **[Activation Steering of Video Generation Models via Reduced-Order Linear Optimal Control](<https://openreview.net/pdf?id=jzkIT7ApwP>)**<br>
<sub>Jihoon Hong et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Af6392b632663aa5c98873ff81e2a4507651ee088949abf9f767dfa0268baf0e3>) · [GitHub](<https://github.com/trustworthyrobotics/la-lqr>)</sub>

`22` **[AdDirector: Anchored Guidance for Generating Camera-Controllable Advertisement Videos](<https://openreview.net/pdf?id=guwdwpOuYH>)**<br>
<sub>Shiyue Zhang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ac99d94e89d808261ff185788e88b21602c4665fa94a5eef461e6f90af7f79cf1>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>3 本</sub>

`04` **[Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation](<https://arxiv.org/abs/2612.28509>)**<br>
<sub>Zekai Sun et al. · arXiv 2612.28509 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28509>)</sub>

`05` **[Audio-NSP: Data-Centric Semi-Autoregressive Generation for Large Audio-Language Models](<https://arxiv.org/abs/2612.28142>)**<br>
<sub>Liang Cao et al. · arXiv 2612.28142 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28142>)</sub>

`09` **[Chao Phraya ASR: Open Thai and Isan Speech Recognition from Public Data](<https://arxiv.org/abs/2612.28904>)**<br>
<sub>Phurinat Polasa et al. · arXiv 2612.28904 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28904>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`07` **[Beyond Binary Selection: Fuzzy Granular Routing for Audio-Visual Test-Time Adaptation](<https://arxiv.org/abs/2612.28781>)**<br>
<sub>Yuanpeng He et al. · arXiv 2612.28781 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28781>)</sub>

`24` **[AdShot: Benchmarking Multimodal Large Language Models for Video Advertisement Clipping](<https://openreview.net/pdf?id=LdyT9DvTWB>)**<br>
<sub>Wen Xie et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A07810275f923b8e83f2dadc0697347f9218a7b96052e2f9a679e0c320d297445>) · [GitHub ★&nbsp;1](<https://github.com/ostadabbas/AdShot>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
