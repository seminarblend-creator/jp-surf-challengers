# JP Surf Challengers 公式サイト

日本のジュニアサーファーが世界に挑戦できる環境をつくるプロジェクトの公式サイトです。Astro と TypeScript で作っています。

## どこに何があるか

| 変えたいもの | 場所 |
|---|---|
| ニュース | `src/content/news/` |
| キャンプ | `src/content/camps/` |
| 選手と大会結果 | `src/content/athletes/` |
| スポンサー | `src/content/sponsors/` |
| 各ページの文章 | `src/data/ja/pages.json` |
| メニュー、連絡先 | `src/data/ja/site.json` |
| 写真 | `src/assets/photos/` |
| HOMEの動画 | `public/video/` |
| ロゴ | `public/logo.svg` |
| 色、文字、余白 | `src/styles/global.css` |

`_template.md` は新しい情報を追加するときのひな形です。

## 動かし方

```sh
npm install
npm run dev            # 手元で確認（表示見本あり）
npm run check          # 間違いの検査
npm run build          # 公開用を作成（表示見本なし）
```
