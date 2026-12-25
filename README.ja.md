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
## おすすめ論文 · 2026-12-25

論文 **30 本** · 8 分野 · 5 リポジトリ

**Agent0-VL: Exploring Self-Evolving Agent for Tool-Integrated Vision-Language Reasoning**<br>
<sub>[原文](<https://proceedings.mlr.press/v306/liu26fa.html>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.19900>) · [GitHub](<https://github.com/aiming-lab/Agent0>) ★ 1,298</sub>

**AgentVLN: Towards Agentic Vision-and-Language Navigation**<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.17670>) · [GitHub](<https://github.com/Allenxinn/AgentVLN>) ★ 293</sub>

**SkillCIR: Intent-Guided Skill Composition for Training-Free Composed Image Retrieval**<br>
<sub>[原文](<https://openreview.net/pdf?id=mabFRBx8a2>) · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad5e9fe30e4927254e6deaa73f2b17c1989ae6b270270aeee75081fda56d854e6>) · [GitHub](<https://github.com/Pter61/skillcir>) ★ 9</sub>

[全 30 件](daily-papers/2026/2026-12-25.md) · [BibTeX](daily-papers/2026/2026-12-25.bib) · [JSON](daily-papers/2026/2026-12-25.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>11 本 · 2 リポジトリ</sub>

`02` **[JevBot: Embodied Decision Models as Efficient Robot-Use Agents](<https://arxiv.org/abs/2612.38446>)**<br>
<sub>Tianshan Zhang et al. · arXiv 2612.38446 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.38446>)</sub>

`15` **[Beyond Representation Collapse: How Action Learning Reshapes JEPA Features for Robot Manipulation](<https://arxiv.org/abs/2612.39328>)**<br>
<sub>Kunyi Tang et al. · arXiv 2612.39328 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39328>)</sub>

`16` **[AffoGato: Open-Vocabulary Affordance Grounding with Automated Data Generation at Scale](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5452.pdf>)**<br>
<sub>Junha Lee et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2506.12009>)</sub>

`17` **[AffordGen: Generating Diverse Demonstrations for Generalizable Object Manipulation with Affordance Correspondence](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AffordGen_Generating_Diverse_Demonstrations_for_Generalizable_Object_Manipulation_with_Affordance_CVPR_2026_paper.pdf>)**<br>
<sub>Jiawei Zhang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A942fb4ebd18a48d81d8d59eda5d01ca4d4fadbad481691b224e284e3d1ad67d3>)</sub>

`18` **[AffordSim: A Scalable Data Generator and Benchmark for Affordance-Aware Robotic Manipulation](<https://openreview.net/pdf?id=e25kaYnRu0>)**<br>
<sub>Mingyang Li et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A247b9ba6094e4617da4d2a1baa4dbb3e62cecf8154868d5e3f9501a9474080a6>) · [GitHub ★&nbsp;19](<https://github.com/AffordSim-Platform/AffordSim>)</sub>

`19` **[Affordance Field Intervention: Enabling VLAs to Escape Memory Traps in Robotic Manipulation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.pdf>)**<br>
<sub>Siyu Xu et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.07472>)</sub>

`20` **[Affordance-Guided Coarse-to-Fine Exploration for Base Placement in Open-Vocabulary Mobile Manipulation](<https://ojs.aaai.org/index.php/AAAI/article/view/38909>)**<br>
<sub>Tzu-Jung Lin et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.06240>)</sub>

`21` **[Affordance-Guided Diffusion Prior for 3D Hand Reconstruction](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5001.pdf>)**<br>
<sub>Naru Suzuki et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.00506>)</sub>

`22` **[Affostruction: 3D Affordance Grounding with Generative Reconstruction](<https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Affostruction_3D_Affordance_Grounding_with_Generative_Reconstruction_CVPR_2026_paper.pdf>)**<br>
<sub>Chunghyun Park et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2601.09211>)</sub>

`25` **[Agent Journey Beyond RGB: Hierarchical Semantic-Spatial Representation Enrichment for Vision-and-Language Navigation](<https://ojs.aaai.org/index.php/AAAI/article/view/38948>)**<br>
<sub>Xuesong Zhang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2412.06465>)</sub>

