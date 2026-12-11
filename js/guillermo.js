const rounds = [
  {
    answer: "Big Ben",
    clues: [
      "It is in London.",
      "It is next to the River Thames.",
      "It strikes midnight before the fireworks."
    ]
  },
  {
    answer: "Singing Auld Lang Syne",
    clues: [
      "People do this after midnight.",
      "They link their arms together.",
      "It is about friendship and old times."
    ]
  },
  {
    answer: "The midnight countdown",
    clues: [
      "It happens on the 31st of December.",
      "People count down the final ten seconds.",
      "Everyone shouts, “Happy New Year!”"
    ]
  },
  {
    answer: "A pub",
    clues: [
      "It is a traditional British place to go out.",
      "People meet friends there to celebrate.",
      "It is very popular on New Year’s Eve."
    ]
  }
];

const gameProgress = document.getElementById("game-progress");
const gameTitle = document.getElementById("game-title");
const gameClues = document.getElementById("game-clues");
const nextClueButton = document.getElementById("next-clue");
const revealAnswerButton = document.getElementById("reveal-answer");
const gameAnswer = document.getElementById("game-answer");
const nextRoundButton = document.getElementById("next-round");
const restartButton = document.getElementById("restart-game");

let roundIndex = 0;
let clueIndex = 0;

function showRound() {
  const round = rounds[roundIndex];

  gameProgress.textContent = `${roundIndex + 1} / ${rounds.length}`;
  gameTitle.textContent = `Round ${roundIndex + 1}: What am I?`;
  gameClues.replaceChildren();
  gameAnswer.classList.add("hidden");
  gameAnswer.textContent = "";
  nextRoundButton.classList.add("hidden");
  nextRoundButton.textContent = roundIndex === rounds.length - 1 ? "Finish the game" : "Next round";
  nextClueButton.classList.remove("hidden");
  nextClueButton.textContent = "Reveal clue 1";
  revealAnswerButton.classList.remove("hidden");
  revealAnswerButton.disabled = false;
  revealAnswerButton.className = "rounded-full border border-[#6fa88a] px-5 py-3 font-bold text-[#6fa88a] hover:bg-[#6fa88a]/15";
  clueIndex = 0;
}

nextClueButton.addEventListener("click", () => {
  const round = rounds[roundIndex];

  if (clueIndex >= round.clues.length) {
    return;
  }

  const clue = document.createElement("p");
  clue.textContent = `Clue ${clueIndex + 1}: ${round.clues[clueIndex]}`;
  clue.className = "m-0 rounded-xl border border-[rgba(255,248,233,0.12)] px-5 py-4 font-sans text-[#c5d0d5]";
  gameClues.appendChild(clue);
  clueIndex += 1;

  if (clueIndex < round.clues.length) {
    nextClueButton.textContent = `Reveal clue ${clueIndex + 1}`;
  } else {
    nextClueButton.classList.add("hidden");
  }
});

revealAnswerButton.addEventListener("click", () => {
  const round = rounds[roundIndex];
  gameAnswer.textContent = `Answer: ${round.answer}`;
  gameAnswer.classList.remove("hidden");
  revealAnswerButton.disabled = true;
  revealAnswerButton.className = "cursor-not-allowed rounded-full border border-[rgba(255,248,233,0.12)] px-5 py-3 font-bold text-[#c5d0d5]";
  nextRoundButton.classList.remove("hidden");
});

nextRoundButton.addEventListener("click", () => {
  if (roundIndex === rounds.length - 1) {
    document.getElementById("slide-7").scrollIntoView({ behavior: "smooth" });
  } else {
    roundIndex += 1;
    showRound();
  }
});

restartButton.addEventListener("click", () => {
  roundIndex = 0;
  showRound();
});

showRound();
