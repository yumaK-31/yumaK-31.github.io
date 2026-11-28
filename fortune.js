const fortunes = [
  "大吉 🌸 今日は新しいことに挑戦するといい日！",
  "中吉 ☀️ 焦らず自分のペースで進めよう！",
  "小吉 🍀 小さな幸せに気づける一日になりそう！",
  "吉 🕊️ 誰かとの会話に素敵なヒントがありそう！",
  "末吉 🌙 今日は無理せず、自分を大切に！",
  "凶 ☔ ちょっと慎重に行動するといいかも！"
];

// ボタンと結果表示欄を取得
const fortuneButton = document.getElementById("fortuneButton");
const fortuneText = document.getElementById("fortune");

// ボタンがクリックされたときの処理
fortuneButton.addEventListener("click", function() {

  // ランダムな数字を生成
  const randomIndex = Math.floor(Math.random() * fortunes.length);

  // 選ばれた運勢を表示
  fortuneText.textContent = fortunes[randomIndex];

});
