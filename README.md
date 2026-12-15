# あつめて ドラゴン（あつドラ）ほか（PWA）

小学生向けの学習アプリ群です。iPhone のホーム画面に追加して使います。

| アプリ | URL |
| --- | --- |
| あつめて ドラゴン（トップ：むしへん・さかなへん・かんけん・ガチャポン・しいく） | https://kawaai-gh.github.io/kanji/ |
| さんすう タワー（九九・わり算・2けた） | https://kawaai-gh.github.io/kanji/sansu/ |
| ちず と こっき たんけん（都道府県・世界の国旗） | https://kawaai-gh.github.io/kanji/chizu/ |

作りの決まり・記録の形・今後の予定は [CLAUDE.md](CLAUDE.md) にまとめています。

## iPhoneに入れる

1. Safariで https://kawaai-gh.github.io/kanji/ を開く
2. 共有ボタン →「ホーム画面に追加」
3. 以後はホーム画面のアイコンから起動（全画面・オフラインでも動作）
4. さんすう タワーと ちず は、トップの ボタンから開く（ガチャポンの コインが トップに とどく）

## 記録について

- 記録はそのiPhoneの中（ホーム画面アプリ専用の保存領域）にだけ保存されます。アイコンごとに保存場所が別です。
- アイコンを消す・入れ直す・機種変更の前に、「おうちの人へ」→「💾 バックアップ／もどす」でバックアップを取ってください。
  コードをメモに保存するか、ファイルで保存します。新しい側で「もどす」と続きから使えます（3つのアプリの記録をまとめて移せます）。

## 更新するとき

- ファイルを変えたら、そのアプリの `sw.js` の `VER` を上げてください（例：`2026.12.14-1`）。アプリを開き直すと新しい版になります。

## ライセンス

- 書き順データ：KanjiVG（Ulrich Apel, CC BY-SA 3.0）http://kanjivg.tagaini.net
- 虫の写真：Wikimedia Commons の各作者（`img/bugs/CREDITS.md`）
- 深海魚の写真：Wikimedia Commons の各作者・NOAA など（`img/fish/CREDITS.md`）
- 都道府県の形：地球地図日本（国土地理院）を jpn-atlas（BSD-3-Clause）で変換
- 国旗：flag-icons（MIT）／国名・地域：world-countries（ODbL）／人口：世界銀行
- three.js（MIT）
