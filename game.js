let score = 0;
let currentIndex = 0;
// let timer = 15;
let interval;
let questionsLeft = 10;
let words = [];

// onst timerElement = document.getElementById('timer');
const scoreElement = document.getElementById('score');
const questionElement = document.getElementById('question');
const choicesContainer = document.getElementById('choices');
const remainingElement = document.getElementById('remaining');

/*
function startTimer() {
  interval = setInterval(() => {
    timer--;
    timerElement.textContent = `Time Left: ${timer}s`;

    if (timer <= 0) {
      handleNextQuestion();
    }
  }, 1000);
}
*/ 
function updateScore() {
  scoreElement.textContent = `Score: ${score} / 100`;
}

function updateRemaining() {
  remainingElement.textContent = `Questions Left: ${questionsLeft}`;
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function generateChoices(correct, type) {
  const incorrect = words
    .filter(w => w.type === type && w.definition !== correct)
    .map(w => w.definition);

  const choices = [correct, ...shuffleArray(incorrect).slice(0, 3)];
  return shuffleArray(choices);
}

function renderQuestion() {
  if (currentIndex >= words.length) {
    endGame();
    return;
  }

  //timer = 15;
  updateRemaining();

  const currentWordData = words[currentIndex];
  const { word, type, definition } = currentWordData;

  questionElement.textContent = `(${type}) What is the definition of: ${word}?`;
  const choices = generateChoices(definition, type);

  choicesContainer.innerHTML = '';
  choices.forEach(choice => {
    const button = document.createElement('button');
    button.className = 'btn-choice';
    button.textContent = choice;

    button.onclick = () => handleAnswer(button, choice, definition);
    choicesContainer.appendChild(button);
  });

  //startTimer();
}

function handleAnswer(button, selected, correct) {
  clearInterval(interval);

  if (selected === correct) {
    score += 10; // 10 points par bonne réponse
    button.classList.add('correct');
  } else {
    button.classList.add('incorrect');

    // Indiquer la bonne réponse
    const buttons = document.querySelectorAll('.btn-choice');
    buttons.forEach(btn => {
      if (btn.textContent === correct) {
        btn.classList.add('correct');
      }
    });
  }

  updateScore();
  questionsLeft--;
  currentIndex++;

  setTimeout(renderQuestion, 1000);
}

function endGame() {
  clearInterval(interval);
  localStorage.setItem('lastScore', score);
  window.location.href = 'end.html';
}

function initGame() {
  fetch('load_words.php')
    .then(response => response.json())
    .then(data => {
      words = data;
      renderQuestion();
    })
    .catch(error => console.error('Error loading words:', error));
}

window.onload = initGame;