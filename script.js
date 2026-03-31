const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');

const WINS = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

let board, current, gameOver;

function init() {
  board = Array(9).fill('');
  current = 'X';
  gameOver = false;
  cells.forEach(c => { c.textContent = ''; c.className = 'cell'; });
  status.textContent = `Player ${current}'s turn`;
}

function checkWinner() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return board[a];
  }
  return board.includes('') ? null : 'Draw';
}

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const i = cell.dataset.index;
    if (gameOver || board[i]) return;

    board[i] = current;
    cell.textContent = current;
    cell.classList.add('taken', current.toLowerCase());

    const result = checkWinner();
    if (result) {
      gameOver = true;
      status.textContent = result === 'Draw' ? "It's a draw!" : `Player ${result} wins! 🎉`;
    } else {
      current = current === 'X' ? 'O' : 'X';
      status.textContent = `Player ${current}'s turn`;
    }
  });
});

restartBtn.addEventListener('click', init);

init();
