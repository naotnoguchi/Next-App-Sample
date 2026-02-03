## アプリ概要

Ignisia は、**副業・独立・起業を目指す人のための相談プラットフォーム**です。  
ユーザーは相談（質問）を投稿し、他のユーザーからの回答やフィードバックを通じて、キャリア・スキル・起業準備に関する知見を得ることができます。

## コンセプト

- **副業・独立・起業に関するリアルな悩みを、気軽に相談できる場をつくる**
- **質問・回答だけでなく、プロフィール（経歴・スキル）やフォロー/メッセージを通じて緩やかなつながりをつくる**
- **スマホ前提の UI / UX と、Firebase + Spring API によるシンプルなアーキテクチャ**

## 技術スタック

- **フレームワーク**: [Next.js 14](https://nextjs.org/)（App Router）
- **言語**: TypeScript
- **UI ライブラリ**: [Chakra UI](https://chakra-ui.com/)
- **フロントエンドランタイム**: React 18
- **認証 / ストレージ**: Firebase Authentication, Firebase Storage
- **バックエンド API**: Spring Boot（`NEXT_PUBLIC_API_BASE_URL` で指定した REST API にリクエスト）
- **日付・ユーティリティ**: dayjs ほか

## 画面と機能一覧

### 認証・会員登録フロー

- **ログイン / 新規登録**
  - `/login`: メールアドレス + パスワードでのログイン、Google / Apple ログイン
  - `/signup`: メールアドレス + パスワードでのアカウント作成（確認メール送信）
- **メールアドレス確認**
  - `/verify-email`: メール確認待ち画面。定期的に認証状態をポーリングし、完了後に会員情報登録へ遷移。
- **会員情報登録（アプリ内ユーザー）**
  - `/user-register/input`:
    - ユーザID（`username`）・表示名・職業・居住地・自己紹介の入力
    - ユーザ ID の **重複チェック / 禁止ユーザ名 / 正規表現によるバリデーション**
  - `/user-register/confirm`: 入力内容の確認 → Spring API `/users` に会員情報を登録。

### トップページ

- `/`:
  - Firebase 認証状態により表示を出し分け
    - 未ログイン: ランディングページ（`LandingPage`）
    - ログイン済み: ログイン後トップ（`LoginRootPage`）

### 質問（相談）機能

- **質問一覧・検索**
  - `/search` → `/search/question` へリダイレクト
  - `/search/question`:
    - カテゴリ / サブカテゴリ / ステータス（受付中・解決済み 等）で絞り込み
    - 並び替え: **新着順 / コメント数が多い順 / ブックマーク数が多い順**
    - ページング対応
- **質問詳細**
  - `/question/[id]`:
    - タイトル・本文・画像ギャラリー・投稿日時の表示
    - カテゴリ / サブカテゴリ / ハッシュタグ一覧
    - 投稿者情報（プロフィール画像 / 表示名）とユーザーページへのリンク
    - **ブックマーク数・回答数の表示 / ブックマークボタン / シェアボタン**
- **質問投稿 / 編集**
  - `/question/new/input`:
    - カテゴリ / サブカテゴリ選択（Spring API `/question-categories` から取得）
    - タイトル・本文・ハッシュタグ・画像添付（Firebase Storage へのアップロード）
  - `/question/new/confirm`: 投稿内容の確認 → Spring API `/questions` へ作成リクエスト
  - `/mypage/question/[id]/edit/...`: 相談の編集・確認フロー
- **ブックマーク**
  - 質問詳細画面から、Spring API の `/questions/{id}/bookmarks` を通じてブックマークの追加/削除が可能。

### 回答・リアクション機能

- **回答投稿**
  - 質問詳細画面の回答フォーム（`/question/[id]` 内コンポーネント）から、
    - 回答本文
    - 画像添付（Firebase Storage へのアップロード）
    を含む回答を Spring API `/questions/{id}/answers` に投稿。
- **回答一覧 / いいね**
  - 各回答に対して、「いいね / いいね解除」が可能。
    - `/answers/{id}/likes`（POST / DELETE）で操作し、カウントと状態を即時反映。

### ユーザー検索・プロフィール

- **ユーザー一覧**
  - `/search/user`: Spring API `/users` から取得したユーザー一覧を表示。
- **ユーザープロフィール**
  - `/user/[username]`:
    - 表示名 / ユーザ ID / 職業 / 居住地 / 自己紹介
    - いいね数 / フォロー数 / フォロワー数
    - **キャリアタイムライン**（`/users/{username}/careers`）
    - **スキル一覧**（カテゴリ / サブカテゴリごとのグルーピング表示、`/users/{username}/user-skills`）
    - **フォローボタン**（ログイン済みかつ自分以外のユーザーに対して表示）

### フォロー / フォロワー機能

- **マイページからの一覧**
  - `/mypage/followee`: 自分がフォローしているユーザー一覧（`/users/me/followees`）
  - `/mypage/follower`: 自分をフォローしているユーザー一覧（`/users/me/followers`）
- **ユーザーごとのフォロー状態**
  - `followUser`, `unfollowUser`, `checkFollowStatus` を通じて、
    `/users/{username}/follows` 系の API を呼び出し、フォロー/解除・状態取得を行います。

### メッセージ機能

- **会話一覧**
  - `/message`:
    - 自分との会話があるユーザー一覧を、最新メッセージ内容・時刻とともに表示。
    - Spring API `/users/me/messages` から会話プレビューを取得。
- **新規メッセージ作成**
  - `/message/new`:
    - 自分がフォローしているユーザー（`/users/me/followees`）一覧から、メッセージを開始する相手を選択。
- **個別メッセージ画面**
  - `/message/[username]`:
    - 特定ユーザーとのメッセージ履歴（`/users/{username}/messages`）を表示。
    - フォローしている相手に対してのみ、メッセージ送信フォームが表示される設計。

### マイページ周り

- **マイページトップ**
  - `/mypage`:
    - 自分のプロフィール画像 / 表示名 / いいね数 / フォロー数 / フォロワー数
    - 各機能へのメニューリンク（会員情報 / 相談管理 / 経歴 / スキル / フォロー / フォロワー / プロフィール確認 / 設定）
- **プロフィール画像変更**
  - `/mypage/profile-image`:
    - 画像アップロード（Firebase Storage `profile-images/...`）
    - Spring API `/users/me/profile-image` に URL を保存。
- **相談管理**
  - `/mypage/question`:
    - 自分の投稿した相談（質問）一覧を表示し、編集フローへ遷移。
- **経歴管理**
  - `/mypage/career`:
    - 自分の経歴一覧（Spring API `/users/me/careers`）の表示・新規登録・編集/削除。
- **スキル管理**
  - `/mypage/skill`:
    - 自分のスキルをカテゴリ / サブカテゴリごとにツリー表示。
    - スキルコメントの展開表示、編集画面（`/mypage/skill/edit`）への導線。

### 設定 / アカウント

- **設定**
  - `/mypage/settings`:
    - 公開設定 / 通知設定（将来拡張用メニュー）
    - アカウント設定画面・ログアウトへの導線。
- **アカウント情報 / 退会**
  - `/mypage/settings/account`:
    - ログイン中のメールアドレスの表示。
    - アカウント削除画面へのリンク。
  - `/mypage/settings/account/withdraw`:
    - アカウント削除の確認ダイアログ → Spring API `/users/me` で削除 → ログアウト → 完了画面へリダイレクト。

### その他

- `/activity`: ログイン済みユーザー向けのアクティビティ画面（現在「開発中」と明示）。

## 開発環境のセットアップ

1. 依存パッケージのインストール

```bash
npm install
```

2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開くとアプリケーションを確認できます。  
`app` ディレクトリ（または `pages` ディレクトリ）のファイルを編集すると、自動的に画面が更新されます。

## ディレクトリ構成（概要）

※主なディレクトリのみ抜粋です。

```text
.
├─ src/
│  ├─ app/                  # 画面・ルーティング（App Router）
│  │  ├─ page.tsx           # トップページ
│  │  ├─ login/             # ログイン関連
│  │  ├─ signup/            # 新規登録
│  │  ├─ verify-email/      # メール認証待ち
│  │  ├─ user-register/     # 会員情報登録フロー
│  │  ├─ search/            # 検索（質問・ユーザー）
│  │  ├─ question/          # 質問詳細・投稿
│  │  ├─ user/              # ユーザープロフィール
│  │  ├─ mypage/            # マイページ関連
│  │  └─ message/           # メッセージ機能
│  ├─ actions/              # サーバーアクション（Spring API 呼び出し）
│  ├─ context/              # Firebase 認証・会員情報コンテキスト
│  ├─ lib/                  # Firebase 初期化などの共通ライブラリ
│  ├─ config/               # API ベース URL などの設定
│  └─ utils/                # API 呼び出し・画像アップロードなどのユーティリティ
└─ public/                  # 静的ファイル
```


## スクリプト一覧

`package.json` に定義された代表的な npm スクリプトは以下の通りです（一例）。

- **`npm run dev`**: 開発サーバーの起動
- **`npm run build`**: 本番ビルドの作成
- **`npm run start`**: ビルド済みアプリの起動
- **`npm run lint`**: Lint チェックの実行（設定されている場合）

## デプロイ

Next.js アプリケーションは、以下のような方法でデプロイできます。

- **Vercel へのデプロイ**
  - GitHub / GitLab / Bitbucket と連携し、ブランチへの push をトリガーに自動デプロイ
  - ISR / Edge Functions など Next.js の機能をフル活用可能
- **その他の環境**
  - `npm run build` でビルドした成果物を Node.js 実行環境に配置し、`npm run start` で起動

詳細なデプロイ方法については、Next.js 公式ドキュメントの「Deployment」セクションを参照してください。

## ライセンス / 貢献

ライセンス形態やコントリビュート方法はプロジェクトポリシーに従います。  
必要に応じて、このセクションにライセンス表記や開発ルールを追記してください。

