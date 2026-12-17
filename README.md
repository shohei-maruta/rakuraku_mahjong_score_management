# らくらく麻雀点数管理

手積み麻雀の点数を、参加者全員のスマホでリアルタイムに共有する Web アプリです。

- 卓を作って 6 文字の卓コードを伝えるだけで参加できる
- ロン・ツモは翻と符から点数を自動計算（本場・供託も自動）
- 流局のテンパイ料、リーチ棒、親の移動、本場を自動で処理
- 記録の取り消し、点数の手動調整、ウマ・オカ込みの精算と通算成績

構成：静的 HTML（GitHub Pages で公開）＋ Firebase Firestore（リアルタイム共有）＋ Firebase 匿名ログイン。どれも無料枠で使えます。

## ファイル

| ファイル | 内容 |
|---|---|
| `index.html` | アプリ本体（画面と点数計算） |
| `db.js` | Firebase への接続部分 |
| `firebase-config.js` | Firebase の設定値（自分の値に書き換える） |
| `firestore.rules` | Firestore のセキュリティルール |

## セットアップ

### 1. Firebase プロジェクトを作る

1. [Firebase コンソール](https://console.firebase.google.com/) で「プロジェクトを追加」。Google アナリティクスは不要です。料金プランは無料の Spark のままで使えます。
2. **Firestore Database** →「データベースを作成」。ロケーションは `asia-northeast1`（東京）がおすすめです。本番環境モードで作成します。
3. **Authentication** →「始める」→「ログイン方法」で **匿名** を有効にします。
4. **プロジェクトの設定** →「マイアプリ」→ ウェブアプリ（`</>`）を追加します。表示された `firebaseConfig` の値を `firebase-config.js` に貼り付けます。

### 2. セキュリティルールを設定する

Firestore Database →「ルール」タブに、`firestore.rules` の中身を貼り付けて「公開」します。

### 3. GitHub Pages で公開する

1. このリポジトリを **public** にします（無料プランで Pages を使うため）。
2. Settings → Pages →「Build and deployment」で Source を **Deploy from a branch**、Branch を **main / (root)** にして保存します。
3. 数分で `https://shohei-maruta.github.io/rakuraku_mahjong_score_management/` が公開されます。
4. Firebase の Authentication →「設定」→「承認済みドメイン」に `shohei-maruta.github.io` を追加します。

### 4. 更新するとき

ファイルを修正して `main` に push すると、数分で公開ページに反映されます。

## 使い方

1. 1 人が「新しい卓を作る」で名前・持ち点・返し・ウマを設定します。
2. 表示された卓コードをほかの人に伝えます。ページの URL（`#t-xxxxxx` 付き）を送れば、そのまま同じ卓に入れます。
3. 各自「あなたの席」で自分を選ぶと、自分が画面の下に来て、点差が表示されます。
4. 和了・流局のたびに、下のボタン（ロン／ツモ／流局／リーチ）で記録します。
5. 南四局が終わったら「精算する」→「次の半荘へ」で、通算成績が貯まります。

## 注意

- 卓のデータは「卓コードを知っている人なら誰でも読み書きできる」設定です。身内で遊ぶ前提の作りです。
- 4 人打ち専用です。ダブロンや途中流局は「その他」の手動調整や局の修正で記録してください。
- Firebase の無料枠（Spark プラン）の上限は Firebase の料金ページで確認してください。数人で遊ぶ程度なら十分に収まります。
