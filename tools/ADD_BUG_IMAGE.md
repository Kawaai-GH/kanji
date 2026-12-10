# 虫の標本イラストを1種類追加する手順（定期タスク用）

1. `tools/bugs_todo.json` の `queue` 先頭の虫を選ぶ。空なら何もせず終了。
2. Canva の generate-image で生成（imageReferences に `style_reference_media_id`、真上から見た標本の向き、正方形）。
   - クレジット不足（quota / credit エラー）なら、何も変更せず「まだ回復していない」と報告して終了。
3. 作業デザイン `work_design_id` を read-design（open_transaction）→ edit-design で
   `work_image_locator` に update_fill（生成した media id）＋ crop_media（top0 left0 1080x1080）→ commit。
4. export-design（png, 1024x1024）→ curl でダウンロード（export-download.canva.com は許可済み）。
5. `pip install --break-system-packages "rembg[cpu]" opencv-python-headless` の上で
   `python3 tools/plate.py raw.png out.png 0.13`（ラベル線を消して木の台ごと切り抜き）。
   ツノや大あごの先が切れていたら第3引数を 0.10 などに下げて再実行。
6. 512x512 の WebP（quality 86）にして `img/bugs/<id>.webp` に保存。
7. `index.html` の `const IMG={...};` に `<id>:1` を追加。
   `sw.js` と `index.html` のバージョン文字列（例 2026.12.10-2）を上げ、`sw.js` の SHELL に画像パスを追加。
8. `bugs_todo.json` の `queue` から外して `done` に追加。
9. コミットして main に push（GitHub Pages に自動反映）。
