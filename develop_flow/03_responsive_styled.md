# 03 CSSとレスポンシブ表示を作成する

## 1. 目的

静的なTODOリストへCSSを適用し、デスクトップとスマートフォンの両方で使いやすい画面を作る。

この工程では、TODOの追加・編集・削除などの機能は実装しない。

---

## 2. 現在の状態

`App.tsx`には、次の静的な画面構造が作成されている。

- 見出し
- TODO追加フォーム
- 仮のTODO一覧
- 編集・削除ボタン
- フィルターボタン
- 完了済み一括削除ボタン

現在はViteの初期CSSが残っているため、TODOリスト用のCSSへ置き換える。

---

## 3. 今回実装する内容

- Vite初期CSSの削除
- ページ全体の基本スタイル
- TODOアプリの最大幅と中央配置
- 入力フォームのレイアウト
- TODO項目のレイアウト
- 完了済みTODOの表示
- ボタンのhover・focus表示
- 長いTODOタイトルの折り返し
- スマートフォン表示
- 横スクロールの防止

---

## 4. 今回実装しない内容

- Reactのstate
- TODO配列
- TODO追加・編集・削除
- フィルター処理
- localStorage
- Playwrightテスト
- アニメーション
- ダークモード

---

## 5. 編集するファイル

```text
src/index.css
src/App.css
```

クラス名に誤りがある場合のみ、次も修正する。

```text
src/App.tsx
```

---

## 6. クラス名の確認

`App.tsx`とCSSで、次のクラス名を一致させる。

```text
app
todo-app
todo-app__header
todo-form
todo-form__field
todo-list-section
todo-list-section__header
todo-list
todo-item
todo-item__content
todo-item__actions
todo-list__empty
todo-footer
todo-filters
todo-filters__buttons
```

単一アンダースコアと二重アンダースコアを混在させない。

```tsx
className="todo-item__content"
```

---

## 7. `src/index.css`

Viteの初期内容を削除し、次へ置き換える。

```css
:root {
  font-family:
    Inter, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  color: #1f2937;
  background-color: #f3f4f6;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  min-width: 320px;
  min-height: 100%;
}

body {
  min-height: 100vh;
  margin: 0;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

#root {
  min-height: 100vh;
}
```

### 主なポイント

- `box-sizing: border-box`
  - paddingとborderを幅の内側に含める
- `margin: 0`
  - bodyの初期余白を削除する
- `font: inherit`
  - inputとbuttonへ全体のフォントを引き継ぐ
- `min-width: 320px`
  - 320px幅を最低確認幅とする

---

## 8. `src/App.css`

Viteの初期内容を削除し、次へ置き換える。

