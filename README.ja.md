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
## おすすめ論文 · 2026-12-22

論文 **30 本** · 6 分野 · 9 リポジトリ

**WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention**<br>
<sub>[原文](<https://arxiv.org/abs/2612.30758>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30758>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.30758>) 12/21 · #8</sub>

**AdaReasoner: Dynamic Tool Orchestration for Iterative Visual Reasoning**<br>
<sub>[原文](<https://openreview.net/pdf?id=nUGPEmQ2ut>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2601.18631>) · [GitHub](<https://github.com/ssmisya/AdaReasoner>) ★ 84</sub>

**AdaOcc: Adaptive 3D Occupancy Prediction for Embodied Tasks**<br>
<sub>[原文](<https://openreview.net/pdf?id=QlTrxoZXUR>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub](<https://github.com/wangjl-nb/AdaOcc>) ★ 18</sub>

[全 30 件](daily-papers/2026/2026-12-22.md) · [BibTeX](daily-papers/2026/2026-12-22.bib) · [JSON](daily-papers/2026/2026-12-22.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>8 本 · 3 リポジトリ</sub>

`03` **[WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention](<https://arxiv.org/abs/2612.30758>)**<br>
<sub>Pengfei Wang et al. · arXiv 2612.30758 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30758>)</sub>

`06` **[Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents](<https://arxiv.org/abs/2612.22483>)**<br>
<sub>Zhaolin Sun et al. · arXiv 2612.22483 · 2026-12-15 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.22483>) · [GitHub ★&nbsp;4](<https://github.com/zhaolin-Sun-AI/Uni-MapX>)</sub>

`09` **[AeroDive: Skydive as a Zero-Shot Pilot for Aerial Vision-Language Navigation](<https://arxiv.org/abs/2612.30655>)**<br>
<sub>Jiabin Lou et al. · arXiv 2612.30655 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30655>) · [GitHub ★&nbsp;14](<https://github.com/Admire-ljb/AeroDive>)</sub>

`11` **[AnchorPoint: Approach, Verify, and Commit for Zero-Shot Goal Navigation](<https://arxiv.org/abs/2612.30018>)**<br>
<sub>Jimmy Chiun et al. · arXiv 2612.30018 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30018>)</sub>

`13` **[AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning](<https://arxiv.org/abs/2612.31345>)**<br>
<sub>Rui Li et al. · arXiv 2612.31345 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.31345>)</sub>

`14` **[CHARM: Benchmarking Capability-to-Harm Generalization in Generalist Robot Policies](<https://arxiv.org/abs/2612.30271>)**<br>
<sub>Zhengxian Huang et al. · arXiv 2612.30271 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30271>)</sub>

`20` **[AdaOcc: Adaptive 3D Occupancy Prediction for Embodied Tasks](<https://openreview.net/pdf?id=QlTrxoZXUR>)**<br>
<sub>Jinglong Wang et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub ★&nbsp;18](<https://github.com/wangjl-nb/AdaOcc>)</sub>

`29` **[Adaptive Agent Selection and Interaction Network for Image-to-Point Cloud Registration](<https://ojs.aaai.org/index.php/AAAI/article/view/37329>)**<br>
<sub>Zhixin Cheng et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.05965>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`02` **[PITA: Unified Multimodal Flow Modeling in Raw Pixel Space](<https://arxiv.org/abs/2612.30448>)**<br>
<sub>Yi Zhang et al. · arXiv 2612.30448 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30448>) · [GitHub ★&nbsp;12](<https://github.com/yizhangagi/PITA>)</sub>

`05` **[RankGPO: Efficient Reward Alignment for Video Flow Models via Listwise Ranking](<https://arxiv.org/abs/2612.29448>)**<br>
<sub>Connor Dunlop, Pinar Yanardag · arXiv 2612.29448 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29448>)</sub>

`16` **[3D Point Splatting for mmWave Radar Novel View Synthesis](<https://openreview.net/pdf?id=d7DxwkjIJi>)**<br>
<sub>Adnan Armouti et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A45fe3c1570371bad418dfff01362c2c54597512f4b32f70ec62870768c225275>)</sub>

`17` **[ARGUS: Stacked Multi-View Identity Mosaic Injection for Subject-Preserving Video Generation](<https://openreview.net/pdf?id=Qlic1VUQ6h>)**<br>
<sub>Zijie Meng et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aff1f511cf8aa80ab5b1b1d798c961d6323c44154662399af7fb1c7878f050b98>)</sub>

`18` **[AVENUE: Audio-Video Editing Understanding and Evaluation](<https://openreview.net/pdf?id=yhjWPeN5lp>)**<br>
<sub>Hayeon Kim et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae7017150344f8be3d330894a21fc48c23c17a276ee6392fadad688762201d540>)</sub>

`30` **[Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Adaptive_Auxiliary_Prompt_Blending_for_Target-Faithful_Diffusion_Generation_CVPR_2026_paper.pdf>)**<br>
<sub>Kwanyoung Lee et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.19158>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>5 本 · 3 リポジトリ</sub>

`04` **[WorldWalker: Embodied Navigation as a Subtask for General-Purpose Agents](<https://arxiv.org/abs/2612.30215>)**<br>
<sub>Yang Zhou et al. · arXiv 2612.30215 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30215>) · [GitHub ★&nbsp;2](<https://github.com/ZYT-AIM/WorldWalker>)</sub>

`08` **[ARDrive: Adaptive Retrieval-Augmented Generation for Autonomous Driving](<https://arxiv.org/abs/2612.29987>)**<br>
<sub>Xiaohan Zhang et al. · arXiv 2612.29987 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29987>)</sub>

`10` **[Agentic Proofreading for Live-Cell Microscopy Tracking](<https://arxiv.org/abs/2612.30657>)**<br>
<sub>Yu Zhou et al. · arXiv 2612.30657 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.30657>)</sub>

`21` **[AdaReasoner: Dynamic Tool Orchestration for Iterative Visual Reasoning](<https://openreview.net/pdf?id=nUGPEmQ2ut>)**<br>
<sub>Mingyang Song et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2601.18631>) · [GitHub ★&nbsp;84](<https://github.com/ssmisya/AdaReasoner>)</sub>

`22` **[AdaTooler-V: Adaptive Tool-Use for Images and Videos](<https://aclanthology.org/2026.findings-acl.898.pdf>)**<br>
<sub>Chaoyang Wang et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.898>) · [GitHub ★&nbsp;73](<https://github.com/CYWang735/AdaTooler-V>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>5 本 · 1 リポジトリ</sub>

`12` **[Ansight: Answer-Sensitive, Spatially Diverse Visual Token Pruning](<https://arxiv.org/abs/2612.29796>)**<br>
<sub>Peyman Gholami et al. · arXiv 2612.29796 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29796>)</sub>

`24` **[Adapt-As-You-Walk Through the Clouds: Training-Free Online Test-Time Adaptation of 3D Vision-Language Foundation Models](<https://ojs.aaai.org/index.php/AAAI/article/view/37888>)**<br>
<sub>Mehran Tamjidi et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.15311>)</sub>

`25` **[Adapting In-context Generation for Enhanced Composed Image Retrieval](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Adapting_In-context_Generation_for_Enhanced_Composed_Image_Retrieval_CVPR_2026_paper.pdf>)**<br>
<sub>Li, Haiwen et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ab5e7b57d83df0f3764040ae213f2462887cc4a5ee4d071dab134893c173fe0ee>) · [GitHub ★&nbsp;2](<https://github.com/JThuge/DAIG>)</sub>

`26` **[Adapting MLLMs for Nuanced Video Retrieval](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4382.pdf>)**<br>
<sub>Piyush Nitin Bagad, Andrew Zisserman · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2512.13511>)</sub>

`27` **[Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Adapting_Point_Cloud_Analysis_via_Multimodal_Bayesian_Distribution_Learning_CVPR_2026_paper.pdf>)**<br>
<sub>Xingyu Zhu et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.22070>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>3 本 · 1 リポジトリ</sub>

`01` **[Drift-WAM: Tailoring Video and Action Objectives for One-Step World-Action Models](<https://arxiv.org/abs/2612.29867>)**<br>
<sub>Juil Koo et al. · arXiv 2612.29867 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.29867>)</sub>

`19` **[ActWorld: From Explorable to Interactive World Model via Action-Aware Memory](<https://openreview.net/pdf?id=DisAMFjByQ>)**<br>
<sub>Zhexiao Xiong et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aaea6a444a2c63946be122d90735fc757ecc248fa77a9e2f7f6572ef0f52e4675>) · [GitHub ★&nbsp;5](<https://github.com/Steven-Xiong/ActWorld>)</sub>

`23` **[AdaViewPlanner: Adapting Video Diffusion Models for Viewpoint Planning in 4D Scenes](<https://openreview.net/pdf?id=c2EfS9E5CJ>)**<br>
<sub>Yu Li et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2510.10670>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>3 本</sub>

`07` **[A VLM and SAM 3 Pipeline for the VistaQA Zero-Shot Grounding Challenge](<https://arxiv.org/abs/2612.31126>)**<br>
<sub>Beomjin Ahn · arXiv 2612.31126 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.31126>)</sub>

`15` **[CaRP: Confidence and Reliability in Parsing](<https://arxiv.org/abs/2612.31361>)**<br>
<sub>Morgan Fung et al. · arXiv 2612.31361 · 2026-12-21 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.31361>)</sub>

`28` **[Adaptive Action Unit Injection for Context-Based Emotion Recognition with Large Vision-Language Models](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Action%20Unit%20Injection%20for%20Context-Based%20Emotion%20Recognition%20with%20Large%20Vision-Language%20Models>)**<br>
<sub>Jialin Guo et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3Afbad582f162fadf5e7e7fcad60898861745a2a2e9a4c40140a41b06958ef5093>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
