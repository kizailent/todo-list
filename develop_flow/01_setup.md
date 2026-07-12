
# 01 React＋TypeScript＋Viteの環境構築

## 1. この工程の目的

React、TypeScript、Viteを使用するプロジェクトを作成し、初期状態のアプリが正常に動作することを確認する。

この工程では、TODOリストの画面や機能はまだ実装しない。

---

## 2. 現在の状態

まだ、次のプロジェクトは作成されていない。

```text
~/Document/webapp_tutorial/webapp-02-todo-list
```

この工程で、ViteのReact＋TypeScriptテンプレートを使用してプロジェクトを作成する。

---

## 3. 今回実施する内容

- Node.jsとnpmのバージョン確認
- 作業ディレクトリの確認
- Viteプロジェクトの作成
- React＋TypeScriptテンプレートの選択
- npmパッケージのインストール
- プロジェクト構成の確認
- `develop_flow`ディレクトリの作成
- 開発サーバーの起動
- 初期画面の表示確認
- lintの実行
- 本番ビルドの確認
- previewによる本番ビルドの確認

---

## 4. 今回実施しない内容

- TODOリストのHTML・JSX作成
- CSSの変更
- TODOの型定義
- TODO一覧の表示
- TODO追加機能
- Reactのstate
- props
- localStorage
- Playwright
- GitHub Actions
- GitHub Pages
- Viteの`base`設定
- 初期テンプレートの削除や整理

初期テンプレートのコードは、プロジェクトが正常に作成されたことを確認するため、この工程では変更しない。

---

## 5. 使用する技術

| 技術 | この工程での役割 |
|---|---|
| Node.js | JavaScript・TypeScriptの開発環境を動かす |
| npm | パッケージのインストールやコマンド実行を行う |
| Vite | プロジェクト作成、開発サーバー、本番ビルドを行う |
| React | UIをコンポーネントとして作成する |
| TypeScript | 型を使用してコードを書く |
| Oxlintまたはテンプレート付属のlintツール | コード上の問題を検査する |

使用されるパッケージやlintツールのバージョンは、プロジェクトを作成した時点のViteテンプレートによって決まる。

特定のバージョンを手動で固定せず、実際に生成された`package.json`を確認する。

---

## 6. Node.jsとnpmの確認

### 6.1 WSLのターミナルを開く

VS CodeをWSLへ接続した状態で、ターミナルを開く。

現在使用している環境がWSLであることを確認する。

```bash
uname -a
```

Ubuntuの情報や`WSL`に関する表示が含まれていることを確認する。

---

### 6.2 Node.jsのバージョン確認

次を実行する。

```bash
node -v
```

出力例：

```text
v22.x.x
```

このflow作成時点のViteでは、次のいずれかを満たすNode.jsが必要である。

```text
20.19以上
```

または、

```text
22.12以上
```

Node.jsのバージョンが条件を満たしていない場合は、プロジェクト作成を続けず、Node.jsを更新してから再度確認する。

---

### 6.3 npmのバージョン確認

次を実行する。

```bash
npm -v
```

バージョン番号が表示されれば、npmを実行できる。

例：

```text
10.x.x
```

npmの具体的なバージョン番号は、Node.jsのインストール状況によって異なる。

---

### 6.4 コマンドの場所を確認する

必要に応じて、Node.jsとnpmがどこから実行されているか確認する。

```bash
which node
which npm
```

WSL内のパスが表示されることを確認する。

Windows側のNode.jsとWSL側のNode.jsが混在している場合、予期しないエラーの原因になることがある。

---

## 7. 作業ディレクトリへ移動する

Webアプリ学習用のディレクトリへ移動する。

```bash
cd ~/Document/webapp_tutorial
```

現在地を確認する。

```bash
pwd
```

想定される表示：

```text
/home/ユーザー名/Document/webapp_tutorial
```

ディレクトリの内容を確認する。

```bash
ls
```

---

## 8. 同名ディレクトリの確認

プロジェクトを作成する前に、同名のディレクトリがすでに存在しないか確認する。

```bash
ls -ld webapp-02-todo-list
```

存在しない場合は、次のようなエラーが表示される。

```text
ls: cannot access 'webapp-02-todo-list': No such file or directory
```

これは問題ではない。

すでにディレクトリが存在する場合は、すぐにプロジェクト作成コマンドを実行しない。

先に次を確認する。

```bash
ls -la webapp-02-todo-list
```

