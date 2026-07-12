# 02 意味のあるHTML構造を作成する

## 1. この工程の目的

TODOリストの静的な画面構造を作成する。

この工程では、Reactの機能やTODOデータの処理はまだ実装しない。

主に次のHTML要素を使用する。

- `main`
- `section`
- `header`
- `footer`
- `form`
- `label`
- `input`
- `button`
- `ul`
- `li`
- `fieldset`
- `legend`

見た目ではなく、各要素の意味と役割を意識して画面を構成する。

---

## 2. 現在の状態

React＋TypeScript＋Viteのプロジェクトが作成され、Viteの初期画面が表示されている。

現在の`src/App.tsx`には、Viteのロゴ、カウンター、説明文などが含まれている。

この工程では、Viteの初期画面をTODOリストの静的な画面へ置き換える。

---

## 3. 今回実装する内容

- ページタイトルの変更
- HTMLの言語設定
- アプリ全体の`main`
- TODOリスト全体の領域
- アプリの見出し
- TODO追加フォーム
- TODO入力欄
- TODO追加ボタン
- TODO一覧の見出し
- 未完了件数の表示領域
- 仮のTODO一覧
- 完了チェックボックス
- 編集ボタン
- 削除ボタン
- フィルター領域
- 完了済み一括削除ボタン
- TODOがない場合の表示領域

---

## 4. 今回実装しない内容

- CSSによる本格的なデザイン
- レスポンシブ対応
- Reactのstate
- `Todo`型
- TODO配列
- TODOの追加
- TODOの削除
- TODOの編集
- 完了状態の管理
- フィルター処理
- 未完了件数の計算
- localStorage
- Playwrightテスト

今回表示するTODOや件数は、画面構造を確認するための仮の内容である。

---

## 5. 編集するファイル

```text
index.html
src/App.tsx
```

この工程では、次のファイルは原則として変更しない。

```text
src/App.css
src/index.css
src/main.tsx
```

初期テンプレートのCSSが一時的に残るため、見た目がTODOリストに適していなくても問題ない。

CSSは次の工程で整理する。

---

## 6. 完成予定の画面構造

大まかな構造は次のとおりである。

```text
main
└── TODOアプリ全体
    ├── header
    │   ├── アプリ名
    │   └── 説明文
    │
    ├── TODO追加フォーム
    │   ├── label
    │   ├── input
    │   └── 追加button
    │
    ├── TODO一覧section
    │   ├── 見出し
    │   ├── 未完了件数
    │   └── ul
    │       ├── TODO 1
    │       │   ├── checkbox
    │       │   ├── タイトル
    │       │   ├── 編集button
    │       │   └── 削除button
    │       └── TODO 2
    │
    └── footer
        ├── 表示フィルター
        │   ├── すべて
        │   ├── 未完了
        │   └── 完了済み
        └── 完了済みを削除
```

---

## 7. `index.html`を編集する

`index.html`を開く。

Viteの初期内容を、次の内容へ置き換える。

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />
    <meta
      name="description"
      content="TODOを追加・編集・管理するシンプルなWebアプリです。"
    />
    <title>TODO List</title>
  </head>

  <body>
    <div id="root"></div>

    <script
      type="module"
      src="/src/main.tsx"
    ></script>
  </body>
</html>
```

---

## 8. `index.html`の意味

### `<!doctype html>`

このファイルがHTML5で書かれていることをブラウザへ伝える。

---

### `<html lang="ja">`

ページの主な言語が日本語であることを表す。

```html
<html lang="ja">
```

ブラウザやスクリーンリーダーなどが、ページの言語を判断するために使用する。

---

### `<meta charset="UTF-8" />`

文字コードとしてUTF-8を使用する。

日本語や記号などを正しく表示するために必要である。

---

### viewport

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0"
/>
```

スマートフォンなどで、画面幅に合わせてページを表示するための設定である。

これがない場合、スマートフォンでページが縮小表示されることがある。

