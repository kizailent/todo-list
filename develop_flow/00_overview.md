
# 00 TODOリスト開発概要

## 1. この工程の目的

Web App 02で作成するTODOリストの概要と、今後の開発工程を整理する。

この工程では、プロジェクト作成や機能実装は行わない。

---

## 2. アプリ概要

入力したTODOを一覧で管理できるWebアプリを作成する。

TODOに対して、次のCRUD操作を実装する。

| 操作 | 内容 |
|---|---|
| Create | TODOを追加する |
| Read | TODO一覧を表示する |
| Update | 完了状態やタイトルを変更する |
| Delete | TODOを削除する |

---

## 3. 技術構成

| 分類 | 使用技術 |
|---|---|
| フロントエンド | React |
| 言語 | TypeScript |
| 開発環境 | Vite |
| スタイル | CSS |
| データ保存 | localStorage |
| E2Eテスト | Playwright |
| CI/CD | GitHub Actions |
| 公開 | GitHub Pages |
| バックエンド | 使用しない |
| 外部API | 使用しない |

---

## 4. プロジェクト情報

### ローカルディレクトリ

```text
~/Document/webapp_tutorial/webapp-02-todo-list
```

### GitHubリポジトリ名

```text
todo-list
```

### GitHub SSH URL

```text
git@github.com:kizailent/todo-list.git
```

### 公開予定URL

```text
https://kizailent.github.io/todo-list/
```

### GitHub Pages用base

```text
/todo-list/
```

---

## 5. 必須機能

- TODOの追加
- TODO一覧の表示
- TODOの完了・未完了切り替え
- TODOの削除
- TODOタイトルの編集
- 空文字の登録防止
- 空白だけの登録防止
- 前後の空白除去
- 未完了件数の表示
- 全件表示
- 未完了のみ表示
- 完了済みのみ表示
- 完了済みTODOの一括削除
- localStorageへの保存
- ページ再読み込み後の復元
- 不正な保存データへの対応
- EnterキーによるTODO追加
- キーボード操作
- レスポンシブ対応
- アクセシビリティ対応
- PlaywrightによるE2Eテスト
- GitHub Actionsによる自動テスト
- GitHub Pagesへの自動デプロイ

---

## 6. 今回は実装しない機能

- ドラッグ＆ドロップ
- 複数ボード
- データベース保存
- ユーザー認証
- リアルタイム同期
- 期限
- 優先度
- カテゴリ
- 担当者
- 複雑な検索
- 複雑な並べ替え
- 複数選択
- 元に戻す機能
- データのインポート・エクスポート

---

## 7. TODOのデータ構造

TODOはオブジェクトの配列として管理する。

```typescript
type Todo = {
  id: string;
  title: string;
  completed: boolean;
};
```

### 各プロパティ

| プロパティ | 型 | 内容 |
|---|---|---|
| `id` | `string` | TODOを識別するID |
| `title` | `string` | TODOの内容 |
| `completed` | `boolean` | 完了状態 |

TODO配列の型は次のとおりである。

```typescript
Todo[]
```

IDの生成には、次を使用する予定である。

```typescript
crypto.randomUUID()
```

---

## 8. フィルターの型

表示するTODOの種類を、次のユニオン型で管理する。

```typescript
type TodoFilter = "all" | "active" | "completed";
```

| 値 | 表示内容 |
|---|---|
| `all` | すべてのTODO |
| `active` | 未完了のTODO |
| `completed` | 完了済みのTODO |

---

## 9. 主な状態

Reactでは、主に次の状態を管理する予定である。

| 状態 | 型 | 内容 |
|---|---|---|
| TODO一覧 | `Todo[]` | すべてのTODO |
| 新規入力値 | `string` | 追加フォームの入力値 |
| フィルター | `TodoFilter` | 現在の表示条件 |
| 編集対象ID | `string \| null` | 編集中のTODO |
| 編集入力値 | `string` | 編集中のタイトル |

次の値はTODO配列から計算し、原則として独立したstateにはしない。

- 未完了件数
- 完了済み件数
- フィルター後のTODO一覧
- 完了済みTODOが存在するか

---

## 10. localStorageの方針

localStorageには、TODO配列をJSON文字列として保存する。

### 保存する内容

```text
Todo[]
```

### 保存キー候補

```text
todo-list.todos.v1
```

### 保存タイミング

- TODO追加後
- 完了状態変更後
- タイトル編集後
- TODO削除後
- 完了済み一括削除後

### 読み込みタイミング

ページの初回表示時にlocalStorageを読み込み、ReactのTODO stateを初期化する。

### 不正データへの対応

次の場合でもアプリを停止させない。

- JSONとして解析できない
- 配列ではない
- 必要なプロパティがない
- プロパティの型が違う

不正なデータの場合は、空のTODO配列を使用する。

