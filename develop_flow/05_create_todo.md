# 05 TODOを追加する

## 1. 目的

入力フォームから新しいTODOを追加できるようにする。

この工程ではCRUDの`Create`を実装し、次を学ぶ。

- `useState`
- controlled input
- フォーム送信
- 入力検証
- `trim`
- `crypto.randomUUID`
- 配列を直接変更しないstate更新

---

## 2. 現在の状態

TODOは、固定の配列から`map`で表示されている。

```tsx
const todos: Todo[] = [
  {
    id: "1",
    title: "Reactの基本を学ぶ",
    completed: false,
  },
];
```

現在の配列は固定値なので、画面から新しいTODOを追加できない。

---

## 3. 今回実装する内容

- TODO配列をstateとして管理する
- 入力欄の値をstateとして管理する
- Enterまたは追加ボタンでTODOを追加する
- 空文字を登録しない
- 空白だけのTODOを登録しない
- 前後の空白を除去する
- 新しいTODOへIDを設定する
- 追加後に入力欄を空にする

---

## 4. 今回実装しない内容

- 完了・未完了のstate更新
- TODOの編集
- TODOの削除
- フィルター
- localStorage
- 独自のエラーメッセージ
- Playwrightテスト

空文字にはHTMLの`required`を使用する。

空白だけの場合は、追加処理を行わない。

独自のエラー表示は、アクセシビリティ改善工程で追加する。

---

## 5. 編集するファイル

```text
src/App.tsx
```

CSSは変更しない。

---

## 6. Reactから`useState`とイベント型を読み込む

`App.tsx`の先頭を変更する。

```tsx
import {
  useState,
  type FormEvent,
} from "react";

import "./App.css";
```

### `useState`

Reactコンポーネント内で、変更される値を管理する。

### `FormEvent`

フォーム送信イベントの型として使用する。

### `type`

`FormEvent`は型としてのみ使用するため、`type`を付けて読み込む。

---

## 7. 初期TODO配列の名前を変更する

現在の`todos`を、`initialTodos`へ変更する。

```tsx
const initialTodos: Todo[] = [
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

`initialTodos`は、TODO stateの初期値として使用する。

---

## 8. stateを追加する

`App`関数の先頭へ追加する。

```tsx
function App() {
  const [todos, setTodos] =
    useState<Todo[]>(initialTodos);

  const [newTodoTitle, setNewTodoTitle] =
    useState("");
```

### TODO配列

```tsx
const [todos, setTodos] =
  useState<Todo[]>(initialTodos);
```

| 名前 | 役割 |
|---|---|
| `todos` | 現在のTODO配列 |
| `setTodos` | TODO配列を更新する関数 |
| `Todo[]` | stateへ保存する値の型 |
| `initialTodos` | 最初に使用する値 |

### 入力値

```tsx
const [newTodoTitle, setNewTodoTitle] =
  useState("");
```

| 名前 | 役割 |
|---|---|
| `newTodoTitle` | 入力欄の現在の文字列 |
| `setNewTodoTitle` | 入力値を更新する関数 |
| `""` | 最初は空文字 |

初期値が文字列なので、TypeScriptはこのstateを`string`型と推論する。

---

## 9. 追加処理を作る

stateの下に追加する。

```tsx
const handleSubmit = (
  event: FormEvent<HTMLFormElement>,
) => {
  event.preventDefault();

  const trimmedTitle = newTodoTitle.trim();

  if (trimmedTitle === "") {
    return;
  }

  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    completed: false,
  };

  setTodos((currentTodos) => [
    ...currentTodos,
    newTodo,
  ]);

  setNewTodoTitle("");
};
```

---

## 10. `preventDefault`

```tsx
event.preventDefault();
```

フォームは通常、送信するとページを再読み込みする。

今回はReactの中でTODOを追加するため、通常の送信動作を停止する。

```text
フォーム送信
↓
ページの再読み込みを止める
↓
React stateを更新する
```

---

## 11. `trim`

```tsx
const trimmedTitle = newTodoTitle.trim();
```

文字列の前後にある空白を除去する。

例：

```text
"   レポートを書く   "
```

結果：

```text
"レポートを書く"
```

半角スペースだけの入力は、`trim`後に空文字になる。

```text
"     "
↓
""
```

---

## 12. 空文字の登録防止

```tsx
if (trimmedTitle === "") {
  return;
}
```

タイトルが空文字の場合は、そこで処理を終了する。

TODOの作成やstate更新は行われない。

---

## 13. 新しいTODOを作る

```tsx
const newTodo: Todo = {
  id: crypto.randomUUID(),
  title: trimmedTitle,
  completed: false,
};
```

### `crypto.randomUUID()`

重複しにくいUUID形式の文字列を生成する。

例：

```text
550e8400-e29b-41d4-a716-446655440000
```

### `title`

前後の空白を除去した文字列を保存する。

### `completed`

新しいTODOは未完了なので、`false`にする。

---

## 14. TODO配列を更新する

```tsx
setTodos((currentTodos) => [
  ...currentTodos,
  newTodo,
]);
```

### `currentTodos`

更新直前のTODO配列を表す。

### スプレッド構文

```tsx
...currentTodos
```

現在のTODOを、新しい配列へ展開する。

その後ろに`newTodo`を追加する。

```text
現在のTODO配列
+
新しいTODO
↓
新しい配列
```

元の配列へ直接`push`しない。

避ける例：

```tsx
todos.push(newTodo);
```

Reactでは、新しい配列を作ってstateを更新する。

---

## 15. 入力欄を空に戻す

```tsx
setNewTodoTitle("");
```

TODOを追加した後、入力stateを空文字へ戻す。

入力欄もstateと同期しているため、画面上の文字も消える。

---

## 16. formを変更する

現在のformに`onSubmit`を追加する。

```tsx
<form
  className="todo-form"
  onSubmit={handleSubmit}
