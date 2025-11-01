let questions = [];
let userAnswers = {};

async function getQuestions(){
   try { const response = await fetch('https://opentdb.com/api.php?amount=10');
    const data = await response.json();
    questions = data.results;
    console.log(questions[0]);

     renderQuestion(0);
    
   } catch (error) {
    console.log(error);
    
   }

}

getQuestions();


const quizContainer = document.querySelector(".quiz-container");
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); 
    [array[i], array[j]] = [array[j], array[i]];   
  }
  return array;
}

function renderQuestion(index){
    const q = questions[index];
    backBtn.disabled = currentQuestionIndex === 0;

    quizContainer.innerHTML = "";

    const questionE1 = document.createElement("h2");
    questionE1.innerHTML = q.question;
    quizContainer.appendChild(questionE1);


    const answers = shuffleArray([...q.incorrect_answers, q.correct_answer]);
    answers.forEach(answer =>{
        
       
        const label =  document.createElement("label")
        const input = document.createElement("input")
        input.type = "radio" ;
        input.name = "quiz";
        input.value = answer;

     input.addEventListener("change", () => {
            userAnswers[index] = answer;
            console.log(userAnswers); // to check in console
        });

        if(currentQuestionIndex=== questions.length-1){
          nextBtn.textContent = "Submit";
        }

        else {
          nextBtn.textContent = "Next";
        }

    


        label.appendChild(input);
        label.append(answer);
        quizContainer.appendChild(label);
        quizContainer.appendChild(document.createElement("br"));


    });
}

const nextBtn = document.querySelector(".next-btn");
const backBtn = document.querySelector(".back-btn");
  let currentQuestionIndex = 0

  backBtn.addEventListener("click", function() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion(currentQuestionIndex);
  }
});


nextBtn.addEventListener("click", function() {
 
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion(currentQuestionIndex);
  } 
  
  else {
    let score = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.correct_answer) {
        score++;
      }
    });

    


    quizContainer.innerHTML = `
      <h2>Quiz Completed!</h2>
      <p>You got ${score} out of ${questions.length} correct 🎉</p>
    `;

    nextBtn.style.display = "none";
backBtn.style.display = "none";
  }
});








