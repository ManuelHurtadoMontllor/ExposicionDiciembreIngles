const questions = [
  {
    category: "Question 1: Morning",
    question: "On Christmas morning, what do the kids find at the end of their bed?",
    options: ["A birthday cake", "Their socks", "A school bag"],
    answer: "Their socks",
    response: "The answer is B! Father Christmas fills their socks with presents at night."
  },
  {
    category: "Question 2: Lunch",
    question: "What do people eat for Christmas lunch?",
    options: ["Fish and chips", "Roast turkey", "Pizza"],
    answer: "Roast turkey",
    response: "The answer is B! Roast turkey, roast potatoes, and pigs in blankets."
  },
  {
    category: "Question 3: Crackers",
    question: "At the table, people pull a cracker. What is inside?",
    options: ["A paper crown, a small toy, and a joke", "Money", "Chocolate coins"],
    answer: "A paper crown, a small toy, and a joke",
    response: "The answer is A! Everyone put on your crown!"
  },
  {
    category: "Question 4: Dessert",
    question: "What is the traditional Christmas dessert?",
    options: ["Christmas pudding", "Ice cream", "Churros"],
    answer: "Christmas pudding",
    response: "The answer is A! Christmas pudding is a pudding with fruit. People often eat it with brandy sauce."
  },
  {
    category: "Question 5: 3 pm",
    question: "What happens on TV at 3 pm on Christmas Day?",
    options: ["A football match", "The King gives a speech", "A cooking show"],
    answer: "The King gives a speech",
    response: "The answer is B! Many families watch it together after lunch."
  }
];

const quizIntro = document.getElementById("quiz-intro");
const quizPlay = document.getElementById("quiz-play");
const quizEnd = document.getElementById("quiz-end");
const quizProgress = document.getElementById("quiz-progress");
const quizScore = document.getElementById("quiz-score");
const quizCategory = document.getElementById("quiz-category");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");
const quizFinalScore = document.getElementById("quiz-final-score");

let questionIndex = 0;
let score = 0;

function showQuestion() {
  const current = questions[questionIndex];
  quizProgress.textContent = `${questionIndex + 1} / ${questions.length}`;
  quizCategory.textContent = current.category;
  quizQuestion.textContent = current.question;
  quizFeedback.textContent = "";
  quizNext.classList.add("hidden");
  quizNext.textContent = questionIndex === questions.length - 1 ? "See your score" : "Next question";
  quizOptions.replaceChildren();

  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    const letter = String.fromCharCode(65 + index);
    button.type = "button";
    button.textContent = `${letter}) ${option}`;
    button.className = "rounded-xl border border-[rgba(255,248,233,0.12)] px-5 py-4 text-left font-sans text-[#fff8e9] transition-colors hover:border-[#f3c969] hover:bg-[#192631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f3c969]";
    button.addEventListener("click", () => chooseAnswer(option, button));
    quizOptions.appendChild(button);
  });
}

function chooseAnswer(selectedOption, selectedButton) {
  const current = questions[questionIndex];
  const isCorrect = selectedOption === current.answer;

  quizOptions.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.textContent.slice(3) === current.answer) {
      button.className = "rounded-xl border border-[#6fa88a] bg-[#6fa88a]/15 px-5 py-4 text-left font-sans text-[#6fa88a]";
    }
  });

  if (isCorrect) {
    score += 1;
    quizScore.textContent = String(score);
  } else {
    selectedButton.className = "rounded-xl border border-[#d76665] bg-[#d76665]/15 px-5 py-4 text-left font-sans text-[#d76665]";
  }

  quizFeedback.textContent = current.response;
  quizFeedback.className = `mb-0 mt-5 min-h-12 font-sans ${isCorrect ? "text-[#6fa88a]" : "text-[#c5d0d5]"}`;
  quizNext.classList.remove("hidden");
}

document.getElementById("start-quiz").addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  quizScore.textContent = "0";
  quizIntro.classList.add("hidden");
  quizEnd.classList.add("hidden");
  quizPlay.classList.remove("hidden");
  showQuestion();
});

quizNext.addEventListener("click", () => {
  questionIndex += 1;
  if (questionIndex === questions.length) {
    quizPlay.classList.add("hidden");
    quizFinalScore.textContent = String(score);
    quizEnd.classList.remove("hidden");
    return;
  }

  showQuestion();
});