```css
.app {
  display: flex;
  justify-content: center;
  min-height: 100vh;
  padding: 48px 20px;
}

.todo-app {
  width: 100%;
  max-width: 720px;
  padding: 32px;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 16px;
  box-shadow: 0 12px 32px rgb(0 0 0 / 8%);
}

.todo-app__header {
  margin-bottom: 28px;
}

.todo-app__header h1 {
  margin: 0;
  font-size: clamp(2rem, 6vw, 3rem);
  line-height: 1.2;
}

.todo-app__header p {
  margin: 8px 0 0;
  color: #4b5563;
}

.todo-form {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 32px;
}

.todo-form__field {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.todo-form__field label {
  font-weight: 700;
}

.todo-form__field input {
  width: 100%;
  min-width: 0;
  padding: 12px 14px;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #9ca3af;
  border-radius: 8px;
}

.todo-form__field input::placeholder {
  color: #6b7280;
}

.todo-form__field input:hover {
  border-color: #4b5563;
}

.todo-form__field input:focus-visible {
  border-color: #1d4ed8;
  outline: 3px solid rgb(29 78 216 / 25%);
  outline-offset: 1px;
}

button {
  min-height: 44px;
  padding: 10px 16px;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #9ca3af;
  border-radius: 8px;
  font-weight: 700;
}

button:hover:not(:disabled) {
  background-color: #f3f4f6;
  border-color: #4b5563;
}

button:focus-visible {
  outline: 3px solid rgb(29 78 216 / 35%);
  outline-offset: 2px;
}

button:disabled {
  color: #6b7280;
  background-color: #e5e7eb;
  border-color: #d1d5db;
  opacity: 0.8;
}

.todo-form > button {
  color: #ffffff;
  background-color: #1d4ed8;
  border-color: #1d4ed8;
}

.todo-form > button:hover:not(:disabled) {
  background-color: #1e40af;
  border-color: #1e40af;
}

.todo-list-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.todo-list-section__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.todo-list-section__header h2,
.todo-list-section__header p {
  margin: 0;
}

.todo-list-section__header h2 {
  font-size: 1.4rem;
}

.todo-list-section__header p {
  color: #4b5563;
  white-space: nowrap;
}

.todo-list-section__header strong {
  margin-left: 4px;
  color: #111827;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}

.todo-item__content {
  display: flex;
  flex: 1;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.todo-item__content input[type="checkbox"] {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin: 2px 0 0;
  accent-color: #1d4ed8;
  cursor: pointer;
}

.todo-item__content label {
  min-width: 0;
  line-height: 1.5;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.todo-item__content input[type="checkbox"]:checked + label {
  color: #6b7280;
  text-decoration: line-through;
}

.todo-item__actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
}

.todo-item__actions button:last-child {
  color: #b91c1c;
  border-color: #fca5a5;
}

.todo-item__actions button:last-child:hover:not(:disabled) {
  background-color: #fef2f2;
  border-color: #ef4444;
}

.todo-list__empty {
  margin: 0;
  padding: 32px 16px;
  color: #6b7280;
  text-align: center;
  border: 1px dashed #9ca3af;
  border-radius: 10px;
}

.todo-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #d1d5db;
}

.todo-filters {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.todo-filters legend {
  margin-bottom: 8px;
  font-weight: 700;
}

.todo-filters__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.todo-filters__buttons button[aria-pressed="true"] {
  color: #ffffff;
  background-color: #1d4ed8;
  border-color: #1d4ed8;
}

.todo-filters__buttons button[aria-pressed="true"]:hover {
  background-color: #1e40af;
  border-color: #1e40af;
}

@media (max-width: 600px) {
  .app {
    padding: 24px 12px;
  }

  .todo-app {
    padding: 20px 16px;
    border-radius: 12px;
  }

  .todo-form {
    align-items: stretch;
    flex-direction: column;
  }

  .todo-form > button {
    width: 100%;
  }

  .todo-list-section__header {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }

  .todo-item {
    align-items: stretch;
    flex-direction: column;
  }

  .todo-item__actions {
    width: 100%;
  }

  .todo-item__actions button {
    flex: 1;
  }

  .todo-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .todo-footer > button {
    width: 100%;
  }
}
```

---

## 9. コードの要点

### 最大幅

```css
width: 100%;
max-width: 720px;
```

狭い画面では画面幅に合わせ、広い画面では720px以上に広がらない。

### `min-width: 0`

```css
.todo-form__field,
.todo-item__content {
  min-width: 0;
}
```

Flexbox内の入力欄や長いTODOタイトルが、横へはみ出すことを防ぐ。

### 長い文字列

```css
overflow-wrap: anywhere;
```

空白のない長い文字列も折り返す。

### 完了済みの表示

```css
input[type="checkbox"]:checked + label
```

チェックされたinputの直後にあるlabelへ、取り消し線を付ける。

### スマートフォン表示

600px以下では、次を縦並びにする。

- 入力欄と追加ボタン
- TODO内容と操作ボタン
- フィルターと一括削除ボタン

---

## 10. 動作確認

開発サーバーを起動する。

```bash
npm run dev
```

### デスクトップ

- TODOアプリが中央に表示される
- 最大幅が広がりすぎない
- 入力欄と追加ボタンが横並びになる
- TODOタイトルと操作ボタンが横並びになる
- 完了済みTODOに取り消し線が付く
- 選択中のフィルターが分かる

### スマートフォン

開発者ツールで次の幅を確認する。

