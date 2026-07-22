*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,sans-serif;
}

body{
background:linear-gradient(135deg,#06244d,#0a5b88,#129490);
height:100vh;
display:flex;
justify-content:center;
align-items:center;
overflow:hidden;
color:white;
}

#welcomeScreen,
#diceScreen,
#quizScreen,
#resultScreen{
text-align:center;
width:100%;
}

#logo{
width:220px;
margin-bottom:20px;
}

h1{
font-size:45px;
margin-bottom:15px;
}

p{
font-size:20px;
margin-bottom:30px;
}

button{
padding:15px 45px;
font-size:22px;
border:none;
border-radius:50px;
cursor:pointer;
background:#ff9800;
color:white;
transition:.3s;
}

button:hover{
transform:scale(1.08);
}

.scene{
width:250px;
height:250px;
margin:auto;
perspective:1000px;
}

#cube{

width:180px;
height:180px;
position:relative;
margin:auto;

transform-style:preserve-3d;

transform:
rotateX(-30deg)
rotateY(35deg);

transition:transform 6s ease-in-out;

cursor:pointer;

}

.face{

position:absolute;

width:180px;
height:180px;

border-radius:20px;

overflow:hidden;

border:3px solid white;

box-shadow:
0 0 20px rgba(255,255,255,.35);

}

.face img{

width:100%;
height:100%;
object-fit:cover;

}

.front{
transform:translateZ(90px);
}

.back{
transform:rotateY(180deg) translateZ(90px);
}

.right{
transform:rotateY(90deg) translateZ(90px);
}

.left{
transform:rotateY(-90deg) translateZ(90px);
}

.top{
transform:rotateX(90deg) translateZ(90px);
}

.bottom{
transform:rotateX(-90deg) translateZ(90px);
}

.roll{

animation:rollDice 6s forwards;

}

@keyframes rollDice{

0%{

transform:
scale(1)
rotateX(-30deg)
rotateY(35deg);

}

30%{

transform:
scale(1.3)
rotateX(360deg)
rotateY(360deg);

}

60%{

transform:
scale(1.5)
rotateX(720deg)
rotateY(900deg);

}

100%{

transform:
scale(1.5)
rotateX(1080deg)
rotateY(1080deg);

}

}

#timer{

width:80px;
height:80px;

margin:20px auto;

border-radius:50%;

background:#ff5722;

display:flex;
justify-content:center;
align-items:center;

font-size:35px;

font-weight:bold;

}

#question{

font-size:28px;

margin:30px;

}

.option{

width:420px;

margin:15px auto;

padding:15px;

background:white;

color:black;

border-radius:12px;

cursor:pointer;

transition:.3s;

font-size:20px;

}

.option:hover{

background:#ffd54f;

transform:scale(1.03);

}

.correct{

background:#4CAF50 !important;

color:white;

}

.wrong{

background:#f44336 !important;

color:white;

}

#score{

font-size:45px;

margin:25px;

}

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