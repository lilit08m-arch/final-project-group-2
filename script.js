
(() => {
  const flashcards = [
    { french: "Bonjour", english: "Hello" },
    { french: "Merci", english: "Thank you" },
    { french: "Oui", english: "Yes" },
    { french: "Non", english: "No" },
    { french: "S'il vous plaît", english: "Please" },
    { french: "Eau", english: "Water" },
    { french: "Livre", english: "Book" },
    { french: "Ami", english: "Friend" }
  ];

  let activeIndex = 0;
  let isFlipped = false;
  const knownWords = new Set();

  const flashcardEl = document.getElementById("flashcard");
  const frenchWordEl = document.getElementById("frenchWord");
  const translationEl = document.getElementById("translation");
  const cardNumberEl = document.getElementById("cardNumber");
  const flipButton = document.getElementById("flipButton");
  const previousButton = document.getElementById("previousButton");
  const nextButton = document.getElementById("nextButton");
  const knownButton = document.getElementById("knownButton");
  const shuffleButton = document.getElementById("shuffleButton");
  const resetButton = document.getElementById("resetButton");
  const knownCountEl = document.getElementById("knownCount");
  const progressTextEl = document.getElementById("progressText");
  const progressFillEl = document.getElementById("progressFill");

  function updateProgress() {
    const count = knownWords.size;
    const total = flashcards.length;
    knownCountEl.textContent = String(count);
    progressTextEl.textContent = `${count} of ${total} words known`;
    const percent = total > 0 ? (count / total) * 100 : 0;
    progressFillEl.style.width = `${percent}%`;
  }

  function renderCard() {
    const currentCard = flashcards[activeIndex];
    frenchWordEl.textContent = currentCard.french;
    translationEl.textContent = currentCard.english;
    cardNumberEl.textContent = `Card ${activeIndex + 1} of ${flashcards.length}`;

    flashcardEl.classList.toggle("is-flipped", isFlipped);

    if (knownWords.has(currentCard.french)) {
      knownButton.textContent = "✓ Known word";
    } else {
      knownButton.textContent = "✓ Mark as known";
    }

    updateProgress();
  }

  function flipCard() {
    isFlipped = !isFlipped;
    renderCard();
  }

  function nextCard() {
    activeIndex = (activeIndex + 1) % flashcards.length;
    isFlipped = false;
    renderCard();
  }

  function previousCard() {
    activeIndex = (activeIndex - 1 + flashcards.length) % flashcards.length;
    isFlipped = false;
    renderCard();
  }

  function toggleKnownWord() {
    const wordKey = flashcards[activeIndex].french;
    if (knownWords.has(wordKey)) {
      knownWords.delete(wordKey);
    } else {
      knownWords.add(wordKey);
    }
    renderCard();
  }

  function shuffleCards() {
    for (let i = flashcards.length - 1; i > 0; i--) {
      const randomIdx = Math.floor(Math.random() * (i + 1));
      const temp = flashcards[i];
      flashcards[i] = flashcards[randomIdx];
      flashcards[randomIdx] = temp;
    }
    activeIndex = 0;
    isFlipped = false;
    renderCard();
  }

  function resetKnownWords() {
    knownWords.clear();
    renderCard();
  }

  flipButton.addEventListener("click", flipCard);
  nextButton.addEventListener("click", nextCard);
  previousButton.addEventListener("click", previousCard);
  knownButton.addEventListener("click", toggleKnownWord);
  shuffleButton.addEventListener("click", shuffleCards);
  resetButton.addEventListener("click", resetKnownWords);

  renderCard();
})()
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

