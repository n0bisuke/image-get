# Gyazo Image Fetcher

Gyazo APIを使用して最新の画像を取得・ダウンロードするNode.jsスクリプト

## 機能

- Gyazo APIから画像一覧を取得
- 最新の画像情報を表示
- 最新の画像を自動的にダウンロード

## 必要な環境

- Node.js v22以上

## セットアップ

### 1. Gyazo APIアクセストークンの取得

1. [Gyazo](https://gyazo.com)にログイン
2. [OAuth Applications](https://gyazo.com/oauth/applications)にアクセス
3. 新しいアプリケーションを登録してアクセストークンを取得

### 2. 環境変数の設定

プロジェクトルートに`.env`ファイルを作成:

```bash
GYAZO_ACCESS_TOKEN=your_access_token_here
```

## 使用方法

### スクリプトの実行

```bash
npm run fetch
```

または

```bash
npm start
```

### 出力例

```
Fetching latest image from Gyazo...

=== Latest Gyazo Image ===
Image ID: 58a7047c81d1823b57675891ab2f4ea4
URL: https://i.gyazo.com/58a7047c81d1823b57675891ab2f4ea4.jpg
Permalink: https://gyazo.com/58a7047c81d1823b57675891ab2f4ea4
Created at: 2025-10-22T07:12:06+0000
Type: jpg
==========================

Total images in account: 20

Downloading image...
Image saved to: /path/to/downloads/58a7047c81d1823b57675891ab2f4ea4.jpg
```

## ダウンロードした画像

ダウンロードした画像は`downloads/`ディレクトリに保存されます。

## API仕様

### エンドポイント

- **画像一覧取得**: `GET https://api.gyazo.com/api/images`
- **必要なヘッダー**: `Authorization: Bearer {access_token}`

### レスポンス例

```json
[
  {
    "image_id": "abc123",
    "permalink_url": "https://gyazo.com/abc123",
    "url": "https://i.gyazo.com/abc123.png",
    "type": "png",
    "created_at": "2025-10-22T07:12:06+0000"
  }
]
```

## セキュリティ

- `.env`ファイルはGitにコミットされません
- アクセストークンは環境変数で管理してください
- アクセストークンを第三者と共有しないでください

## トラブルシューティング

### エラー: "GYAZO_ACCESS_TOKEN is not set"

環境変数が設定されていません。`.env`ファイルを作成し、アクセストークンを設定してください。

### エラー: 401 Unauthorized

アクセストークンが無効または期限切れです。新しいトークンを取得してください。

### エラー: "No images found"

Gyazoアカウントに画像がアップロードされていません。

## ライセンス

MIT
