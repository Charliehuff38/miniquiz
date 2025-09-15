const data = [
  {
    q: "What is the correct syntax to declare a variable in JavaScript?",
    a: ["let = myVariable;","let myVariable;", "var let;", "myVariable let;"],
    correct: 1,
  },
  {
    q: "How do you print the word Hi text to the console?",
    a: [
      "console.print('Hi')",
      "console.log('Hi')",
      "log.console('Hi')",
      "print('Hi')",
    ],
    correct: 1,
  },
  {
    q: "Which operator compares value and type?",
    a: ["==", "===", "!=", "="],
    correct: 1,
  },
  {
    q: "How do you write a function named add?",
    a: [
      "func add(){}",
      "function add(){}",
      "def add(){}",
      "() => function add{}",
    ],
    correct: 1,
  },
];

const $ = (s) => document.querySelector(s);
const questionBox = $("#question-container");
const optionsBox = $("#options-container");
const nextBtn = $("#next-button");
const scoreView = $("#score-container");
const scoreText = $("#score");
const quizView = $("#quiz-container");
const restartBtn = $("#restart-button");

let i = 0;
let score = 0;
let answered = false;

function render() {
  answered = false;
  const cur = data[i];
  questionBox.textContent = `Question ${i + 1} of ${data.length}: ${cur.q}`;
  optionsBox.innerHTML = "";
  nextBtn.disabled = true;

  cur.a.forEach((text, idx) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.onclick = () => choose(idx, btn);
    optionsBox.appendChild(btn);
  });
}

function choose(idx, btn) {
  if (answered) return;
  answered = true;

  [...optionsBox.children].forEach((b) => (b.disabled = true));

  const correct = idx === data[i].correct;
  if (correct) score++;

  btn.classList.add(correct ? "correct" : "incorrect");
  const correctBtn = optionsBox.children[data[i].correct];
  if (!correctBtn.classList.contains("correct")) correctBtn.classList.add("correct");

  nextBtn.disabled = false;
}

nextBtn.onclick = () => {
  if (nextBtn.disabled) return;
  i++;
  if (i < data.length) render();
  else finish();
};

function finish() {
  quizView.classList.add("hidden");
  scoreView.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${data.length}.`;
}

restartBtn.onclick = () => {
  i = 0;
  score = 0;
  scoreView.classList.add("hidden");
  quizView.classList.remove("hidden");
  render();
};

render();
