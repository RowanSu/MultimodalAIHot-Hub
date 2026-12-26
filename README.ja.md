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
## おすすめ論文 · 2026-12-26

論文 **30 本** · 8 分野 · 6 リポジトリ

**Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate**<br>
<sub>[原文](<https://arxiv.org/abs/2612.39353>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39353>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.39353>) 12/25 · #6</sub>

**Agentic Jigsaw Interaction Learning for Enhancing Visual Perception and Reasoning in Vision-Language Models**<br>
<sub>[原文](<https://openreview.net/pdf?id=3kouij8BWi>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.01304>) · [GitHub](<https://github.com/yuzeng0-0/AGILE>) ★ 117</sub>

**AirIAD: Agentic Iterative Reasoning for Industrial Anomaly Detection**<br>
<sub>[原文](<https://openreview.net/pdf?id=KGsOIl5BNC>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub](<https://github.com/FisherYuuri/AirIAD>) ★ 7</sub>

[全 30 件](daily-papers/2026/2026-12-26.md) · [BibTeX](daily-papers/2026/2026-12-26.bib) · [JSON](daily-papers/2026/2026-12-26.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>8 本</sub>

`01` **[Spatial Coding First Exam: Evaluating Native Spatial Coding of VLMs in Metric Space](<https://arxiv.org/abs/2612.39846>)**<br>
<sub>Wanshui Gan et al. · arXiv 2612.39846 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39846>)</sub>

`02` **[WAM Beats VLA on Most Tasks in a Controlled Comparison](<https://arxiv.org/abs/2612.41454>)**<br>
<sub>Ying Wu et al. · arXiv 2612.41454 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41454>)</sub>

`07` **[SpaceNeXt: Spatial Understanding Is All About Language-Geometry Consistency](<https://arxiv.org/abs/2612.30876>)**<br>
<sub>Yunheng Li et al. · arXiv 2612.30876 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30876>)</sub>

`13` **[Auriga-Atom: Hierarchical Composition of Deliberative Planners and Action Models for Bimanual Manipulation](<https://arxiv.org/abs/2612.40608>)**<br>
<sub>Chengcheng Wang et al. · arXiv 2612.40608 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40608>)</sub>

`16` **[Agentic Collaborative Cognition for Zero-Shot 3D Understanding](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4266.pdf>)**<br>
<sub>Wenxin Wang et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2606.24649>)</sub>

`25` **[AiSCREAM: Absolute Target Localization with Language-Conditioned Cross-View Alignment for Autonomous Vehicles](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5680.pdf>)**<br>
<sub>Kei Katsumata et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A3b6923914c9075a0971d5d2d6b4cbb055a311befbd551dbb02e69d636f686145>)</sub>

`26` **[AirCopBench: A Benchmark for Multi-drone Collaborative Embodied Perception and Reasoning](<https://ojs.aaai.org/index.php/AAAI/article/view/37126>)**<br>
<sub>Jirong Zha et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.11025>)</sub>

`27` **[AirForesight: Current-to-Future Spatial Map Imagination with Cross-Space Planning Consistency for UAV-VLN](<https://arxiv.org/pdf/2608.12835>)**<br>
<sub>Yutong Liu (Harbin Institute of Technology et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2608.12835>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>8 本 · 2 リポジトリ</sub>

`05` **[Human-Venus: A Vision-Language Model for Human-Centric Image and Video Understanding](<https://arxiv.org/abs/2612.32047>)**<br>
<sub>Xiaoyang Yi et al. · arXiv 2612.32047 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.32047>)</sub>

`06` **[SingVL: Strengthening and Unifying Specialist Capabilities in Vision-Language Models](<https://arxiv.org/abs/2612.33738>)**<br>
<sub>SingVL Team et al. · arXiv 2612.33738 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.33738>)</sub>

`11` **[Are Images Necessary for Visual Safety Alignment?](<https://arxiv.org/abs/2612.40825>)**<br>
<sub>Langqi Yang et al. · arXiv 2612.40825 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40825>)</sub>

`12` **[Attending Yet Hallucinating: Inhibitory Evidence Deficits in Vision-language Models](<https://arxiv.org/abs/2612.40377>)**<br>
<sub>Xian Li et al. · arXiv 2612.40377 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40377>)</sub>

`14` **[Chain-of-Thought Helps Multimodal LLMs See Through Degraded Images](<https://arxiv.org/abs/2612.40152>)**<br>
<sub>Chaerin Kong, Nojun Kwak · arXiv 2612.40152 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40152>)</sub>

`15` **[ComplexLU: An Evidence-Assisted Multi-Modal Dataset for Complex Land-Use Segmentation](<https://arxiv.org/abs/2612.40959>)**<br>
<sub>Guanjun Zhou et al. · arXiv 2612.40959 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40959>)</sub>

`23` **[Agri-Cure: Curriculum Remedy Unlocks GRPO for Imbalanced Agricultural Disease Reasoning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agri-Cure%3A%20Curriculum%20Remedy%20Unlocks%20GRPO%20for%20Imbalanced%20Agricultural%20Disease%20Reasoning>)**<br>
<sub>Wentao Zhang et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ace47bc6eee72768c79b43eaa8a83424ea701045e501e936f8b78a14995b41809>) · [GitHub ★&nbsp;2](<https://github.com/CPJ-Agricultural/Agri-Cure>)</sub>

`28` **[AirIAD: Agentic Iterative Reasoning for Industrial Anomaly Detection](<https://openreview.net/pdf?id=KGsOIl5BNC>)**<br>
<sub>Huan Yu et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub ★&nbsp;7](<https://github.com/FisherYuuri/AirIAD>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>4 本</sub>

`04` **[Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate](<https://arxiv.org/abs/2612.39353>)**<br>
<sub>Guanxu Chen et al. · arXiv 2612.39353 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39353>)</sub>

`10` **[AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents](<https://arxiv.org/abs/2612.40235>)**<br>
<sub>The Hieu Pham et al. · arXiv 2612.40235 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40235>)</sub>

`18` **[Agentic Tool-Augmented Reasoning for Explainable Image Forgery Detection](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agentic%20Tool-Augmented%20Reasoning%20for%20Explainable%20Image%20Forgery%20Detection>)**<br>
<sub>Zhiya Tan et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A7b00c8a7f4c66358bd3b10668ad168f03bbed741028270360bf1b6ab25ee05b5>)</sub>

`21` **[AgenticVBench: Can AI Agents Complete Real-World Video Production Tasks?](<https://openreview.net/pdf?id=BZpjhtRxCt>)**<br>
<sub>Zongheng Cao et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ac3fdedc587e92ab7723e7d93849766369760ca6878f2bf991a0b2ae9a33c3471>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>3 本</sub>

`08` **[Fetch, Frame, and Focus: Retrieval-Augmented Panoramic-Spotlight Memory for Scalable Vector Graphics Generation](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Fetch%2C%20Frame%2C%20and%20Focus%3A%20Retrieval-Augmented%20Panoramic-Spotlight%20Memory%20for%20Scalable%20Vector%20Graphics%20Generation>)**<br>
<sub>Qingman Wu et al. · ACM MM 2026 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5088336423a967f8225d0af8c6766a9bb7ad0ccd38974c64dd1183a026e4fa40>)</sub>

`09` **["Draw Me the Moon that Looks Like a Boat": Evaluating Visual Simile Canonicity in Text-to-Image Models](<https://arxiv.org/abs/2612.39991>)**<br>
<sub>Yiran Luo et al. · arXiv 2612.39991 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39991>)</sub>

`29` **[AirSplat: Alignment and Rating for Robust Feed-Forward 3D Gaussian Splatting](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1902.pdf>)**<br>
<sub>Minh-Quan Bui et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.25129>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>3 本 · 3 リポジトリ</sub>

`17` **[Agentic Jigsaw Interaction Learning for Enhancing Visual Perception and Reasoning in Vision-Language Models](<https://openreview.net/pdf?id=3kouij8BWi>)**<br>
<sub>Yu Zeng et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.01304>) · [GitHub ★&nbsp;117](<https://github.com/yuzeng0-0/AGILE>)</sub>

`20` **[AgenticOCR: Parsing Only What You Need for Efficient Retrieval-Augmented Generation](<https://openreview.net/pdf?id=NtBkgEhEww>)**<br>
<sub>Zhengren Wang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A6a123348e32f9b9be5317eb62f51e198d6f908c2be568d77232ad1d8119b2db7>) · [GitHub ★&nbsp;19](<https://github.com/opendatalab/AgenticOCR>)</sub>

`22` **[AgilePruner: An Empirical Study of Attention and Diversity for Adaptive Visual Token Pruning in Large Vision-Language Models](<https://openreview.net/pdf?id=2NLkhPex1M>)**<br>
<sub>Changwoo Baek et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.01236>) · [GitHub ★&nbsp;33](<https://github.com/cvsp-lab/AgilePruner>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>2 本 · 1 リポジトリ</sub>

`24` **[AgroOmni: A Large-Scale Multi-view Agricultural Dataset for Cross-Scale Multimodal Reasoning](<https://openreview.net/pdf?id=SGObw0CXzN>)**<br>
<sub>Jiarui Zhang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A963cd44ad018010eb9ec5420aba59eeb70934d70692e283ae3d382ce8c4643ef>) · [GitHub ★&nbsp;1](<https://github.com/Jrookie2005/AgroOmni>)</sub>

`30` **[AirZoo: A Unified Large-Scale Dataset for Grounding Aerial Geometric 3D Vision](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10521.pdf>)**<br>
<sub>Xiaoya Cheng et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2604.26567>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>1 本</sub>

`03` **[World2Code: Rethinking the Role of Video Diffusion in Code World Models](<https://arxiv.org/abs/2612.41084>)**<br>
<sub>Xuechen Wang et al. · arXiv 2612.41084 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41084>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>1 本</sub>

`19` **[Agentic Video Summarization via Self-Reflecting Multimodal Understanding](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Agentic_Video_Summarization_via_Self-Reflecting_Multimodal_Understanding_CVPR_2026_paper.pdf>)**<br>
<sub>Guo, Miaotian et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aecc455809d8b2f05ba6feff1228c46df7e9bab72784cfc7cae3439ac75bbcefa>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