```typescript
[]
```

---

## 11. テスト方針

Playwrightテストは、機能の実装に合わせて段階的に追加する。

主なテスト対象は次のとおりである。

- 初期表示
- TODO追加
- Enterによる追加
- 空文字の登録防止
- 空白だけの登録防止
- 前後の空白除去
- 複数TODOの追加
- 完了・未完了切り替え
- TODO削除
- TODO編集
- フィルター切り替え
- 未完了件数
- 完了済み一括削除
- リロード後の復元
- localStorageからの復元
- 不正なlocalStorageデータ
- スマートフォン幅
- JavaScriptエラーの検出

---

## 12. レスポンシブ対応方針

次を確認する。

- 入力欄が画面からはみ出さない
- ボタンをタップしやすい
- 長いTODOタイトルでもレイアウトが崩れない
- 編集欄が横幅を超えない
- 操作ボタンが押しやすい
- フィルターボタンが折り返されても利用できる
- 横スクロールが発生しない
- スマートフォン相当のviewportでも操作できる

---

## 13. アクセシビリティ方針

次を意識する。

- TODO追加に`form`を使用する
- 入力欄に`label`を設定する
- 操作には`button`要素を使用する
- 完了状態にはチェックボックスを使用する
- キーボードだけでも主要操作を行える
- フォーカス表示を消さない
- 完了状態を色だけで表現しない
- 削除対象が分かる名前を付ける
- 入力エラーの内容が分かるようにする

---

## 14. 開発全体の流れ

```text
プロジェクトを作成する
↓
静的な画面構造を作成する
↓
基本スタイルを作成する
↓
Todo型を定義して一覧表示する
↓
TODO追加を実装する
↓
完了状態の切り替えを実装する
↓
TODO削除を実装する
↓
TODO編集を実装する
↓
コンポーネントを分割する
↓
基本CRUDのE2Eテストを作成する
↓
フィルターと未完了件数を実装する
↓
完了済み一括削除を実装する
↓
localStorageへの保存と復元を実装する
↓
不正な保存データへ対応する
↓
アクセシビリティとレスポンシブ表示を改善する
↓
GitHub ActionsとGitHub Pagesを設定する
↓
READMEと最終テストを完成させる
```

---

## 15. develop_flow一覧

```text
develop_flow/
├── README.md
├── 00_overview.md
├── 01_setup.md
├── 02_semantic_layout.md
├── 03_responsive_styles.md
├── 04_todo_model_and_read.md
├── 05_create_todo.md
├── 06_toggle_todo.md
├── 07_delete_todo.md
├── 08_edit_todo.md
├── 09_component_split.md
├── 10_playwright_core_crud.md
├── 11_filter_and_count.md
├── 12_clear_completed.md
├── 13_local_storage.md
├── 14_storage_error_handling.md
├── 15_accessibility_responsive.md
├── 16_ci_cd_deploy.md
└── 17_readme_final_review.md
```

---

## 16. 各工程の概要

### 01_setup.md

React＋TypeScript＋Viteのプロジェクトを作成する。

主な内容：

- Viteプロジェクト作成
- 開発サーバー起動
- 初期ファイル確認
- Git初期設定
- develop_flow作成

依存：

- 00_overview.md

---

### 02_semantic_layout.md

TODOリストの静的な画面構造を作成する。

主な内容：

- 見出し
- 入力フォーム
- TODO一覧領域
- フィルター領域
- フッター領域
- 意味のあるHTML要素

依存：

- 01_setup.md

---

### 03_responsive_styles.md

基本的なCSSとレスポンシブ表示を作成する。

主な内容：

- 全体レイアウト
- 入力フォーム
- TODO項目
- ボタン
- スマートフォン表示
- 長い文章への対応

依存：

- 02_semantic_layout.md

---

### 04_todo_model_and_read.md

Todo型を定義し、仮のTODO一覧を表示する。

主な内容：

- `Todo`型
- オブジェクト配列
- `map`
- Reactの`key`
- 一覧表示

依存：

- 02_semantic_layout.md

---

### 05_create_todo.md

入力フォームからTODOを追加する。

主な内容：

- `useState`
- controlled input
- form送信
- Enterによる追加
- `trim`
- 空文字の登録防止

依存：

- 04_todo_model_and_read.md

---

### 06_toggle_todo.md

TODOの完了・未完了を切り替える。

主な内容：

- チェックボックス
- `map`
- 特定要素の更新
- 配列を直接変更しない更新

依存：

- 05_create_todo.md

---

### 07_delete_todo.md

1件のTODOを削除する。

主な内容：

- `filter`
- IDによる対象特定
- 同じタイトルのTODOへの対応

依存：

- 06_toggle_todo.md

---

### 08_edit_todo.md

TODOタイトルを編集する。

