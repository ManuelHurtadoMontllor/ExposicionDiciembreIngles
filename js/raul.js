// Preguntas del quiz sobre la Navidad en el Reino Unido.
// Cada pregunta tiene una ilustración (SVG) que se muestra al responder.
const questions = [
  {
    category: "Question 1: Morning",
    question: "On Christmas morning, what do the kids find at the end of their bed?",
    options: ["A birthday cake", "Their socks", "A school bag"],
    answer: "Their socks",
    response: "The answer is B! Father Christmas fills their socks with presents at night.",
    image: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A red Christmas stocking full of presents">
      <rect width="400" height="220" fill="#192631"/>
      <path d="M150 50 L220 50 L220 150 Q260 165 270 190 L270 200 L140 200 Q120 200 120 180 L120 160 Q150 150 150 120 Z" fill="#d76665"/>
      <rect x="146" y="40" width="78" height="18" rx="4" fill="#fff8e9"/>
      <rect x="250" y="172" width="50" height="38" fill="#f3c969"/>
      <rect x="270" y="172" width="8" height="38" fill="#6fa88a"/>
      <rect x="58" y="160" width="60" height="50" fill="#6fa88a"/>
      <rect x="84" y="160" width="8" height="50" fill="#f3c969"/>
      <text x="200" y="215" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#c5d0d5">Their socks, full of presents</text>
    </svg>`
  },
  {
    category: "Question 2: Lunch",
    question: "What do people eat for Christmas lunch?",
    options: ["Fish and chips", "Roast turkey", "Pizza"],
    answer: "Roast turkey",
    response: "The answer is B! Roast turkey, roast potatoes, and pigs in blankets.",
    image: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A plate with roast turkey and roast potatoes">
      <rect width="400" height="220" fill="#192631"/>
      <circle cx="200" cy="105" r="88" fill="#fff8e9"/>
      <circle cx="200" cy="105" r="70" fill="#e9e1cf"/>
      <circle cx="165" cy="150" r="16" fill="#f3c969"/>
      <circle cx="205" cy="160" r="16" fill="#f3c969"/>
      <circle cx="240" cy="145" r="16" fill="#f3c969"/>
      <ellipse cx="195" cy="100" rx="50" ry="32" fill="#b8673a"/>
      <circle cx="240" cy="100" r="8" fill="#fff8e9"/>
      <circle cx="248" cy="92" r="6" fill="#fff8e9"/>
      <text x="200" y="215" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#c5d0d5">Roast turkey with roast potatoes</text>
    </svg>`
  },
  {
    category: "Question 3: Crackers",
    question: "At the table, people pull a cracker. What is inside?",
    options: ["A paper crown, a small toy, and a joke", "Money", "Chocolate coins"],
    answer: "A paper crown, a small toy, and a joke",
    response: "The answer is A! Everyone put on your crown!",
    image: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A Christmas cracker with a paper crown peeking out">
      <rect width="400" height="220" fill="#192631"/>
      <polygon points="170,85 185,45 200,80 215,40 230,85" fill="#f3c969"/>
      <rect x="120" y="85" width="160" height="50" rx="6" fill="#d76665"/>
      <polygon points="120,85 88,110 120,135" fill="#f3c969"/>
      <polygon points="280,85 312,110 280,135" fill="#f3c969"/>
      <rect x="180" y="88" width="40" height="44" fill="#6fa88a" opacity="0.6"/>
      <text x="200" y="195" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#c5d0d5">A paper crown, a small toy and a joke</text>
    </svg>`
  },
  {
    category: "Question 4: Dessert",
    question: "What is the traditional Christmas dessert?",
    options: ["Christmas pudding", "Ice cream", "Churros"],
    answer: "Christmas pudding",
    response: "The answer is A! Christmas pudding is a pudding with fruit. People often eat it with brandy sauce.",
    image: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A Christmas pudding decorated with holly">
      <rect width="400" height="220" fill="#192631"/>
      <ellipse cx="200" cy="155" rx="100" ry="14" fill="#fff8e9"/>
      <path d="M100 150 Q100 60 200 60 Q300 60 300 150 Z" fill="#4a2c2a"/>
      <polygon points="175,70 190,50 200,68 210,50 225,70 200,78" fill="#6fa88a"/>
      <circle cx="195" cy="76" r="5" fill="#d76665"/>
      <circle cx="210" cy="78" r="5" fill="#d76665"/>
      <text x="200" y="200" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#c5d0d5">Christmas pudding with dried fruit</text>
    </svg>`
  },
  {
    category: "Question 5: 3 pm",
    question: "What happens on TV at 3 pm on Christmas Day?",
    options: ["A football match", "The King gives a speech", "A cooking show"],
    answer: "The King gives a speech",
    response: "The answer is B! Many families watch it together after lunch.",
    image: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A television showing a crown">
      <rect width="400" height="220" fill="#192631"/>
      <rect x="100" y="30" width="200" height="130" rx="12" fill="#2b3d4d" stroke="#c5d0d5" stroke-width="2"/>
      <rect x="115" y="45" width="170" height="100" fill="#101923"/>
      <polygon points="175,115 175,85 192,100 200,80 208,100 225,85 225,115" fill="#f3c969"/>
      <line x1="150" y1="160" x2="135" y2="180" stroke="#c5d0d5" stroke-width="3"/>
      <line x1="250" y1="160" x2="265" y2="180" stroke="#c5d0d5" stroke-width="3"/>
      <text x="200" y="210" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#c5d0d5">The King's Christmas Broadcast</text>
    </svg>`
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
const quizImage = document.getElementById("quiz-image");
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
  quizImage.classList.add("hidden");
  quizImage.replaceChildren();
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

  // Muestra la ilustración de la respuesta correcta
  quizImage.innerHTML = current.image;
  quizImage.classList.remove("hidden");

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
