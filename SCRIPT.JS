let score = 0;
let wrongCount = 0;

const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll(".btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const wrongEl = document.getElementById("wrong");

// Coding questions only
const questions = [
  {
    question: "What is Python?",
    options: ["Programming Language", "Snake", "Game", "Browser"],
    answer: "Programming Language"
  },
  {
    question: "Which symbol is used for comments in Python?",
    options: ["//", "#", "/*", "--"],
    answer: "#"
  },
  {
    question: "Which keyword creates a function in Python?",
    options: ["def", "fun", "make", "create"],
    answer: "def"
  },
  {
    question: "HTML is used for?",
    options: ["Structure web pages", "Styling", "Database", "Gaming"],
    answer: "Structure web pages"
  },
  {
    question: "CSS is used for?",
    options: ["Styling", "Programming", "Server", "Storage"],
    answer: "Styling"
  },
  {
    question: "JavaScript makes websites?",
    options: ["Interactive", "Heavy", "Offline", "Broken"],
    answer: "Interactive"
  },
  {
    question: "Which stores a value?",
    options: ["Variable", "Loop", "Comment", "Tag"],
    answer: "Variable"
  }
];

function getQuestion() {
  return questions[Math.floor(Math.random() * questions.length)];
}

function loadQuestion() {
  resultEl.innerHTML = "";

  const q = getQuestion();
  questionEl.innerText = q.question;

  buttons.forEach((btn, index) => {
    btn.innerText = q.options[index];
    btn.style.background = "#333";
    btn.disabled = false;

    btn.onclick = () => {
      if (btn.innerText === q.answer) {
        btn.style.background = "green";
        resultEl.innerHTML = `<span class="correct">CORRECT ✅</span>`;
        score++;
      } else {
        btn.style.background = "red";
        resultEl.innerHTML =
          `<span class="wrong">Wrong ❌ The answer is ${q.answer}</span>`;
        wrongCount++;
      }

      scoreEl.innerText = "Score: " + score;
      wrongEl.innerText = "Wrong: " + wrongCount + " / 3";

      // Game over
      if (wrongCount >= 3) {
        questionEl.innerText = "💀 GAME OVER";
        resultEl.innerHTML =
          `<span class="wrong">Restarting...</span>`;

        buttons.forEach(b => b.disabled = true);

        // Auto refresh after 3 seconds
        setTimeout(() => {
          location.reload();
        }, 3000);

        return;
      }

      setTimeout(loadQuestion, 1500);
    };
  });
}

loadQuestion();