既存ファイルがある状態でViteプロジェクトを作成すると、ファイルの上書きや競合が起きる可能性がある。

---

## 9. Viteプロジェクトを作成する

次のコマンドを実行する。

```bash
npm create vite@latest webapp-02-todo-list -- --template react-ts --no-interactive
```

### コマンドの意味

#### `npm create`

プロジェクト作成用のパッケージを実行する。

#### `vite@latest`

最新の`create-vite`を使用する。

#### `webapp-02-todo-list`

作成するディレクトリ名である。

次のディレクトリが作成される。

```text
~/Document/webapp_tutorial/webapp-02-todo-list
```

#### `--`

npmに渡す引数と、create-viteへ渡す引数を区切る。

#### `--template react-ts`

React＋TypeScriptテンプレートを使用する。

```text
react
```

だけを指定した場合は、JavaScriptテンプレートになる。

今回はTypeScriptを使用するため、次を指定する。

```text
react-ts
```

#### `--no-interactive`

対話形式の選択画面を省略し、指定した設定でプロジェクトを作成する。

---

## 10. create-viteのインストール確認が表示された場合

初めて実行する場合、次のような確認が表示されることがある。

```text
Need to install the following packages:
create-vite@...
Ok to proceed? (y)
```

内容を確認して、次を入力する。

```text
y
```

Enterキーを押す。

---

## 11. プロジェクトディレクトリへ移動する

作成が完了したら、プロジェクトディレクトリへ移動する。

```bash
cd webapp-02-todo-list
```

現在地を確認する。

```bash
pwd
```

想定される表示：

```text
/home/ユーザー名/Document/webapp_tutorial/webapp-02-todo-list
```

---

## 12. 初期ファイルを確認する

次を実行する。

```bash
ls -la
```

生成されるファイルは、Viteテンプレートのバージョンによって多少変化する可能性がある。

主に次のようなファイルやディレクトリが作成される。

```text
index.html
package.json
public/
src/
tsconfig.json
tsconfig.app.json
tsconfig.node.json
vite.config.ts
```

lint設定用のファイルなどが追加されている場合もある。

実際に作成されたファイルを基準として確認する。

---

## 13. ファイル構成を確認する

`node_modules`を除外して、深さ2までのファイルを確認する。

```bash
find . \
  -maxdepth 2 \
  -type f \
  -not -path "./node_modules/*" \
  | sort
```

想定される主な構成：