>
```

フォームが送信されると、`handleSubmit`が実行される。

---

## 17. inputをcontrolled inputにする

入力欄へ次を追加する。

```tsx
<input
  id="todo-title"
  name="todo-title"
  type="text"
  placeholder="例：レポートを書く"
  autoComplete="off"
  value={newTodoTitle}
  onChange={(event) => {
    setNewTodoTitle(event.target.value);
  }}
  required
/>
```

### `value`

```tsx
value={newTodoTitle}
```

入力欄に表示する値をReact stateから受け取る。

### `onChange`

```tsx
onChange={(event) => {
  setNewTodoTitle(event.target.value);
}}
```

ユーザーが入力するたびに、stateを更新する。

### controlled input

```text
ユーザーが入力する
↓
onChangeが実行される
↓
newTodoTitleが更新される
↓
valueへ新しい文字列が渡される
↓
入力欄が更新される
```

### `required`

```tsx
required
```

空のままフォームを送信できないようにする。

空白だけの場合は`required`では防げないため、`trim`でも確認する。

---

## 18. 追加ボタンを変更する

現在：

```tsx
<button type="button">
  追加
</button>
```

変更後：

```tsx
<button type="submit">
  追加
</button>
```

`type="submit"`にすることで、クリック時にformを送信する。

入力欄でEnterを押した場合も、同じ`handleSubmit`が実行される。

---

## 19. 実装後の主要部分

```tsx
function App() {
  const [todos, setTodos] =
    useState<Todo[]>(initialTodos);

  const [newTodoTitle, setNewTodoTitle] =
    useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const trimmedTitle = newTodoTitle.trim();

    if (trimmedTitle === "") {
      return;
    }

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
    };

    setTodos((currentTodos) => [
      ...currentTodos,
      newTodo,
    ]);

    setNewTodoTitle("");
  };

  return (
    <main className="app">
      {/* 省略 */}

      <form
        className="todo-form"
        onSubmit={handleSubmit}
      >
        <div className="todo-form_field">
          <label htmlFor="todo-title">
            新しいTODO
          </label>

          <input
            id="todo-title"
            name="todo-title"
            type="text"
            placeholder="例：レポートを書く"
            autoComplete="off"
            value={newTodoTitle}
            onChange={(event) => {
              setNewTodoTitle(event.target.value);
            }}
            required
          />
        </div>

        <button type="submit">
          追加
        </button>
      </form>

      {/* TODO一覧は現在のmapを使用する */}
    </main>
  );
}
```

TODO一覧部分では、すでにstateとなった`todos`がそのまま使用される。

---

## 20. 処理の流れ

```text
入力欄へ文字を入力する
↓
onChangeが実行される
↓
newTodoTitleが更新される
↓
追加ボタンまたはEnterでフォーム送信
↓
handleSubmitが実行される
↓
ページ再読み込みを防止する
↓
前後の空白を除去する
↓
空文字か確認する
↓
新しいTodoオブジェクトを作る
↓
todosへ追加する
↓
Reactが一覧を再表示する
↓
入力欄を空に戻す
```

---

## 21. 動作確認

開発サーバーを起動する。

```bash
npm run dev
```

### 通常の追加

入力：

```text
TypeScriptを学ぶ
```

確認：

- TODO一覧の末尾に追加される
- 登録件数が1件増える
- 新しいTODOは未完了になる
- 追加後に入力欄が空になる

### Enterによる追加

- 入力欄へ文字を入力する
- Enterを押す
- TODOが1件だけ追加される
- ページが再読み込みされない

### 前後の空白

入力：

```text
   Reactを復習する   
