# AWS デプロイを先に進めるための組み直し計画

目的は AWS の勉強です。画面をモックアップ（[目標画面](screenshots/target-plan-a.png)）に近づけることは、デプロイのあとに回します。
[plan-a.md](plan-a.md)（機能ごとの手順書）と [roadmap-plan-a.md](roadmap-plan-a.md)（部品の配置）の内容は変えません。この文書は、そのステップを進める順番だけを組み直したものです。

## 結論

- いまのアプリは、すでにビルドできます（`pnpm -F web build` が成功し、`apps/web/dist/` に静的ファイルができる）。デプロイに必要なフロントエンドの作業は、ゼロです。
- バックエンドは無く、データはブラウザの localStorage に置く設計なので、AWS 側は静的ファイルを置く場所（S3）と配信（CloudFront）だけで足ります。
- おすすめは「いまのビルドを、先に1回デプロイする」ことです。そのあとで画面の作業を進め、変更するたびに自動でデプロイされる形にします。デプロイの流れ（CI/CD）の勉強にもなるためです。

## あなたのアカウントの種類（調査結果）

あなたのアカウントは、AWS の新しいサインアップ方式（Sign up for AWS (new)）で作られたもので、AWS の資料では「プロジェクト」と呼ばれているものと思われます。従来のアカウントとの違いのうち、このデプロイに関係するものは次のとおりです。

| 点 | 内容 | このデプロイへの影響 |
|---|---|---|
| リージョンが決められている | 連絡先の住所の国で自動的に決まる。日本ならシドニー（`ap-southeast-2`）。ほかに使えるのは `us-east-1` と `us-west-2` だけ | 東京リージョン（`ap-northeast-1`）は使えない。S3 はシドニーに作る |
| 使えるサービスが限られる | S3、CloudFront、IAM、STS、ACM、Route 53、CloudFormation、CodeBuild、Budgets などは使える。IAM Identity Center と Organizations は使えない | このアプリに必要なものは、すべて使える。`aws configure sso`（Identity Center 経由）は使えない |
| CloudFront の機能に制限がある | Lambda@Edge は使えない。CloudFront と AWS WAF の組み合わせも使えない | このアプリでは使わない |
| 複数リージョンにまたがる機能が使えない | 1つのリージョンの中で完結する構成にする | 独自ドメインの証明書（ACM）は `us-east-1` に作る必要があるが、`us-east-1` は使える |
| IAM のロールは作れる | 禁止されているのは、`role/managed/` というパスの下のロールだけ | 段階4の IAM ロールは、パスを付けずに作れば問題ないはず |
| 無料プランには期限がある | 無料プラン（Free plan）は、6か月が過ぎるか、クレジットを使い切ると、アカウントが自動で閉じる。データは 90 日間残り、その間に有料プラン（Paid plan）へ上げれば維持できる | 自分がどちらのプランかを、段階1で確認する |

調べたことと、調べていないことを分けます。

- 確認した: 上の表の内容は、AWS の公式資料に書かれている（末尾の出典を参照）。
- 確認できていない: GitHub Actions 用の OIDC プロバイダ（段階4）を作れるか。公式の制限（SCP）には、これを禁止する記述は見つからなかったが、実際に作ってみないと断定できない。段階4の最初に試す。
- 確認できていない: 手元の AWS CLI で、どの認証方法が使えるか。Identity Center は使えないので、IAM ユーザーのアクセスキーか、コンソールのサインイン情報を使う方法になる。段階1で試す。

## 用語

- プロジェクト: AWS の新しいサインアップ方式で作られるアカウントを、AWS の資料はこう呼ぶ。リージョンやサービスが、あらかじめ決められている。

- S3: ファイルを置く AWS の倉庫（ストレージ）。ここに `dist/` の中身を置く。
- CloudFront: 世界中のサーバーからファイルを配信する仕組み（CDN）。HTTPS で見せるために使う。
- OAC（Origin Access Control）: S3 のファイルを、CloudFront 経由でしか読めないようにする設定。
- IAM: AWS の権限管理。誰が何を操作できるかを決める。
- OIDC: GitHub Actions が、パスワードを持たずに AWS の一時的な権限を借りる仕組み。
- CI/CD: コードを push するたびに、自動でテスト・ビルド・デプロイまで流すこと。

## 組み直した順番

| 段階 | やること | 目安 | 状態 |
|---|---|---|---|
| 0 | いまの変更をコミットする（Task 型への切り替え） | 数分 | 未 |
| 1 | AWS の準備（アカウントの安全設定、AWS CLI、予算アラート） | 半日 | 未 |
| 2 | 手動で初回デプロイ（S3 + CloudFront） | 半日〜1日 | 未 |
| 3 | 画面の最小の作業（サイドバーの切り替えと件数、localStorage） | 1〜2日 | 未 |
| 4 | 自動デプロイ（GitHub Actions + OIDC） | 半日〜1日 | 未 |
| 5 | 残りの画面の作業（ステップ5〜9）を、自動デプロイに乗せて進める | 随時 | 未 |
| 6 | 発展（独自ドメイン、IaC、バックエンド化など。やりたいものを選ぶ） | 任意 | 未 |

