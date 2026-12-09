const gameStart = document.getElementById("game-start");
const gamePlay = document.getElementById("game-play");
const gameEnd = document.getElementById("game-end");
const gameProgress = document.getElementById("game-progress");
const gameScore = document.getElementById("game-score");
const gameTime = document.getElementById("game-time");
const gameTimeBar = document.getElementById("game-time-bar");
const gameQuestion = document.getElementById("game-question");
const gameOptions = document.getElementById("game-options");
const gameFeedback = document.getElementById("game-feedback");
const gameRank = document.getElementById("game-rank");
const gameResult = document.getElementById("game-result");

let gameQuestions = [];
let questionIndex = 0;
let score = 0;
let streak = 0;
let secondsLeft = 10;
let timerId = null;
let answering = false;

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

async function loadGameQuestions() {
  try {
    const response = await fetch("../datos/solstice-quiz.json");
    if (!response.ok) throw new Error("Could not load quiz data");
    gameQuestions = await response.json();
  } catch (error) {
    gameQuestions = [
      { question: "Around which date does the Winter Solstice take place?", options: ["21 or 22 December", "25 or 26 December", "1 January"], answer: "21 or 22 December" },
      { question: "Which city celebrates Burning the Clocks?", options: ["London", "Brighton", "Manchester"], answer: "Brighton" },
      { question: "In which county is Stonehenge located?", options: ["Cornwall", "Wiltshire", "Yorkshire"], answer: "Wiltshire" },
      { question: "Which festival takes place in Penzance, Cornwall?", options: ["Montol Festival", "Burning the Clocks", "Yule Day"], answer: "Montol Festival" },
      { question: "Which plant is traditionally used as an evergreen decoration?", options: ["Oak", "Holly", "Rose"], answer: "Holly" },
      { question: "How many days did Anglo-Saxons and Vikings celebrate Yule?", options: ["7 days", "12 days", "31 days"], answer: "12 days" },
      { question: "What does \"Yuletide\" describe?", options: ["The summer holiday", "The Christmas period", "The spring festival"], answer: "The Christmas period" },
      { question: "What does the Winter Solstice symbolise?", options: ["The start of summer", "The triumph of light over darkness", "The first day of spring"], answer: "The triumph of light over darkness" }
    ];
  }
}

function startGame() {
  clearInterval(timerId);
  gameQuestions = shuffle(gameQuestions).slice(0, 8);
  questionIndex = 0;
  score = 0;
  streak = 0;
  gameStart.classList.add("hidden");
  gameEnd.classList.add("hidden");
  gamePlay.classList.remove("hidden");
  gameScore.textContent = "0";
  showQuestion();
}

function showQuestion() {
  if (questionIndex >= gameQuestions.length) {
    endGame();
    return;
  }

  answering = false;
  secondsLeft = 10;
  gameFeedback.textContent = "";
  gameProgress.textContent = `${questionIndex + 1} / ${gameQuestions.length}`;
  gameQuestion.textContent = gameQuestions[questionIndex].question;
  gameOptions.innerHTML = "";
  gameTime.textContent = "10 seconds";
  gameTimeBar.style.width = "100%";
  gameTimeBar.className = "h-full w-full rounded-full bg-[#f3c969] transition-all duration-1000";

  shuffle(gameQuestions[questionIndex].options).forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.className = "rounded-xl border border-[rgba(255,248,233,0.12)] px-5 py-4 text-left text-[#fff8e9] transition-colors hover:border-[#f3c969] hover:bg-[#192631]";
    button.addEventListener("click", () => chooseAnswer(option, button));
    gameOptions.appendChild(button);
  });

  timerId = setInterval(() => {
    secondsLeft -= 1;
    gameTime.textContent = `${secondsLeft} second${secondsLeft === 1 ? "" : "s"}`;
    gameTimeBar.style.width = `${secondsLeft * 10}%`;

    if (secondsLeft <= 3) {
      gameTimeBar.className = "h-full w-full rounded-full bg-[#d76665] transition-all duration-1000";
    }

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      streak = 0;
      chooseAnswer(null, null);
    }
  }, 1000);
}

function chooseAnswer(selectedAnswer, selectedButton) {
  if (answering) return;
  answering = true;
  clearInterval(timerId);

  const current = gameQuestions[questionIndex];
  const isCorrect = selectedAnswer === current.answer;
  const buttons = gameOptions.querySelectorAll("button");

  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === current.answer) {
      button.className = "rounded-xl border border-[#6fa88a] bg-[#6fa88a]/15 px-5 py-4 text-left text-[#6fa88a]";
    } else if (button === selectedButton) {
      button.className = "rounded-xl border border-[#d76665] bg-[#d76665]/15 px-5 py-4 text-left text-[#d76665]";
    }
  });

  if (isCorrect) {
    streak += 1;
    const points = 100 + (secondsLeft * 5) + (streak >= 3 ? 50 : 0);
    score += points;
    gameScore.textContent = score;
    gameFeedback.textContent = streak >= 3 ? `Correct! +${points} points · ${streak} in a row!` : `Correct! +${points} points`;
    gameFeedback.className = "mb-0 mt-4 min-h-[24px] text-center font-bold text-[#6fa88a]";
  } else {
    streak = 0;
    gameFeedback.textContent = selectedAnswer ? "Not quite. The light will guide you!" : "Time is up!";
    gameFeedback.className = "mb-0 mt-4 min-h-[24px] text-center font-bold text-[#d76665]";
  }

  questionIndex += 1;
  setTimeout(() => showQuestion(), 900);
}

function endGame() {
  clearInterval(timerId);
  gamePlay.classList.add("hidden");
  gameEnd.classList.remove("hidden");

  let rank = "Winter Explorer";
  if (score >= 1100) rank = "Solstice Master";
  else if (score >= 700) rank = "Light Seeker";

  gameRank.textContent = rank;
  gameResult.textContent = `You earned ${score} points.`;
}

document.getElementById("start-game").addEventListener("click", startGame);
document.getElementById("restart-game").addEventListener("click", startGame);
loadGameQuestions();

const answerDialog = document.getElementById("answer-dialog");
const answerValue = document.getElementById("answer-dialog-value");

document.querySelectorAll("[data-answer]").forEach((button) => {
  button.addEventListener("click", () => {
    const isFalse = button.dataset.answer === "False";
    answerValue.textContent = `${isFalse ? "👎" : "👍"} ${button.dataset.answer}`;
    answerValue.className = `m-0 inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-2xl font-bold ${isFalse ? "bg-[#d76665]/15 text-[#d76665]" : "bg-[#6fa88a]/15 text-[#6fa88a]"}`;
    answerDialog.showModal();
  });
});

document.getElementById("close-answer-dialog").addEventListener("click", () => {
  answerDialog.close();
});

answerDialog.addEventListener("click", (event) => {
  if (event.target === answerDialog) {
    answerDialog.close();
  }
});
