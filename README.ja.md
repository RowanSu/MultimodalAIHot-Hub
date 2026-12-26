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
## おすすめ論文 · 2026-12-27

論文 **29 本** · 9 分野 · 4 リポジトリ

**Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance**<br>
<sub>[原文](<https://openreview.net/pdf?id=T3i7Ifeatk>) · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.02055>) · [GitHub](<https://github.com/TeleHuman/Align-Then-Steer>) ★ 67</sub>

**AlignVid: Taming Visual Dominance via Training-Free Attention Modulation in Text-guided Image-to-Video Generation**<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub](<https://github.com/LAW1223/AlignVid>) ★ 23</sub>

**AlignedNorm: Prompting Vision–Language Models via Coupled Prompt Field**<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>) · [英語で読む](<https://mmaihot.com/en/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub](<https://github.com/QByteM/AlignedNorm>) ★ 13</sub>

[全 30 件](daily-papers/2026/2026-12-27.md) · [BibTeX](daily-papers/2026/2026-12-27.bib) · [JSON](daily-papers/2026/2026-12-27.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 分野別に論文を読む

<a id="picks-generation"></a>

#### 生成と 3D &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`02` **[DRAFT: Detail Representations as Flow-generated continuous Text-latents for Image Generation](<https://arxiv.org/abs/2612.40975>)**<br>
<sub>Bingyin Mei et al. · arXiv 2612.40975 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40975>)</sub>

`07` **[Efficient Filtering and Selection of Text-to-Image Diffusion Outputs with Conformal Guarantees](<https://arxiv.org/abs/2612.41004>)**<br>
<sub>Yahav Cohen, Tom Tirer · arXiv 2612.41004 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41004>)</sub>

`18` **[AlignCVC: Aligning Cross-View Consistency for Single-Image-to-3D Generation](<https://ojs.aaai.org/index.php/AAAI/article/view/37622>)**<br>
<sub>Xinyue Liang et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2506.23150>)</sub>

`20` **[AlignVid: Taming Visual Dominance via Training-Free Attention Modulation in Text-guided Image-to-Video Generation](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>)**<br>
<sub>Yexin Liu et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub ★&nbsp;23](<https://github.com/LAW1223/AlignVid>)</sub>

`25` **[Aligning Multi-Character Narrative Image Generation with Multi-Aspect Human Preferences](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Aligning_Multi-Character_Narrative_Image_Generation_with_Multi-Aspect_Human_Preferences_CVPR_2026_paper.pdf>)**<br>
<sub>Gao, Ziyi et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A96456e538e176ad7d29519c2b37c376df656e78a9e7e1be8cf107da805f0064d>)</sub>

`27` **[Aligning Visual Foundation Encoders to Tokenizers for Diffusion Models](<https://hongsong-wang.github.io/ICLR2026/>)**<br>
<sub>Bowei Chen et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ac9e15549f19c81353bd6a50ebcb003def249d0ba3d8aebc051baffe569ad9014>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=generation)

<a id="picks-foundation"></a>

#### 基礎研究 &nbsp; <sub>6 本 · 1 リポジトリ</sub>

`06` **[Domain Robust, Fast, And Compact Neural Language Models](<https://arxiv.org/abs/2612.39947>)**<br>
<sub>Alexander Gerstenberger et al. · arXiv 2612.39947 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.39947>)</sub>

`13` **[HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models](<https://arxiv.org/abs/2612.41283>)**<br>
<sub>Xuerui Qiu et al. · arXiv 2612.41283 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41283>)</sub>