---

### description

```html
<meta
  name="description"
  content="TODOを追加・編集・管理するシンプルなWebアプリです。"
/>
```

ページの内容を短く説明する。

検索結果やリンクのプレビューなどに使用される場合がある。

---

### title

```html
<title>TODO List</title>
```

ブラウザのタブに表示されるページ名である。

---

### root

```html
<div id="root"></div>
```

Reactアプリを表示する場所である。

`src/main.tsx`が、この要素を取得してReactの画面を表示する。

---

### script

```html
<script
  type="module"
  src="/src/main.tsx"
></script>
```

Reactアプリの開始地点である`src/main.tsx`を読み込む。

---

## 9. `src/App.tsx`を編集する

`src/App.tsx`を開く。

Viteの初期コードを削除し、次の内容へ置き換える。

```tsx
import "./App.css";

function App() {
  return (
    <main className="app">
      <section
        className="todo-app"
        aria-labelledby="app-title"
      >
        <header className="todo-app__header">
          <h1 id="app-title">TODO List</h1>

          <p>やることを追加して管理します。</p>
        </header>

        <form className="todo-form">
          <div className="todo-form__field">
            <label htmlFor="todo-title">
              新しいTODO
            </label>

            <input
              id="todo-title"
              name="todo-title"
              type="text"
              placeholder="例：レポートを書く"
              autoComplete="off"
            />
          </div>

          <button type="button">
            追加
          </button>
        </form>

        <section
          className="todo-list-section"
          aria-labelledby="todo-list-title"
        >
          <div className="todo-list-section__header">
            <h2 id="todo-list-title">
              TODO一覧
            </h2>

            <p>
              未完了
              <strong>2件</strong>
            </p>
          </div>

          <ul className="todo-list">
            <li className="todo-item">
              <div className="todo-item__content">
                <input
                  id="todo-1"
                  type="checkbox"
                />

                <label htmlFor="todo-1">
                  Reactの基本を学ぶ
                </label>
              </div>

              <div className="todo-item__actions">
                <button type="button">
                  編集
                </button>

                <button
                  type="button"
                  aria-label="Reactの基本を学ぶを削除"
                >
                  削除
                </button>
              </div>
            </li>

            <li className="todo-item">
              <div className="todo-item__content">
                <input
                  id="todo-2"
                  type="checkbox"
                  defaultChecked
                />

                <label htmlFor="todo-2">
                  静的な画面構造を作る
                </label>
              </div>

              <div className="todo-item__actions">
                <button type="button">
                  編集
                </button>

                <button
                  type="button"
                  aria-label="静的な画面構造を作るを削除"
                >
                  削除
                </button>
              </div>
            </li>
          </ul>

          <p
            className="todo-list__empty"
            hidden
          >
            TODOはまだありません。
          </p>
        </section>

        <footer className="todo-footer">
          <fieldset className="todo-filters">
            <legend>表示するTODO</legend>

            <div className="todo-filters__buttons">
              <button
                type="button"
                aria-pressed="true"
              >
                すべて
              </button>

              <button
                type="button"
                aria-pressed="false"
              >
                未完了
              </button>

              <button
                type="button"
                aria-pressed="false"
              >
                完了済み
              </button>
            </div>
          </fieldset>

          <button type="button">
            完了済みを削除
          </button>
        </footer>
      </section>
    </main>
  );
}

export default App;
```

---

## 10. `App`関数の役割

```tsx
function App() {
```

`App`は、TODOリスト全体を表すReactコンポーネントである。

Reactコンポーネントは、画面に表示するJSXを戻り値として返す。

```tsx
return (
  // JSX
);
```

現時点では、状態やイベント処理を持たない静的なコンポーネントである。

---

## 11. JSXとは

JSXは、JavaScriptまたはTypeScriptの中で、HTMLに近い形式で画面構造を書くための記法である。

例：

```tsx
<h1>TODO List</h1>
```

