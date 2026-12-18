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
## おすすめ論文 · 2026-12-19

論文 **30 本** · 8 分野 · 19 リポジトリ

**WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence**<br>
<sub>[原文](<https://arxiv.org/abs/2612.29238>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29238>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.29238>) 12/18 · #3 · [alphaXiv](<https://www.alphaxiv.org/abs/2612.29238>) Hot · #9 · [GitHub](<https://github.com/OpenEnvision/WorldAtlas>) ★ 166</sub>

**Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents**<br>
<sub>[原文](<https://arxiv.org/abs/2612.13193>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13193>) · [GitHub](<https://github.com/robota-ai/robota>) ★ 77</sub>

**AVoCaDO: An Audiovisual Video Captioner Driven by Temporal Orchestration**<br>
<sub>[原文](<https://openreview.net/pdf?id=vjEl1PuIDE>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.10395>) · [GitHub](<https://github.com/AVoCaDO-Captioner/AVoCaDO>) ★ 42</sub>

[全 30 件](daily-papers/2026/2026-12-19.md) · [BibTeX](daily-papers/2026/2026-12-19.bib) · [JSON](daily-papers/2026/2026-12-19.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>8 本 · 4 リポジトリ</sub>

`05` **[PixelPrism: Efficient High-Res Pixel Diffusion with High-Fidelity Preview](<https://arxiv.org/abs/2612.27478>)**<br>
<sub>Lehan Yang et al. · arXiv 2612.27478 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27478>) · [GitHub](<https://github.com/Hansxsourse/PixelPrism>)</sub>

`07` **[StereoGraft: Training-Free Text-To-Stereo Video Generation Via Stereo Branching](<https://arxiv.org/abs/2612.29130>)**<br>
<sub>Israel Ben David et al. · arXiv 2612.29130 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29130>) · [GitHub ★&nbsp;1](<https://github.com/IsraelBenDavid/StereoGraft>)</sub>

`08` **[Understudy: Training-Free IP Protection for Text-to-Image Generation by Reference-Based Early Audit and Escalating Repair](<https://arxiv.org/abs/2612.27258>)**<br>
<sub>Akio Hayakawa et al. · arXiv 2612.27258 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27258>) · [GitHub](<https://github.com/SonyResearch/Understudy>)</sub>

`22` **[AccelAes: Accelerating Diffusion Transformers for Training-Free Aesthetic-Enhanced Image Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6955.pdf>)**<br>
<sub>Xuanhua Yin et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.12575>) · [GitHub ★&nbsp;3](<https://github.com/xuanhuayin/AccelAes>)</sub>

`23` **[Accelerated Image Editing via Consistency-Aware Source Token Pruning](<https://openreview.net/pdf?id=mrTRzrrt4V>)**<br>
<sub>Jeongsol Kim et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A22c2f89083481a2214871444f7c5dad6b2a4ca635bc7616c00aafcb2f031bb49>)</sub>

`25` **[Accelerating Text-to-Video Generation with Calibrated Sparse Attention](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1429.pdf>)**<br>
<sub>Shai Yehezkel et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.05503>)</sub>

`27` **[AceTone: Bridging Words and Colors for Conditional Image Grading](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AceTone_Bridging_Words_and_Colors_for_Conditional_Image_Grading_CVPR_2026_paper.pdf>)**<br>
<sub>Tianren Ma et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.00530>)</sub>

`28` **[Achieving Subcategorical Erasure in Text-to-Image Models](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6326.pdf>)**<br>
<sub>Pranav Singh Chib, Pravendra Singh · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A2153da706678eb90f0983c0d26a9cb50e666cc5e93952655b7b69870dfaef3ec>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>5 本 · 5 リポジトリ</sub>

`02` **[COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks](<https://arxiv.org/abs/2612.27404>)**<br>
<sub>Jin Hyeon Kim et al. · arXiv 2612.27404 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27404>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/COOK-E>)</sub>

`03` **[DirectAct: Action Experts Can Just Predict the Action Chunk without Denoising](<https://arxiv.org/abs/2612.29037>)**<br>
<sub>Yuanhao Guo et al. · arXiv 2612.29037 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29037>) · [GitHub ★&nbsp;6](<https://github.com/iPPLab/DirectAct>)</sub>

`11` **[ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree](<https://arxiv.org/abs/2612.24235>)**<br>
<sub>Mu Huang et al. · arXiv 2612.24235 · 2026-12-16 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.24235>) · [GitHub](<https://github.com/Wrioste/ARISE>)</sub>

`12` **[ActAlign: Action-Aware Representation Alignment for Generalizable Vision-Language-Action Models](<https://arxiv.org/abs/2612.21677>)**<br>
<sub>Yiyuan Yang et al. · arXiv 2612.21677 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.21677>) · [GitHub](<https://github.com/Lydia-yang/ActAlign>)</sub>

`13` **[Rethinking Exploration in Online RL with Diffusion-Based Robot Policies](<https://arxiv.org/abs/2612.17766>)**<br>
<sub>Zeeshan Khan et al. · arXiv 2612.17766 · 2026-12-14 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.17766>) · [GitHub ★&nbsp;6](<https://github.com/zeeshank95/PACE-GRPO>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>4 本 · 2 リポジトリ</sub>

`01` **[AMoMo: The Future as a Query for World Motion Models](<https://arxiv.org/abs/2612.29449>)**<br>
<sub>Xiaoqian Liang et al. · arXiv 2612.29449 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29449>)</sub>

`06` **[RoboForcing: Streaming Action-Conditioned World Models across Embodiments](<https://arxiv.org/abs/2612.28590>)**<br>
<sub>Runjia Qian et al. · arXiv 2612.28590 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.28590>) · [GitHub](<https://github.com/UNIA0735/roboforcing-code>)</sub>

`09` **[WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence](<https://arxiv.org/abs/2612.29238>)**<br>
<sub>Juanxi Tian et al. · arXiv 2612.29238 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29238>) · [GitHub ★&nbsp;166](<https://github.com/OpenEnvision/WorldAtlas>)</sub>

`10` **[Correlation Is Not Agreement: Rethinking World Models as Robot Policy Evaluators](<https://arxiv.org/abs/2612.26425>)**<br>
<sub>Qin Zhao et al. · arXiv 2612.26425 · 2026-12-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.26425>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`04` **[In-Context Learning as a Rehearsal of Recovery for Depth Pruning](<https://arxiv.org/abs/2612.29360>)**<br>
<sub>Geewook Kim, Sangdoo Yun · arXiv 2612.29360 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29360>) · [GitHub](<https://github.com/naver-ai/ICL4DepthPruning>)</sub>

`21` **[AccKV: Towards Efficient Audio-Video LLMs Inference via Adaptive-Focusing and Cross-Calibration KV Cache Optimization](<https://ojs.aaai.org/index.php/AAAI/article/view/37467>)**<br>
<sub>Zhonghua Jiang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.11106>)</sub>

`24` **[Accelerating Multimodal Large Language Models with Prior-Corrected Token Reduction](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2299.pdf>)**<br>
<sub>Zengjie Chen et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.24156>) · [GitHub ★&nbsp;11](<https://github.com/CodeChildCZJ/PriorTR>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>3 本 · 3 リポジトリ</sub>

`14` **[Look Ahead, Speak Once: Latent Reasoning Distilled from Privileged Solver Plans for Long-Horizon Visual Puzzles](<https://arxiv.org/abs/2612.15943>)**<br>
<sub>Amirhossein Abaskohi et al. · arXiv 2612.15943 · 2026-12-11 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15943>) · [GitHub ★&nbsp;2](<https://github.com/AmirAbaskohi/PLAR>)</sub>

`15` **[Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents](<https://arxiv.org/abs/2612.13193>)**<br>
<sub>Yunze Liu et al. · arXiv 2612.13193 · 2026-12-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.13193>) · [GitHub ★&nbsp;77](<https://github.com/robota-ai/robota>)</sub>

`18` **[AWM : Answerable Working Memory for Long-Document VQA Agents](<https://aclanthology.org/2026.findings-emnlp.1915.pdf>)**<br>
<sub>Dongzhuoran Zhou et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A3717d0159e0b3b8093a6905bf53fdc2e65203d2a5db6dfc8d11b77cb4fa60230>) · [GitHub](<https://github.com/DongzhuoranZhou/AWM>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`16` **[AVTrack: Audio-Visual Tracking in Human-centric Complex Scenes](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26lr/wang26lr.pdf>)**<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.02724>)</sub>

`17` **[AVoCaDO: An Audiovisual Video Captioner Driven by Temporal Orchestration](<https://openreview.net/pdf?id=vjEl1PuIDE>)**<br>
<sub>Xinlong Chen et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.10395>) · [GitHub ★&nbsp;42](<https://github.com/AVoCaDO-Captioner/AVoCaDO>)</sub>

`26` **[Accuracy Without Grounding: Measuring the Visual Dependency Gap in Video LLM Benchmarks](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Accuracy%20Without%20Grounding%3A%20Measuring%20the%20Visual%20Dependency%20Gap%20in%20Video%20LLM%20Benchmarks>)**<br>
<sub>Jae Joong Lee · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A0c8dd3ae69265e8eef1d7117349f85612bd74de9be9e245480037d9047c46762>) · [GitHub ★&nbsp;1](<https://github.com/JaeLee18/accuracy-without-grounding>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`19` **[Abstract the Layout, Focus the Detail: A Dual-Granularity Representation Framework for Zero-Shot 3D Visual Grounding](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12553.pdf>)**<br>
<sub>Zeyuan Lin et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ab70727e4fde8951243587e109dec80cf51056aadb0e0337a3d8952712aaf8cc7>)</sub>

`20` **[Abstraction Induces the Brain Alignment of Language and Speech Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/cheng26l/cheng26l.pdf>)**<br>
<sub>Emily Cheng et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2602.04081>) · [GitHub ★&nbsp;2](<https://github.com/chengemily1/brain-id-abstract>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>2 本</sub>

`29` **[Acoustic Interference: A New Paradigm Weaponizing Acoustic Latent Semantic for Universal Jailbreak against Large Audio Language Models](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26cf/wang26cf.pdf>)**<br>
<sub>Yanyun Wang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.18168>)</sub>

`30` **[AcousticBench: Measuring Acoustic Perception in Large Audio Language Models](<https://openreview.net/pdf?id=JstO542VtE>)**<br>
<sub>Anirudh Rahul et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A9953b1c3a76dbafbbc216cdcf4c2e55d8e24b7c58995228c4cd11dc39e8c9bbf>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
