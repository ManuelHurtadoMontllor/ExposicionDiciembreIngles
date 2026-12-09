// Preguntas del quiz sobre la Navidad en el Reino Unido.
// Al responder, se pasa a una pantalla con una foto y una explicación corta.
const questions = [
  {
    category: "Question 1: Morning",
    question: "On Christmas morning, what do the kids find at the end of their bed?",
    options: ["A birthday cake", "Their socks", "A school bag"],
    answer: "Their socks",
    explanation: "Children hang stockings and Father Christmas fills them with presents at night. More presents go under the Christmas tree.",
    photo: "../imagenes/raul/stockings.jpg",
    alt: "Christmas stockings in front of a fireplace",
    credit: "Photo: Andrew Fogg · CC BY 2.0"
  },
  {
    category: "Question 2: Lunch",
    question: "What do people eat for Christmas lunch?",
    options: ["Fish and chips", "Roast turkey", "Pizza"],
    answer: "Roast turkey",
    explanation: "Roast turkey with roast potatoes, vegetables, stuffing, gravy and pigs in blankets.",
    photo: "../imagenes/raul/turkey.jpg",
    alt: "A plate of roast turkey, roast potatoes and pigs in blankets",
    credit: "Photo: Kolforn · CC BY-SA 4.0"
  },
  {
    category: "Question 3: Crackers",
    question: "At the table, people pull a cracker. What is inside?",
    options: ["A paper crown, a small toy, and a joke", "Money", "Chocolate coins"],
    answer: "A paper crown, a small toy, and a joke",
    explanation: "Crackers make a small bang. Everyone puts on their paper crown and reads the joke!",
    photo: "../imagenes/raul/cracker.jpg",
    alt: "People wearing paper crowns pulling a Christmas cracker",
    credit: "Photo: University of Salford Press Office · CC BY 2.0"
  },
  {
    category: "Question 4: Dessert",
    question: "What is the traditional Christmas dessert?",
    options: ["Christmas pudding", "Ice cream", "Churros"],
    answer: "Christmas pudding",
    explanation: "A rich, dark pudding with dried fruit, eaten with custard or brandy sauce. Mince pies are popular too.",
    photo: "../imagenes/raul/pudding.jpg",
    alt: "A Christmas pudding on a plate with a jug of sauce",
    credit: "Photo: James Petts · CC BY-SA 2.0"
  },
  {
    category: "Question 5: 3 pm",
    question: "What happens on TV at 3 pm on Christmas Day?",
    options: ["A football match", "The King gives a speech", "A cooking show"],
    answer: "The King gives a speech",
    explanation: "After lunch, families watch the King’s Christmas message together on TV.",
    photo: "../imagenes/raul/king.jpg",
    alt: "King Charles III",
    fit: "contain",
    credit: "Photo: Senedd Cymru / Welsh Parliament · CC BY 2.0"
  }
];

const quizIntro = document.getElementById("quiz-intro");
const quizPlay = document.getElementById("quiz-play");
const quizAnswer = document.getElementById("quiz-answer");
const quizEnd = document.getElementById("quiz-end");
const quizProgress = document.getElementById("quiz-progress");
const quizScore = document.getElementById("quiz-score");
const quizCategory = document.getElementById("quiz-category");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizReveal = document.getElementById("quiz-reveal");
const quizPhoto = document.getElementById("quiz-photo");
const quizCredit = document.getElementById("quiz-credit");
const quizAnswerLabel = document.getElementById("quiz-answer-label");
const quizAnswerTitle = document.getElementById("quiz-answer-title");
const quizAnswerText = document.getElementById("quiz-answer-text");
const quizNext = document.getElementById("quiz-next");
const quizFinalScore = document.getElementById("quiz-final-score");

const optionClass = "rounded-xl border px-5 py-4 text-left font-sans";

let questionIndex = 0;
let score = 0;

// Precarga las fotos para que aparezcan al instante
questions.forEach((q) => { new Image().src = q.photo; });

function showQuestion() {
  const current = questions[questionIndex];
  quizProgress.textContent = `${questionIndex + 1} / ${questions.length}`;
  quizCategory.textContent = current.category;
  quizQuestion.textContent = current.question;
  quizReveal.classList.add("hidden");
  quizOptions.replaceChildren();

  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
    button.dataset.option = option;
    button.className = `${optionClass} border-[rgba(255,248,233,0.12)] text-[#fff8e9] transition-colors hover:border-[#f3c969] hover:bg-[#192631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f3c969]`;
    button.addEventListener("click", () => chooseAnswer(option, button));
    quizOptions.appendChild(button);
  });

  quizAnswer.classList.add("hidden");
  quizPlay.classList.remove("hidden");
}

function chooseAnswer(selectedOption, selectedButton) {
  const current = questions[questionIndex];
  const isCorrect = selectedOption === current.answer;

  quizOptions.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.option === current.answer) {
      button.className = `${optionClass} border-[#6fa88a] bg-[#6fa88a]/15 text-[#6fa88a]`;
    }
  });

  if (isCorrect) {
    score += 1;
    quizScore.textContent = String(score);
  } else {
    selectedButton.className = `${optionClass} border-[#d76665] bg-[#d76665]/15 text-[#d76665]`;
  }

  quizReveal.classList.remove("hidden");
  quizReveal.focus();
}

// Pantalla de la respuesta: foto grande + texto corto
function showAnswer() {
  const current = questions[questionIndex];
  const letter = String.fromCharCode(65 + current.options.indexOf(current.answer));

  quizPhoto.src = current.photo;
  quizPhoto.alt = current.alt;
  quizPhoto.style.objectFit = current.fit || "cover";
  quizCredit.textContent = current.credit;
  quizAnswerLabel.textContent = `The answer is ${letter}!`;
  quizAnswerTitle.textContent = current.answer;
  quizAnswerText.textContent = current.explanation;
  quizNext.textContent = questionIndex === questions.length - 1 ? "See your score" : "Next question";

  quizPlay.classList.add("hidden");
  quizAnswer.classList.remove("hidden");
  quizNext.focus();
}

document.getElementById("start-quiz").addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  quizScore.textContent = "0";
  quizIntro.classList.add("hidden");
  quizEnd.classList.add("hidden");
  showQuestion();
});

quizReveal.addEventListener("click", showAnswer);

quizNext.addEventListener("click", () => {
  questionIndex += 1;
  if (questionIndex === questions.length) {
    quizAnswer.classList.add("hidden");
    quizFinalScore.textContent = String(score);
    quizEnd.classList.remove("hidden");
    return;
  }

  showQuestion();
});
