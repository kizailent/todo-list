# 05 TODOを追加する

## 1. 目的

入力フォームから新しいTODOを追加できるようにする。

この工程では、次を学ぶ。

- `useState`
- controlled input
- フォーム送信
- `SubmitEvent`
- 入力検証
- `trim`
- `crypto.randomUUID()`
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

固定値のため、画面から新しいTODOを追加することはできない。

---

## 3. 今回実装する内容

- TODO配列をstateとして管理する
- 入力欄の値をstateとして管理する
- 追加ボタンでTODOを追加する
- EnterキーでTODOを追加する
- 空文字と空白だけの登録を防ぐ
- 前後の空白を除去する
- 新しいTODOへIDを設定する
- 追加後に入力欄を空にする

---

## 4. 今回実装しない内容

- 完了状態の更新
- TODOの編集
- TODOの削除
- フィルター
- localStorage
- 独自のエラーメッセージ
- Playwrightテスト

---

## 5. 編集するファイル

```text
src/App.tsx
```

---

## 6. `useState`と`SubmitEvent`を読み込む

`App.tsx`の先頭を変更する。

```tsx
import {
  useState,
  type SubmitEvent,
} from "react";

import "./App.css";
```

### `useState`

Reactコンポーネント内で、変更される値を管理する。

### `SubmitEvent`

フォーム送信時に`handleSubmit`が受け取るイベントの型である。

### `type`

`SubmitEvent`は型としてだけ使用するため、`type`を付けて読み込む。

コード内で使用する前は、VS Codeに「未使用」と表示される。後の手順で使用すると警告は消える。

---

## 7. 初期TODO配列の名前を変更する

現在の固定配列を`initialTodos`へ変更する。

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
| `Todo[]` | stateの型 |
| `initialTodos` | 初期値 |

### 入力値

```tsx
const [newTodoTitle, setNewTodoTitle] =
  useState("");
```

| 名前 | 役割 |
|---|---|
| `newTodoTitle` | 入力欄の現在値 |
| `setNewTodoTitle` | 入力値を更新する関数 |

初期値が`""`なので、TypeScriptはこのstateを`string`型と推論する。

---

## 9. TODO追加処理を作る

stateの下へ追加する。

```tsx
const handleSubmit = (
  event: SubmitEvent<HTMLFormElement>,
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

## 10. 追加処理の意味

### `event.preventDefault()`

```tsx
event.preventDefault();
```

フォーム送信によるページ再読み込みを停止する。

今回はページを移動せず、Reactのstateを更新する。

---

### `trim()`

```tsx
const trimmedTitle = newTodoTitle.trim();
```

入力された文字列の前後にある空白を除去する。

```text
"   レポートを書く   "
↓
"レポートを書く"
```

空白だけの入力は、`trim()`後に空文字になる。

```text
"     "
↓
""
```

---

### 空文字の確認

```tsx
if (trimmedTitle === "") {
  return;
}
```

空文字の場合は、そこで関数を終了する。

TODOの作成やstate更新は行わない。

---

### 新しいTODOの作成

```tsx
const newTodo: Todo = {
  id: crypto.randomUUID(),
  title: trimmedTitle,
  completed: false,
};
```

- `id`：新しい識別子
- `title`：空白を除去したタイトル
- `completed`：新規TODOなので`false`

---

### TODO配列の更新

```tsx
setTodos((currentTodos) => [
  ...currentTodos,
  newTodo,
]);
```

現在のTODOを新しい配列へ展開し、その末尾に新しいTODOを追加する。

```text
現在のTODO
+
新しいTODO
↓
新しい配列
```

次のように、state配列を直接変更しない。

```tsx
todos.push(newTodo);
```

---

### 入力欄を空にする

```tsx
setNewTodoTitle("");
```

TODO追加後に入力stateを空文字へ戻す。

入力欄の`value`もstateと連動しているため、画面上の文字も消える。

---

## 11. formへ`onSubmit`を設定する

現在のformを変更する。

```tsx
<form
  className="todo-form"
  onSubmit={handleSubmit}
