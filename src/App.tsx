import "./App.css";

function App() {
  return (
    <main className="app">
      <section className="todo-app" aria-labelledby="app-title">
        <header className="todo-app_header">
          <h1 id="app-title">TODO List</h1>
          <p>やることを追加して管理します。</p>
        </header>

        <form className="todo-form">
          <div className="todo-form_field">
            <label htmlFor="todo-title">
              新しいTODO
            </label>
            <input id="todo-title" name="todo-title" type="text" placeholder="例：レポートを書く" autoComplete="off" />
          </div>
          <button type="button">追加</button>
        </form>

        <section className="todo-list-section" aria-labelledby="todo-list-title">
          <div className="todo-list-section_header">
            <h2 id="todo-list-title">TODO一覧</h2>
            <p>未完了<strong>2件</strong></p>
          </div>
          <ul className="todo-list">
            <li className="todo-item">
              <div className="todo-item_content">
                <input id="todo-1" type="checkbox" />
                <label htmlFor="todo-1">Reactの基本を学ぶ</label>
              </div>
              <div className="todo-item_actions">
                <button type="button">編集</button>
                <button type="button" aria-label="Reactの基本を学ぶを削除">削除</button>
              </div>
            </li>
            <li className="todo-item">
              <div className="todo-item_content">
                <input id="todo-2" type="checkbox" defaultChecked />
                <label htmlFor="todo-2">静的な画面構造を作る</label>
              </div>
              <div className="todo-item_actions">
                <button type="button">編集</button>
                <button type="button" aria-label="静的ながめん構造を作るを削除">削除</button>
              </div>
            </li>
          </ul>
          <p className="todo-list_empty" hidden>TODOはまだありません。</p>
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
