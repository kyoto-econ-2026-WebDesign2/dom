# DOM操作 - JavaScriptの基礎

このプロジェクトは、JavaScriptでDOM（Document Object Model）を操作する基本的な例です。

## 📋 プロジェクト概要

ボタンをクリックすると、ページに隠れているテキストが表示される簡単なインタラクティブなサンプルです。

## 🎯 DOMの3つの主要操作

### 1. **DOM要素の取得**
```javascript
const button = document.getElementById("magic-button");
const area = document.getElementById("display-area");
```
- `document.getElementById()` を使用して、HTMLの要素をJavaScriptから「見つける」
- HTMLの `id` 属性で指定した要素を取得

### 2. **イベントリスナーの設定**
```javascript
button.addEventListener("click", function () {
  // クリック時の処理
});
```
- `addEventListener()` でボタンのクリックイベントを監視
- ユーザーの操作（クリック）を「感知」して実行する処理を登録

### 3. **DOM要素の更新**
```javascript
area.textContent = message;
```
- `textContent` プロパティでテキストを書き込む
- HTMLの内容を動的に変更

## 🔧 ファイル構成

| ファイル | 役割 |
|---------|------|
| `index.html` | ページの骨組み（HTML要素を定義） |
| `style.css` | デザイン（見た目を整える） |
| `script.js` | 動作（DOMを操作して機能を実現） |

## 💡 DOM操作の流れ

1. **準備** → 変数に表示するメッセージをセット
2. **検索** → `getElementById()` でHTML要素をJavaScriptから探す
3. **監視** → `addEventListener()` でボタンのクリックを待つ
4. **実行** → クリックされたら `textContent` で内容を表示

## 🎨 HTMLの構造

```html
<!-- ボタン要素 -->
<button id="magic-button">ここをクリック！</button>

<!-- テキスト表示エリア -->
<p id="display-area"></p>
```

- `id` 属性は「要素の名札」 → JavaScriptから指定して要素を取得できる
- ボタンと表示エリアに個別の `id` を付けることで、JavaScriptから操作可能に

## 🚀 使い方

1. `index.html` をブラウザで開く
2. 「ここをクリック！」ボタンをクリック
3. 下にメッセージが表示される

## 📚 重要なDOM操作メソッド

| メソッド | 説明 |
|---------|------|
| `document.getElementById()` | IDで要素を取得 |
| `querySelector()` | CSSセレクタで要素を取得 |
| `addEventListener()` | イベント（クリックなど）を監視 |
| `textContent` | テキストを取得・設定 |
| `innerHTML` | HTMLを取得・設定 |
| `classList` | クラス名を追加・削除 |

## 📝 応用例

DOMの同じ操作方法で、以下のようなことも可能です：

- フォーム入力値の取得
- 要素の表示・非表示の切り替え
- CSS クラスの追加・削除
- 複数の要素の一括操作