>
```

フォームが送信されると、`handleSubmit`が実行される。

---

## 12. inputをcontrolled inputにする

入力欄を次のように変更する。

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

入力欄に表示する値をstateから受け取る。

### `onChange`

```tsx
onChange={(event) => {
  setNewTodoTitle(event.target.value);
}}
```

入力内容が変わるたびに、入力stateを更新する。

### controlled inputの流れ

```text
ユーザーが入力する
↓
onChangeが実行される
↓
newTodoTitleが更新される
↓
valueへ新しい文字列が渡される
↓
入力欄が再表示される
```

### `required`

```tsx
required
```

未入力のままフォームを送信できないようにする。

空白だけの入力は`required`では防げないため、`trim()`でも確認する。

---

## 13. 追加ボタンを変更する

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

`type="submit"`にすると、クリック時にformが送信される。

入力欄でEnterを押した場合も同じ`handleSubmit`が実行される。

---

## 14. 実装後の主要部分

```tsx
import {
  useState,
  type SubmitEvent,
} from "react";

import "./App.css";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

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

function App() {
  const [todos, setTodos] =
    useState<Todo[]>(initialTodos);

  const [newTodoTitle, setNewTodoTitle] =
    useState("");

  const handleSubmit = (
    event: SubmitEvent<HTMLFormElement>,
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

      {/* 現在のTODO一覧部分をそのまま使用する */}
    </main>
  );
}

export default App;
```

---

## 15. 処理の流れ

```text
入力欄へ文字を入力する
↓
onChangeでnewTodoTitleを更新する
↓
追加ボタンまたはEnterでフォーム送信
↓
handleSubmitが実行される
↓
ページ再読み込みを防ぐ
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

## 16. 動作確認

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
- 入力欄が空になる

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

### 空文字

未入力で追加する。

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
- 入力した順番で末尾に追加される
- `key`の重複警告がない

---

## 17. よくあるミス

### `FormEvent`を使用する

今回の環境では非推奨警告が表示されるため、次を使用する。

```tsx
type SubmitEvent
```

```tsx
event: SubmitEvent<HTMLFormElement>
```

### importが未使用と表示される

`useState`と`SubmitEvent`をimportしただけでは未使用になる。

stateと`handleSubmit`まで実装すると警告は消える。

### `onSubmit`を付け忘れる

```tsx
<form onSubmit={handleSubmit}>
```

### ボタンが`type="button"`のまま

```tsx
<button type="submit">
```

へ変更する。

### `preventDefault()`を忘れる

フォーム送信時にページが再読み込みされる。

### `value`だけを指定する

`value`と`onChange`を両方設定する。

### state配列へ`push`する

避ける。

```tsx
todos.push(newTodo);
```

新しい配列を作って更新する。

### `crypto.randomUUID`に括弧がない

誤り：

```tsx
id: crypto.randomUUID
```

正しい書き方：

```tsx
id: crypto.randomUUID()
```

---

## 18. 最終確認

```bash
npm run lint
npm run build
```

確認すること：

- `FormEvent`の非推奨警告がない
- importの未使用警告がない
- lintが成功する
- buildが成功する
- Consoleにエラーがない
- TODO追加時にページが再読み込みされない

---

## 19. 発生したエラーの記録欄

```text
発生した現象：

入力した内容：

エラーメッセージ：

原因：

修正内容：

修正後の確認：
```

---

## 20. 完了条件

- [ ] `useState`を読み込んだ
- [ ] `SubmitEvent`を型として読み込んだ
- [ ] `FormEvent`を使用していない
- [ ] TODO配列をstateとして管理している
- [ ] 入力値をstateとして管理している
- [ ] inputへ`value`を設定している
- [ ] inputへ`onChange`を設定している
- [ ] formへ`onSubmit`を設定している
- [ ] 追加ボタンが`type="submit"`になっている
- [ ] `preventDefault()`を使用している
- [ ] `trim()`を使用している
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

## 21. 次の工程

次は次のファイルへ進む。

```text
develop_flow/06_toggle_todo.md
```

次の工程では、チェックボックス操作によってTODOの完了・未完了を切り替える。

扱う内容：

- checkboxの`checked`
- checkboxの`onChange`
- IDによるTODOの特定
- `map`による特定要素の更新
- オブジェクトのスプレッド構文
- stateと画面の同期

