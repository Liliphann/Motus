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
