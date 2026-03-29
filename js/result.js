// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {

  let score = parseInt(localStorage.getItem("score")) || 0;
  let coins = parseInt(localStorage.getItem("coins")) || 0;

  // ================= LEVEL =================
  function getLevel(coins){
    if(coins >= 200) return "🔥 Pro";
    if(coins >= 100) return "⭐ Intermediate";
    return "🟢 Beginner";
  }

  // ================= PERFORMANCE =================
  function getMessage(score){
    if(score >= 15) return "🔥 Excellent!";
    if(score >= 8) return "👍 Good Job!";
    return "🙂 Keep Practicing!";
  }

  // ================= UI UPDATE =================
  function updateResult(){

    let scoreEl = document.getElementById("score");
    let coinsEl = document.getElementById("coins");
    let levelEl = document.getElementById("level");

    if(scoreEl) scoreEl.innerText = "Score: " + score + " / 20";
    if(coinsEl) coinsEl.innerText = "💰 Coins: " + coins;
    if(levelEl) levelEl.innerText = "Level: " + getLevel(coins);

    // ================= MESSAGE ADD =================
    let msg = document.createElement("p");
    msg.innerText = getMessage(score);
    msg.style.marginTop = "10px";
    msg.style.fontSize = "18px";

    document.querySelector(".result-box").appendChild(msg);
  }

  // ================= RUN =================
  updateResult();

});

// ================= ACTIONS =================
function restart(){
  window.location = "quiz.html"; // 🔥 direct replay
}

function goHome(){
  window.location = "index.html";
}