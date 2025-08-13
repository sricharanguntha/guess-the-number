let randomNumber;
let chances = 10;

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const guessInput = document.getElementById('guess-input');
const feedback = document.getElementById('feedback');
const chancesLeft = document.getElementById('chances');
const resultMessage = document.getElementById('result-message');

// Start game
    startBtn.addEventListener('click', () => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
});

// Submit guess
    submitBtn.addEventListener('click', () => {
    let guess = parseInt(guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedback.textContent = "Enter a number between 1 and 100.";
        return;
    }

    if (guess === randomNumber) {
        endGame(true);
    } else {
        chances--;
        if (chances > 0) {
            feedback.textContent = guess < randomNumber ? "Too low!" : "Too high!";
            chancesLeft.textContent = chances;
        } else {
            endGame(false);
        }
    }
    guessInput.value ='';
});

// End game
function endGame(win) {
    gameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultMessage.textContent = win ? "🎉 You Win!😎" :  `❌ Try Again! Number was🤪 ${randomNumber}`;
}