見た目はHTMLに近いが、実際にはTypeScript内に書かれている。

そのため、一部の属性名がHTMLとは異なる。

---

## 12. `className`

通常のHTMLでは、CSSクラスを次のように指定する。

```html
<div class="todo-item">
```

JSXでは、`class`ではなく`className`を使用する。

```tsx
<div className="todo-item">
```

今回CSSはまだ実装しないが、次の工程で使用するクラス名を先に設定する。

---

## 13. `htmlFor`

通常のHTMLでは、`label`と`input`を関連付けるために`for`を使用する。

```html
<label for="todo-title">
```

JSXでは、`for`ではなく`htmlFor`を使用する。

```tsx
<label htmlFor="todo-title">
```

対応するinput側には、同じ値の`id`を設定する。

```tsx
<input id="todo-title" />
```

これにより、ラベルをクリックしたときにinputへフォーカスが移動する。

---

## 14. `main`

```tsx
<main className="app">
```

ページの中心となる主要な内容を表す。

通常、1ページに1つの`main`を使用する。

---

## 15. TODOアプリ全体の`section`

```tsx
<section
  className="todo-app"
  aria-labelledby="app-title"
>
```

TODOアプリ全体を、1つのまとまりとして表す。

`section`には、その領域を説明する見出しを含める。

今回の見出しは次である。

```tsx
<h1 id="app-title">TODO List</h1>
```

`aria-labelledby`によって、この見出しがsectionの名前であることを明確にしている。

---

## 16. `header`

```tsx
<header className="todo-app__header">
```

TODOアプリの冒頭部分を表す。

この中には次を配置する。

- アプリ名
- アプリの簡単な説明

```tsx
<h1 id="app-title">TODO List</h1>
<p>やることを追加して管理します。</p>
```

---

## 17. 見出しの順番

この画面では、次の見出しを使用する。

```text
h1：TODO List
└── h2：TODO一覧
```

`h1`はページ全体の主題を表す。

`h2`は、ページ内の主要な区分を表す。

見た目の文字サイズを理由に見出しレベルを選ばず、文章構造に合わせて選ぶ。

---

## 18. TODO追加フォーム

```tsx
<form className="todo-form">
```

TODOの入力と追加操作を、1つのフォームとしてまとめる。

この工程では送信処理を実装しない。

追加ボタンも、一時的に次の指定にしている。

```tsx
<button type="button">
```

TODO追加機能を実装する工程で、次のように変更する予定である。

```tsx
<button type="submit">
```

現時点ではボタンを押してもTODOは追加されない。

---

## 19. 入力欄のラベル

```tsx
<label htmlFor="todo-title">
  新しいTODO
</label>
```

入力欄が何を入力する場所なのかを表す。

placeholderだけに頼らず、labelを使用する。

placeholderは、入力例として使用する。

```tsx
placeholder="例：レポートを書く"
```

---

## 20. 入力欄

```tsx
<input
  id="todo-title"
  name="todo-title"
  type="text"
  placeholder="例：レポートを書く"
  autoComplete="off"
/>
```

### `id`

labelとの関連付けに使用する。

### `name`

フォーム内で入力欄を識別する名前である。

### `type="text"`

1行の文字列を入力する。

### `placeholder`

入力例を表示する。

入力すると表示されなくなるため、labelの代わりにはしない。

### `autoComplete="off"`

ブラウザによる過去の入力候補を表示しないようにする。

ブラウザによっては、完全には無効にならないこともある。

---

## 21. TODO一覧のsection

```tsx
<section
  className="todo-list-section"
  aria-labelledby="todo-list-title"
>
```

TODO一覧を、独立した内容のまとまりとして表す。

対応する見出しは次である。

```tsx
<h2 id="todo-list-title">
  TODO一覧
</h2>
```

---

## 22. 未完了件数の表示

```tsx
<p>
  未完了
  <strong>2件</strong>
</p>
```

