const CARDS = [
  {
    front: "Bonjour",
    back: "Բարև /Ողջույն",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
  {
    front: "Merci",
    back: "Շնորհակալություն",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
  {
    front: "Maison",
    back: "Տուն",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
  {
    front: "Chat",
    back: "Կատու",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
  {
    front: "Livre",
    back: "Գիրք",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
   
  {
    front: "Eau",
    back: "ջուր",
    frontLabel: "Français",
    backLabel: "Armenian"
  },

  {
    front: "Amour",
    back: "Սեր",
    frontLabel: "Français",
    backLabel: "Armenian"
  },

{
    front: "École",
    back: "Դպրոց",
    frontLabel: "Français",
    backLabel: "Armenian"
  },
];
let currentIndex = 0;
let score = 0;
let knownSet = new Set();

const checkboxEl = document.querySelector(".flip-checkbox");
const cardEl = document.querySelector(".card");
const frontWordEl = document.querySelector(".front .word");
const backWordEl = document.querySelector(".back .word");
const frontLabelEl = document.querySelector(".front .label");
const backLabelEl = document.querySelector(".back .label");

const controlsContainer = document.createElement("div");
controlsContainer.className = "js-controls";
controlsContainer.innerHTML = `
  <div class="status-bar">
    <span>Card: <strong id="card-num">1 / ${CARDS.length}</strong></span>
    <span>Known: <strong id="known-num">0</strong></span>
    <span>Score: <strong id="score-num">0</strong></span>
  </div>
  <div class="btn-row">
    <button type="button" id="prev-btn">Prev</button>
    <button type="button" id="next-btn">Next</button>
    <button type="button" id="known-btn">Mark Known</button>
    <button type="button" id="shuffle-btn">Shuffle</button>
  </div>
`;

document.querySelector(".container").appendChild(controlsContainer);

const cardNumEl = document.getElementById("card-num");
const knownNumEl = document.getElementById("known-num");
const scoreNumEl = document.getElementById("score-num");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const knownBtn = document.getElementById("known-btn");
const shuffleBtn = document.getElementById("shuffle-btn");

function render() {
  const card = CARDS[currentIndex];
  checkboxEl.checked = false;

  frontWordEl.textContent = card.front;
  backWordEl.textContent = card.back;
  frontLabelEl.textContent = card.frontLabel;
  backLabelEl.textContent = card.backLabel;

  cardNumEl.textContent = `${currentIndex + 1} / ${CARDS.length}`;
  knownNumEl.textContent = String(knownSet.size);
  scoreNumEl.textContent = String(score);

  const isKnown = knownSet.has(card.front);
  knownBtn.disabled = isKnown;
  knownBtn.textContent = isKnown ? "Known ✓" : "Mark Known";
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % CARDS.length;
  render();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + CARDS.length) % CARDS.length;
  render();
});

knownBtn.addEventListener("click", () => {
  const card = CARDS[currentIndex];
  if (knownSet.has(card.front)) return;
  knownSet.add(card.front);
  score += 10;
  render();
});

shuffleBtn.addEventListener("click", () => {
  for (let i = CARDS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [CARDS[i], CARDS[j]] = [CARDS[j], CARDS[i]];
  }
  currentIndex = 0;
  render();
});

render();