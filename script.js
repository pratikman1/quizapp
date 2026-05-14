const container = document.querySelector(".container");
const questionBox = document.querySelector(".question");
const choicesBox = document.querySelector(".choices");
const nextBtn = document.querySelector(".nextBtn");
const scoreValue = document.querySelector(".score");

// Array of objects that stores questions, choices & answer
const quiz = [
  {
    question:
      "Q. What role does JavaScript play in web development compared to HTML and CSS?",
    choices: [
      "JavaScript provides structure to the webpage and ensures that your code is free of errors.",
      "JavaScript provides the styles for the web page and automatically formats your code.",
      "JavaScript provides interactive functionality and dynamic behavior for the web page.",
      "JavaScript is only used to create advanced animations for web applications.",
    ],
    answer:
      "JavaScript provides interactive functionality and dynamic behavior for the web page.",
  },
  {
    question:
      "Q. How does JavaScript typically interact with HTML and CSS on a webpage?",
    choices: [
      "JavaScript adds more styles to the CSS file and more elements to the HTML file.",
      "JavaScript creates a new version of HTML for the page so your HTML code will run faster.",
      "JavaScript interacts with the page to change content and styles dynamically.",
      "JavaScript only works in the back-end and is rarely used in the front-end.",
    ],
    answer:
      "JavaScript interacts with the page to change content and styles dynamically.",
  },
  {
    question:
      "Q. Which of the following is true about the relationship between JavaScript, HTML, and CSS?",
    choices: [
      "HTML and CSS are programming languages, while JavaScript is a markup language.",
      "HTML and CSS are markup languages, while JavaScript is a programming language.",
      "JavaScript can replace HTML and CSS.",
      "JavaScript does not work with HTML and CSS.",
    ],
    answer:
      "HTML and CSS are markup languages, while JavaScript is a programming language.",
  },
];

let currentQuestionIndex = 0;
let score = 0;

let selectedChoice = "";


// Show Question
function showQuestions() {
  const questionDetails = quiz[currentQuestionIndex];
  questionBox.textContent = questionDetails.question;

  choicesBox.textContent = "";
  for (let i = 0; i < questionDetails.choices.length; i++) {
    const currentChoice = questionDetails.choices[i];
    const choiceDiv = document.createElement("div");
    choiceDiv.textContent = currentChoice;
    choiceDiv.className = "choice";
    choicesBox.appendChild(choiceDiv);


    choiceDiv.addEventListener("click", () => {
      const allChoices = document.querySelectorAll(".choice");
      // Doubt ----------
      allChoices.forEach((choice) => {
        choice.style.backgroundColor = "";
      });
      choiceDiv.style.backgroundColor = "blue";

      selectedChoice = choiceDiv.textContent;

      console.log(selectedChoice);

      // ------------------------
    });
  }
  // console.log(questionDetails);
}

// Check Answer
function checkAnswer(){
    const correctAnswer = quiz[currentQuestionIndex].answer;

    if (selectedChoice === correctAnswer) {
        console.log("Correct!"); 
        score++ ;     
    } else {
        console.log("Incorrect!");
    }
    
}

// Score Function 
function showScore(){
    scoreValue.innerHTML = `You Scored ${score} out of ${quiz.length}`
    console.log(scoreValue);
    
}

showQuestions();

nextBtn.addEventListener("click", () => {
  checkAnswer();
    if (currentQuestionIndex < quiz.length) {
        currentQuestionIndex++;
        showQuestions();
        showScore()
    } 
});
