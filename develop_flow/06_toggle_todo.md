# 06 TODOの完了状態を切り替える

## 1. 目的

チェックボックスを操作して、TODOの完了・未完了を切り替えられるようにする。

この工程ではCRUDの`Update`のうち、`completed`の更新を実装する。

---

## 2. 現在の状態

TODO配列は`useState`で管理されている。

```tsx
const [todos, setTodos] =
  useState<Todo[]>(initialTodos);
```

チェックボックスには`defaultChecked`が設定されているが、操作結果はTODOのstateへ保存されていない。

そのため、別のstate更新が起きると、画面とTODOデータが一致しなくなる可能性がある。

---

## 3. 今回実装する内容

- IDから更新対象のTODOを特定する
- `completed`を反転する
- `map`で新しいTODO配列を作る
- checkboxをstateと同期する
- 完了から未完了へ戻せるようにする

---

## 4. 今回実装しない内容

- TODOタイトルの編集
- TODOの削除
- フィルター
- 未完了件数
- localStorage
- コンポーネント分割
- Playwrightテスト

---

## 5. 編集するファイル

```text
src/App.tsx
```

CSSは原則として変更しない。

---

## 6. 完了状態を切り替える関数を作る

`handleSubmit`の下へ追加する。

```tsx
const handleToggleTodo = (id: string) => {
  setTodos((currentTodos) =>
    currentTodos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
          }
        : todo,
    ),
  );
};
```

---

## 7. 処理の意味

### 引数の`id`

```tsx
const handleToggleTodo = (id: string) => {
```

どのTODOを更新するかを識別するため、対象のIDを受け取る。

---

### `map`

```tsx
currentTodos.map((todo) => ...)
```

TODOを1件ずつ確認し、新しい配列を作る。

```text
現在のTODO配列
↓
1件ずつIDを確認
↓
対象だけ更新
↓
新しいTODO配列を作成
```

---

### IDの比較

```tsx
todo.id === id
```

現在確認しているTODOが、チェックされたTODOかを判定する。

---

### オブジェクトのスプレッド構文

```tsx
{
  ...todo,
  completed: !todo.completed,
}
```

`...todo`によって、現在のTODOのプロパティを新しいオブジェクトへコピーする。

```tsx
{
  id: todo.id,
  title: todo.title,
  completed: todo.completed,
}
```

その後に書いた`completed`で、元の値を上書きする。

---

### `!todo.completed`

```tsx
completed: !todo.completed
```

`!`は真偽値を反転する。

| 変更前 | 変更後 |
|---|---|
| `false` | `true` |
| `true` | `false` |

そのため、同じ関数で完了と未完了の両方を切り替えられる。

---

### 対象ではないTODO

```tsx
: todo
```

IDが一致しないTODOは、そのまま新しい配列へ入れる。

---

## 8. checkboxを変更する

現在：

```tsx
<input
  id={`todo-${todo.id}`}
  type="checkbox"
  defaultChecked={todo.completed}
/>
```

変更後：

```tsx
<input
  id={`todo-${todo.id}`}
  type="checkbox"
  checked={todo.completed}
  onChange={() => {
    handleToggleTodo(todo.id);
  }}
/>
```

---

## 9. `checked`

```tsx
checked={todo.completed}
```

チェック状態をTODOのstateから受け取る。

```text
completed: false
→ チェックなし

completed: true
→ チェックあり
```

これにより、checkboxの表示とTODOデータが常に一致する。

---

## 10. `onChange`

```tsx
onChange={() => {
  handleToggleTodo(todo.id);
}}
```

チェック状態が変更されたとき、対象TODOのIDを渡して更新関数を実行する。

処理の流れは次のとおり。

```text
チェックボックスを操作
↓
onChangeが実行される
↓
handleToggleTodoへIDを渡す
↓
対象TODOのcompletedを反転
↓
setTodosでstateを更新
↓
Reactが一覧を再表示
↓
checkedへ新しいcompletedが反映される
```

---

## 11. `defaultChecked`との違い

### `defaultChecked`

```tsx
defaultChecked={todo.completed}
```

最初に表示するときのチェック状態だけを設定する。

その後の状態はブラウザ側で管理される。

### `checked`

```tsx
checked={todo.completed}
```