`22` **[AlignedNorm: Prompting Vision–Language Models via Coupled Prompt Field](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>)**<br>
<sub>Qi Ma et al. · ICML 2026 · 2026-04-30 · [英語で読む](<https://mmaihot.com/en/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub ★&nbsp;13](<https://github.com/QByteM/AlignedNorm>)</sub>

`23` **[Aligning Forest and Trees in Images &amp; Long Captions for Visually Grounded Understanding](<https://openreview.net/pdf?id=3zxG6gSB4n>)**<br>
<sub>Byeongju Woo et al. · NeurIPS 2026 · 2026-09-24 · [英語で読む](<https://mmaihot.com/en/papers/title%3Aaa8fb593d1502b9e3dff2618730748996e0cd25130bb461426f2579624fb6cd5>)</sub>

`24` **[Aligning Large Vision–Language Models at Test Time: A Trajectory-Guided Structured Sampling Approach](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Aligning%20Large%20Vision%E2%80%93Language%20Models%20at%20Test%20Time%3A%20A%20Trajectory-Guided%20Structured%20Sampling%20Approach>)**<br>
<sub>Tianbao Jiang et al. · ACM MM 2026 · 2026-07-09 · [英語で読む](<https://mmaihot.com/en/papers/title%3Ae3cdd59e67f23b39780dce18f70119cded58b416a99ffa523e2fcc23e79d5dc0>)</sub>

`28` **[Aligning the True Semantics: Constrained Decoupling and Distribution Sampling for Cross-Modal Alignment](<https://ojs.aaai.org/index.php/AAAI/article/view/39609>)**<br>
<sub>Xiang Ma et al. · AAAI 2026 · 2025-11-08 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2603.05566>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空間理解と身体性 &nbsp; <sub>5 本 · 2 リポジトリ</sub>

`09` **[EquiKey: Object-Centric SE(3)-Equivariant Keypose Guidance for One-Shot VLA Adaptation](<https://arxiv.org/abs/2612.40587>)**<br>
<sub>Zhian Su et al. · arXiv 2612.40587 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40587>)</sub>

`11` **[GRAM: Geometric Relational Action Model for Robotic Manipulation](<https://arxiv.org/abs/2612.40603>)**<br>
<sub>Yingji Zhong et al. · arXiv 2612.40603 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40603>)</sub>

`15` **[LitchiCore: A Task-Oriented Physics Engine for Real-to-Sim-to-Real Robot Learning](<https://arxiv.org/abs/2612.40699>)**<br>
<sub>Jiankun Zhong et al. · arXiv 2612.40699 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40699>)</sub>

`17` **[Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance](<https://openreview.net/pdf?id=T3i7Ifeatk>)**<br>
<sub>Yang Zhang et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2509.02055>) · [GitHub ★&nbsp;67](<https://github.com/TeleHuman/Align-Then-Steer>)</sub>

`26` **[Aligning Text, Images and 3D Structure Token-by-Token](<https://openaccess.thecvf.com/content/CVPR2026/papers/Sahoo_Aligning_Text_Images_and_3D_Structure_Token-by-Token_CVPR_2026_paper.pdf>)**<br>
<sub>Aadarsh Sahoo et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2506.08002>) · [GitHub ★&nbsp;50](<https://github.com/AadSah/kyvo>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=embodied)

<a id="picks-video"></a>

#### 動画理解 &nbsp; <sub>3 本</sub>

`01` **[Confidence Inflation from RL Post-Training in Video Language Models](<https://arxiv.org/abs/2612.40101>)**<br>
<sub>Yunsoo Kim et al. · arXiv 2612.40101 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40101>)</sub>

`05` **[Do Video-LLMs Write Good Lecture Summaries? Measuring What They Keep of Speech and Screen](<https://arxiv.org/abs/2612.40574>)**<br>
<sub>Hyeonwoo Jung et al. · arXiv 2612.40574 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40574>)</sub>

`16` **[Alert-CLIP: Abnormality-aware Latent-Enhanced Representation Tuning of CLIP for Video Anomaly Detection](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Alert-CLIP_Abnormality-aware_Latent-Enhanced_Representation_Tuning_of_CLIP_for_Video_Anomaly_CVPR_2026_paper.pdf>)**<br>
<sub>Zhu, Yiyan et al. · CVPR 2026 · 2026-02-20 · [英語で読む](<https://mmaihot.com/en/papers/title%3A762a23a7691747ceecf03e3fa8394f9fd1ee7fe7ee21c5031e5bbfe031f53755>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=video)

<a id="picks-vision-language"></a>

#### 画像と言語 &nbsp; <sub>3 本</sub>

`08` **[EmoLoop: A Looped Vision-Language Model for Emotion Recognition and Understanding](<https://arxiv.org/abs/2612.40991>)**<br>
<sub>Zijia Song et al. · arXiv 2612.40991 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40991>)</sub>

`12` **[How Visual Encoder Features Shape Interpretations of Ambiguous Figures](<https://arxiv.org/abs/2612.40730>)**<br>
<sub>Junfei Lin, Jiehui Qian · arXiv 2612.40730 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40730>)</sub>

`29` `30` **[Aligning with Your Own Voice: Self-Corrected Preference Learning for Hallucination Mitigation in LVLMs](<https://aclanthology.org/2026.findings-acl.1784.pdf>)**<br>
<sub>Byeonggeuk Lim et al. · ACL 2026 · 2026-04-04 · [英語で読む 29](<https://mmaihot.com/en/papers/title%3A7c3579b923f96703ab1ad736f4f57a74944b92c65da45b3e70c38790de323441>) · [英語で読む 30](<https://mmaihot.com/en/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1784>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=vision-language)

<a id="picks-audio"></a>

#### 音声・音響 &nbsp; <sub>2 本</sub>

`03` **[Detecting Alzheimer's Disease from Speech with Whisper: Dual Acoustic-Linguistic Analysis and Contextual Coherence via Full-Transcript Prompting](<https://arxiv.org/abs/2612.40611>)**<br>
<sub>Jinpeng Li, Wei-Qiang Zhang · arXiv 2612.40611 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40611>)</sub>

`19` **[AlignSep: Temporally-Aligned Video-Queried Sound Separation with Flow Matching](<https://openreview.net/pdf?id=DVDkFcxU1D>)**<br>
<sub>Xize Cheng et al. · ICLR 2026 · 2026-01-25 · [英語で読む](<https://mmaihot.com/en/papers/title%3Adbd46f256c56e0c497d4975a778e77ca8971212671b80c15eb1294b2bed5a641>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=audio)

<a id="picks-world-model"></a>

#### 世界モデル &nbsp; <sub>2 本</sub>

`10` **[ForeGuard: Task-Grounded Predictive Multimodal Safety for Embodied Agents](<https://arxiv.org/abs/2612.41074>)**<br>
<sub>Bohao Liao et al. · arXiv 2612.41074 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41074>)</sub>

`14` **[Inferring counterfactual traffic worlds under heterogeneous driving styles: A diverse interactive world model](<https://arxiv.org/abs/2612.40652>)**<br>
<sub>Jipu Li et al. · arXiv 2612.40652 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.40652>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 学際研究 &nbsp; <sub>1 本</sub>

`04` **[Disease Foundation](<https://arxiv.org/abs/2612.41372>)**<br>
<sub>Pedro R. A. S. Bassi et al. · arXiv 2612.41372 · 2026-12-25 · [英語で読む](<https://mmaihot.com/en/papers/arxiv%3A2612.41372>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=interdisciplinary)

<a id="picks-agent"></a>

#### エージェント &nbsp; <sub>1 本</sub>

`21` **[Aligned but Not Partner-Specific: How Multimodal LLM Agents Succeed in Reference Games Without Forming Conceptual Pacts](<https://aclanthology.org/2026.emnlp-main.1978.pdf>)**<br>
<sub>Po-Ya Angela Wang et al. · EMNLP 2026 · 2026-08-20 · [英語で読む](<https://mmaihot.com/en/papers/doi%3A10.18653%2F2026.emnlp-main.1978>)</sub>

[この分野の論文 ↗](https://mmaihot.com/en/papers?direction=agent)

<sub>同じ原文は一覧の番号を残してまとめています。日付は arXiv の告知日または採択日です。順位とスター数は収録時点の値です。</sub>
<!-- papers:end -->

### 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)、アーカイブとエージェント連携は [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) を参考にしました。

<sub>[出典](NOTICE.md)と[ライセンス](LICENSE)をご確認ください。</sub>
