# 04 Todo型と配列から一覧を表示する

## 1. 目的

静的に直接記述していたTODO項目を、`Todo`型のオブジェクト配列から表示する形へ変更する。

この工程では、TODOデータの読み取りと一覧表示であるCRUDの`Read`を扱う。

---

## 2. 現在の状態

`App.tsx`には、仮のTODOが`li`要素として2件直接記述されている。

```tsx
<li className="todo-item">
  ...
</li>
```

この工程では、TODOを配列として定義し、`map`で`li`要素へ変換する。

---

## 3. 今回実装する内容

- `Todo`型の定義
- `Todo[]`型の仮データ作成
- `map`による一覧表示
- `key`の設定
- データからチェック状態を表示
- データから削除ボタン名を作成
- TODOが0件の場合の表示
- 登録件数の表示

---

## 4. 今回実装しない内容

- `useState`
- TODOの追加
- 完了状態の保存
- TODOの編集・削除
- フィルター
- 未完了件数の計算
- localStorage
- コンポーネント分割

チェックボックスは操作できるが、操作結果はTODO配列へ保存されない。

---

## 5. 編集するファイル

```text
src/App.tsx
```

CSSは変更しない。

---

## 6. `Todo`型を定義する

`App.tsx`のimport文の下に追加する。

```tsx
import "./App.css";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};
```

各プロパティの役割は次のとおり。

| プロパティ | 型 | 役割 |
|---|---|---|
| `id` | `string` | TODOを識別する |
| `title` | `string` | TODOの内容 |
| `completed` | `boolean` | 完了状態 |

---

## 7. 仮のTODO配列を作る

`Todo`型の下に追加する。

```tsx
const todos: Todo[] = [
  {
    id: "1",
    title: "Reactの基本を学ぶ",
    completed: false,
  },
  {
    id: "2",
    title: "静的な画面構造を作る",
    completed: true,
  },
];
```

```tsx
const todos: Todo[]
```

は、`todos`が`Todo`型のオブジェクトだけを持つ配列であることを表す。

たとえば、次のような誤りはTypeScriptが検出する。

```tsx
{
  id: 1,
  title: "Reactを学ぶ",
  completed: "false",
}
```

正しい型は次のとおり。

```text
id：string
title：string
completed：boolean
```

---

## 8. TODO一覧部分を変更する

現在の`todo-list-section`を、次の形へ変更する。

```tsx
<section
  className="todo-list-section"
  aria-labelledby="todo-list-title"
>
  <div className="todo-list-section_header">
    <h2 id="todo-list-title">TODO一覧</h2>

    <p>
      登録
      <strong>{todos.length}件</strong>
    </p>
  </div>

  {todos.length === 0 ? (
    <p className="todo-list_empty">
      TODOはまだありません。
    </p>
  ) : (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          className="todo-item"
          key={todo.id}
        >
          <div className="todo-item_content">
            <input
              id={`todo-${todo.id}`}
              type="checkbox"
              defaultChecked={todo.completed}
            />

            <label htmlFor={`todo-${todo.id}`}>
              {todo.title}
            </label>
          </div>

          <div className="todo-item_actions">
            <button type="button">
              編集
            </button>

            <button
              type="button"
              aria-label={`${todo.title}を削除`}
            >
              削除
            </button>
          </div>
        </li>
      ))}
    </ul>
  )}
</section>
```

---

## 9. JSX内の波括弧

JSX内でTypeScriptの値や式を使用する場合は、波括弧で囲む。

```tsx
{todos.length}
```

```tsx
{todo.title}
```

HTMLの文字として表示するのではなく、変数や式の結果を使用する。

---

## 10. `map`

```tsx
todos.map((todo) => (
  <li key={todo.id}>
    ...
  </li>
))
```

`map`は、配列の各要素を別の値へ変換し、新しい配列を作る。

今回の処理は次の流れになる。

```text
Todoオブジェクトの配列
↓
Todoを1件ずつ取り出す
↓
各Todoをli要素へ変換する
↓
TODO一覧として表示する
```

元の`todos`配列は変更しない。

---

## 11. `todo`の型

```tsx
todos.map((todo) => ...)
```

`todos`が`Todo[]`型なので、TypeScriptは`todo`を自動的に`Todo`型と推論する。

そのため、次を使用できる。

```tsx
todo.id
todo.title
todo.completed
```

存在しないプロパティを使用するとエラーになる。

```tsx
todo.name
```

---

## 12. `key`

```tsx
key={todo.id}
```

Reactが各TODOを識別するための値である。

TODOが追加・削除・並べ替えされたときに、どの要素が変化したかを判断するために使われる。

同じ一覧内では、重複しない値を指定する。

今回はTODO固有の`id`を使用する。

```tsx
key={todo.id}
```

配列の位置を表すindexは、TODOの追加や削除で位置が変わるため使用しない。

---

## 13. 動的な`id`と`htmlFor`

```tsx
id={`todo-${todo.id}`}
```

これはテンプレートリテラルを使用している。