現時点の`2件`は仮の値である。

まだTODO配列から計算していない。

今後、TODO配列のうち`completed`が`false`の要素数を計算して表示する。

---

## 23. TODO一覧に`ul`を使用する理由

```tsx
<ul className="todo-list">
```

TODOは、複数の項目からなる一覧であるため、順序なしリストの`ul`を使用する。

各TODOは`li`で表す。

```tsx
<li className="todo-item">
```

TODOの順番に特別な意味を持たせる場合は`ol`も候補になるが、今回は`ul`を使用する。

---

## 24. TODOの完了チェックボックス

```tsx
<input
  id="todo-1"
  type="checkbox"
/>
```

TODOの完了・未完了を表すためにチェックボックスを使用する。

チェックボックスは、オンとオフを切り替える入力要素である。

対応するTODOタイトルをlabelとして関連付ける。

```tsx
<label htmlFor="todo-1">
  Reactの基本を学ぶ
</label>
```

タイトル部分をクリックしてもチェック状態を切り替えられる。

---

## 25. `defaultChecked`

2つ目の仮TODOには、次を指定している。

```tsx
defaultChecked
```

初期状態でチェックが付いていることを表す。

```tsx
<input
  id="todo-2"
  type="checkbox"
  defaultChecked
/>
```

通常のHTMLでは、次のように書く。

```html
<input type="checkbox" checked>
```

Reactで`checked`を指定すると、状態管理と変更処理が必要になる。

この工程ではReactのstateをまだ使用しないため、初期値だけを表す`defaultChecked`を使用する。

この仮のチェック状態は、後の工程でTODOデータによる管理へ変更する。

---

## 26. 編集ボタン

```tsx
<button type="button">
  編集
</button>
```

TODOタイトルを編集状態へ切り替えるためのボタンである。

現時点では、クリックしても何も起こらない。

編集機能は後の工程で実装する。

---

## 27. 削除ボタン

```tsx
<button
  type="button"
  aria-label="Reactの基本を学ぶを削除"
>
  削除
</button>
```

画面上では「削除」と表示する。

ただし、TODOが複数ある場合、「削除」だけでは何を削除するボタンなのか分かりにくい。

`aria-label`によって、対象のTODOを含む名前を設定している。

将来的には、TODOタイトルを使用して動的に設定する。

---

## 28. 空状態の表示

```tsx
<p
  className="todo-list__empty"
  hidden
>
  TODOはまだありません。
</p>
```

TODOが1件もない場合に表示するメッセージである。

現時点では仮TODOが存在するため、`hidden`を指定して非表示にする。

```tsx
hidden
```

後の工程では、TODO配列の件数に応じて、一覧と空状態を切り替える。

---

## 29. `footer`

```tsx
<footer className="todo-footer">
```

TODO一覧に関する補助操作をまとめる。

今回配置するものは次のとおりである。

- 表示フィルター
- 完了済みTODOの一括削除

---

## 30. フィルターに`fieldset`を使用する理由

```tsx
<fieldset className="todo-filters">
```

全件、未完了、完了済みの3つは、同じ目的を持つ操作のグループである。

そのため、`fieldset`でまとめる。

グループの名前は`legend`で示す。

```tsx
<legend>表示するTODO</legend>
```

---

## 31. フィルターボタン

```tsx
<button
  type="button"
  aria-pressed="true"
>
  すべて
</button>
```

フィルターは次の3種類を用意する。

- すべて
- 未完了
- 完了済み

選択中のボタンには、次を指定する。

```tsx
aria-pressed="true"
```

選択されていないボタンには、次を指定する。

```tsx
aria-pressed="false"
```

現時点では「すべて」が選択中という仮の状態である。

フィルター機能を実装した後は、Reactのstateに応じて値を変更する。

---

## 32. 完了済み一括削除ボタン

```tsx
<button type="button">
  完了済みを削除
</button>
```

完了済みのTODOをまとめて削除するボタンである。

