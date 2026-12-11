# 虫の写真を1種類追加する手順

2026-12-10 から、虫の画像は「自由に使える標本写真を切り抜いて、立体（写真のふくらみ）で表示する」方式に統一した。
Canva の AI 生成（旧方式）は使わない。

## 写真の条件
- オスの標本を真上から撮った写真。大あご・ツノ・脚の先まで写っていて、背景は白か無地。
- ライセンスは CC0 / パブリックドメイン / CC BY / CC BY-SA のどれか（NC・ND・All rights reserved は不可）。
- 図鑑や本の写真は使わない（著作権）。
- 候補は `tools/bugs_todo.json` の `candidates` を参照。

## 手順
1. 写真ファイルを用意する（upload.wikimedia.org / commons.wikimedia.org は許可済み。API で候補とライセンスを調べ、サムネイル URL（/thumb/…/960px-…）で取得する。Flickr には直接つながらない）。
2. `python3 tools/photo_cut.py raw.jpg tools/bug_src/<id>.webp [--hole X,Y ...]`（影のある背景は `--ai --shadow 150`、白背景は `--auto-holes 245 --drop-light 140 --gray 150` など）
   つづけて `python3 tools/stylize.py <id>` で図鑑用のイラスト風タッチにして `img/bugs/<id>.webp` に書き出す（全部の虫で同じ加工にそろえる）。
   - 脚と体のすき間など、外とつながっていない白い部分が残ったら、その座標を `--hole` で指定して再実行。
   - 結果を暗い背景・明るい背景の両方に重ねて目で見て、欠けや白い残りがないか確認する。
3. `index.html`
   - `const IMG={...};` に `<id>:1` を追加。
   - `const CR={...};` に `<id>:{a:'作者',l:'ライセンス',u:'出典URL（https://なし）'}` を追加。
     CR に登録した虫は自動で立体表示になり、おうちの人メニューにクレジットが出る。
   - `バージョン` の文字列を上げる。
4. `sw.js` の `VER` を同じバージョンに上げ、SHELL に `./img/bugs/<id>.webp` を追加。
5. `img/bugs/CREDITS.md` に1行追加。`tools/bugs_todo.json` の `queue` から外して `done` と `credits` に追加。
6. コミットして main に push（GitHub Pages に自動反映）。
