const secretWord = "POMME";
const life = 6;

const grid = document.getElementById("grid");
grid.style.setProperty("--columns", secretWord.length);

for (let row = 0; row < life; row++) {
  for (let column = 0; column < secretWord.length; column++) {
    const boxDiv = document.createElement("div");
    boxDiv.classList.add("box");
    boxDiv.id = `box-${row}-${column}`;
    grid.appendChild(boxDiv);
  }
}

function goodLetter(box) {
  box.style.background = "#00ee00";
}

function halfGoodLetter(box) {
  box.style.background = "#ee5500";
}

function badLetter(box) {
  box.style.background = "#ee0000";
}

//-------tests-------//

// const cases1 = document.getElementById("box-0-0");
// goodLetter(cases1);

// const cases2 = document.getElementById("box-0-1");
// halfGoodLetter(cases2);

// const cases3 = document.getElementById("box-0-2");
// badLetter(cases3);

let currentRow = 0;
let currentColumn = 0;
let gameOver = false;

document.addEventListener("keydown", (event) => {
  if (gameOver === true) {
    return;
  }
  const key = event.key;

  if (/^[a-zA-Z]$/.test(key)) {
    addLetter(key);
  } else if (key === "Backspace") {
    removeLetter();
  } else if (key === "Enter") {
    validateWord(); // temporaire, pour tester
  } else if (key === " ") {
    event.preventDefault();
    for (let index = currentColumn; index > 0; index--) {
      removeLetter();
    }
  }
});

function addLetter(letter) {
  if (currentColumn >= secretWord.length) return; // ligne pleine
  const box = document.getElementById(`box-${currentRow}-${currentColumn}`);
  box.textContent = letter.toUpperCase();
  currentColumn++;
}

function removeLetter() {
  if (currentColumn === 0) return; // rien à effacer
  currentColumn--;
  const box = document.getElementById(`box-${currentRow}-${currentColumn}`);
  box.textContent = "";
}

function getCurrentWord() {
  let word = "";
  for (let column = 0; column < secretWord.length; column++) {
    word += document.getElementById(`box-${currentRow}-${column}`).textContent;
  }
  return word;
}

function validateWord() {
  if (currentColumn < secretWord.length) return; // ligne incomplète

  const guess = getCurrentWord();
  const result = checkWord(guess, secretWord);

  for (let column = 0; column < secretWord.length; column++) {
    const box = document.getElementById(`box-${currentRow}-${column}`);
    if (result[column] === "good") goodLetter(box);
    else if (result[column] === "half") halfGoodLetter(box);
    else badLetter(box);
  }

  currentRow++;
  currentColumn = 0;
  if (victory(guess, secretWord)) {
    document.getElementById("title").textContent = "Victoire !";
    gameOver = true;
  } else if (currentRow === life) {
    document.getElementById("title").textContent = "Défaite ...";
    gameOver = true;
    document.getElementById("secretWord").textContent =
      "le mot était : " + secretWord;
  }
}
