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
## おすすめ論文 · 2027-01-01

論文 **29 本** · 8 分野 · 21 リポジトリ

**TOWER: A Physically Grounded Benchmark for Contact-Rich, Long-Horizon Bimanual Manipulation**<br>
<sub>[原文](<https://arxiv.org/abs/2612.47800>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47800>) · [コード](<https://github.com/tower-benchmark/TOWER>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.47800>) Hot · #10</sub>

**Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation**<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.10949>) · [GitHub](<https://github.com/Ivan-Tang-3D/3DGen-R1>) ★ 126</sub>

**SkyCUA: Towards Real-Time Computer-Use Agents**<br>
<sub>[原文](<https://arxiv.org/abs/2612.48821>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48821>) · [GitHub](<https://github.com/Accio-org/SkyCUA>) ★ 48</sub>

[全 30 件](daily-papers/2027/2027-01-01.md) · [BibTeX](daily-papers/2027/2027-01-01.bib) · [JSON](daily-papers/2027/2027-01-01.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>8 本 · 5 リポジトリ</sub>

`01` **[CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation](<https://arxiv.org/abs/2612.48799>)**<br>
<sub>Minghong Cai et al. · arXiv 2612.48799 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48799>) · [GitHub ★&nbsp;8](<https://github.com/onevfall/CineLong>)</sub>

`11` **[PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models](<https://arxiv.org/abs/2612.47191>)**<br>
<sub>Yawen Luo et al. · arXiv 2612.47191 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47191>) · [GitHub ★&nbsp;18](<https://github.com/luo0207/PreciseGen>)</sub>

`14` **[DesignX: Coding and Generation for Recommendation-Based Visual Design](<https://arxiv.org/abs/2612.43775>)**<br>
<sub>Bin Xia et al. · arXiv 2612.43775 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.43775>) · [GitHub ★&nbsp;2](<https://github.com/Aixio-AI/DesignX>)</sub>

`16` **[Are Text-to-Image Models Inductivist Turkeys? A Counterfactual Benchmark for Causal Reasoning](<https://openreview.net/pdf?id=TD8M73M2nz>)**<br>
<sub>jiayi lei et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A5b91beb56144816d195aace5a672d9f1f88519a013edd41d151e367ea9bbe790>) · [GitHub ★&nbsp;4](<https://github.com/jylei16/CF-World>)</sub>

`20` **[Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>)**<br>
<sub>Yiwen Tang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.10949>) · [GitHub ★&nbsp;126](<https://github.com/Ivan-Tang-3D/3DGen-R1>)</sub>

`23` **[Are we really tilting? The mechanics of reward guidance in flow and diffusion models](<https://openreview.net/pdf?id=y7pWRezznh>)**<br>
<sub>Sanjit Dandapanthula, Nicholas Boffi · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aca81445a772972a534704fc65c55a36a5e440651fd6fde69adff0efab183d74c>)</sub>

`24` **[Arena-T2I Hard: Benchmarking and Improving Faithfulness with Dependency-Aware Checklist Rewards](<https://openreview.net/pdf?id=bNK3Svyy8O>)**<br>
<sub>Yuanhao Ban et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aae8bae0a663eb857186623bd1f83885fcabbfdd9507cb9a38aed5ed057466972>)</sub>

`30` **[ArtLLM: Generating Articulated Assets via 3D LLM](<https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ArtLLM_Generating_Articulated_Assets_via_3D_LLM_CVPR_2026_paper.pdf>)**<br>
<sub>Penghao Wang et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.01142>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>6 本 · 4 リポジトリ</sub>

`07` **[The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training](<https://arxiv.org/abs/2612.47699>)**<br>
<sub>Di Yin et al. · arXiv 2612.47699 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47699>)</sub>

`09` **[From Pixels to Sounds -- Towards Native Omni-Modal Understanding](<https://arxiv.org/abs/2612.46057>)**<br>
<sub>Ningning Wang et al. · arXiv 2612.46057 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46057>) · [GitHub ★&nbsp;19](<https://github.com/BeierLab/NEO-Omni>)</sub>

`19` **[Are We Pruning the Right Tokens? Refining Text-Guided Relevance for Visual Token Pruning](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Are%20We%20Pruning%20the%20Right%20Tokens%3F%20Refining%20Text-Guided%20Relevance%20for%20Visual%20Token%20Pruning>)**<br>
<sub>Zhuoxin Liye et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A007f3327fc323907fe911dfe27c6f0224457736fcc374dcced2f70d2fc726836>)</sub>

`21` **[Are We Using the Right Benchmark: An Evaluation Framework for Visual Token Compression Methods](<https://aclanthology.org/2026.acl-long.195.pdf>)**<br>
<sub>Chenfei Liao et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/title%3A937a0d1a90992de658750047ad0975a8b8bed7b70c71a7bd538cdef1bcff1999>) · [GitHub ★&nbsp;39](<https://github.com/Chenfei-Liao/VTC-Bench>)</sub>

`22` **[Are We on the Right Way to Assess Document Retrieval-Augmented Generation?](<https://ojs.aaai.org/index.php/AAAI/article/view/40574>)**<br>
<sub>Wenxuan Shen et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2508.03644>) · [GitHub ★&nbsp;33](<https://github.com/Episoode/Double-Bench>)</sub>

`25` `26` **[Argus-Retriever: Vision-LLM Late-Interaction Retrieval with Region-Aware Query-Conditioned MoE for Visual Document Retrieval](<https://aclanthology.org/2026.emnlp-main.352.pdf>)**<br>
<sub>Abdelrahman Abdallah et al. · EMNLP 2026 · 2026-08-20 · [英語で読む 25](<https://mmaihot.com/en/papers/title%3A97f5d1a2afebf59848e887ff4eb4acd4e1a4ade8c87da755a54ebbf6a53ea782>) · [英語で読む 26](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.352>) · [GitHub ★&nbsp;7](<https://github.com/DataScienceUIBK/Argus-Retriever>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>4 本 · 3 リポジトリ</sub>

`06` **[TOWER: A Physically Grounded Benchmark for Contact-Rich, Long-Horizon Bimanual Manipulation](<https://arxiv.org/abs/2612.47800>)**<br>
<sub>Chak-Wing Mak et al. · arXiv 2612.47800 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47800>) · [GitHub ★&nbsp;5](<https://github.com/tower-benchmark/TOWER>)</sub>

`10` **[MapNavBench: Diagnosing Navigation with Vision-Language Models under Map-to-World Gaps](<https://arxiv.org/abs/2612.45578>)**<br>
<sub>Muxin Zhou et al. · arXiv 2612.45578 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45578>) · [GitHub ★&nbsp;2](<https://github.com/muxin-zhou/MapNavBench>)</sub>

`13` **[WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations](<https://arxiv.org/abs/2612.47164>)**<br>
<sub>Suhwan Choi et al. · arXiv 2612.47164 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47164>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/WoRV-0>)</sub>

`15` **[GoodRUA: A Practical Recipe for Efficient Post-Training of Robot-Use Agents](<https://arxiv.org/abs/2612.44628>)**<br>
<sub>Jianlei Chang et al. · arXiv 2612.44628 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44628>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>3 本 · 3 リポジトリ</sub>

`02` **[OCR Without Neural Nets](<https://arxiv.org/abs/2612.47867>)**<br>
<sub>Xingsong Ye et al. · arXiv 2612.47867 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.47867>) · [GitHub ★&nbsp;15](<https://github.com/YesianRohn/ocr-without-neural-nets>)</sub>

`04` **[PAMPA: Photos And Multilingual Polygon Annotations](<https://arxiv.org/abs/2612.48898>)**<br>
<sub>Noé Y. Flandre et al. · arXiv 2612.48898 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48898>) · [GitHub ★&nbsp;2](<https://github.com/NoeFlandre/PAMPA>)</sub>

`17` **[Are VLMs Seeing or Just Saying? Uncovering the Illusion of Visual Re-examination](<https://proceedings.mlr.press/v306/shi26ad.html>)**<br>
<sub>Chufan Shi et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2605.15864>) · [GitHub ★&nbsp;16](<https://github.com/visualswap/visualswap>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>3 本 · 3 リポジトリ</sub>

`03` **[Omni Agents' Last Exam](<https://arxiv.org/abs/2612.48994>)**<br>
<sub>Jiahao Wang et al. · arXiv 2612.48994 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48994>) · [GitHub ★&nbsp;16](<https://github.com/NJU-LINK/OmniALE>)</sub>

`05` **[SkyCUA: Towards Real-Time Computer-Use Agents](<https://arxiv.org/abs/2612.48821>)**<br>
<sub>Yuhan Guo et al. · arXiv 2612.48821 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48821>) · [GitHub ★&nbsp;48](<https://github.com/Accio-org/SkyCUA>)</sub>

`12` **[VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout](<https://arxiv.org/abs/2612.46430>)**<br>
<sub>Kuang Wang et al. · arXiv 2612.46430 · 2026-12-30 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.46430>) · [GitHub ★&nbsp;4](<https://github.com/SLAI-AITP-Team/VisualFD-27K>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>3 本 · 2 リポジトリ</sub>

`18` **[Are Video Reasoning Models Ready to Go Outside?](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5590.pdf>)**<br>
<sub>Yangfan He et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.10652>) · [GitHub ★&nbsp;8](<https://github.com/codepassionor/ROVA>)</sub>

`27` **[Ariadne's Thread of LipSync: Unraveling Forgeries via Inconsistency between Lip Motions and Head Poses](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/she26a/she26a.pdf>)**<br>
<sub>Tianyi She et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A91ab782521380a7a728f4e9094a81dc34cf2323b4b7db7c29f2c326c76c25aff>)</sub>

`28` **[ArrowGEV: Grounding Events in Video via Learning the Arrow of Time](<https://aclanthology.org/2026.findings-acl.1730.pdf>)**<br>
<sub>Fangxu Yu et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1730>) · [GitHub ★&nbsp;3](<https://github.com/Yu-Fangxu/ArrowGEV>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>1 本</sub>

`08` **[WeaveWAM: Weaving Public Human and Robotic Data into a Causal World Action Model](<https://arxiv.org/abs/2612.48085>)**<br>
<sub>Guanjie Chen et al. · arXiv 2612.48085 · 2026-12-31 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.48085>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本 · 1 リポジトリ</sub>

`29` **[Art Beyond Semantics: Sheaf-Informed Contrastive Learning for Multi-Relational Representations](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10590.pdf>)**<br>
<sub>Ludovica Schaerf et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.16321>) · [GitHub ★&nbsp;1](<https://github.com/antoniopurificato/artistic_sheaf>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
