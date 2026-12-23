# Product & Engineering Portfolio (GitHub Pages)

職務経歴をもとに作成した、静的なポートフォリオサイトです。

## 構成
- `index.html` — サイト本体（日本語・英語、実績・ケーススタディ）
- `styles.css` — レスポンシブデザインとライト／ダーク配色
- `script.js` — 日英切り替え、配色切り替え、選択言語の保存、フッターの年表示
- `translations.js` — 全表示テキストの日本語・英語対訳

ビルド不要。HTML/CSS/JavaScriptだけでGitHub Pagesに公開できます。

## 公開前に必ず確認すること
1. `index.html` 中の `your-email@example.com` を自分のメールアドレスに置き換えてください。初期状態のリンクはダミーです。
2. 企業名・案件名・担当範囲・実績に関して、各社の守秘義務や公開可否を確認してください。今回の初期版では社内数値（売上改善率・CTR改善率・工数削減率など）を原則掲載せず、説明を一般化しています。
3. 外部ページ・GitHubリンク・SNS等は指定されていないため掲載していません。必要に応じて追加してください。
4. `LinkedIn` や `GitHub` などの外部リンクは、本人の実在するURLを確認してから追加してください。
5. 会社の公式ロゴ、社内画面、顧客データ、ソースコード、内部設計書は権限なく掲載しないでください。
6. 現職の期間表記は「現在」としています。公開日時に合わせて更新してください。

## 公開方法
1. GitHubで新しい**公開リポジトリ**を作成する（例: `portfolio`）。
2. **4ファイル**（`index.html`、`styles.css`、`script.js`、`translations.js`）をリポジトリのルートにアップロードする。
3. `Settings` → `Pages` → `Build and deployment` で `Deploy from a branch` を選択。
4. Branch を `main`、Folder を `/ (root)` に設定し `Save`。
5. GitHub Pages上に表示されたURLをプロフィールへ登録する。公開URLの反映に少し時間がかかることがあります。

ユーザー名が `username`、リポジトリ名が `portfolio` の場合、通常は `https://username.github.io/portfolio/` になります。独自ドメインの場合は異なります。

## カスタマイズ
- 色を変える: `styles.css` 冒頭の `--accent` などを変更
- 案件を編集: `index.html` の `<article class="project-card">` を編集
- 連絡先を変える: `index.html` の `mailto:` を編集
- 非公開にしたい実績: そのプロジェクトの `<article>` を削除

外部画像や解析タグは追加していません。フォントはGoogle Fontsを読み込みますが、ネットワーク環境によってはシステムフォントにフォールバックします。

## 日本語・英語の切り替え
- ヘッダーの「EN / 日本語」ボタンで全文を切り替えます。外部の翻訳APIは不要です。
- ページ遷移／再読み込み後も前回の選択言語がブラウザに保存されます（localStorageが使用できる場合）。
- 翻訳表は `translations.js` にあります。実績や文章を変える場合は、**日本語と英語を両方**更新してください。
- `data-i18n` 属性と `translations.js` のキーが対応しています。新しい文言を追加する場合はキーと両言語のテキストを追加してください。
- HTMLの`lang`属性、ページタイトル、descriptionも言語に合わせて更新されます。SNSプレビューの言語はサイト訪問者の切り替えではなくクローラーの取得条件に依存します。