主な内容：

- 編集対象ID
- 編集入力値
- 編集開始
- 編集確定
- 編集キャンセル
- 編集時の入力検証

依存：

- 07_delete_todo.md

---

### 09_component_split.md

動作しているTODOリストを役割ごとに分割する。

候補：

- `TodoForm`
- `TodoList`
- `TodoItem`
- `TodoFooter`

主な内容：

- props
- 親から子へのデータ渡し
- 親から子への関数渡し

依存：

- 08_edit_todo.md

---

### 10_playwright_core_crud.md

Playwrightを導入し、基本CRUDをテストする。

主な内容：

- Playwright設定
- 初期表示テスト
- TODO追加テスト
- 完了切り替えテスト
- 削除テスト
- 編集テスト
- JavaScriptエラー監視

依存：

- 09_component_split.md

---

### 11_filter_and_count.md

TODOの表示フィルターと未完了件数を実装する。

主な内容：

- `TodoFilter`
- `filter`
- 派生値
- 全件表示
- 未完了表示
- 完了済み表示
- 未完了件数

依存：

- 09_component_split.md
- 10_playwright_core_crud.md

---

### 12_clear_completed.md

完了済みTODOを一括削除する。

主な内容：

- 完了済みTODOの抽出
- 未完了TODOだけを残す
- ボタンの有効・無効

依存：

- 11_filter_and_count.md

---

### 13_local_storage.md

TODO配列をlocalStorageへ保存し、再読み込み時に復元する。

主な内容：

- localStorage
- `JSON.stringify`
- `JSON.parse`
- 初期読み込み
- state変更後の保存
- リロードテスト

依存：

- 12_clear_completed.md

---

### 14_storage_error_handling.md

不正なlocalStorageデータへ対応する。

主な内容：

- `try...catch`
- 配列かどうかの確認
- 各プロパティの型確認
- 保存失敗への対応
- 不正データのPlaywrightテスト

依存：

- 13_local_storage.md

---

### 15_accessibility_responsive.md

アクセシビリティ、キーボード操作、レスポンシブ表示を改善する。

主な内容：

- label
- button
- checkbox
- フォーカス
- エラーメッセージ
- Enter操作
- Escape操作
- スマートフォン幅
- 横スクロール確認

依存：

- すべての機能工程

---

### 16_ci_cd_deploy.md

GitHub Actionsによる自動テストとGitHub Pagesへのデプロイを設定する。

主な内容：

- PlaywrightのCI実行
- Vite本番ビルド
- GitHub Pages用base
- Artifactアップロード
- GitHub Pagesデプロイ

依存：

- 10〜15のテストと機能

---

### 17_readme_final_review.md

READMEを作成し、最終確認を行う。

主な内容：

- アプリ概要
- Demo URL
- Repository URL
- 主な機能
- 使用技術
- セットアップ方法
- テスト方法
- CI/CD
- localStorage設計
- 学んだこと
- 最終E2Eテスト

依存：

- すべての工程

---

## 17. 今回実装する内容

この工程では、次のみを整理する。

- アプリ概要
- 技術構成
- 必須機能
- データ構造
- localStorage方針
- テスト方針
- 開発全体の流れ
- develop_flow一覧

---

## 18. 今回実装しない内容

この工程では、次を行わない。

- Viteプロジェクト作成
- Reactプロジェクト作成
- GitHubリポジトリ作成
- npmパッケージのインストール
- HTML・JSX作成
- CSS作成
- TypeScript実装
- Playwright設定
- GitHub Actions設定
- GitHub Pages設定

---

## 19. 編集するファイル

```text
develop_flow/00_overview.md
```

---

## 20. Git操作

プロジェクトとGitリポジトリの準備後に実行する。

### 状態確認

```bash
git status
```

### 差分確認

```bash
git diff
```

### ステージング

```bash
git add develop_flow/00_overview.md
```

### ステージング後の確認

```bash
git diff --staged
```

### コミット

```bash
git commit -m "Add TODO app development overview"
```

### push

```bash
git push
```

---

## 21. 完了条件

- [ ] アプリ概要が記載されている
- [ ] 技術構成が記載されている
- [ ] 必須機能が整理されている
- [ ] 今回実装しない機能が整理されている
- [ ] TODOのデータ構造が記載されている
- [ ] localStorageの方針が記載されている
- [ ] テスト方針が記載されている
- [ ] 開発全体の流れが記載されている
- [ ] develop_flow一覧が記載されている
- [ ] 各工程の概要と依存関係が記載されている
- [ ] プロジェクト名が統一されている
- [ ] 実装コードをまだ作成していない

---

## 22. 次の工程

次は次のファイルを作成する。

```text
develop_flow/01_setup.md
```

次の工程では、React＋TypeScript＋Viteのプロジェクトを作成する。