この工程では、クリックしても削除処理は行われない。

---

## 33. 閉じタグと自己終了タグ

JSXでは、すべての要素を正しく閉じる必要がある。

通常の要素：

```tsx
<p>文章</p>
```

中身を持たない要素：

```tsx
<input />
```

`input`の末尾に`/`が必要である。

---

## 34. JSXは1つの親要素で囲む

Reactコンポーネントが返すJSXは、1つの親要素で囲む必要がある。

今回の最上位要素は次である。

```tsx
<main className="app">
```

複数の要素を並べてそのまま返すことはできない。

誤った例：

```tsx
return (
  <header>...</header>
  <section>...</section>
);
```

---

## 35. 開発サーバーを起動する

プロジェクトルートで次を実行する。

```bash
npm run dev
```

ターミナルに表示されたURLをブラウザで開く。

通常は次のURLになる。

```text
http://localhost:5173/
```

---

## 36. 画面を確認する

次を確認する。

- ブラウザタブに`TODO List`と表示される
- `TODO List`という見出しが表示される
- 説明文が表示される
- 新しいTODOのラベルが表示される
- 入力欄が表示される
- 追加ボタンが表示される
- TODO一覧の見出しが表示される
- 仮のTODOが2件表示される
- 1件目は未完了になっている
- 2件目は完了状態になっている
- 編集ボタンが表示される
- 削除ボタンが表示される
- フィルターボタンが3つ表示される
- 完了済みを削除ボタンが表示される

CSSはまだ整理していないため、配置や色は完成形ではない。

---

## 37. マウス操作の確認

この工程では、次だけを確認する。

### 入力欄

「新しいTODO」というラベルをクリックする。

確認すること：

- 入力欄へフォーカスが移動する

### チェックボックス

TODOタイトルをクリックする。

確認すること：

- 対応するチェックボックスが切り替わる

### ボタン

各ボタンをクリックできることを確認する。

現時点では、次のボタンに機能はない。

- 追加
- 編集
- 削除
- すべて
- 未完了
- 完了済み
- 完了済みを削除

クリックしても画面のデータが変わらないのが正常である。

---

## 38. キーボード操作の確認

Tabキーを押して、次の要素へ順番に移動できることを確認する。

- TODO入力欄
- 追加ボタン
- 1件目のチェックボックス
- 1件目の編集ボタン
- 1件目の削除ボタン
- 2件目のチェックボックス
- 2件目の編集ボタン
- 2件目の削除ボタン
- すべてボタン
- 未完了ボタン
- 完了済みボタン
- 完了済みを削除ボタン

チェックボックスにフォーカスがある状態でSpaceキーを押す。

確認すること：

- チェック状態が切り替わる

この工程では、EnterによるTODO追加はまだ実装しない。

---

## 39. スマートフォン表示の確認

ブラウザの開発者ツールで、スマートフォン相当の画面幅を表示する。

現時点では、初期CSSの影響でレイアウトが完成していない可能性がある。

この工程では、次だけを確認する。

- すべての要素がDOM上に存在する
- 入力欄が表示される
- TODO一覧が表示される
- ボタンが表示される
- JavaScriptエラーが発生しない

横幅やボタン配置の修正は、次のCSS工程で行う。

---

## 40. ブラウザの開発者ツールで構造を確認する

ブラウザの開発者ツールを開く。

```text
右クリック
↓
検証
↓
Elements
```

次のような構造があることを確認する。

```text
main
section
header
h1
form
label
input
button
section
h2
ul
li
footer
fieldset
legend
```

見た目だけでなく、適切なHTML要素が使用されていることを確認する。

---

## 41. Consoleを確認する

開発者ツールのConsoleを開く。

次を確認する。

- 赤いエラーがない
- Reactの警告がない
- `Each child in a list should have a unique key`が表示されていない
- inputに関する警告が表示されていない

この工程のTODO一覧は、JSXへ直接記述しているため、まだReactの`key`は必要ない。

