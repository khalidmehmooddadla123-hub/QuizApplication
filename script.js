

const quizData = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2
  },
  {
    question: "What is 15 × 8?",
    options: ["110", "120", "130", "140"],
    correct: 1
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Silver", "Osmium"],
    correct: 1
  }
];

let currentIndex = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const questionCount = document.getElementById("questionCount");
const progress = document.getElementById("progress");

const resultCard = document.getElementById("resultCard");
const quizCard = document.getElementById("quizCard");
const correctAnswers = document.getElementById("correctAnswers");
const totalQuestions = document.getElementById("totalQuestions");
const percentageEl = document.getElementById("percentage");
const resultProgress = document.getElementById("resultProgress");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  const current = quizData[currentIndex];
  questionText.textContent = current.question;
  questionCount.textContent = `Question ${currentIndex + 1} of ${quizData.length}`;
  scoreEl.textContent = score;

  progress.style.width = ((currentIndex) / quizData.length) * 100 + "%";

  optionsContainer.innerHTML = "";
  feedback.innerHTML = "";
  feedback.className = "";
  nextBtn.disabled = true;

  const labels = ["A", "B", "C", "D"];

  current.options.forEach((option, index) => {
    const div = document.createElement("div");
    div.classList.add("option");

    div.innerHTML = `
      <div class="option-label">${labels[index]}</div>
      <div>${option}</div>
    `;

    div.addEventListener("click", () => selectAnswer(div, index));
    optionsContainer.appendChild(div);
  });
}

function selectAnswer(selectedDiv, index) {
  const options = document.querySelectorAll(".option");
  options.forEach(opt => opt.style.pointerEvents = "none");

  const correctIndex = quizData[currentIndex].correct;

  if (index === correctIndex) {
    selectedDiv.classList.add("correct");
    feedback.textContent = "✔ Correct!";
    feedback.classList.add("feedback-correct");
    score++;
  } else {
    selectedDiv.classList.add("wrong");
    options[correctIndex].classList.add("correct");
    feedback.textContent = "✘ Wrong Answer";
    feedback.classList.add("feedback-wrong");
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  correctAnswers.textContent = score;
  totalQuestions.textContent = quizData.length;
  const percentage = Math.round((score / quizData.length) * 100);
  percentageEl.textContent = percentage + "%";
  resultProgress.style.width = percentage + "%";
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();

