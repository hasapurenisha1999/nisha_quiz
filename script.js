const startPage = document.querySelector('.start-page');
const questionPage = document.querySelector('.question-page');
const categoryButtons = document.querySelectorAll('.category-btn');
const startButton = document.getElementById('start-btn');
const questionCategory = document.getElementById('question-category');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const timeLeft = document.getElementById('time-left');
const scoreDisplay = document.getElementById('score');
const optionButtons = document.querySelectorAll('.options button');

let selectedCategory = '';
let currentQuestion = 1;
let score = 0;
let timer;

// Show question page after category selection
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    var name = document.getElementById('name_input').value;
    if(name == '') {
      alert("Please Enter Name");
      return;
    }
    selectedCategory = button.getAttribute('data-category');
    questionCategory.textContent = selectedCategory;
    startPage.style.display = 'none';
    questionPage.style.display = 'block';
    loadQuestion(selectedCategory); // Load specific questions for category
    startTimer();
  });
});

// Start timer for the quiz
function startTimer() {
  let time = 3600;
  timer = setInterval(() => {
    if (time <= 0) {
      clearInterval(timer);
      alert('Time’s up!');
    } else {
      time--;
      timeLeft.textContent = time;
    }
  }, 1000);
}

// Question set for categories
const questions = {
  HTML: [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tabular Markup Language", "None"], answer: 0 },
    { question: "HTML is a...", options: ["Programming Language", "Markup Language", "Scripting Language", "None"], answer: 1 },
    { question: "Which tag is used to create a hyperlink in HTML?", options: ["<link>", "<a>", "<hlink>", "<href>"], answer: 1 },
    { question: "What does the <br> tag do?", options: ["Makes text bold", "Inserts a line break", "Creates a table", "None"], answer: 1 },
    { question: "Which HTML attribute is used to specify an image source?", options: ["href", "src", "alt", "source"], answer: 1 },
    { question: "How do you define the largest heading in HTML?", options: ["<head>", "<h1>", "<h6>", "<header>"], answer: 1 },
    { question: "Which tag is used to define a table in HTML?", options: ["<tr>", "<table>", "<td>", "<tab>"], answer: 1 },
    { question: "What does the 'alt' attribute in the <img> tag do?", options: ["Specifies image alignment", "Provides alternate text", "Defines image height", "None"], answer: 1 },
    { question: "Which tag is used to create an ordered list in HTML?", options: ["<ul>", "<ol>", "<li>", "<order>"], answer: 1 },
    { question: "What is the correct tag for inserting a line of text in the title bar of a browser?", options: ["<head>", "<meta>", "<title>", "<caption>"], answer: 2 }
  ],
  CSS: [
    { question: "What does CSS stand for?", options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], answer: 2 },
    { question: "Which property is used to change the background color?", options: ["bgcolor", "color", "background-color", "background"], answer: 2 },
    { question: "How do you make text bold using CSS?", options: ["font-style: bold;", "font-weight: bold;", "text-bold: true;", "bold: yes;"], answer: 1 },
    { question: "Which property is used to control the spacing between elements?", options: ["spacing", "margin", "padding", "gap"], answer: 1 },
    { question: "What is the default position value of an HTML element?", options: ["static", "relative", "absolute", "fixed"], answer: 0 },
    { question: "Which CSS property controls text size?", options: ["text-style", "font-size", "text-size", "font-style"], answer: 1 },
    { question: "Which value of the 'position' property makes an element stick to a specific location even when scrolling?", options: ["static", "fixed", "relative", "sticky"], answer: 3 },
    { question: "How do you add a shadow to a box in CSS?", options: ["box-shadow", "shadow-box", "boxstyle", "shadow"], answer: 0 },
    { question: "Which pseudo-class is used to style an element when it is hovered over?", options: [":hover", ":active", ":visited", ":focus"], answer: 0 },
    { question: "Which property is used to create space between the content and the border of an element?", options: ["margin", "padding", "spacing", "border-space"], answer: 1 }
],

JavaScript: [
  { question: "Which keyword is used to declare a variable in JavaScript?", options: ["var", "int", "let", "string"], answer: 0 },
  { question: "Which method is used to print something to the console?", options: ["print()", "console.log()", "log.print()", "display()"], answer: 1 },
  { question: "How do you create a function in JavaScript?", options: ["function = myFunc()", "function myFunc()", "func myFunc()", "def myFunc()"], answer: 1 },
  { question: "Which symbol is used for comments in JavaScript?", options: ["#", "//", "<!-- -->", "**"], answer: 1 },
  { question: "What is the correct way to check if two values are equal in JavaScript?", options: ["=", "==", "===", "!="], answer: 2 },
  { question: "How do you write an array in JavaScript?", options: ["array()", "[]", "{}", "<>"], answer: 1 },
  { question: "Which event is triggered when a user clicks on an HTML element?", options: ["onmouseover", "onchange", "onclick", "onsubmit"], answer: 2 },
  { question: "What does 'NaN' stand for?", options: ["Not a Number", "No Answer Needed", "Null and Negative", "Number and Null"], answer: 0 },
  { question: "How do you create a loop in JavaScript?", options: ["repeat", "for", "foreach", "loop"], answer: 1 },
  { question: "Which JavaScript method is used to convert a string to lowercase?", options: ["toLower()", "toLowerCase()", "changeLowerCase()", "stringLowerCase()"], answer: 1 }
],

