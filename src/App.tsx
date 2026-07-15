import { useState, type SubmitEvent, } from "react";

import "./App.css";


type Todo = {id:string; title:string; completed:boolean;};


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
]

// デバッグ用
// const todos: Todo[] = []


function App() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTodoTitle, setNewTodoTitle] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>,)=> {
    event.preventDefault();
    const trimmendTitle = newTodoTitle.trim();

    if (trimmendTitle === "") {return;}

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: trimmendTitle,
      completed: false,
    };

    setTodos((currentTodos) => [
      ...currentTodos,
      newTodo,
    ]);

    setNewTodoTitle("");
  }

  const handleToggleTodo = (id: string) => {
    setTodos((currentTodos) =>
    currentTodos.map((todo) =>
      todo.id===id ? {
        ...todo, completed: !todo.completed,
      }: todo,
    ),);
  }

  const handleDeleteTodo = (id:string) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    );
  };

  return (
    <main className="app">
      <section className="todo-app" aria-labelledby="app-title">
        <header className="todo-app_header">
          <h1 id="app-title">TODO List</h1>
          <p>やることを追加して管理します。</p>
        </header>

        <form className="todo-form" onSubmit={handleSubmit}>
          <div className="todo-form_field">
            <label htmlFor="todo-title">
              新しいTODO
            </label>
            <input 
            id="todo-title" name="todo-title" 
            type="text" placeholder="例：レポートを書く" 
            autoComplete="off" value={newTodoTitle} 
            onChange={(event)=> {setNewTodoTitle(event.target.value)}} 
            required/>
          </div>
          <button type="submit">追加</button>
        </form>

        <section className="todo-list-section" aria-labelledby="todo-list-title">
          <div className="todo-list-section_header">
            <h2 id="todo-list-title">TODO一覧</h2>
            <p>登録<strong>{todos.length}件</strong></p>
          </div>
          {todos.length ===0 ?(
            <p className="todo-list_empty">TODOはまだありません。</p>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li className="todo-item" key={todo.id}>
                  <div className="todo-item_content">
                    <input id={`todo-${todo.id}`} type="checkbox" defaultChecked={todo.completed} 
                    onChange={() => {handleToggleTodo(todo.id)}} />
                    <label htmlFor={`todo-${todo.id}`}>
                      {todo.title}
                    </label>
                  </div>
                  <div className="tood-item_actions">
                    <button type="button">編集</button>
                    <button type="button" aria-label={`${todo.title}を削除`}
                    onClick={() => {handleDeleteTodo(todo.id)}}
                    >削除</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        <footer className="todo-footer">
          <fieldset className="todo-filters">
            <legend>表示するTODO</legend>
            <div className="todo-filters_buttons">
              <button type="button" aria-pressed="true">すべて</button>
              <button type="button" aria-pressed="false">未完了</button>
              <button type="button" aria-pressed="false">完了済み</button>
            </div>
          </fieldset>
          <button type="button">完了済みを削除</button>
        </footer>
      </section>
    </main>
  )
}

export default App
