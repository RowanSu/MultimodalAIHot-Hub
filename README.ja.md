<p align="center"><a href="https://mmaihot.com"><img src="assets/logo.png" width="76" alt="Multimodal AI HOT ロゴ"></a></p>

<h1 align="center">Multimodal AI HOT Hub</h1>

**マルチモーダル AI の研究動向を毎日追います。[Web サイト](https://mmaihot.com)で最新情報を読み、この Hub で公開済み論文のアーカイブとローカル Agent スキルを利用できます。**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

Web サイトは研究ニュース、論文、会議の成果を収集・整理します。Hub は毎日の推薦論文を Markdown、JSON、BibTeX で保存し、[研究分野別の索引](daily-papers/topics/index.json)も提供します。リアルタイム検索は Web サイト、ローカルで読めるファイルは Hub が担当します。

## Agent から使う

このリポジトリをクローンまたはダウンロードし、ローカルのパスを Agent に渡します。

[Agent ガイド](docs/agent.md)と[日報スキル](skills/multimodal-daily-brief/SKILL.md)、[論文探索スキル](skills/multimodal-paper-scout/SKILL.md)、または[関連研究スキル](skills/multimodal-related-work/SKILL.md)を読ませてください。

> ローカルの Multimodal AI HOT Hub（パス：`<path>`）から、最近推薦された動画理解の論文を探してください。原論文へのリンクと推薦日を示し、アーカイブの範囲も説明してください。

Node.js 24 があれば、ローカルの推薦を直接検索できます。

```sh
node scripts/read-papers.mjs --topic video --limit 10
```

## アーカイブ

- [毎日の推薦](daily-papers/README.md)：推薦日別の論文、JSON、BibTeX。
- [研究分野別索引](daily-papers/topics/index.json)：分野別の推薦論文。
- [原発表日別の論文](papers/README.md)：arXiv の原発表日で整理。
- [中国語 README](README.md)：Web サイトの公開 API から自動更新される最新論文。

Hub の公開ワークフローは毎日北京時間 22:40 に実行され、手動実行もできます。Web サイトの公開済み論文 API を読み、このリポジトリに直接コミットします。公開済みニュース日報は [daily/](daily/README.md) に保存します。原論文の権利は各著者と出版社に帰属します。詳細は [NOTICE.md](NOTICE.md) を参照してください。

## 謝辞

Web サイトの基盤は [AIHOT の GitHub リポジトリ](https://github.com/KKKKhazix/AIHOT) と[その Web サイト](https://aihot.news)を参考にしています。Web サイトと Hub の連携、毎日のアーカイブ、Agent への接続は [AISafetyHot の GitHub リポジトリ](https://github.com/wuyoscar/AISafetyHot) と [AI Safety HOT の Web サイト](https://aisafetyhot.com/zh)を参考にしました。両プロジェクトの公開実装と文書に感謝します。Multimodal AI HOT の研究分類、推薦、アーカイブ、スキルは独自に管理します。署名とライセンスの範囲は [NOTICE.md](NOTICE.md) と [LICENSE](LICENSE) を参照してください。
