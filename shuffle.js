
document.addEventListener("DOMContentLoaded", function () {

    // All 10 French words
    const words = [
        { french: "Bonjour", english: "Hello" },
        { french: "Merci", english: "Thank you" },
        { french: "Chat", english: "Cat" },
        { french: "Maison", english: "House" },
        { french: "Livre", english: "Book" },
        { french: "Eau", english: "Water" },
        { french: "Amour", english: "Love" },
        { french: "École", english: "School" }
    ];

    let currentIndex = 0;
    let isFlipped = false;

    // Get HTML elements
    const frenchWord = document.getElementById("french-word");
    const translation = document.getElementById("translation");
    const counter = document.getElementById("counter");

    const nextBtn = document.getElementById("next-btn");
    const previousBtn = document.getElementById("previous-btn");
    const shuffleBtn = document.getElementById("shuffle-btn");
    const flipBtn = document.getElementById("flip-btn");

    // Display current card
    function showCard() {

        frenchWord.textContent = words[currentIndex].french;

        translation.textContent = isFlipped
            ? words[currentIndex].english
            : "";

        counter.textContent =
            `Card ${currentIndex + 1} of ${words.length}`;

        flipBtn.textContent = isFlipped
            ? "Show French"
            : "Show Translation";

    }

    // Next card
    function nextCard() {

        currentIndex++;

        if (currentIndex >= words.length) {
            currentIndex = 0;
        }

        isFlipped = false;
        showCard();

    }

    // Previous card
    function previousCard() {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = words.length - 1;
        }

        isFlipped = false;
        showCard();

    }

    // Shuffle cards
    function shuffleCards() {

        for (let i = words.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [words[i], words[j]] = [words[j], words[i]];

        }

        currentIndex = 0;
        isFlipped = false;

        showCard();

    }

    // Flip card
    function flipCard() {

        isFlipped = !isFlipped;

        showCard();

    }

    // Button events
    nextBtn.addEventListener("click", nextCard);

    previousBtn.addEventListener("click", previousCard);

    shuffleBtn.addEventListener("click", shuffleCards);

    flipBtn.addEventListener("click", flipCard);

    // Show first card
    showCard();

});
