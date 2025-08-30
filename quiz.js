const quesJSON = [
  {
  correctAnswer: 'Three',
  option: ['Two', 'Three', 'Four', 'Five'],
  question: "How many pieces of bun are in a Macdonald's Big Mac?",
},

{
  correctAnswer: 'L. Frank Baun',
  option: ['Suzanne Collins', 'James Fenimore Copper', 'L. Frank Baun', 'Donna Leon'],
  question: "Which author wrote 'The Wonderful Wizard of Oz'?",
},

{
  correctAnswer: 'Atlanta United',
  option: ['Atlanta United', 'Atlanta Impact', 'Atlanta Bulls', 'Atlanta Stars'],
  question: "Which of these is a soccer team based in Atlanta?",
},

{
  correctAnswer: 'A Nanny',
  option: ['A Sow', 'A Lioness', 'A Hen', 'A Nanny'],
  question: "A female goat is known as what?",
},

{
  correctAnswer: 'P. L. Travers',
  option: ['J. R. R. Tolkien', 'P. L. Travers', 'Lewis Carroll', 'Enid Blyton'],
  question: "Which author wrote 'Mary Poppins'?",
}
];

let score = 0;
let currentQuestion = 0;
const totalScore = quesJSON.length;

//Accessing all the element
const questionEL = document.getElementById("question");

const optionEL = document.getElementById("options");

const scoreEL = document.getElementById("score");

const nextEL = document.getElementById('next');

showQuestion();

nextEL.addEventListener("click", () =>{
  scoreEL.textContent = `score: ${score} / ${totalScore}`;
  nextQuestion();
});

function showQuestion(){
// Destructuring the Objects
 const{
   correctAnswer, 
   option, 
   question,
  } = quesJSON[currentQuestion];

//setting question text content
 questionEL.textContent = question;

 const ShuffledOptions = ShuffleOptions(option);

 ShuffledOptions.forEach((opt) => {
//creating button and appending it to the Option div
  const btn = document.createElement("button");
  btn.textContent = opt;
  optionEL.appendChild(btn);

  //Event handling on the button
  btn.addEventListener("click", () => {
    if(opt === correctAnswer){
      score++;
    }
    else{
      score = score - 0.25;
    }
    
    scoreEL.textContent = `score: ${score} / ${totalScore}`;
    nextQuestion();
  });
});
}


function nextQuestion(){
  currentQuestion++;
  optionEL.textContent = '';
  if(currentQuestion >= quesJSON.length){
    questionEL.textContent = 'Quiz Completed!!';
    nextEL.remove();
  }
  else{
    showQuestion();
  }
}

// Shuffling the Option
function ShuffleOptions(option){
  for(let i = option.length - 1; i >= 0; i--){
    const j = Math.floor(Math.random() * i + 1);
    [option[i], option[j]] = [option[j], option[i]];
  }
  return option;
}

// ShuffleOptions([1,2,3,4,5]);