```text
.
├── index.html
├── package.json
├── public/
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

テンプレートの更新によって、ファイル名や内容が異なることがある。

---

## 14. npmパッケージをインストールする

次を実行する。

```bash
npm install
```

このコマンドによって、`package.json`に記載されたパッケージがインストールされる。

主に次が作成される。

```text
node_modules/
package-lock.json
```

### `node_modules`

React、Vite、TypeScriptなど、プロジェクトで使用するパッケージが保存される。

通常、内部のファイルを自分で編集しない。

### `package-lock.json`

実際にインストールしたパッケージの詳細なバージョンと依存関係が記録される。

自分で内容を書き換えない。

---

## 15. npm install後の確認

インストールが完了したら、次を確認する。

```bash
ls
```

次が存在することを確認する。

```text
node_modules
package-lock.json
package.json
```

パッケージの一覧を確認する場合は、次を実行する。

```bash
npm list --depth=0
```

主に次のパッケージが含まれていることを確認する。

- React
- React DOM
- TypeScript
- Vite
- React用Viteプラグイン
- Reactの型定義
- React DOMの型定義
- lintツール

表示されるバージョン番号は、プロジェクト作成時期によって異なる。

---

## 16. package.jsonを確認する

次を実行する。

```bash
cat package.json
```

`package.json`には、主に次の情報が記載されている。

- プロジェクト名
- npm scripts
- Reactなどの依存パッケージ
- ViteやTypeScriptなどの開発用パッケージ

### `dependencies`

アプリの実行に必要なパッケージが記載される。

主な例：

- `react`
- `react-dom`

### `devDependencies`

開発、型検査、ビルド、lintなどに使用するパッケージが記載される。

主な例：

- `typescript`
- `vite`
- `@vitejs/plugin-react`
- Reactの型定義
- lintツール

---

## 17. npm scriptsを確認する

利用できるnpm scriptsを確認する。

```bash
npm run
```

通常は、次のようなスクリプトが表示される。

```text
dev
build
lint
preview
```

### `dev`

開発サーバーを起動する。

### `build`

TypeScriptの確認と、本番用ファイルの生成を行う。

### `lint`

コードに問題がないか検査する。

### `preview`

本番用に生成されたファイルをローカルで表示する。

実際に使用できるscriptsは、生成された`package.json`を基準にする。

---

## 18. develop_flowディレクトリを作成する

次を実行する。

```bash
mkdir -p develop_flow
```

作成されたことを確認する。

```bash
ls -ld develop_flow
```

このディレクトリ内に、次のflowファイルを保存する。

```text
develop_flow/
├── 00_overview.md
└── 01_setup.md
```

ファイルはVS Codeから作成し、これまで作成した内容を貼り付ける。

---

## 19. VS Codeでプロジェクトを開く

プロジェクトのルートディレクトリにいる状態で、次を実行する。

```bash
code .
```

VS Codeのエクスプローラーに、次のようなファイルが表示されることを確認する。

- `develop_flow`
- `public`
- `src`
- `index.html`
- `package.json`
- `vite.config.ts`

`code`コマンドが使用できない場合は、VS Codeから手動で次のフォルダを開く。

```text
~/Document/webapp_tutorial/webapp-02-todo-list
```

---

## 20. 初期ファイルの役割

### `index.html`

ブラウザが最初に読み込むHTMLファイルである。

Reactアプリを表示するためのルート要素が含まれている。

---

### `src/main.tsx`

Reactアプリの開始地点である。

`App`コンポーネントを読み込み、HTML内のルート要素へ表示する。

`.tsx`は、TypeScriptの中でJSXを使用するファイルに付ける拡張子である。

---

### `src/App.tsx`

アプリ全体の中心となるReactコンポーネントである。

TODOリストの基本画面は、次の工程からこのファイルを中心に作成する。

---

### `src/App.css`

`App.tsx`で使用するスタイルが記載されている。

初期テンプレートのデザインが含まれている。

---

### `src/index.css`

ページ全体に適用されるスタイルが記載されている。

---

### `public`

画像など、加工せずそのまま公開するファイルを配置するためのディレクトリである。

---

### `package.json`

パッケージとnpm scriptsを管理する。

---

### `vite.config.ts`

Viteの設定を記述する。

GitHub Pages用の`base`設定は、デプロイ工程で追加する。

この工程では変更しない。

---

### `tsconfig.json`

TypeScript全体の設定をまとめるファイルである。

関連する別のTypeScript設定ファイルを参照している場合がある。

---

### `tsconfig.app.json`

主にReactアプリ側のTypeScript設定を管理する。

---

### `tsconfig.node.json`

主にVite設定ファイルなど、Node.js側で実行されるTypeScriptの設定を管理する。

---

## 21. 開発サーバーを起動する

プロジェクトのルートディレクトリで次を実行する。

```bash
npm run dev
```

次のようなURLが表示される。

```text
Local: http://localhost:5173/
```

ポート`5173`がすでに使用されている場合は、別のポートが表示されることがある。

ターミナルに表示された実際のURLをブラウザで開く。

---

## 22. 初期画面を確認する

ブラウザで、ViteのReact初期画面が表示されることを確認する。

主に次を確認する。

- ページが表示される
- ReactやViteのロゴが表示される
- ボタンを押すと表示が変化する
- CSSが適用されている
- ブラウザのConsoleにエラーがない

テンプレートのバージョンによって、初期画面のデザインや文章が異なる場合がある。

画面がTODOリストになっていなくても問題ない。

---

## 23. ブラウザのConsoleを確認する

ブラウザの開発者ツールを開く。

Chromeの場合：

```text
F12
```

または、

```text
右クリック
↓
検証
↓
Console
```

次を確認する。

- 赤いエラーが表示されていない
- JavaScriptの実行エラーがない
- ファイル読み込みエラーがない

Reactの開発モードに関する通常の案内表示は、エラーとは区別する。

---

## 24. 開発サーバーを停止する

動作確認が終わったら、開発サーバーを実行しているターミナルで次を入力する。

```text
Ctrl + C
```

終了確認が表示された場合は、画面の指示に従う。

---

## 25. lintを実行する

`package.json`に`lint`スクリプトが存在することを確認してから実行する。

```bash
npm run lint
```

エラーがない場合、正常に終了する。

テンプレートの初期状態でlintエラーが発生した場合は、次を確認する。

- Node.jsのバージョン
- `npm install`が成功したか
- `package.json`を変更していないか
- 初期ファイルを変更していないか
- ターミナルに表示された最初のエラー

警告とエラーは区別して確認する。

---

## 26. 本番ビルドを確認する

次を実行する。

```bash
npm run build
```

ビルドが成功すると、通常は次のディレクトリが作成される。

```text
dist/
```

確認する。

```bash
ls -la dist
```

`dist`には、本番公開用に生成されたHTML、CSS、JavaScriptなどが保存される。

`dist`内のファイルは、自分で直接編集しない。

元の`src`などを変更して、再度ビルドする。

---

## 27. previewを起動する

本番ビルドした内容をローカルで確認する。

```bash
npm run preview
```

ターミナルに表示されたURLをブラウザで開く。

例：

```text
http://localhost:4173/
```

次を確認する。

- 開発サーバーと同じ初期画面が表示される
- CSSが適用されている
- ボタンが動作する
- Consoleにエラーがない

確認後、ターミナルで次を入力して停止する。

```text
Ctrl + C
```

---

## 28. 開発サーバーとpreviewの違い

### `npm run dev`

開発中に使用する。

特徴：

- ファイル変更がすぐブラウザへ反映される
- 開発用のエラー表示がある
- ソースコードを編集しながら確認できる

### `npm run preview`

`npm run build`で作成された`dist`を確認する。

特徴：

- 本番用に生成されたファイルを表示する
- ソースコードを変更しても、再ビルドするまで反映されない
- 公開前の確認に使用する

---

## 29. 処理の流れ

今回のセットアップは、次の順番で進む。

```text
Node.jsとnpmを確認する
↓
webapp_tutorialへ移動する
↓
同名ディレクトリがないことを確認する
↓
Viteのreact-tsテンプレートを生成する
↓
プロジェクトディレクトリへ移動する
↓
npm installを実行する
↓
プロジェクト構成を確認する
↓
develop_flowを作成する
↓
開発サーバーを起動する
↓
初期画面を確認する
↓
lintを実行する
↓
本番ビルドを実行する
↓
previewで本番ビルドを確認する
```

---

## 30. 動作確認

### 開発サーバー

```bash
npm run dev
```

確認項目：

- [ ] ターミナルにエラーが表示されない
- [ ] ブラウザで初期画面が表示される
- [ ] CSSが適用されている
- [ ] 初期画面の操作が動作する
- [ ] Consoleに赤いエラーがない

---

### lint

```bash
npm run lint
```

確認項目：

- [ ] lintが正常終了する
- [ ] 初期テンプレートにエラーがない

---

### build

```bash
npm run build
```

確認項目：

- [ ] TypeScript関連のエラーがない
- [ ] Viteのビルドが成功する
- [ ] `dist`ディレクトリが作成される

---

### preview

```bash
npm run preview
```

確認項目：

- [ ] 本番ビルドした画面が表示される
- [ ] CSSが適用されている
- [ ] Consoleに赤いエラーがない

---

## 31. 正常系

- Node.jsとnpmのバージョンが表示される
- Viteプロジェクトが作成される
- `npm install`が成功する
- Reactの初期画面が表示される
- `npm run lint`が成功する
- `npm run build`が成功する
- `npm run preview`で初期画面が表示される

---

## 32. 異常系

- Node.jsがインストールされていない
- npmがインストールされていない
- Node.jsのバージョンが古い
- 同名ディレクトリがすでに存在する
- `npm install`が失敗する
- ネットワーク接続に失敗する
- 開発サーバーのポートが使用中
- ブラウザに何も表示されない
- lintに失敗する
- TypeScriptのビルドに失敗する
- previewで画面が表示されない

---

## 33. よくあるミス

### 作業ディレクトリを間違える

プロジェクト作成前に必ず次を確認する。

```bash
pwd
```

---

### JavaScriptテンプレートを選択する

今回使用するテンプレートは次である。

```text
react-ts
```

次ではない。

```text
react
```

---

### プロジェクト名を間違える

正しい名前：

```text
webapp-02-todo-list
```

---

### `npm install`前に開発サーバーを起動する

パッケージがインストールされていない場合、Viteなどを実行できない。

先に次を実行する。

```bash
npm install
```

---

### プロジェクト外でnpmコマンドを実行する

npm scriptsは、`package.json`があるディレクトリで実行する。

確認する。

```bash
pwd
ls package.json
```

---

### `node_modules`を編集する

`node_modules`はインストールされた外部パッケージである。

自分で編集しない。

---

### `dist`を直接編集する

`dist`はビルドによって自動生成される。

修正する場合は、`src`内のファイルなどを変更して再ビルドする。

---

### 開発サーバーを複数起動する

複数のターミナルで`npm run dev`を実行すると、別のポートが使用される場合がある。

使用中の開発サーバーを確認し、不要なものは`Ctrl + C`で停止する。

---

### Windows側とWSL側のNode.jsを混在させる

次で、使用している実行ファイルを確認する。

```bash
which node
which npm
```

Windows側のパスが表示されている場合は、環境設定を確認する。

---

## 34. エラー時の確認方法

エラーが発生した場合、ターミナルの最後の1行だけではなく、最初に表示されたエラーから確認する。

記録する内容：

```text
実行したコマンド：

