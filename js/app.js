document.addEventListener("DOMContentLoaded", () => {

  const grid = document.getElementById("categoryGrid");
  const coinsEl = document.getElementById("coins");

  let coins = localStorage.getItem("coins") || 0;
  coinsEl.innerText = "Coins: " + coins;

  function createBtn(name) {
    const btn = document.createElement("button");
    btn.className = "cat-btn";
    btn.innerText = name.toUpperCase();

    btn.onclick = () => {
      localStorage.setItem("category", name);
      window.location = "quiz.html";
    };

    return btn;
  }

  Object.keys(quizData).forEach(cat => {
    grid.appendChild(createBtn(cat));
  });

});