# 07 TODOを削除する

## 1. 目的

削除ボタンを押したTODOだけを、TODO配列から削除できるようにする。

この工程では、CRUDの`Delete`を実装する。

---

## 2. 現在の状態

現在は次の機能が実装されている。

- TODOの一覧表示
- TODOの追加
- 完了・未完了の切り替え

削除ボタンは表示されているが、クリックしても何も起こらない。

---

## 3. 今回実装する内容

- 削除対象のTODO IDを受け取る
- `filter`で対象以外のTODOを残す
- 新しい配列でstateを更新する
- 同じタイトルのTODOを個別に削除する

---

## 4. 今回実装しない内容

- 削除前の確認画面
- 削除の取り消し
- TODOの編集
- 完了済みTODOの一括削除
- localStorage
- Playwrightテスト

---

## 5. 編集するファイル

```text
src/App.tsx
```

CSSは変更しない。

---

## 6. 削除関数を作る

`handleToggleTodo`の下に追加する。

```tsx
const handleDeleteTodo = (id: string) => {
  setTodos((currentTodos) =>
    currentTodos.filter((todo) => todo.id !== id),
  );
};
```

---

## 7. 処理の意味

### 引数の`id`

```tsx
const handleDeleteTodo = (id: string) => {
```

削除するTODOを識別するため、対象のIDを受け取る。

---

### `filter`

```tsx
currentTodos.filter((todo) => todo.id !== id)
```

`filter`は、条件が`true`になった要素だけを残した新しい配列を作る。

今回の条件は次のとおり。

```tsx
todo.id !== id
```

削除対象とIDが異なるTODOだけを残す。

```text
IDが異なる
→ true
→ 新しい配列に残す

IDが一致する
→ false
→ 新しい配列に残さない
```

---

## 8. 削除ボタンを変更する

現在の削除ボタンに`onClick`を追加する。

```tsx
<button
  type="button"
  aria-label={`${todo.title}を削除`}
  onClick={() => {
    handleDeleteTodo(todo.id);
  }}
>
  削除
</button>
```

---

## 9. 処理の流れ

```text
削除ボタンをクリックする
↓
onClickが実行される
↓
handleDeleteTodoへ対象IDを渡す
↓
filterで対象以外のTODOを残す
↓
setTodosでstateを更新する
↓
Reactが一覧を再表示する
```

---

## 10. 実装後の主要部分

```tsx
const handleDeleteTodo = (id: string) => {
  setTodos((currentTodos) =>
    currentTodos.filter((todo) => todo.id !== id),
  );
};
```

削除ボタン：

```tsx
<button
  type="button"
  aria-label={`${todo.title}を削除`}
  onClick={() => {
    handleDeleteTodo(todo.id);
  }}
>
  削除
</button>
```

---

## 11. 動作確認

開発サーバーを起動する。

```bash
npm run dev
```

### 個別削除

- 1件目の削除ボタンを押す
- 1件目だけが消える
- 他のTODOは残る
- 登録件数が1件減る

### 完了済みTODO

- 完了済みTODOを削除する
- 対象だけが消える

### 新しく追加したTODO

- TODOを追加する
- 追加したTODOを削除する
- 対象だけが消える

### すべて削除

- TODOを1件ずつ削除する
- 0件になると空状態のメッセージが表示される
- 登録件数が0件になる

---

## 12. 同じタイトルの確認

同じタイトルのTODOを2件追加する。

```text
レポートを書く
レポートを書く
```

片方だけ削除する。

確認すること：

- クリックしたTODOだけが削除される
- もう片方は残る

タイトルではなくIDで削除対象を判定しているため、同じタイトルでも個別に削除できる。

---

## 13. よくあるミス

### 条件を逆にする

誤り：

```tsx
currentTodos.filter((todo) => todo.id === id)
```

これでは削除対象だけが残る。

正しい条件：

```tsx
currentTodos.filter((todo) => todo.id !== id)
```

---

### タイトルで削除する

避ける。

```tsx
todo.title !== title
```

同じタイトルのTODOがすべて削除される可能性がある。

IDを使用する。

```tsx
todo.id !== id
```

---

### `splice`でstate配列を直接変更する

避ける。

```tsx
currentTodos.splice(index, 1);
```

今回は`filter`で新しい配列を作る。

---

### 関数をその場で実行する

誤り：

```tsx
onClick={handleDeleteTodo(todo.id)}
```

画面表示時に関数が実行されてしまう。

正しい書き方：

```tsx
onClick={() => {
  handleDeleteTodo(todo.id);
}}
```

---

### `onClick`を付けるボタンを間違える

編集ボタンではなく、削除ボタンへ設定する。

---

## 14. エラー時の確認

削除できない場合：

- 削除ボタンに`onClick`があるか
- `handleDeleteTodo`へ`todo.id`を渡しているか
- 条件が`!==`になっているか
- `setTodos`を呼び出しているか
- Consoleにエラーがないか

すべて消える場合：

- `filter`の条件が逆になっていないか
- IDではなくタイトルを使っていないか

---

## 15. 最終確認

```bash
npm run lint
npm run build
```

確認すること：

- lintが成功する
- buildが成功する
- Consoleにエラーがない
- 対象のTODOだけを削除できる
- 同じタイトルでも個別に削除できる

---

## 16. 発生したエラーの記録欄

```text
発生した現象：

削除しようとしたTODO：

期待した結果：

実際の結果：

原因：

修正内容：

修正後の確認：
```

---

## 17. 完了条件

- [ ] `handleDeleteTodo`を作成した
- [ ] 引数の型が`string`になっている
- [ ] `filter`を使用している
- [ ] 削除対象以外のTODOを残している
- [ ] IDで削除対象を判定している
- [ ] state配列を直接変更していない
- [ ] 削除ボタンへ`onClick`を設定した
- [ ] 対象のIDを関数へ渡している
- [ ] 1件だけ削除できる
- [ ] 完了済みTODOも削除できる
- [ ] 新しく追加したTODOも削除できる
- [ ] 同じタイトルでも個別に削除できる
- [ ] 0件になると空状態が表示される
- [ ] 登録件数が更新される
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する

---

## 18. 次の工程

次は次のファイルへ進む。

```text
develop_flow/08_edit_todo.md
```

次の工程では、TODOタイトルの編集機能を実装する。

扱う内容：

- 編集対象のID
- 編集中の入力値
- 編集モードへの切り替え
- 編集の確定
- 編集のキャンセル
- 空文字の登録防止
- `map`によるタイトル更新