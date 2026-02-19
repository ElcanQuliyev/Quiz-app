const questions = [
  {
    question: "Dünyanın ən uzun çayı hansıdır?",
    answers: [
      { text: "Amazon", correct: false },
      { text: "Nil", correct: true },
      { text: "Missisipi", correct: false },
      { text: "Volqa", correct: false },
    ],
  },
  {
    question: "Azərbaycanın paytaxtı hansıdır?",
    answers: [
      { text: "Gəncə", correct: false },
      { text: "Şəki", correct: false },
      { text: "Bakı", correct: true },
      { text: "Sumqayıt", correct: false },
    ],
  },
  {
    question: "Günəş sistemində ən böyük planet hansıdır?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Yer", correct: false },
      { text: "Yupiter", correct: true },
      { text: "Venera", correct: false },
    ],
  },
  {
    question: "Su hansı temperaturda (°C) qaynayır?",
    answers: [
      { text: "90°C", correct: false },
      { text: "50°C", correct: false },
      { text: "100°C", correct: true },
      { text: "120°C", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerBtn = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.innerHTML = "Next";
  nextBtn.style.display = "none";
  showQuestion();
}

function showQuestion() {
  resetState(); // 🔥 Vacib idi

  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerBtn.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  answerBtn.innerHTML = ""; // 🔥 Köhnə buttonları silir
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerBtn.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextBtn.innerHTML = "Play Again";
  nextBtn.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
