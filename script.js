const questions = [
{
question: "Which company developed JavaScript?",
answers: [
{text:"Google", correct:false},
{text:"Netscape", correct:true},
{text:"Microsoft", correct:false},
{text:"Apple", correct:false}
]
},
{
question: "What does DOM stand for?",
answers: [
{text:"Document Object Model", correct:true},
{text:"Data Object Management", correct:false},
{text:"Desktop Oriented Model", correct:false},
{text:"Document Operation Method", correct:false}
]
},
{
question: "Which symbol is used for comments in JavaScript?",
answers: [
{text:"//", correct:true},
{text:"#", correct:false},
{text:"<!-- -->", correct:false},
{text:"**", correct:false}
]
},
{
question: "Which method selects an element by ID?",
answers: [
{text:"querySelector()", correct:false},
{text:"getElementById()", correct:true},
{text:"getElements()", correct:false},
{text:"selectID()", correct:false}
]
},
{
question: "Which keyword is used to declare a variable in JavaScript?",
answers: [
{text:"var", correct:true},
{text:"define", correct:false},
{text:"int", correct:false},
{text:"string", correct:false}
]
}
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const timerElement = document.getElementById("timer");

const scoreElement = document.getElementById("score");
const messageElement = document.getElementById("message");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);

function startQuiz() {
    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    currentQuestionIndex = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {
    resetState();
    startTimer();

    let currentQuestion = questions[currentQuestionIndex];
    progress.innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.addEventListener("click", () => selectAnswer(button, answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = 10;
    timerElement.innerText = timeLeft;
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = timeLeft;

        if(timeLeft === 0){
            clearInterval(timer);
            nextButton.style.display = "block";
        }
    },1000);
}

function selectAnswer(button, correct) {
    clearInterval(timer);

    if(correct){
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach((btn, index) => {
        btn.disabled = true;

        if(questions[currentQuestionIndex].answers[index].correct){
            btn.classList.add("correct");
        }
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    let percentage = (score / questions.length) * 100;
    scoreElement.innerText = `${score}/${questions.length} (${percentage}%)`;

    if(score === questions.length){
        messageElement.innerText = "Excellent! Perfect Score!";
    } else if(score >= 3){
        messageElement.innerText = "Good Job!";
    } else {
        messageElement.innerText = "Keep Practicing!";
    }
}