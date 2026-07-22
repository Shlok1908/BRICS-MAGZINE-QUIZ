const startBtn = document.getElementById("startBtn");
const welcomeScreen = document.getElementById("welcomeScreen");
const diceScreen = document.getElementById("diceScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const cube = document.getElementById("cube");

const questionNumber = document.getElementById("questionNumber");
const question = document.getElementById("question");
const options = document.getElementById("options");
const timer = document.getElementById("timer");
const scoreText = document.getElementById("score");

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let countdown;

const quiz = [

{
country:"Brazil",
question:"Which Brazilian city is home to the world-famous Christ the Redeemer statue?",
options:[
"São Paulo",
"Rio de Janeiro",
"Brasília",
"Salvador"
],
answer:1
},

{
country:"Russia",
question:"Russia has the world's deepest freshwater lake. What is its name?",
options:[
"Lake Ladoga",
"Lake Onega",
"Lake Baikal",
"Lake Balkhash"
],
answer:2
},

{
country:"India",
question:"Which Indian monument is one of the New Seven Wonders of the World?",
options:[
"Qutub Minar",
"India Gate",
"Taj Mahal",
"Charminar"
],
answer:2
},

{
country:"China",
question:"Which famous structure in China is often mistakenly believed to be visible from space with the naked eye?",
options:[
"Forbidden City",
"Great Wall of China",
"Terracotta Army",
"Temple of Heaven"
],
answer:1
},

{
country:"South Africa",
question:"South Africa is unique because it has how many capital cities?",
options:[
"1",
"2",
"3",
"4"
],
answer:2
},

{
country:"Brazil",
question:"Brazil is the world's largest producer of which beverage crop?",
options:[
"Tea",
"Coffee",
"Cocoa",
"Sugarcane"
],
answer:1
},

{
country:"Russia",
question:"The Trans-Siberian Railway connects Moscow with which city?",
options:[
"Sochi",
"Vladivostok",
"Kazan",
"Murmansk"
],
answer:1
},

{
country:"India",
question:"Which ancient Indian board game evolved into modern chess?",
options:[
"Go",
"Xiangqi",
"Chaturanga",
"Shogi"
],
answer:2
},

{
country:"China",
question:"Which of these is one of China's Four Great Inventions?",
options:[
"Telescope",
"Compass",
"Steam Engine",
"Telephone"
],
answer:1
},

{
country:"South Africa",
question:"Which famous landmark is located entirely within South Africa?",
options:[
"Mount Kilimanjaro",
"Victoria Falls",
"Table Mountain",
"Sahara Desert"
],
answer:2
}

];

startBtn.onclick = function(){

welcomeScreen.style.display="none";

diceScreen.style.display="block";

};

cube.onclick = function(){

cube.classList.add("roll");

setTimeout(function(){

diceScreen.style.display="none";

quizScreen.style.display="block";

showQuestion();

},6000);

};

function showQuestion(){

clearInterval(countdown);

timeLeft=10;

timer.innerHTML=timeLeft;

questionNumber.innerHTML=
"Question "+(currentQuestion+1)+" of "+quiz.length;

question.innerHTML=
quiz[currentQuestion].question;

options.innerHTML="";
  quiz[currentQuestion].options.forEach(function(option,index){

const btn=document.createElement("div");

btn.className="option";

btn.innerHTML=option;

btn.onclick=function(){

checkAnswer(index);

};

options.appendChild(btn);

});

countdown=setInterval(function(){

timeLeft--;

timer.innerHTML=timeLeft;

if(timeLeft<=0){

clearInterval(countdown);

checkAnswer(-1);

}

},1000);

}

function checkAnswer(selected){

clearInterval(countdown);

const allOptions=document.querySelectorAll(".option");

allOptions.forEach(function(btn){

btn.style.pointerEvents="none";

});

const correct=quiz[currentQuestion].answer;

if(selected===correct){

score++;

if(allOptions[correct])

allOptions[correct].classList.add("correct");

}else{

if(selected!=-1 && allOptions[selected])

allOptions[selected].classList.add("wrong");

if(allOptions[correct])

allOptions[correct].classList.add("correct");

}

setTimeout(nextQuestion,1500);

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<quiz.length){

showQuestion();

}else{

showResult();

}

}

function showResult(){

quizScreen.style.display="none";

resultScreen.style.display="block";

const percentage=Math.round((score/quiz.length)*100);

let message="";

if(percentage===100){

message="🏆 Perfect! You are a BRICS Master!";

}else if(percentage>=80){

message="🌟 Excellent Work!";

}else if(percentage>=60){

message="👏 Great Job!";

}else if(percentage>=40){

message="👍 Good Attempt!";

}else{

message="📚 Keep Learning and Try Again!";

}

scoreText.innerHTML=

"Score: "+score+" / "+quiz.length+

"<br><br>"+

percentage+"%"+

"<br><br>"+

message;

}