`30` **[AgentVLN: Towards Agentic Vision-and-Language Navigation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>)**<br>
<sub>Zihao Xin et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.17670>) · [GitHub ★&nbsp;293](<https://github.com/Allenxinn/AgentVLN>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>5 本 · 1 リポジトリ</sub>

`01` **[Imagining: Text-Only Training for Streaming Omni-Modal Interaction](<https://arxiv.org/abs/2612.38500>)**<br>
<sub>Haolin He et al. · arXiv 2612.38500 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.38500>)</sub>

`07` **[One Calibration, Many Requests: Amortized Black-Box Multimodal Jailbreaking via Cross-Model Refusal Coordinates](<https://arxiv.org/abs/2612.30987>)**<br>
<sub>Mengqi He et al. · arXiv 2612.30987 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30987>)</sub>

`08` **[OmniSyntax: Code as a Unified Multimodal Representation for Agents](<https://arxiv.org/abs/2612.15424>)**<br>
<sub>Yuanhao Ban et al. · arXiv 2612.15424 · 2026-12-10 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.15424>)</sub>

`09` **[SkillCIR: Intent-Guided Skill Composition for Training-Free Composed Image Retrieval](<https://openreview.net/pdf?id=mabFRBx8a2>)**<br>
<sub>Yuanmin Tang et al. · NeurIPS 2026 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ad5e9fe30e4927254e6deaa73f2b17c1989ae6b270270aeee75081fda56d854e6>) · [GitHub ★&nbsp;9](<https://github.com/Pter61/skillcir>)</sub>

`11` **[Assessing the capabilities of modern LLMs for Guarani: From tokenization to language understanding, reasoning, and speech recognition](<https://arxiv.org/abs/2612.39523>)**<br>
<sub>Jorge Saldivar et al. · arXiv 2612.39523 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39523>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>4 本</sub>

`03` **[SegScale: Exploring Scaling Laws for Generalizable Medical Image Segmentation](<https://arxiv.org/abs/2612.39464>)**<br>
<sub>Sicheng Yang et al. · arXiv 2612.39464 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39464>)</sub>

`12` **[Auditing Attention-Level Oracles with Held-Out and Shuffled Targets](<https://arxiv.org/abs/2612.38642>)**<br>
<sub>Farizeh Aldabbas et al. · arXiv 2612.38642 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.38642>)</sub>

`13` **[BatonKV: Full-FOV Visual KV Group Selection for Unseen Multi-Turn Queries in Vision-Language Models](<https://arxiv.org/abs/2612.39449>)**<br>
<sub>Xiyao Wang et al. · arXiv 2612.39449 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39449>)</sub>

`28` **[AgentDet: A Shared-Blackboard Multi-Agent Framework for Zero-/Few-Shot Object Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AgentDet_A_Shared-Blackboard_Multi-Agent_Framework_for_Zero-Few-Shot_Object_Detection_CVPR_2026_paper.pdf>)**<br>
<sub>Li, Haolin et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A0e9ac150fbcfadfe9fa5d61f5ad2f68370ae6be465592a873addb45b481a7cd6>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>3 本</sub>

`04` **[Video Editing is a Coding Problem: Editing Videos via 3D Scene Programs](<https://arxiv.org/abs/2612.39604>)**<br>
<sub>Zhengxuan Wei et al. · arXiv 2612.39604 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39604>)</sub>

`10` **[Anchor Frame Bridging for Coherent First-Last Frame Video Generation](<https://arxiv.org/abs/2612.38254>)**<br>
<sub>Xuehan Hou et al. · arXiv 2612.38254 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.38254>)</sub>

`29` **[AgentSteerTTS: A Multi-Agent Closed-Loop Framework for Composite-Instruction Text-to-Speech](<https://proceedings.mlr.press/v306/kang26p.html>)**<br>
<sub>Bin Kang et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.17583>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`24` **[Agent Explorative Policy Optimization for Agentic Multimodal Reasoning](<https://openreview.net/pdf?id=ceOxtMigKk>)**<br>
<sub>Minki Kang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A1d08ba41451875099738d911a667070872ff9f68f875fdc2c08307904a2d38de>)</sub>

`26` **[Agent0-VL: Exploring Self-Evolving Agent for Tool-Integrated Vision-Language Reasoning](<https://proceedings.mlr.press/v306/liu26fa.html>)**<br>
<sub>Jiaqi Liu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.19900>) · [GitHub ★&nbsp;1,298](<https://github.com/aiming-lab/Agent0>)</sub>

`27` **[Agent4FaceForgery: Multi-Agent LLM Framework for Realistic Face Forgery Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_Agent4FaceForgery_Multi-Agent_LLM_Framework_for_Realistic_Face_Forgery_Detection_CVPR_2026_paper.pdf>)**<br>
<sub>Yingxin Lai et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.12546>) · [GitHub ★&nbsp;208](<https://github.com/laiyingxin2/Agent4FaceForgery>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>2 本</sub>

`06` **[OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild](<https://arxiv.org/abs/2612.35372>)**<br>
<sub>Zhongrui Gui et al. · arXiv 2612.35372 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.35372>)</sub>

`14` **[Before the Question Arrives: Causal Evidence Budgeting for Streaming Video Understanding](<https://arxiv.org/abs/2612.39466>)**<br>
<sub>Xusheng He et al. · arXiv 2612.39466 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39466>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>1 本</sub>

`05` **[WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model](<https://arxiv.org/abs/2612.38306>)**<br>
<sub>Guangyang Wu et al. · arXiv 2612.38306 · 2026-12-24 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.38306>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>1 本</sub>

`23` **[Afrispeech Semantics: Evaluating Audio–Semantic Reasoning in Spoken Language Models Across Domains and Accents](<https://aclanthology.org/2026.findings-acl.343.pdf>)**<br>
<sub>Chibuzor Okocha, Christan Grant · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/title%3A65c08b9b4392f7323fe93d8e8906a8aeae1745b5cf3c262a90e71c6ce6d754b3>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