`map`で一覧を作成する工程から`key`が必要になる。

---

## 42. lintを実行する

開発サーバーを停止するか、別のターミナルを使用して次を実行する。

```bash
npm run lint
```

確認すること：

- lintエラーがない
- 使用していないimportがない
- 使用していない変数がない

Viteの初期コードを削除した後、次のようなimportが残っているとエラーや警告の原因になる。

```tsx
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
```

今回の`App.tsx`では使用しないため、残さない。

---

## 43. buildを実行する

次を実行する。

```bash
npm run build
```

確認すること：

- TypeScriptエラーがない
- JSXの構文エラーがない
- 本番ビルドが成功する
- `dist`が生成される

---

## 44. 処理の流れ

この工程の作業順は次のとおりである。

```text
index.htmlを開く
↓
言語、説明、タイトルを変更する
↓
App.tsxを開く
↓
Viteの初期コードを削除する
↓
TODOアプリのmainを作る
↓
headerを作る
↓
TODO追加フォームを作る
↓
TODO一覧を作る
↓
仮のTODO項目を作る
↓
フィルターを作る
↓
一括削除ボタンを作る
↓
ブラウザで表示を確認する
↓
HTML構造を確認する
↓
lintを実行する
↓
buildを実行する
```

---

## 45. 正常系

- ページタイトルが`TODO List`になる
- ページの言語が日本語になる
- アプリの見出しが表示される
- TODO入力欄が表示される
- 仮TODOが2件表示される
- チェックボックスを操作できる
- ボタンが表示される
- Tabキーで操作要素へ移動できる
- labelをクリックするとinputへフォーカスが移動する
- Consoleにエラーがない
- lintが成功する
- buildが成功する

---

## 46. 異常系

- ページが真っ白になる
- JSXの閉じタグが不足している
- `class`を使用してTypeScriptエラーになる
- `for`を使用してTypeScriptエラーになる
- `input`を閉じていない
- 複数の最上位要素をそのまま返している
- 使用していないimportが残っている
- 同じ`id`を複数のinputで使用している
- labelの`htmlFor`とinputの`id`が一致していない
- ConsoleにReactの警告が表示される

---

## 47. 境界値

この工程ではデータ処理を行わないため、数値的な境界値テストは行わない。

画面構造として次を確認する。

- TODOが1件だけでも`li`として表現できる
- TODOが複数件でも`ul`の中に並べられる
- 完了状態と未完了状態の両方を表示できる
- TODOが0件の場合のメッセージ領域が用意されている
- 長いTODOタイトルを後で表示できる構造になっている
- 操作ボタンがTODOごとに存在する

---

## 48. よくあるミス

### `class`を使用する

誤り：

```tsx
<div class="todo-item">
```

正しい書き方：

```tsx
<div className="todo-item">
```

---

### `for`を使用する

誤り：

```tsx
<label for="todo-title">
```

正しい書き方：

```tsx
<label htmlFor="todo-title">
```

---

### inputを閉じない

誤り：

```tsx
<input type="text">
```

正しい書き方：

```tsx
<input type="text" />
```

---

### 同じidを複数回使用する

誤り：

```tsx
<input id="todo-item" />
<input id="todo-item" />
```

`id`はページ内で重複させない。

今回の仮TODOでは、次のように分ける。

```text
todo-1
todo-2
```

---

### labelとinputが対応していない

誤り：

```tsx
<label htmlFor="todo-1">
  TODO
</label>

<input id="todo-2" />
```

`htmlFor`と`id`を一致させる。

---

### Viteのimportを残す

使用しないimportを残すとlintエラーになる可能性がある。

不要な例：

```tsx
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
```

---

### 見た目をこの工程で完成させようとする

この工程の目的はHTML構造である。

配置、色、余白、幅などは次の工程で扱う。

---

### ボタンに機能がないことをエラーだと判断する

この工程ではイベント処理を実装していない。