現在のディレクトリ：

Node.jsのバージョン：

npmのバージョン：

最初に表示されたエラー：

エラー全体：

実行前に変更した内容：
```

確認用コマンド：

```bash
pwd
node -v
npm -v
ls -la
cat package.json
```

---

## 35. 主なエラー例

### `node: command not found`

Node.jsがWSL内で利用できない。

確認：

```bash
which node
```

---

### `npm: command not found`

npmがWSL内で利用できない。

確認：

```bash
which npm
```

---

### Node.jsのバージョン警告

Viteが要求するNode.jsのバージョンを満たしていない可能性がある。

確認：

```bash
node -v
```

この場合はプロジェクト作成を続けず、Node.jsの更新を行う。

---

### 対象ディレクトリが空ではない

次を確認する。

```bash
ls -la webapp-02-todo-list
```

既存ファイルを確認せずに上書きしない。

---

### `EADDRINUSE`

使用しようとしたポートがすでに使われている。

不要な開発サーバーを停止する。

または、Viteが表示した別のURLを使用する。

---

### `Missing script`

`package.json`に、実行しようとしたscriptが存在しない。

確認：

```bash
npm run
```

実際に表示されたscript名を使用する。

---

### ブラウザが真っ白になる

次を確認する。

- ターミナルのエラー
- ブラウザのConsole
- 開いているURL
- 開発サーバーが停止していないか
- `src/main.tsx`を誤って変更していないか

---

## 36. 発生したエラーの記録欄

```text
発生日時：

