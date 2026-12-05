// Score System for French Flashcards

let knownWords = new Set();

// Update score on the screen
function updateScore() {
const scoreElement = document.getElementById("score");
const progressElement = document.getElementById("progress");

if (scoreElement) {
    scoreElement.textContent = knownWords.size;
}

if (progressElement) {
    progressElement.textContent =
        `You have learned ${knownWords.size} words!`;
}
}

// Mark a word as known
function markWordAsKnown(word) {
if (!word || knownWords.has(word)) {
return;
}

knownWords.add(word);
updateScore();
}

// Reset score
function resetScore() {
knownWords.clear();
updateScore();
}

// Get current score
function getScore() {
return knownWords.size;
}