
const startScreen = document.getElementById("start_screen")
const quizScreen = document.getElementById("quiz_screen")
const resulttScreen = document.getElementById("result_screen")
const resultbutton = document.getElementById("result_btn")
const Screenn = document.getElementsByClassName("screen")
const answersContainer = document.getElementById("answers_container")

const startbtn = document.getElementById("start-btn")
const currentQuistionspan = document.getElementById("current-quistion")
const totalQuistions = document.getElementById("total-quistions")
const scorespan = document.getElementById("scorespan")
const finalScore = document.getElementById("final-score")
const quistion = document.getElementById("quistion")
const progress = document.getElementById("progress")


const quistions= [
    {quistion:"1-what is the largest ocean on the earth?",
answers:[
    { text:"Atlantic ocean", correct:false},
{text:"Indian ocean", correct:true},
    {text:"pacific ocean", correct:false},
    {text:"Aractic ocean", correct:false}
]},
    {quistion:"2-what is the largest ocean on the earth?",
answers:[
    { text:"Atlantic ocean", correct:false},
{text:"Indian ocean", correct:true},
    {text:"pacific ocean", correct:false},
    {text:"Aractic ocean", correct:false}
]},
    {quistion:"3-what is the largest ocean on the earth?",
answers:[
    { text:"Atlantic ocean", correct:false},
{text:"Indian ocean", correct:true},
    {text:"pacific ocean", correct:false},
    {text:"Aractic ocean", correct:false}
]},
    {quistion:"4-what is the largest ocean on the earth?",
answers:[
    { text:"Atlantic ocean", correct:false},
{text:"Indian ocean", correct:true},
    {text:"pacific ocean", correct:false},
    {text:"Aractic ocean", correct:false}
]},
    {quistion:"5-what is the largest ocean on the earth?",
answers:[
    { text:"Atlantic ocean", correct:false},
{text:"Indian ocean", correct:true},
    {text:"pacific ocean", correct:false},
    {text:"Aractic ocean", correct:false}
]}
]
currentQuistionIndex= 0;
let score= 0;
totalQuistions.textContent= quistions.length;



startbtn.addEventListener("click", startQuiz)


function startQuiz(){
    scorespan.textContent= 0; 

    startScreen.classList.remove("active");
    
    // resulttScreen.classList.remove("active")
    quizScreen.classList.add("active");
 showquistion()
}
    currentQuistionspan.textContent=currentQuistionIndex + 1;

function showquistion(){

    const currentQuistion= quistions[currentQuistionIndex]
 quistion.textContent= currentQuistion.quistion;
 answersContainer.innerHTML = " ";
 currentQuistion.answers.forEach((answerr) => {
const buttonnn = document.createElement("button")
buttonnn.textContent= answerr.text;
buttonnn.classList.add("answer-btn")
 answersContainer.appendChild(buttonnn)
 buttonnn.dataset.correct = answerr.correct;
 buttonnn.addEventListener("click" , selectanswer)
 
 })
 let progresspercentage = (currentQuistionIndex / quistions.length) * 100 ;
console.log(progresspercentage)
 progress.style.width= progresspercentage + "%";

}
function selectanswer(event){
    answerdisabaled= true;
   let currentselected= event.target;
   Array.from(answersContainer.children).forEach((button) => { 
       if(button.dataset.correct === "true"){
    button.classList.add("correct")
   }else {
    button.classList.add("incorrect")
   }
   }

   )

   const iscorrect= currentselected.dataset.correct=== "true";
   if(iscorrect){
    score++
    scorespan.textContent= score;

   }
   
    currentQuistionspan.textContent=currentQuistionIndex + 1;

   setTimeout(() => {
       currentQuistionIndex++
    if(currentQuistionIndex < quistions.length){
     
        showquistion()
    }else {
       
        showresults()

    }
    
    
   }, 1000);
}


function showresults(){
    quizScreen.classList.remove("active")
    resulttScreen.classList.add("active")
    finalScore.textContent= score
}


resultbutton.addEventListener("click", restart)
function restart(){
    resulttScreen.classList.remove("active")
    startScreen.classList.add("active")
}