実行したコマンド：

現在のディレクトリ：

発生した現象：

エラーメッセージ：

原因：

修正内容：

修正後の確認：

再発防止：
```

---

## 37. この工程で学ぶ内容

- Node.jsとnpmの役割
- Viteによるプロジェクト作成
- React＋TypeScriptテンプレートの指定方法
- `package.json`の役割
- `dependencies`と`devDependencies`
- npm scripts
- `src/main.tsx`の役割
- `src/App.tsx`の役割
- `.tsx`ファイルの意味
- TypeScript設定ファイルの役割
- 開発サーバーとpreviewの違い
- 本番ビルド
- `node_modules`と`dist`の役割
- 実際に生成されたファイルを確認する重要性

---

## 38. 完了条件

次をすべて満たしたら、この工程は完了とする。

- [ ] WSL内でNode.jsを実行できる
- [ ] WSL内でnpmを実行できる
- [ ] Node.jsのバージョンがViteの条件を満たしている
- [ ] `webapp-02-todo-list`が作成されている
- [ ] React＋TypeScriptテンプレートが使用されている
- [ ] `npm install`が成功している
- [ ] `node_modules`が作成されている
- [ ] `package-lock.json`が作成されている
- [ ] `package.json`の内容を確認している
- [ ] npm scriptsを確認している
- [ ] `develop_flow`ディレクトリが作成されている
- [ ] `00_overview.md`が保存されている
- [ ] `01_setup.md`が保存されている
- [ ] `npm run dev`で初期画面が表示される
- [ ] ブラウザのConsoleにエラーがない
- [ ] `npm run lint`が成功する
- [ ] `npm run build`が成功する
- [ ] `dist`ディレクトリが作成される
- [ ] `npm run preview`で初期画面が表示される
- [ ] 初期テンプレートのコードをまだ変更していない
- [ ] TODOリストの機能をまだ実装していない

---

## 39. 次の工程

次は次のファイルへ進む。

```text
develop_flow/02_semantic_layout.md
```

次の工程では、初期テンプレートを整理し、意味のあるHTML要素を使用してTODOリストの静的な画面構造を作成する。

まだTODO追加などの機能は実装しない。

