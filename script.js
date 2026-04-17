let cells = document.getElementsByClassName("cell");
let statusText = document.getElementsByClassName("status")[0];
let newGame = document.getElementsByClassName("new-game")[0];

let xScore = document.getElementsByClassName("x-player")[0];
let oScore = document.getElementsByClassName("o-player")[0];
let drawScore = document.getElementsByClassName("draw-player")[0];

let count = 1;
let isGameOver = false;

let x = 0;
let o = 0;
let draw = 0;

function addXandO(index) {
  let cell = cells[index];

  if (cell.textContent !== "" || isGameOver) {
    return;
  }

  if (count % 2 === 0) {
    cell.textContent = "O";
    cell.classList.remove("blue");
    cell.classList.add("yellow");
  } else {
    cell.textContent = "X";
    cell.classList.remove("yellow");
    cell.classList.add("blue");
  }

  checkWinner();

  if (!isGameOver) {
    count++;
  }
}

function checkWinner() {
  checkLine(0, 1, 2);
  checkLine(3, 4, 5);
  checkLine(6, 7, 8);
  checkLine(0, 3, 6);
  checkLine(1, 4, 7);
  checkLine(2, 5, 8);
  checkLine(0, 4, 8);
  checkLine(2, 4, 6);

  if (count === 9 && isGameOver === false) {
    statusText.textContent = "Draw";
    draw++;
    drawScore.textContent = draw;
    isGameOver = true;
  }
}

function checkLine(a, b, c) {
  if (
    cells[a].textContent !== "" &&
    cells[a].textContent === cells[b].textContent &&
    cells[b].textContent === cells[c].textContent
  ) {
    winner(a, b, c);
  }
}

function winner(a, b, c) {
  cells[a].style.color = "green";
  cells[b].style.color = "green";
  cells[c].style.color = "green";

  if (cells[a].textContent === "X") {
    statusText.textContent = "Player X Won!";
    x++;
    xScore.textContent = x;
  } else {
    statusText.textContent = "Player O Won!";
    o++;
    oScore.textContent = o;
  }

  isGameOver = true;
}

newGame.onclick = function () {
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].style.color = "";
    cells[i].classList.remove("blue");
    cells[i].classList.remove("yellow");
  }

  count = 1;
  isGameOver = false;
  statusText.textContent = "";
};
