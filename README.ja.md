<h1 align="center"><img src="assets/logo.png" width="40" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center">
  <strong>51 の情報源から 226 本の記事。ランキングでは 1 件に。</strong><br>
  過去 48 時間に注目を集めたマルチモーダル AI の話題を 5 件に絞って表示。日報、論文リスト、BibTeX はまとめてダウンロードできます。
</p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Live-mmaihot.com-2563eb?style=for-the-badge&amp;labelColor=111c34" alt="Multimodal AI HOT 中国語版"></a>
  <a href="https://mmaihot.com/zh/hot"><img src="https://img.shields.io/badge/Hot-Top%2010-e84d26?style=for-the-badge&amp;labelColor=111c34" alt="注目のニュース上位 10 件"></a>
  <a href="daily-papers/README.md"><img src="https://img.shields.io/badge/Papers-BibTeX-7354dc?style=for-the-badge&amp;labelColor=111c34" alt="おすすめ論文と BibTeX"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=for-the-badge&amp;logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub スター数"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <strong>日本語</strong></p>

<p align="center"><a href="https://mmaihot.com/zh"><strong>中国語版 ↗</strong></a> · <a href="https://mmaihot.com/en"><strong>英語版 ↗</strong></a> · <a href="#papers">論文</a> · <a href="#agent">エージェント</a></p>

## 🔥 ひとつの話題を複数の情報源から追う

[中国語版の画面例](README.md)では、[OpenAI Skydive](https://mmaihot.com/zh/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182) に関する 226 本の記事が 1 件にまとまっています。初報から続報までを時系列で追い、各記事の原文を読み比べられます。

- [ランキング](https://mmaihot.com/zh/hot)で時間軸を動かすと、同じ時刻の上位 3 件の注目度を比較できます。
- [トップ画面](https://mmaihot.com/zh)で「世界模型」の軌道を選ぶと、世界モデルに関する話題に絞れます。[速報一覧](https://mmaihot.com/zh/all?direction=world-model)から各社の報道を開けます。
- まとめて読むなら[日報](https://mmaihot.com/zh/daily)へ。[バックナンバー](daily/README.md)には発行日ごとに Markdown と JSON を収録しています。

<a id="papers"></a>

## 📚 話題の分野から論文を探す

[世界モデルの新着論文](https://mmaihot.com/zh/papers?direction=world-model)を読むほか、[学会名と開催年](https://mmaihot.com/zh/conferences)から関連研究を探せます。[毎日のおすすめ](https://mmaihot.com/zh/papers?view=daily)では、1 日 30 本を目安に、過去に紹介した論文と同じ ID を除いて選びます。

| アーカイブ | 収録内容 |
| --- | --- |
| [毎日のおすすめ](daily-papers/README.md) | 推薦日（北京時間）別の Markdown、JSON、BibTeX |
| [分野別索引](daily-papers/topics/index.json) | 分野ごとの推薦論文と推薦日 `pushedOn` |
| [arXiv 論文](papers/) | arXiv での初回告知日ごとの論文リスト |
| [最新の推薦リスト](README.md#papers) | 原文へのリンクと中国語の短い解説 |

<a id="agent"></a>

## 🤖 エージェントと輪読会の準備をする

[Hub をダウンロード](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip)して解凍し、エージェントでフォルダを開きます。次のように依頼してみてください。

> `docs/agent.md` と `skills/` を読んでください。最近の推薦論文から、ロボットが動いた後の景色を予測する世界モデルの論文を 3 本選んでください。
>
> 入力、予測対象、評価タスクを表で比較し、原文へのリンクと BibTeX を添えてください。推薦日と発表日を区別し、原文で確認できなかった点には「未確認」と記してください。

[日報の要約](skills/multimodal-daily-brief/SKILL.md)、[論文検索](skills/multimodal-paper-scout/SKILL.md)、[関連研究の整理](skills/multimodal-related-work/SKILL.md)の 3 つのスキルがあります。推薦リストの範囲を超えて探すには、[論文データベース](https://mmaihot.com/zh/papers)や [MCP、API、RSS](https://mmaihot.com/zh/agent) を利用できます。

<details>
<summary>💻 コマンドラインで世界モデルの論文を 5 本探す</summary>

Git と Node.js 24 があれば、API キーなしで手元の推薦リストを検索できます。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic world-model --limit 5
```

[GitHub Actions](.github/workflows/publish-research-hub.yml) が毎日、公開済みの日報と推薦論文を同期します。クローンの更新には `git pull` を使います。設定手順は[インストールガイド](docs/install.md)と[エージェントガイド](docs/agent.md)をご覧ください。

</details>

## 謝辞とライセンス

サイトの基盤は [AIHOT](https://github.com/KKKKhazix/AIHOT)（[サイト](https://aihot.news)）、アーカイブとエージェント連携は [AISafetyHot](https://github.com/wuyoscar/AISafetyHot)（[サイト](https://aisafetyhot.com/zh)）を参考にしました。実装と資料を公開してくださった両チームに感謝します。

論文の選定と解説は Multimodal AI HOT が独自に行っています。記事、論文、画像の権利は各著者と出版社に帰属します。出典とライセンスの適用範囲は [NOTICE.md](NOTICE.md) と [LICENSE](LICENSE) をご確認ください。
