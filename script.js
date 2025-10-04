let words = ['html', 'css', 'javascript', 'frontend', 'developer', 'browser', 'programming'];
let secretWord = '';
let guessedLetters = new Set();
let maxTries = 6;
let triesLeft = maxTries;

const wordDisplay = document.getElementById('wordDisplay');
const triesLeftEl = document.getElementById('triesLeft');
const guessedLettersEl = document.getElementById('guessedLetters');
const messageEl = document.getElementById('message');
const inputEl = document.getElementById('letterInput');
const guessButton = document.querySelector('.input-area button');

function startGame() {
    // Reset game state
    secretWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = new Set();
    triesLeft = maxTries;
    inputEl.value = '';
    inputEl.disabled = false;
    guessButton.disabled = false;
    messageEl.textContent = 'Start guessing!';

    updateDisplay();
}

function updateDisplay() {
    // 1. Update the word display
    let display = '';
    let wordGuessed = true;
    for (const letter of secretWord) {
        if (guessedLetters.has(letter)) {
            display += letter + ' ';
        } else {
            display += '_ ';
            wordGuessed = false;
        }
    }
    wordDisplay.textContent = display.trim();

    // 2. Update the stats
    triesLeftEl.textContent = triesLeft;
    guessedLettersEl.textContent = Array.from(guessedLetters).sort().join(', ');

    // 3. Check for win/loss
    if (wordGuessed) {
        messageEl.textContent = `🥳 Congratulations! You won! The word was: ${secretWord}`;
        endGame();
    } else if (triesLeft <= 0) {
        messageEl.textContent = `💔 Game Over! The word was: ${secretWord}`;
        endGame();
    }
}

function checkGuess() {
    const guess = inputEl.value.toLowerCase();
    inputEl.value = ''; // Clear the input field

    // Validation
    if (!guess || guess.length !== 1 || !/[a-z]/.test(guess)) {
        messageEl.textContent = '❌ Please enter a single letter from a-z.';
        return;
    }

    if (guessedLetters.has(guess)) {
        messageEl.textContent = `🤔 You already guessed the letter '${guess}'.`;
        return;
    }

    // Process the guess
    guessedLetters.add(guess);

    if (secretWord.includes(guess)) {
        messageEl.textContent = `✅ Good guess! Letter '${guess}' is in the word.`;
    } else {
        triesLeft--;
        messageEl.textContent = `😔 Incorrect guess! Letter '${guess}' is NOT in the word.`;
    }

    updateDisplay();
}

function endGame() {
    inputEl.disabled = true;
    guessButton.disabled = true;
}

// Start the game when the page loads
window.onload = startGame;