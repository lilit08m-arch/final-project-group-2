{
const words = [
    { french: "Bonjour", armenian: "Բարև" },
    { french: "Merci", armenian: "Շնորհակալություն" },
    { french: "Maison", armenian: "Տուն" },
    { french: "Chat", armenian: "Կատու" },
    { french: "Livre", armenian: "Գիրք" },
    { french: "Eau", armenian: "Ջուր" },
    { french: "Amour", armenian: "Սեր" },
    { french: "École", armenian: "Դպրոց" }
];

let currentIndex = 0;

const knownWords = new Set();

const frenchWord = document.getElementById("frenchWord");
const translation = document.getElementById("translation");
const knownButton = document.getElementById("knownButton");
const knownCount = document.getElementById("knownCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const cardNumber = document.getElementById("cardNumber");

function showCard() {
    const word = words[currentIndex];

    frenchWord.textContent = word.french;
    translation.textContent = word.armenian;

    translation.classList.add("hidden");

    document.getElementById("showTranslation").textContent =
        "Show translation";

    cardNumber.textContent =
        `Card ${currentIndex + 1} of ${words.length}`;

    if (knownWords.has(currentIndex)) {
        knownButton.textContent = "✓ Known";
    } else {
        knownButton.textContent = "✓ I know this word";
    }

    updateProgress();
}

function updateProgress() {
    const count = knownWords.size;

    knownCount.textContent = count;

    progressText.textContent =
        `${count} of ${words.length} words known`;

    const percentage = (count / words.length) * 100;

    progressFill.style.width = percentage + "%";
}

document.getElementById("showTranslation")
    .addEventListener("click", function() {

        translation.classList.toggle("hidden");

        if (translation.classList.contains("hidden")) {
            this.textContent = "Show translation";
        } else {
            this.textContent = "Hide translation";
        }
    });

knownButton.addEventListener("click", function() {

    if (knownWords.has(currentIndex)) {
        knownWords.delete(currentIndex);
    } else {
        knownWords.add(currentIndex);
    }

    showCard();
});

document.getElementById("nextButton")
    .addEventListener("click", function() {

        currentIndex++;

        if (currentIndex >= words.length) {
            currentIndex = 0;
        }

        showCard();
    });

document.getElementById("previousButton")
    .addEventListener("click", function() {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = words.length - 1;
        }

        showCard();
    });

document.getElementById("resetButton")
    .addEventListener("click", function() {

        knownWords.clear();

        showCard();
    });

showCard();
}