段階2を、段階3より先にする理由は、AWS の学習が目的だからです。画面が未完成でも、デプロイの練習はできます。画面の変更は、あとから何度でも再デプロイできます。

## 段階ごとの詳細

### 段階0 いまの変更をコミットする

`App.tsx`、`app-sidebar.tsx`、`nav-projects.tsx`、`task-row.tsx` の変更が未コミットです。デプロイの元にする状態を、はっきりさせておくためです。

```
refactor: switch App to the new Task type and sample data
```

### 段階1 AWS の準備

個人用の AWS アカウント（プロジェクト）がすでにあるので、アカウントの作成は不要です。やるのは、次の順番の確認と準備です。

1. **自分の権限を確認する（最初にやる）。** 次の3つを、AWS のコンソール（ブラウザ）で試します。ここで拒否されたら、段階2・4のどこが進められないかが分かります。
   - S3 でバケットを作れる
   - CloudFront でディストリビューションを作れる
   - IAM でロールを作れる（段階4で使う）

   どれかが拒否されたら、そこで止めて、手順を相談してください。

   先に、AWS Settings（https://settings.aws.com）の Project で、**自分のリージョン**（シドニー `ap-southeast-2` のはず）と、**プラン**（Free plan か Paid plan か）を確認してください。
2. **ルートユーザーを日常で使わない。** ルートユーザーに MFA（多要素認証）が付いているかを確認し、付いていなければ設定する。普段の作業は、管理者権限を持つ IAM ユーザーで行う（IAM Identity Center は、この種類のアカウントでは使えない）。
3. **予算アラートを、デプロイの前に作る**（Billing の Budgets。たとえば月 5 ドルを超えそうなら通知）。理由は、設定ミスで課金が増えたときに、早く気づくためです。すでに作ってあるなら、金額と通知先のメールだけ確認する。
4. **AWS CLI を入れる。** この環境（ターミナル）には、まだ入っていません。入れたあと、認証する。
   - IAM ユーザーなら `aws configure`
   - `aws configure sso` は使わない（IAM Identity Center が使えないため）

   アクセスキーを使う場合は、キーをリポジトリや `.env` に書かないこと（リポジトリにコミットすると流出します）。
5. **リージョンを確認する。** このアカウントは、決められたリージョン（シドニー `ap-southeast-2` のはず）にしか、S3 を作れません。CloudFront はグローバルです。AWS CLI の既定のリージョンも、これに合わせてください。

確認:

```sh
aws sts get-caller-identity
```

自分のアカウント ID が表示されれば成功です。表示されたアカウント ID が、デプロイしたい個人用のものであることも見比べてください。複数のアカウントを持っていると、別のアカウントに作ってしまう間違いが起きやすいためです。

### 段階2 手動で初回デプロイ

1. S3 バケットを、自分のリージョン（シドニー）に作る。パブリックアクセスはすべてブロックのままにする（CloudFront だけが読めるようにするため）。
2. `pnpm -F web build` で `apps/web/dist/` を作る。
3. `aws s3 sync apps/web/dist s3://バケット名 --delete` でアップロードする。
4. CloudFront ディストリビューションを作る。
   - オリジンは、上の S3 バケット。アクセスは OAC で制限する。
   - デフォルトのルートオブジェクトは `index.html`。
   - ビューアのプロトコルは「HTTP を HTTPS にリダイレクト」。
5. S3 のバケットポリシーに、CloudFront からの読み取りだけを許可する。CloudFront のコンソールが、この文面を提示してくれる。
6. `https://xxxx.cloudfront.net` を開いて、画面が出ることを確認する。

注意点:

- このアプリは画面遷移（ルーター）が無い1枚の画面なので、「存在しない URL を `index.html` に戻す設定」は不要です。将来ルーターを入れたら必要になります。
- Vite の `base` は、独自ドメインのルートに置くなら初期値のままで構いません。
- `dist/assets/` のファイル名にはハッシュが付いています。`index.html` だけを、更新のたびに配信し直す必要があります（CloudFront のキャッシュ削除 = Invalidation で行う）。

確認: CloudFront の URL でアプリが動く。S3 の URL に直接アクセスすると拒否される。

### 段階3 画面の最小の作業

plan-a.md のステップ4と3を、次の範囲に絞って進めます。サイドバーを動かすのが、このアプリの中心だからです。

ステップ4（絞る版）:

