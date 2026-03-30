document.addEventListener("DOMContentLoaded", () => {

  let cat = localStorage.getItem("category") || "math";

  let allQ = quizData[cat];

  let index = 0;
  let score = 0;
  let coins = 0;
  let time = 60;

  let timer;

  const title = document.getElementById("title");
  const question = document.getElementById("question");
  const answers = document.getElementById("answers");
  const scoreEl = document.getElementById("score");
  const timeEl = document.getElementById("time");
  const levelEl = document.getElementById("level");
  const progress = document.getElementById("progress");
  const progressFill = document.getElementById("progressFill");

  title.innerText = cat.toUpperCase() + " QUIZ";

  function getLevel(c){
    if(c >= 200) return "🔥 Pro";
    if(c >= 100) return "⭐ Intermediate";
    return "🟢 Beginner";
  }

  function loadQ(){

    if(index >= allQ.length){
      endGame();
      return;
    }

    let current = allQ[index];

    question.innerText = current.question;
    progress.innerText = `Question ${index+1}/${allQ.length}`;

    // progress bar
    let percent = ((index+1)/allQ.length)*100;
    progressFill.style.width = percent + "%";

    answers.innerHTML = "";

    current.options.forEach(opt => {
      let btn = document.createElement("button");
      btn.innerText = opt;

      btn.onclick = () => {

        if(opt === current.answer){
          score++;
          coins += 10;
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
        }

        scoreEl.innerText = score;
        levelEl.innerText = getLevel(coins);

        setTimeout(()=>{
          index++;
          loadQ();
        },600);
      };

      answers.appendChild(btn);
    });
  }

  function startTimer(){
    timer = setInterval(()=>{
      time--;
      timeEl.innerText = time;

      if(time <= 0){
        clearInterval(timer);
        endGame();
      }
    },1000);
  }

  function endGame(){
    localStorage.setItem("score", score);
    localStorage.setItem("coins", coins);
    window.location = "result.html";
  }

  loadQ();
  startTimer();

});