```

表示：

```text
Reactを復習する
```

前後の空白が表示されないことを確認する。

### 空文字

入力せずに追加する。

確認：

- TODOが追加されない
- 登録件数が変わらない

### 空白だけ

入力：

```text
     
```

確認：

- TODOが追加されない
- 登録件数が変わらない

### 複数追加

異なるTODOを3件追加する。

確認：

- 3件とも表示される
- 登録順に一覧の末尾へ追加される
- IDの重複に関する警告がない

---

## 22. キーボード操作

- Tabキーで入力欄へ移動できる
- 文字を入力できる
- EnterでTODOを追加できる
- 追加後も入力欄を再利用できる
- ページが再読み込みされない

---

## 23. よくあるミス

### `useState`をimportしていない

```tsx
import { useState } from "react";
```

が必要である。

### `onSubmit`をformへ付けていない

```tsx
<form onSubmit={handleSubmit}>
```

### ボタンが`type="button"`のまま

```tsx
<button type="submit">
```

へ変更する。

### `preventDefault`を忘れる

フォーム送信時にページが再読み込みされる。

```tsx
event.preventDefault();
```

### `value`だけを指定する

```tsx
value={newTodoTitle}
```

だけで`onChange`がないと、入力値を変更できない。

### state配列へ`push`する

避ける。

```tsx
todos.push(newTodo);
```

新しい配列を作る。

```tsx
setTodos((currentTodos) => [
  ...currentTodos,
  newTodo,
]);
```

### `trim`前の文字列を保存する

次を保存する。

```tsx
title: trimmedTitle
```

### `crypto.randomUUID`を呼び出していない

誤り：

```tsx
id: crypto.randomUUID
```

正しい書き方：

```tsx
id: crypto.randomUUID()
```

---

## 24. 最終確認

```bash
npm run lint
npm run build
```

確認すること：

- lintが成功する
- buildが成功する
- Consoleにエラーがない
- `key`の重複警告がない
- TODO追加時にページが再読み込みされない

---

## 25. 発生したエラーの記録欄

```text
発生した現象：

入力した内容：

エラーメッセージ：

原因：

修正内容：

修正後の確認：
```

---

## 26. 完了条件

- [ ] `useState`を読み込んだ
- [ ] `FormEvent`型を読み込んだ
- [ ] TODO配列をstateとして管理している
- [ ] 入力値をstateとして管理している
- [ ] inputへ`value`を設定している
- [ ] inputへ`onChange`を設定している
- [ ] formへ`onSubmit`を設定している
- [ ] 追加ボタンが`type="submit"`になっている
- [ ] `preventDefault`を使用している
- [ ] `trim`を使用している
- [ ] 空文字を追加できない
- [ ] 空白だけのTODOを追加できない
- [ ] 前後の空白が除去される
- [ ] `crypto.randomUUID()`でIDを生成している
- [ ] 新しいTODOが未完了で作成される
- [ ] 新しい配列を作ってstateを更新している
- [ ] 追加後に入力欄が空になる
- [ ] Enterで追加できる
- [ ] 登録件数が更新される
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する

---

## 27. 次の工程

次は次のファイルへ進む。

```text
develop_flow/06_toggle_todo.md
```

次の工程では、チェックボックス操作によってTODOの完了・未完了を切り替える。

扱う内容：

- checkboxの`checked`
- checkboxの`onChange`
- IDによる対象TODOの特定
- `map`による特定要素の更新
- オブジェクトのスプレッド構文
- stateと画面の同期

