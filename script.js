// ① 変数：飛び出す内容を「message」という箱に入れて準備する
const message = "JavaScriptの世界へようこそ！";

// ② DOM：HTMLの「ボタン」と「飛び出す場所」をセンサーで見つける
const button = document.getElementById("magic-button");
const area = document.getElementById("display-area");

// ③ システム：ボタンが「クリック（変化）」されたら、中の処理を実行する
button.addEventListener("click", function () {
  // 変数の箱の中身を、HTMLの場所に飛び出させる（書き込む）
  area.textContent = message;
});