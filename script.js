const xScoreEle = document.querySelector('.x-score');
const drawScoreEle = document.querySelector('.draw-score');
const oScoreEle = document.querySelector('.o-score');
const turnText = document.querySelector('.turn-text');
const boxes = document.querySelectorAll('.btn');
const restartRoundEle = document.querySelector('.restart-round');
const resetAllEle = document.querySelector('.reset-all');

let turn = 'X';
let count = 0;
let gameOver = false;

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winningCombination = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// BOX CLICK
boxes.forEach((box) => {
  box.addEventListener('click', () => {
    if (gameOver) return;

    box.innerHTML = turn;
    box.disabled = true;
    count++;

    if (checkWinner()) {
      gameOver = true;
      updateScore(turn);
      turnText.innerHTML = `Winner: ${turn}`;
      return;
    }

    if (count === 9) {
      drawScore++;
      drawScoreEle.innerHTML = `Draws: ${drawScore}`;
      turnText.innerHTML = 'Draw!';
      gameOver = true;
      return;
    }

    turn = turn === 'X' ? 'O' : 'X';
    turnText.innerHTML = `Turn: ${turn}`;
  });
});

// CHECK WINNER
function checkWinner() {
  for (let combo of winningCombination) {
    const a = boxes[combo[0]].innerHTML;
    const b = boxes[combo[1]].innerHTML;
    const c = boxes[combo[2]].innerHTML;

    if (a && a === b && b === c) {
      return true;
    }
  }
  return false;
}

// UPDATE SCORE
function updateScore(player) {
  if (player === 'X') {
    xScore++;
    xScoreEle.innerHTML = `X: ${xScore}`;
  } else {
    oScore++;
    oScoreEle.innerHTML = `O: ${oScore}`;
  }
}

// RESTART ROUND
restartRoundEle.addEventListener('click', resetBoard);

function resetBoard() {
  boxes.forEach(box => {
    box.innerHTML = '';
    box.disabled = false;
  });
  count = 0;
  gameOver = false;
  turn = 'X';
  turnText.innerHTML = 'Turn: X';
}

// RESET ALL
resetAllEle.addEventListener('click', () => {
  xScore = 0;
  oScore = 0;
  drawScore = 0;

  xScoreEle.innerHTML = 'X: 0';
  oScoreEle.innerHTML = 'O: 0';
  drawScoreEle.innerHTML = 'Draws: 0';

  resetBoard();
});
