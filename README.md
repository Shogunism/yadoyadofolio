# にょにょにょにょにょにょにょにょにょにょにょにょ〜〜〜〜〜〜〜〜〜〜ん

## 記事の書き方（Cosense）

記事（`/articles`）は Cosense（旧 Scrapbox）プロジェクト
[yadoyadofolio](https://scrapbox.io/yadoyadofolio) のページです。
プロジェクトは **公開（Public）** にしておく必要があります。
ページに次のタグを付けると、サイトに載ります。

| タグ | 意味 |
|---|---|
| `#publish` | **公開する**（これが無いページはサイトに出ない） |
| `#published/2025-08-10` | 表示する日付（省略するとページを作った日） |
| `#draft` / `#private` | `#publish` が付いていても公開しない |

例:

```
豊橋駅を再現しました
#publish #published/2025-08-10
[https://gyazo.com/xxxxxxxx]
Minecraft で豊橋駅を作りました。
[*** 制作の流れ]
 地形を作る
 建物を建てる
```

- 1 行目（ページタイトル）が記事のタイトルになります
- 公開を制御するタグ（上の表のもの）はサイトには表示されません
- ページ内の最初の画像が、一覧のサムネイルになります
- 画像はページにドラッグ＆ドロップすると Gyazo にアップロードされます。Gyazo の URL を `[ ]` で囲んで貼っても OK
- 見出し（`[** ]` `[*** ]`）・太字・箇条書き・画像・リンク・引用・コード・表・YouTube の埋め込みに対応しています
- 本文中の `[ページ名]` は、そのページもサイトに公開されていればサイト内リンクになります。公開されていなければ文字だけが表示されます
- Cosense での変更は **5 分ほどで** サイトに反映されます（ISR）

## 仕組み

- `libs/cosense.ts` — Cosense の公開 API から記事を取得し、公開ルールで絞り込む
- `components/CosenseContent.tsx` — Cosense の記法を表示する
- `app/cosense-image/route.ts` — Cosense に直接アップロードした画像の中継。
  `scrapbox.io/files/…` は他サイトから直接表示できないため、サーバー経由で配信している
- 記事の URL は Cosense のページ ID（`/articles/<ID>`）なので、ページ名を変えても URL は変わらない

環境変数 `COSENSE_PROJECT` を設定すると、取得先のプロジェクトを変えられます（既定は `yadoyadofolio`）。
