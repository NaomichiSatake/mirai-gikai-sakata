# みらい議会＠酒田市

令和8年の9議会176件を掲載。12月の議決結果は未確認です。データは web/src/features/bills/shared/sakata-bills.json に収録。山居倉庫の水彩画風イラストは生成AIで制作しました。

## ローカルで確認

Node.js 24 と pnpm 11 を使います。

```sh
pnpm install --frozen-lockfile
pnpm --filter web dev
```

開発サーバーは `http://localhost:3002` です。`pnpm --filter web build` で静的ファイルを `web/out` に出力します。Supabase や AI サービスの設定は不要です。

## Vercelの設定

リポジトリ直下からのデプロイにはルートの vercel.json を使用します。Node.js 24.x、Framework Preset は Other を選択します。派生版ではソースURLを変更してください。以下は web ディレクトリからデプロイする場合の手順です。

酒田市版の GitHub リポジトリを新規 Vercel プロジェクト `mirai-gikai-sakata` に取り込みます。Root Directory は `web`、Framework Preset は Other（静的配信）、Node.js Version は 24.x です。モノレポ内の共有パッケージを読み込めるよう、Root Directory の外のソースをビルドに含めます。

ビルドコマンドと出力先は `web/vercel.json` にあります。本番環境の `NEXT_PUBLIC_SOURCE_REPOSITORY` には実際にデプロイする酒田市版の公開ソースリポジトリ URL を指定します。公開 URL を明示する場合は `NEXT_PUBLIC_WEB_URL` を設定します。

