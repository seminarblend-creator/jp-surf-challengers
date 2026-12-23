# 写真の差し替え

下の名前で写真を置くと、仮の絵から自動で切り替わります。形式は jpg、png、webp です。

| 名前 | 使う場所 |
|---|---|
| home-camp | HOMEのキャンプ紹介 |
| home-technology | HOMEのテクノロジー紹介 |
| camp-main / support-main / technology-main / athletes-main / news-main / contact-main | 各ページの上部 |
| athlete-選手のファイル名 | 選手の写真（縦長） |

HOMEの一番上は写真ではなく動画です。`public/video/` の4つのファイル（横長と縦長の動画、それぞれの静止画）を差し替えます。

写真の説明文は `src/data/ja/photos.json` にあります。写真の内容に合わせて必ず直します。
人物が写る写真は、本人（未成年の場合は保護者も）の掲載同意を確認してから追加します。
位置情報を消してから追加します。このリポジトリは公開されています。