ReactJS: [
  { question: "What is React primarily used for?", options: ["Database management", "Building user interfaces", "Server-side scripting", "Mobile development"], answer: 1 },
  { question: "Which command is used to create a new React app?", options: ["npm start", "npm install react", "npx create-react-app", "npm run build"], answer: 2 },
  { question: "What is JSX?", options: ["JavaScript XML", "Java Syntax Extension", "Java XSLT", "Java Standard XML"], answer: 0 },
  { question: "How do you pass data to a child component?", options: ["props", "state", "context", "data"], answer: 0 },
  { question: "Which hook is used to manage state in functional components?", options: ["useState", "useReducer", "useEffect", "useContext"], answer: 0 },
  { question: "What is the purpose of useEffect in React?", options: ["Fetch data", "Handle side effects", "Manage state", "Define props"], answer: 1 },
  { question: "What is a React fragment?", options: ["A tool for debugging React apps", "A lightweight wrapper without adding extra nodes", "A component lifecycle method", "A state management tool"], answer: 1 },
  { question: "Which method is used to render React components?", options: ["ReactDOM.render", "React.render", "ReactDOM.createRoot", "React.createApp"], answer: 0 },
  { question: "What does the virtual DOM do?", options: ["Improves rendering performance", "Manages server requests", "Handles authentication", "Creates CSS styles"], answer: 0 },
  { question: "Which hook is used for context management in React?", options: ["useEffect", "useReducer", "useContext", "useMemo"], answer: 2 }
],


};

// Load question dynamically
function loadQuestion(category) {
  const questionSet = questions[category];
  if (questionSet && questionSet[currentQuestion - 1]) {
    const { question, options } = questionSet[currentQuestion - 1];
    questionText.textContent = question;
    optionButtons.forEach((btn, index) => {
      btn.textContent = options[index];
      btn.disabled = false; // Re-enable buttons for new question
      btn.style.backgroundColor = '#1a73e8'; // Reset button style
    });
  }
}

// Handle answer selection and check correctness
// optionButtons.forEach((button, index) => {
//   button.addEventListener('click', () => {
//     const questionSet = questions[selectedCategory];
//     const correctAnswer = questionSet[currentQuestion - 1].answer;

//     // Check if the clicked option is correct
//     if (index === correctAnswer) {
//       button.style.backgroundColor = 'green'; // Indicate correct answer
//       score++;
//     } else {
//       button.style.backgroundColor = 'red'; // Indicate wrong answer
//       optionButtons[correctAnswer].style.backgroundColor = 'green'; // Show correct answer
//     }

//     scoreDisplay.textContent = score;

//     // Disable all buttons after answer selection
//     optionButtons.forEach(btn => btn.disabled = true);

//     // Move to the next question after a delay
//     setTimeout(nextQuestion, 1000);
//   });
// });

// Load the next question
// function nextQuestion() {
//   currentQuestion++;
//   if (currentQuestion > 10 || !questions[selectedCategory][currentQuestion - 1]) {
//     alert('Quiz Over! Your score is ' + score);
//     clearInterval(timer);
//     return;
//   }
//   loadQuestion(selectedCategory);
//   questionNumber.textContent = currentQuestion;
// }

// Variables to track the quiz
let correctAnswers = 0;
let attemptedQuestions = 0;
let totalTimeTaken = 0;

// Call this function when the quiz ends
function showResult() {
  // Stop the timer
  clearInterval(timer);

  // Calculate wrong answers and percentage
  const wrongAnswers = attemptedQuestions - correctAnswers;
  const percentage = ((correctAnswers / attemptedQuestions) * 100).toFixed(2);

  // Display the results
  document.getElementById('total-questions').textContent = attemptedQuestions;
  document.getElementById('attempted').textContent = attemptedQuestions;
  document.getElementById('correct').textContent = correctAnswers;
  document.getElementById('wrong').textContent = wrongAnswers;
  document.getElementById('percentage').textContent = percentage;
  document.getElementById('time-taken').textContent = totalTimeTaken;
  document.getElementById('user_name').textContent = document.getElementById('name_input').value;

  // Hide the question page and show the result page
  document.querySelector('.question-page').style.display = 'none';
  document.getElementById('result-page').style.display = 'block';
}

// Handle answer selection
document.querySelectorAll('.options button').forEach((button, index) => {
  button.addEventListener('click', () => {
    const questionSet = questions[selectedCategory];
    const correctAnswer = questionSet[currentQuestion - 1].answer;

    attemptedQuestions++;
    // if (index === correctAnswer) {
    //   correctAnswers++;
    // }

    //Check if the clicked option is correct
    if (index === correctAnswer) {
      button.style.backgroundColor = 'green'; // Indicate correct answer
      correctAnswers++;
    } else {
      button.style.backgroundColor = 'red'; // Indicate wrong answer
      optionButtons[correctAnswer].style.backgroundColor = 'green'; // Show correct answer
    }

    scoreDisplay.textContent = correctAnswers;
    nextQuestion();
  });
});

// Load the next question
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion > questions[selectedCategory].length) {
    totalTimeTaken = 3600 - parseInt(timeLeft.textContent); // Calculate time taken
    showResult();
    return;
  }
  loadQuestion(selectedCategory);
  questionNumber.textContent = currentQuestion;
}

// Play Again Button
function playAgain() {
  window.location.reload();
}

// Go Home Button
function goHome() {
  document.getElementById('result-page').style.display = 'none';
  startPage.style.display = 'block';
}