常にReactのstateからチェック状態を受け取る。

今回はこちらを使用する。

```text
TODOデータが正本
↓
checkboxの表示を決める
```

`checked`を設定する場合は、状態を更新するための`onChange`も必要である。

---

## 12. 実装後の主要部分

```tsx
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

  const handleToggleTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo,
      ),
    );
  };

  return (
    // 省略
  );
}
```

checkbox部分：

```tsx
<div className="todo-item_content">
  <input
    id={`todo-${todo.id}`}
    type="checkbox"
    checked={todo.completed}
    onChange={() => {
      handleToggleTodo(todo.id);
    }}
  />

  <label htmlFor={`todo-${todo.id}`}>
    {todo.title}
  </label>
</div>
```

---

## 13. 動作確認

開発サーバーを起動する。

```bash
npm run dev
```

### 未完了から完了

- 未完了TODOのチェックボックスを選択する
- チェックが付く
- タイトルに取り消し線が付く

### 完了から未完了

- 完了済みTODOのチェックを外す
- チェックが消える
- 取り消し線が消える

### 複数TODO

- 1件だけ切り替える
- 他のTODOの状態が変わらない

### 新しく追加したTODO

- 新しいTODOを追加する
- 最初は未完了で表示される
- チェックして完了状態へ変更できる
- 再び未完了へ戻せる

### タイトルクリック

- TODOタイトルをクリックする
- 対応するチェックボックスだけが切り替わる

---

## 14. state更新の確認

必要に応じて、一時的に`App`関数内へ追加する。

```tsx
console.log(todos);
```

チェックを切り替えたときに、対象TODOの`completed`が変化することを確認する。

確認後は削除する。

---

## 15. よくあるミス

### `defaultChecked`を残す

次へ変更する。

```tsx
checked={todo.completed}
```

---

### `checked`だけを設定する

`onChange`がないと、checkboxを変更できず、Reactの警告が出る。

```tsx
checked={todo.completed}
onChange={() => {
  handleToggleTodo(todo.id);
}}
```

---

### TODOを直接変更する

避ける。

```tsx
todo.completed = !todo.completed;
```

新しいオブジェクトを作る。

```tsx
{
  ...todo,
  completed: !todo.completed,
}
```

---

### `map`のすべてのTODOを反転する

誤り：

```tsx
currentTodos.map((todo) => ({
  ...todo,
  completed: !todo.completed,
}))
```

これでは全件の状態が変わる。

IDが一致するTODOだけを更新する。

---

### `id`の比較がない

```tsx
todo.id === id
```

を使用して対象を限定する。

---

### `onClick`をlabelとcheckboxの両方へ設定する

二重に処理されて、元の状態へ戻る可能性がある。

checkboxの`onChange`だけで処理する。

---

## 16. 最終確認

```bash
npm run lint
npm run build
```

確認すること：

- lintが成功する
- buildが成功する
- checkboxに関する警告がない
- Consoleにエラーがない
- 対象のTODOだけが更新される

---

## 17. 発生したエラーの記録欄

```text
発生した現象：

操作したTODO：

期待した状態：

実際の状態：

原因：

修正内容：

修正後の確認：
```

---

## 18. 完了条件

- [ ] `handleToggleTodo`を作成した
- [ ] 引数の型が`string`になっている
- [ ] `setTodos`の関数形式を使用している
- [ ] `map`で新しい配列を作っている
- [ ] IDが一致するTODOだけを更新している
- [ ] オブジェクトのスプレッド構文を使用している
- [ ] `completed`を`!`で反転している
- [ ] `defaultChecked`を削除した
- [ ] `checked={todo.completed}`を設定した
- [ ] checkboxへ`onChange`を設定した
- [ ] 未完了から完了へ変更できる
- [ ] 完了から未完了へ戻せる
- [ ] 他のTODOの状態は変わらない
- [ ] 新しく追加したTODOも切り替えられる
- [ ] ConsoleにReactの警告がない
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する

---

## 19. 次の工程

次は次のファイルへ進む。

```text
develop_flow/07_delete_todo.md
```

次の工程では、削除ボタンから対象のTODOを削除する。

扱う内容：

- IDによる削除対象の特定
- `filter`
- 新しい配列によるstate更新
- 同じタイトルのTODOを個別に削除する方法