- `tasksForView` と `countForView` のテストを書き、`lib` の関数を作る（plan-a.md「どのビューに出るか」の7件）
- `view` の state、`NavViews`（Inbox / Today / Upcoming / Completed と件数）、`NavProjects` の絞り込みボタンと件数
- スマホ幅でビューを選ぶとサイドバーが閉じる

後回しにするもの: 検索の絞り込み、追加欄の初期値、Upcoming の日付ごとの見出し。

ステップ3: タスクとプロジェクトを localStorage に保存し、起動時に読み込む。リロードしても残る状態にしておくと、デプロイしたアプリを実際に使って確かめられます。

飛ばすもの: B-4（変更処理を `lib/tasks.ts` の純粋関数に移す）、ブランド型（`DateKey`）。どちらもデプロイには不要で、ステップ5以降の前にやれば間に合います。

確認: `pnpm typecheck`、`pnpm lint`、`pnpm -F web test`、`pnpm -F web build` がすべて通る。

### 段階4 自動デプロイ

1. GitHub Actions のワークフローを書く。`main` への push で、lint・型チェック・テスト・ビルドを順に実行し、`dist/` を S3 に同期して、CloudFront のキャッシュを削除する。
2. AWS 側に、GitHub から引き受けられる IAM ロールを作る（OIDC）。まず、IAM に GitHub の OIDC プロバイダを作れるかを試す（このアカウントの種類で作れるかは、未確認）。ロールは `role/managed/` のパスの下には作らない（禁止されている）。ロールの権限は、このバケットへの書き込みと、このディストリビューションのキャッシュ削除だけに絞る。理由は、アクセスキーを GitHub に保存せずに済み、漏れたときの被害も小さくなるためです。
3. `main` に小さな変更を push して、自動で反映されることを確認する。

注意: アクセスキー（`AWS_ACCESS_KEY_ID` など）を GitHub の Secrets に入れる方法でも動きますが、長期の鍵が残るので、OIDC を使うことをおすすめします。

確認: push するだけで、CloudFront の URL の画面が更新される。

### 段階5 残りの画面の作業

ステップ5〜9と、段階3で後回しにしたものを、plan-a.md の順に進めます。`main` に入れるたびに、自動でデプロイされます。

### 段階6 発展（選択式）

| 内容 | 学べること |
|---|---|
| 独自ドメイン（Route 53 と ACM の証明書） | DNS、証明書。CloudFront 用の証明書は `us-east-1` に作る |
| インフラをコードにする（AWS CDK か Terraform） | IaC。段階2の手作業を再現する |
| バックエンド化（API Gateway + Lambda + DynamoDB） | サーバーレス。localStorage の代わりに保存する。型は項目を足すだけで移れる形にしてある |
| 認証（Cognito） | ユーザーごとのデータ |
| ログと監視（CloudWatch） | 運用。CloudFront と AWS WAF の組み合わせは、このアカウントでは使えない |

## 決まったこと・決めておく点

決まったこと:

- 使うのは、個人用の AWS アカウント（プロジェクト）。業務用のアカウントは使わない。
- 段階2（手動デプロイ）は、段階3（画面の最小の作業）の前にやる。いまのビルドで動き、AWS の学習が目的のため。

決めておく点:

1. 段階4で GitHub Actions を使うか。（使う前提。リポジトリは GitHub にある。段階1の権限確認で IAM ロールを作れなかった場合は、ここを見直す）
2. AWS のリージョン。（決められたリージョン（シドニー `ap-southeast-2` のはず）を使う。選べない）

## 注意

- 画面に載るデータはブラウザ内だけにあります。秘密情報は入りませんが、`.env` に何か置くなら、ビルドに含まれて公開されることに注意してください。
- CloudFront と S3 は、この規模なら少額で済みます。ただし料金は設定やアクセス量で変わるので、段階1の予算アラートを先に作ってください。

## 出典

- [Choosing a plan - AWS Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html)（無料プランと有料プランの違い、6か月の期限）
- [Supported AWS services for Sign up for AWS (new)](https://docs.aws.amazon.com/accounts/latest/reference/supported-services-sign-up-new.md)（使えるサービス、使えないサービス）
- [AWS Regions for your projects](https://docs.aws.amazon.com/accounts/latest/reference/project-regions.html)（国ごとのリージョン、CloudFront の制限）
- [Managed policies for your organization](https://docs.aws.amazon.com/accounts/latest/reference/scps-and-rcps-for-projects.md)（制限の内容。IAM ロールは `role/managed/` のパスだけが禁止）
- [AWS Free Tier now offers $200 in credits and 6-month free plan](https://aws.amazon.com/about-aws/whats-new/2025/07/aws-free-tier-credits-month-free-plan/)（無料プランの発表）
