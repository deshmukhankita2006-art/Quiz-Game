document.addEventListener("DOMContentLoaded", () => {

  let score = parseInt(localStorage.getItem("score")) || 0;
  let coins = parseInt(localStorage.getItem("coins")) || 0;

  function getLevel(c){
    if(c >= 200) return "🔥 Pro";
    if(c >= 100) return "⭐ Intermediate";
    return "🟢 Beginner";
  }

  document.getElementById("score").innerText =
    "🎯 Score: " + score;

  document.getElementById("coins").innerText =
    "💰 Coins: " + coins;

  document.getElementById("level").innerText =
    "🚀 Level: " + getLevel(coins);

});

function restart(){
  window.location = "quiz.html";
}

function goHome(){
  window.location = "index.html";
}