```text
320px
375px
390px
```

- 横スクロールが発生しない
- 入力欄がはみ出さない
- 追加ボタンが入力欄の下に表示される
- TODOタイトルが折り返される
- 編集・削除ボタンが押しやすい
- フィルターボタンが折り返される
- 一括削除ボタンが横幅いっぱいになる

---

## 11. 長いTODOタイトルの確認

一時的に、仮のTODOタイトルを長い文章へ変更する。

```text
非常に長いTODOタイトルでも画面外にはみ出さず適切に折り返されることを確認する
```

空白のない文字列も確認する。

```text
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

確認後は元のタイトルへ戻す。

---

## 12. キーボード操作の確認

Tabキーで主要な要素へ移動する。

- 入力欄
- 追加ボタン
- チェックボックス
- 編集ボタン
- 削除ボタン
- フィルターボタン
- 一括削除ボタン

確認すること：

- 現在のフォーカス位置が見える
- Spaceキーでチェックボックスを切り替えられる
- チェック後に取り消し線が表示される

---

## 13. 横スクロールの確認

開発者ツールのConsoleで次を実行する。

```javascript
document.documentElement.scrollWidth >
  document.documentElement.clientWidth
```

横スクロールがなければ、結果は次になる。

```text
false
```

---

## 14. よくあるミス

### クラス名が一致していない

```tsx
className="todo-item__content"
```

```css
.todo-item__content {
}
```

単一アンダースコアと二重アンダースコアの違いに注意する。

### Vite初期CSSが残っている

特に次のような設定が残っていないか確認する。

```css
body {
  display: flex;
  place-items: center;
}
```

### 固定幅を指定する

避ける例：

```css
width: 720px;
```

今回：

```css
width: 100%;
max-width: 720px;
```

### フォーカス表示を消す

次の指定は行わない。

```css
outline: none;
```

### 完了表示が適用されない

次の順番になっているか確認する。

```tsx
<input type="checkbox" />
<label>TODOタイトル</label>
```

inputとlabelの間に別の要素があると、`+ label`は一致しない。

---

## 15. エラー時の確認

CSSが適用されない場合：

- `App.tsx`に`import "./App.css";`があるか
- `main.tsx`で`index.css`を読み込んでいるか
- クラス名が一致しているか
- CSSの波括弧やセミコロンが不足していないか
- 開発者ツールのStylesにCSSが表示されているか

横スクロールがある場合：

- 固定幅がないか
- `min-width: 0`が必要ではないか
- 長い文字列が折り返されているか
- ボタンが折り返せるか

---

## 16. 最終確認

```bash
npm run lint
npm run build
npm run preview
```

確認すること：

- lintが成功する
- buildが成功する
- previewでもCSSが適用される
- Consoleにエラーがない

---

## 17. 発生したエラーの記録欄

```text
発生した現象：

確認した画面幅：

原因：

修正内容：

修正後の確認：
```

---

## 18. 完了条件

- [ ] Viteの初期CSSを削除した
- [ ] TODOアプリが中央に表示される
- [ ] TODOアプリに最大幅が設定されている
- [ ] 入力欄が横にはみ出さない
- [ ] デスクトップでフォームが横並びになる
- [ ] スマートフォンでフォームが縦並びになる
- [ ] TODOタイトルが長くても折り返される
- [ ] 完了済みTODOに取り消し線が付く
- [ ] 編集・削除ボタンが押しやすい
- [ ] フィルターボタンが折り返される
- [ ] 320px幅で横スクロールが発生しない
- [ ] キーボードのフォーカス位置が見える
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する
- [ ] previewでも表示が崩れない
- [ ] TODOの機能はまだ実装していない

---

## 19. 次の工程

次は次のファイルへ進む。

```text
develop_flow/04_todo_model_and_read.md
```

次の工程では、静的に記述している仮TODOを、`Todo`型と配列を使用した一覧表示へ変更する。

扱う内容：

- `Todo`型
- オブジェクト配列
- `map`
- Reactの`key`
- TODOが0件の場合の条件分岐

