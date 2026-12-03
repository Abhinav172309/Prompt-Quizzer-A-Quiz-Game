// Predefined array of quiz questions and expected answers
const quizQuestions = [
  {
    question: "What keyword declares a block-scoped variable in JavaScript?",
    answer: "let"
  },
  {
    question: "Which string method removes whitespace from both ends?",
    answer: "trim"
  },
  {
    question: "Which operator checks both value and type equality in JavaScript?",
    answer: "==="
  },
  {
    question: "Which array method adds one or more elements to the end of an array?",
    answer: "push"
  },
  {
    question: "What does DOM stand for?",
    answer: "document object model"
  }
];

// Runs the quiz loop, checks answers, tracks score, and displays alerts
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];
    const rawInput = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${currentQuestion.question}`
    );

    const normalizedInput = rawInput ? rawInput.toLowerCase().trim() : "";
    const normalizedAnswer = currentQuestion.answer.toLowerCase().trim();

    if (normalizedInput === normalizedAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${currentQuestion.answer}`);
    }
  }

  alert(`Quiz Over! Your final score is ${score} out of${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();