ボタンを押してもTODOが追加、編集、削除されないのが正常である。

---

## 49. エラー時の確認方法

### 画面が真っ白な場合

ブラウザのConsoleを確認する。

次の種類のエラーを探す。

- JSXの構文エラー
- 閉じタグの不足
- importの誤り
- ファイル名の誤り

---

### ターミナルを確認する

開発サーバーを起動しているターミナルを確認する。

Viteは、コンパイルできない箇所と行番号を表示する。

例：

```text
src/App.tsx:行番号
```

最初に表示されたエラーから確認する。

---

### labelをクリックしてもinputへ移動しない場合

次を確認する。

```tsx
<label htmlFor="todo-title">
```

```tsx
<input id="todo-title" />
```

値が完全に一致している必要がある。

---

### チェックボックスのlabelが反応しない場合

各TODOの`htmlFor`と`id`を確認する。

1件目：

```text
todo-1
```

2件目：

```text
todo-2
```

---

### lintに失敗する場合

次を確認する。

- 使用していないimport
- 使用していない変数
- JSXの記述ミス
- 属性名の誤り
- ファイルが保存されているか

---

## 50. 発生したエラーの記録欄

```text
発生日時：

編集したファイル：

発生した現象：

エラーメッセージ：

エラーが表示された行：

原因：

修正内容：

修正後の確認：

再発防止：
```

---

## 51. 今回学ぶ内容

- JSXの基本
- Reactコンポーネントの戻り値
- HTMLとJSXの違い
- `className`
- `htmlFor`
- 自己終了タグ
- `main`
- `section`
- `header`
- `footer`
- `form`
- `label`
- `input`
- `button`
- `ul`
- `li`
- `fieldset`
- `legend`
- 見出しの階層
- labelとinputの関連付け
- チェックボックスの基本
- `defaultChecked`
- `aria-label`
- `aria-labelledby`
- `aria-pressed`
- 静的画面と動的画面の違い
- 構造とデザインを別工程に分ける考え方

---

## 52. 完了条件

次をすべて満たしたら、この工程は完了とする。

- [ ] `index.html`の言語が`ja`になっている
- [ ] ブラウザタブに`TODO List`と表示される
- [ ] descriptionが設定されている
- [ ] Viteの初期画面が削除されている
- [ ] `main`が使用されている
- [ ] `h1`が1つ存在する
- [ ] TODO一覧に`h2`が使用されている
- [ ] TODO追加部分に`form`が使用されている
- [ ] 入力欄にlabelが関連付けられている
- [ ] 追加ボタンが表示される
- [ ] TODO一覧に`ul`と`li`が使用されている
- [ ] 仮のTODOが2件表示される
- [ ] 未完了と完了済みの両方が表示される
- [ ] 各TODOにチェックボックスがある
- [ ] 各TODOに編集ボタンがある
- [ ] 各TODOに削除ボタンがある
- [ ] フィルターボタンが3つある
- [ ] 完了済み一括削除ボタンがある
- [ ] 空状態の表示領域が用意されている
- [ ] Tabキーで主要操作へ移動できる
- [ ] labelをクリックすると対応するinputが反応する
- [ ] Consoleにエラーがない
- [ ] Reactの警告がない
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する
- [ ] TODOの機能はまだ実装していない
- [ ] CSSの本格的な変更はまだ行っていない

---

## 53. 次の工程

次は次のファイルへ進む。

```text
develop_flow/03_responsive_styles.md
```

次の工程では、今回作成したHTML構造へCSSを適用する。

主に次を扱う。

- 初期CSSの整理
- ページ全体のレイアウト
- TODOアプリの幅
- 入力フォームの配置
- TODO項目の配置
- ボタンのスタイル
- チェックボックスの操作性
- フィルターの配置
- 長いTODOタイトルへの対応
- スマートフォン表示
- 横スクロールの防止

TODOの追加や削除などの機能は、まだ実装しない。

