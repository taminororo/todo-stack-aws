# 案A 画面完成までのロードマップ（部品の配置）

[plan-a.md](plan-a.md) は機能ごとの手順書です。このファイルは、[目標画面](screenshots/target-plan-a.png)のどこにどの部品（React コンポーネント）を置くか、その部品をどのステップで作るかをまとめたものです。

- ステップの番号は plan-a.md と同じです。各ステップの「やること」「テストケース」は plan-a.md を見てください。
- 部品名・ファイル名・props は目安です。変えたときはこのファイルの表も直しておくと、あとで迷いません。
- 目標画面の a〜e は、モックアップの青い丸の印です。

## 目次

1. [目標画面の部品分け](#目標画面の部品分け)
2. [部品の一覧（今 → 目標）](#部品の一覧今--目標)
3. [ステップごとの配置](#ステップごとの配置)
4. [完成チェック](#完成チェック)
5. [モックアップと plan-a.md で決まっていない点](#モックアップと-plan-amd-で決まっていない点)

## 目標画面の部品分け

【新規】は新しく作る部品、【変更】は今あるファイルを直す部品です。

```
App
└─ SidebarProvider
   ├─ AppSidebar【変更】 ..................... 左の列
   │  ├─ SidebarHeader
   │  │  └─ UserAvatar【変更】 ............... 「taro」
   │  ├─ NavViews【新規】 .................... Inbox / Today / Upcoming / Completed と件数
   │  └─ NavProjects【変更】 ................. 「Projects」の見出し、色の点、件数
   └─ SidebarInset
      ├─ AppHeader【変更】
      │  ├─ SidebarTrigger ................... 左上の開閉ボタン
      │  ├─ SearchInput【変更】 .............. 今の InputGroupSearch
      │  └─ ThemeToggle【新規】 .............. モックには無いが、ステップ1で右端に置く
      ├─ main
      │  ├─ PageHeader【新規】 ............... 「Today」と「Tuesday, Nov 24」
      │  └─ TodayView【新規】 ................ ビューごとに別の部品に差し替える
      │     ├─ TaskSection「Overdue 1」【新規】 ... a
      │     │  └─ TaskRow（期限切れの表示 + Move to today）
      │     ├─ TaskSection「Today 4」 ................ b
      │     │  └─ TaskRow × 4
      │     ├─ AddTaskInput【変更】 .................. c
      │     │  └─ ParsePreview【新規】 ... 「Tomorrow, Nov 25」「Personal」「High」「Enter で追加」
      │     └─ CompletedToday【新規】 ................ d
      ├─ TaskEditSheet【新規】 ............... ステップ7。行のタイトルを押すと右から開く
      └─ Toaster【新規】 ..................... ステップ7。削除の「元に戻す」
```

TaskRow の中は次のように分けます。

```
TaskRow【変更】
├─ 左側: チェックの丸 / タイトル / PriorityBadge【切り出し】 / ProjectBadge【切り出し】
└─ 右側: 状況に応じて次のどれかを出す
   ├─ DueLabel【新規】 ........ Today 以外のビュー: "Tomorrow" "Fri"。期限切れ: "Nov 22 · 2 days late"（赤）
   ├─ Move to today ボタン .... 期限切れのときだけ
   ├─ サブタスク数 "0/2" ....... サブタスクがあるとき（今の CollapsibleTrigger を小さくしたもの）
   └─ RepeatIndicator【新規】 .. 繰り返しのとき "⟳ Weekly"（ステップ9）
```

PriorityBadge と ProjectBadge は、追加欄の下の ParsePreview でも同じ見た目で使います（モックの「Personal」「High」）。TaskRow から別ファイルに切り出しておくと、同じ見た目を2か所に書かずに済みます。

## 部品の一覧（今 → 目標）

ファイルの場所は `apps/web/src/components/` からの相対パスです。

| 部品 | ファイル | 今 | 目標 | ステップ |
|---|---|---|---|---|
| AppSidebar | `app-sidebar.tsx` | UserAvatar が SidebarHeader の外にある | SidebarHeader の中に UserAvatar、その下に NavViews と NavProjects | 1, 4 |
| UserAvatar | `user-avatar.tsx` | `src="huiu"`、大きさ size-10 | `src` なし。モックは一回り小さい | 1 |
| NavViews | 新規 `nav-views.tsx` | TodoStatusButton を4つ並べ、件数は固定値 | `SidebarMenuButton`（`isActive`）と `SidebarMenuBadge`。並びは Inbox → Today → Upcoming → Completed | 4, 5 |
| NavProjects | `nav-projects.tsx` | 開閉式。データをファイル内に持つ。Fighting がある | 押すと絞り込むボタン + 件数。データは props で受け取る | 1, 2, 4 |
| AppHeader | `app-header.tsx` | 「Todos」の h1 + 検索欄 | SidebarTrigger + 検索欄 + ThemeToggle | 1 |
| SearchInput | `search.tsx` | 「12 results」が固定値 | `value` と `onChange` を props で受け取る。件数は入力があるときだけ | 4 |
| ThemeToggle | 新規 `theme-toggle.tsx` | 「(Press d to toggle dark mode)」の文字 | Sun / Moon のアイコンボタン | 1 |
| PageHeader | 新規 `page-header.tsx` | App.tsx に h1 と固定の日付 | `title` と `subtitle` を受け取る。画面で唯一の h1 | 1, 2 |
| ビューの部品 | 新規 `views/` | App.tsx で `tasks.map` | TodayView / UpcomingView / TaskListView | 4, 5, 6 |
| TaskSection | 新規 `task-section.tsx` | 「Tasks」の h2 | 見出し・件数・色（通常 / 赤）と、子要素の行 | 4, 5 |
| TaskRow | `task-row.tsx` | 優先度・プロジェクト名・期限の文字列を別々に受け取る。右に「Add subtask」と期限の列 | `task` と `project` を受け取る。右側の表示を切り替えられる | 1, 2, 5, 9 |
| PriorityBadge / ProjectBadge | 新規 `task-badges.tsx` | TaskRow の中に直書き。プロジェクトは灰色 | ProjectBadge はプロジェクトの色の点つき | 2 |
| DueLabel | 新規 `due-label.tsx` | カレンダーアイコン + "Today" 固定 | 期限の表示文言を出す。期限切れは赤 | 5 |
| SubtaskList | `subtask-list.tsx` | 動いている | 見た目はほぼそのまま。連動の処理は `lib` 側に置く | 6 |
| AddTaskInput | `add-task-input.tsx` | 破線の枠。タイトルだけ受け取る | 実線の枠。ビューに合わせた初期値。下に ParsePreview | 4, 8 |
| ParsePreview | 新規 `parse-preview.tsx` | なし | 読み取った期限・プロジェクト・優先度と「Enter で追加」 | 8 |
| CompletedToday | 新規 `completed-today.tsx` | 完了タスクが一覧に混ざっている | 折りたたみ。見出しの右に件数 | 6 |
| TaskEditSheet | 新規 `task-edit-sheet.tsx` | なし | 右から開く編集シート | 7 |
| Toaster | 新規（または sonner を追加） | なし | 削除の「元に戻す」通知 | 7 |

## ステップごとの配置

各ステップの終わりに `bash scripts/screenshot.sh stepN` で撮り、目標画面の同じ場所と見比べます。

### ステップ1 画面の枠を整える

目標画面に近づく場所: ヘッダー、ページの見出し、サイドバーの上部

置く・変える部品:

- AppHeader: 左から `SidebarTrigger` → 検索欄 → 右端に ThemeToggle（`ml-auto` で右に寄せる）。「Todos」を消す。
- PageHeader を作り、App.tsx の h1 と日付をここに移す。「Tasks」の h2 は消す。
- App.tsx の入れ子を `SidebarInset > AppHeader + main` にする。今は AppHeader が `main` の中にあるので、ヘッダーを `main`（ページの本文）の外に出す。
- AppSidebar: UserAvatar を `SidebarHeader` の中に移し、`src` を外す。
- TaskRow: サブタスクのない行の「Add subtask」を、行にマウスを乗せたときだけ出す（`group` と `opacity-0 group-hover:opacity-100`）。キーボードで届くように `focus-visible:opacity-100` も付ける。目標画面ではサブタスクのない行の右側は空になっている。

スマホ幅（390px）の注意:

- 今は行が画面からはみ出す（矛盾13）。TaskRow の左側に `min-w-0` と `flex-wrap` を付け、バッジが入りきらないときは次の行に回す。タイトルが長いときは `truncate` で省略する。

### ステップ2 部品の props をデータの型に合わせる

目標画面に近づく場所: 行のプロジェクトバッジの色、見出しの日付

置く・変える部品:

- TaskRow の props を、項目ごとの値（`title`、`priority`、`project`、`due`、`done`）から `task: Task` と `project: Project | undefined` に変える。型の項目が増えるたびに props を足さずに済むため。
- PriorityBadge と ProjectBadge を `task-badges.tsx` に切り出す。PriorityBadge は保存する値（`"high"`）を受け取り、表示する文字（`"High"`）と色に変える。ProjectBadge は色の点 + 名前。
- NavProjects のデータを外し、App.tsx から `projects` を props で渡す。
- PageHeader の `subtitle` に今日の日付（`Tuesday, Nov 24` の形）を渡す。

### ステップ3 localStorage に保存する

画面の部品は変わりません。

### ステップ4 ビューを切り替える

目標画面に近づく場所: サイドバー全体（e の件数）、Upcoming の日付見出し

置く・変える部品:

- NavViews を作り、TodoStatusButton の4つと置き換える。並びは目標画面どおり Inbox → Today → Upcoming → Completed。受け取る props は「今のビュー」「件数」「選んだときの関数」。Completed には件数を出さない。
- NavProjects から Collapsible と ChevronDown を外し、`SidebarMenuButton` を押すとそのプロジェクトのビューになるようにする。件数は `SidebarMenuBadge`。
- `main` の中身をビューで切り替える。

  | ビュー | 出す部品 |
  |---|---|
  | Today | TodayView（このステップでは TaskSection 1つだけでよい） |
  | Upcoming | UpcomingView（日付ごとに TaskSection を並べる） |
  | Inbox / Completed / プロジェクト / 検索結果 | TaskListView（見出しなしの一覧） |

- TaskSection を作る。Upcoming の日付見出し（「Tomorrow」「Fri, Nov 27」など）と、ステップ5の Overdue / Today の見出しで同じ部品を使う。
- 検索欄の入力値を App.tsx の state に移し、AppHeader → SearchInput に props で渡す。
- AddTaskInput に、ビューに合わせた初期値（期限・プロジェクト）を props で渡す。Completed ビューでは出さない。

データの流れ:

- 件数やビューごとのタスク一覧は、App.tsx で `lib` の関数を呼んで計算し、部品には結果だけを渡す。部品の中で計算すると、同じ計算がサイドバーと本文の2か所に散らばるため。

### ステップ5 Today 画面を2つのセクションに分ける

目標画面に近づく場所: a（Overdue）、b（並び順と期限の列なし）、e（件数の赤）

置く・変える部品:

- TodayView の中を、上から TaskSection「Overdue」（赤）→ TaskSection「Today」にする。期限切れが0件のときは Overdue のセクションごと出さない。
- TaskRow に、右側の期限の出し方を選ぶ props を足す（例: `dueDisplay: "hidden" | "relative" | "overdue"`）。

  | 値 | 使う場所 | 右側に出すもの |
  |---|---|---|
  | `"hidden"` | Today のセクション | 期限を出さない |
  | `"overdue"` | Overdue のセクション | 赤の DueLabel（`Nov 22 · 2 days late`）と「Move to today」ボタン |
  | `"relative"` | Today 以外のビュー | DueLabel（`Tomorrow`、`Fri` など） |

- 「Move to today」を押したときの関数（`onMoveToToday`）を TaskRow の props に足す。
- 今の右側にあるカレンダーアイコン付きの期限の列（`w-20` の div）は DueLabel に置き換える。
- NavViews: 期限切れが1件以上あるとき、Today の件数を赤にする（e）。

### ステップ6 完了タスクを下に折りたたむ

目標画面に近づく場所: d（Completed today）

置く・変える部品:

- CompletedToday を作り、TodayView の一番下（AddTaskInput の下）に置く。見出しの行は「› Completed today」と右端の件数で、押すと開く。中身は TaskRow の一覧。
- 折りたたみは `@workspace/ui/components/collapsible` を使う。開閉の状態は CompletedToday の中の state でよい（他の部品は開閉を知らなくてよいため）。
- サブタスクのチップ（`0/2`）を目標画面に合わせて小さくし、ChevronDown を外す。
- 親とサブタスクの連動は `lib/tasks.ts` の関数で行い、SubtaskList は変えない。

### ステップ7 編集シートと削除の通知

目標画面には出てこない部品ですが、目標画面の行から開きます。

置く・変える部品:

- TaskEditSheet は App.tsx に1つだけ置き、「編集中のタスクの id」を state に持つ。行ごとに置くと、タスクの数だけシートの部品ができてしまうため。
- TaskRow のタイトルを `button` にし、押したら `onOpen` を呼ぶ。
- Toaster（通知を出す場所）も App.tsx に1つだけ置く。
- 編集シートでサブタスクを足せるようになったら、ステップ1でマウスを乗せたときだけ出すようにした「Add subtask」を残すか消すかを決める。

### ステップ8 入力文の読み取り

目標画面に近づく場所: c（追加欄）

置く・変える部品:

- AddTaskInput の枠を破線（`border-dashed`）から実線に変える。
- 入力が空でないとき、入力欄の下に ParsePreview を出す。中身は左から「期限のチップ（カレンダーアイコン + `Tomorrow, Nov 25`）」→ ProjectBadge → PriorityBadge → 「Enter で追加」。ステップ2で切り出したバッジをそのまま使う。
- AddTaskInput の `onAdd` が受け取る値を、タイトルの文字列から「読み取った結果（タイトル・期限・プロジェクト・優先度）」に変える。

入力欄の中の色付け（目標画面の青い `tomorrow`、赤い `!high`）について:

- `<input>` は中の文字の一部だけに色を付けられない。やるなら、色付きの文字を描いた div の上に、文字を透明にした input を重ねる。2つの文字の位置を1文字もずらさずにそろえる必要があり、手間が大きい。
- ParsePreview だけでも「追加する前に確認できる」は満たせるので、色付けは最後に余裕があればやる、で十分です。

### ステップ9 繰り返し

目標画面に近づく場所: 行の右端の「⟳ Weekly」

置く・変える部品:

- RepeatIndicator を作り、TaskRow の右側に置く（lucide-react の `Repeat` アイコン + `Daily` / `Weekly`）。
- TaskEditSheet に繰り返しの `<select>` を足す。
- ParsePreview に繰り返しのチップを足す（`every week` と入力したとき）。

## 完成チェック

目標画面の各部分が、どのステップでできるかの表です。終わったら左の列に印を付けてください。

| 済 | 目標画面の部分 | ステップ |
|---|---|---|
| [ ] | 左上のサイドバー開閉ボタン、検索欄（件数の固定値なし） | 1 |
| [ ] | 「Todos」「Tasks」「(Press d …)」が消えている | 1 |
| [ ] | 見出しの日付が今日 | 2 |
| [ ] | 行のプロジェクトバッジに色の点 | 2 |
| [ ] | サイドバーが Inbox / Today / Upcoming / Completed の順で、押すと切り替わる | 4 |
| [ ] | サイドバーの件数が実際のタスク数（e） | 4 |
| [ ] | Projects に件数が出て、押すと絞り込む | 4 |
| [ ] | Overdue のセクション（赤）、「2 days late」、「Move to today」（a） | 5 |
| [ ] | Today のセクションの行に期限の列がなく、優先度の高い順（b） | 5 |
| [ ] | 期限切れがあると Today の件数が赤（e） | 5 |
| [ ] | 下に「Completed today」の折りたたみ（d） | 6 |
| [ ] | サブタスクのチップが小さい `0/2` の形 | 6 |
| [ ] | 行を押すと編集シートが開く | 7 |
| [ ] | 追加欄の下に読み取り結果のプレビュー（c） | 8 |
| [ ] | 行の右端に「⟳ Weekly」 | 9 |
| [ ] | スマホ幅（390px）で行がはみ出さない | 1（以降も毎回確認） |

## モックアップと plan-a.md で決まっていない点

実装しながら決めて、決めたらこの表を直してください。括弧内はおすすめと理由です。

1. Overdue の行に優先度のバッジを出すか。モックの「Submit expense report」には出ていない。（出す。他の行と見た目がそろい、Overdue の中も優先度の高い順に並べるため）
2. 検索したとき、今のビューの中だけを探すか、全部のタスクを探すか。（全部の未完了タスクを探し、TaskListView で期限つきの一覧にする。plan-a.md のステップ5で検索結果を「Today 以外のビュー」として扱っているため）
3. ThemeToggle の置き場所。モックにはない。（ヘッダーの右端。サイドバーを閉じても押せるため）
4. 見出しの日付やプレビューの日付（`Tuesday, Nov 24`、`Tomorrow, Nov 25`）はモックの値。実際は今日の日付から作る。