`todo.id`が`"1"`なら、結果は次になる。

```text
todo-1
```

label側にも同じ値を設定する。

```tsx
htmlFor={`todo-${todo.id}`}
```

これにより、TODOタイトルをクリックすると、対応するチェックボックスが切り替わる。

---

## 14. `defaultChecked`

```tsx
defaultChecked={todo.completed}
```

`completed`が`true`なら、最初からチェックされた状態で表示する。

```text
completed: false
→ 未完了

completed: true
→ 完了済み
```

この工程ではstateを使用していないため、`checked`ではなく`defaultChecked`を使用する。

チェックボックスを操作しても、元の`todos`配列の値は変化しない。

---

## 15. 動的な`aria-label`

```tsx
aria-label={`${todo.title}を削除`}
```

TODOタイトルが次の場合、

```text
Reactの基本を学ぶ
```

読み上げられるボタン名は次になる。

```text
Reactの基本を学ぶを削除
```

一覧に削除ボタンが複数あっても、削除対象を区別できる。

---

## 16. 条件分岐

```tsx
{todos.length === 0 ? (
  <p>TODOはまだありません。</p>
) : (
  <ul>...</ul>
)}
```

三項演算子を使用して表示を切り替えている。

```text
条件 ? 条件がtrueの場合 : 条件がfalseの場合
```

今回の条件：

```tsx
todos.length === 0
```

| TODO件数 | 表示 |
|---|---|
| 0件 | 空状態のメッセージ |
| 1件以上 | TODO一覧 |

---

## 17. 動作確認

開発サーバーを起動する。

```bash
npm run dev
```

確認すること：

- TODOが2件表示される
- 登録件数が2件になる
- 1件目は未完了で表示される
- 2件目は完了済みで表示される
- 完了済みTODOに取り消し線が付く
- TODOタイトルをクリックするとチェックが切り替わる
- 削除ボタンの名前にTODOタイトルが含まれる
- Consoleに警告がない

---

## 18. 空配列の確認

一時的に次のように変更する。

```tsx
const todos: Todo[] = [];
```

確認すること：

- 登録件数が0件になる
- TODO一覧が表示されない
- 「TODOはまだありません。」と表示される

確認後は仮データを元へ戻す。

---

## 19. 型エラーの確認

学習確認として、一時的に`completed`を文字列へ変更する。

```tsx
completed: "false",
```

TypeScriptエラーが表示されることを確認する。

確認後、真偽値へ戻す。

```tsx
completed: false,
```

---

## 20. よくあるミス

### `map`の戻り値がない

波括弧を使用する場合は`return`が必要になる。

```tsx
todos.map((todo) => {
  return <li key={todo.id}>...</li>;
})
```

丸括弧なら、その内容が自動的に返される。

```tsx
todos.map((todo) => (
  <li key={todo.id}>...</li>
))
```

### `key`を付けていない

```tsx
<li className="todo-item">
```

ではなく、次のようにする。

```tsx
<li
  className="todo-item"
  key={todo.id}
>
```

### `key`を重複させる

各TODOの`id`は重複させない。

### `id`と`htmlFor`が一致していない

両方に同じ式を使う。

```tsx
id={`todo-${todo.id}`}
htmlFor={`todo-${todo.id}`}
```

### クラス名が一致していない

クラス名はアンダーバー1つで統一する。

```tsx
className="todo-item_content"
```

```css
.todo-item_content {
}
```

---

## 21. 最終確認

```bash
npm run lint
npm run build
```

確認すること：

- lintが成功する
- buildが成功する
- `key`に関する警告がない
- TypeScriptエラーがない
- ConsoleにReactの警告がない

---

## 22. 発生したエラーの記録欄

```text
発生した現象：

エラーメッセージ：

原因：

修正内容：

修正後の確認：
```

---

## 23. 完了条件

- [ ] `Todo`型を定義した
- [ ] `id`が`string`型になっている
- [ ] `title`が`string`型になっている
- [ ] `completed`が`boolean`型になっている
- [ ] 仮データを`Todo[]`として定義した
- [ ] 静的に記述していた`li`を削除した
- [ ] `map`でTODO一覧を生成している
- [ ] `key`に`todo.id`を使用している
- [ ] TODOタイトルが配列から表示される
- [ ] 完了状態が配列から表示される
- [ ] `id`と`htmlFor`が一致している
- [ ] 登録件数が配列の長さから表示される
- [ ] 0件の場合に空状態が表示される
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する
- [ ] TODOの追加・編集・削除はまだ実装していない

---

## 24. 次の工程

次は次のファイルへ進む。

```text
develop_flow/05_create_todo.md
```

次の工程では、`useState`を使用してTODO配列と入力値を管理し、フォームから新しいTODOを追加する。

扱う内容：

- `useState`
- controlled input
- イベントの型
- form送信
- `preventDefault`
- `trim`
- 空文字の登録防止
- `crypto.randomUUID`
- 配列へ新しいTODOを追加する方法
