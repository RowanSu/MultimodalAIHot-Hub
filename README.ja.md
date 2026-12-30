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
## おすすめ論文 · 2026-12-30

論文 **30 本** · 8 分野 · 9 リポジトリ

**Gamma-Zero (\$γ\_0\$): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation**<br>
<sub>[原文](<https://arxiv.org/abs/2612.44265>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44265>) · [コード](<https://github.com/Gamma-Robot/Gamma-Zero>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.44265>) Hot · #9</sub>

**AniCrafter: Customizing Realistic Human-Centric Animation via Avatar-Background Conditioning in Video Diffusion Models**<br>
<sub>[原文](<https://arxiv.org/pdf/2505.20255>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2505.20255>) · [GitHub](<https://github.com/MyNiuuu/AniCrafter>) ★ 145</sub>

**AnchorSeg: Language Grounded Query Banks for Reasoning Segmentation**<br>
<sub>[原文](<https://aclanthology.org/2026.acl-long.938.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub](<https://github.com/rui-qian/AnchorSeg>) ★ 20</sub>

[全 30 件](daily-papers/2026/2026-12-30.md) · [BibTeX](daily-papers/2026/2026-12-30.bib) · [JSON](daily-papers/2026/2026-12-30.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>9 本 · 1 リポジトリ</sub>

`04` **[TerraWeld: Persistent 3D Worlds from Imperfect Generated Views](<https://arxiv.org/abs/2612.42213>)**<br>
<sub>Yuning Gong et al. · arXiv 2612.42213 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.42213>)</sub>

`21` **[Anchoring and Steering Diffusion: Enhancing the Faithfulness of Text-to-Image Generation at Inference Time](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10390.pdf>)**<br>
<sub>Xinyi Wang et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.26647>)</sub>

`23` **[AniCrafter: Customizing Realistic Human-Centric Animation via Avatar-Background Conditioning in Video Diffusion Models](<https://arxiv.org/pdf/2505.20255>)**<br>
<sub>Muyao Niu (The University of Tokyo) et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2505.20255>) · [GitHub ★&nbsp;145](<https://github.com/MyNiuuu/AniCrafter>)</sub>

`24` **[AniTales: End-to-End Multimodal Story Generation Through Natural Language Prompting (Student Abstract)](<https://doi.org/10.1609/aaai.v40i48.42181>)**<br>
<sub>Mrigendra Agrawal, Yunze Xiao · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.1609%2Faaai.v40i48.42181>)</sub>

`25` **[Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models](<https://openreview.net/pdf?id=DIPeQTxpe7>)**<br>
<sub>Marc Benedí San Millán et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2503.15996>)</sub>

`27` **[Anomagic: Crossmodal Prompt-driven Zero-shot Anomaly Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/37466>)**<br>
<sub>Yuxin Jiang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2511.10020>)</sub>

`28` **[AnomalyBrush: Highly-Aligned Anomaly Image Generation with a Dual-Branch Diffusion Model](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AnomalyBrush%3A%20Highly-Aligned%20Anomaly%20Image%20Generation%20with%20a%20Dual-Branch%20Diffusion%20Model>)**<br>
<sub>Gaoxiang Li et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3A0ec42c1589d3bb9123451eaeb4c989c08175cb7d1c2de27eda675c8b69e1e34d>)</sub>

`29` **[AnomalyPainter: Vision-Language-Diffusion Synergy for Realistic and Diverse Unseen Industrial Anomaly Synthesis](<https://hongsong-wang.github.io/AAAI2026_Abstract/>)**<br>
<sub>Zhangyu Lai et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2503.07253>)</sub>

`30` **[Anti-Prompt: Image Protection against Text-Guided Image-to-Video Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/869.pdf>)**<br>
<sub>Yeonghwan Song et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.01499>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>5 本 · 2 リポジトリ</sub>

`10` **[AGE: Aggregating Generations as Evidence for Composed Image Retrieval](<https://arxiv.org/abs/2612.41543>)**<br>
<sub>Yizheng Huang et al. · arXiv 2612.41543 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41543>)</sub>

`17` **[AnchorSeg: Language Grounded Query Banks for Reasoning Segmentation](<https://aclanthology.org/2026.acl-long.938.pdf>)**<br>
<sub>Rui Qian et al. · ACL 2026 · 2026-04-04 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub ★&nbsp;20](<https://github.com/rui-qian/AnchorSeg>)</sub>

`18` **[Anchored by an Afterthought: Cross-Modal Numerical Anchoring in VLM s](<https://aclanthology.org/2026.findings-emnlp.1999.pdf>)**<br>
<sub>Taehyeon Park et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ab540b808480d6786a5eb21c08341ca6ccf74227ffdcfc837e6729f0e6cb04977>) · [GitHub](<https://github.com/SNU-PI/vlm-anchoring>)</sub>

`19` **[Anchored, Not Graded: How Vision-Language Models Fail at Slant-from-Texture Perception](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6465.pdf>)**<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/title%3A9b52c4920ffa84ab1af8532f3389ac4ce7e59f2bee827c8bce5d34b37703df2b>)</sub>

`20` **[Anchored, Not Graded: Vision-Language Models Fail at Slant-from-Texture Perception](<https://doi.org/10.1007/978-3-032-37393-9_18>)**<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.1007%2F978-3-032-37393-9_18>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>4 本 · 2 リポジトリ</sub>

`01` **[Chronicle: A Unified Data, Post-Training, and Evaluation Framework for Real-Time Dual-Brain Voice Agents](<https://arxiv.org/abs/2612.41890>)**<br>
<sub>Yangzhuo Li et al. · arXiv 2612.41890 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41890>) · [GitHub ★&nbsp;16](<https://github.com/NARUTO-2024/Chronicle>)</sub>

`05` **[Learning Transferable Interaction Capabilities in Omni-modal LLMs](<https://arxiv.org/abs/2612.31986>)**<br>
<sub>Xingrui Wang et al. · arXiv 2612.31986 · 2026-12-22 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.31986>) · [GitHub ★&nbsp;7](<https://github.com/facebookresearch/Omnistream>)</sub>

`12` **[ActBridge Agent: Task-Agnostic Code-as-Action for Bimanual Manipulation](<https://arxiv.org/abs/2612.44558>)**<br>
<sub>Honggang Jiang et al. · arXiv 2612.44558 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44558>)</sub>

`13` **[AdMuse Playable: An Agent for Automated Interactive Ad Production](<https://arxiv.org/abs/2612.42888>)**<br>
<sub>Tianyu Chang et al. · arXiv 2612.42888 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.42888>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>4 本 · 2 リポジトリ</sub>

`02` **[Code2World2Action: Code-Guided World Action Models](<https://arxiv.org/abs/2612.42338>)**<br>
<sub>Wenrui Bao et al. · arXiv 2612.42338 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.42338>) · [GitHub ★&nbsp;4](<https://github.com/BWR-hhh/Coding-WAM>)</sub>

`03` **[Gamma-Zero (\$γ\_0\$): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation](<https://arxiv.org/abs/2612.44265>)**<br>
<sub>Jiakun Zheng et al. · arXiv 2612.44265 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44265>) · [GitHub ★&nbsp;5](<https://github.com/Gamma-Robot/Gamma-Zero>)</sub>

`14` **[AerialWAM: Reconstructive Aerial World Action Model for Open-world Semantic-level Object-goal Search](<https://arxiv.org/abs/2612.42894>)**<br>
<sub>Tongtong Feng et al. · arXiv 2612.42894 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.42894>)</sub>

`15` **[AeroEVA: Unified World Modeling and VLM Policy Learning for Embodied Aerial Search](<https://arxiv.org/abs/2612.44292>)**<br>
<sub>Tianyi Gao et al. · arXiv 2612.44292 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44292>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>3 本 · 1 リポジトリ</sub>

`06` **[Improving Generalist Policies via Contrastive Flow at Test-Time](<https://arxiv.org/abs/2612.27445>)**<br>
<sub>Dwip Dalal et al. · arXiv 2612.27445 · 2026-12-18 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.27445>) · [GitHub ★&nbsp;12](<https://github.com/dwipddalal/ContrastFlow>)</sub>

`08` **[ABot-Sim 0: From Sim-Ready 3D Assets to Real-World Robotic Manipulation](<https://arxiv.org/abs/2612.45318>)**<br>
<sub>Yumin Liu et al. · arXiv 2612.45318 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.45318>)</sub>

`09` **[ACA: Adaptive Action Chunking for Efficient Vision-Language-Action Asynchronous Inference](<https://arxiv.org/abs/2612.44403>)**<br>
<sub>Sifan Zhou et al. · arXiv 2612.44403 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.44403>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>3 本 · 1 リポジトリ</sub>

`07` **[Simmer: A Scalable Pretraining Recipe for Video-Text Encoders](<https://openreview.net/pdf?id=EYFTk3vtZR>)**<br>
<sub>Bingliang Zhang et al. · NeurIPS 2026 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae7e1c1ec977de433bc4a51d78cbbc1d0f785c6b204e332038ce7e23b24f59272>)</sub>

`16` **[AnchorPrune: Relevance-Anchored Contextual Expansion for Visual Token Pruning](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4783.pdf>)**<br>
<sub>Kyuan Oh, Bumsoo Kim · ECCV 2026 · 2026-06-17 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2607.07033>) · [GitHub ★&nbsp;3](<https://github.com/MULTI-cau/AnchorPrune>)</sub>

`22` **[Angular Networks: Low-Bit Learning from Randomized Similarity Estimators](<https://openreview.net/pdf?id=ArO2Yj6xnL>)**<br>
<sub>Ali Ahmed et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A3e50965cf1eea670ee8c93d820513fe53b66fd551267563e5d19a4072d368a62>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>1 本</sub>

`11` **[Accent Bias in Automatic Speech Recognition for South and Southeast Asian English Speakers](<https://arxiv.org/abs/2612.41478>)**<br>
<sub>Hasini Jasthi et al. · arXiv 2612.41478 · 2026-12-29 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41478>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>1 本</sub>

`26` **[Animation2Code: Evaluating Temporal Visual Reasoning in Video-to-Code Generation](<https://openreview.net/pdf?id=veADXfstkO>)**<br>
<sub>Anya Ji et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3A13cd04224738bee03c56ad0814eee7cd56038dcf50bc9d8e070c16e6bd68c4fb>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
