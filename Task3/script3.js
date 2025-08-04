const board = document.getElementById('board');
const turnInfo = document.getElementById('turnInfo');
const winnerMessage = document.getElementById('winnerMessage');

let currentPlayer = 'X';
let boardState = Array(9).fill(null);
let playerXName = '';
let playerOName = '';


// Sound Elements
const xSound = document.getElementById('xSound');
const oSound = document.getElementById('oSound');
const winSound = document.getElementById('winSound');

// Scoreboard Elements
const playerXScoreEl = document.getElementById('playerXScore');
const playerOScoreEl = document.getElementById('playerOScore');
const drawScoreEl = document.getElementById('drawScore');
const playerXLabel = document.getElementById('playerXLabel');
const playerOLabel = document.getElementById('playerOLabel');

// Winning combinations
const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Start game after player name input
function startGame() {
  playerXName = document.getElementById('playerX').value || "Player X";
  playerOName = document.getElementById('playerO').value || "Player O";

  document.getElementById('introScreen').style.display = 'none';
  document.getElementById('gameContainer').style.display = 'block';
  document.getElementById('scoreboardContainer').style.display = 'block';

  playerXLabel.textContent = playerXName;
  playerOLabel.textContent = playerOName;

  loadScores();
  renderBoard();
  updateTurnText();
}

// Render empty board
function renderBoard() {
  board.innerHTML = '';
  boardState = Array(9).fill(null);
  currentPlayer = 'X';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  }
}

// Handle player move
function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (boardState[index] || winnerMessage.textContent) return;

  boardState[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());

  // Play move sound
  if (currentPlayer === 'X') {
    xSound.currentTime = 0;
    xSound.play();
  } else {
    oSound.currentTime = 0;
    oSound.play();
  }

  if (checkWin()) {
    const winnerName = currentPlayer === 'X' ? playerXName : playerOName;
    winnerMessage.textContent = `${winnerName} Wins! 🎉`;

    winSound.currentTime = 0;
    winSound.play();
    showConfetti();
    updateScores(currentPlayer);
    return;
  }

  if (boardState.every(cell => cell)) {
    winnerMessage.textContent = `It's a Draw! 🤝`;
    updateScores('draw');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnText();
}

// Update turn info
function updateTurnText() {
  const name = currentPlayer === 'X' ? playerXName : playerOName;
  turnInfo.textContent = `Turn: ${name} (${currentPlayer})`;
}

// Reset board for a new round
function resetGame() {
  winnerMessage.textContent = '';
  renderBoard();
  updateTurnText();
}

// Check for win
function checkWin() {
  return WINNING_COMBOS.some(combo => {
    const [a, b, c] = combo;
    return boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c];
  });
}

// Show confetti animation
function showConfetti() {
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 2000);
  }
}

// Update and store scoreboard
function updateScores(winner) {
  let scores = JSON.parse(localStorage.getItem('ticTacToeScores')) || {
    x: 0, o: 0, draw: 0
  };

  if (winner === 'X') scores.x++;
  else if (winner === 'O') scores.o++;
  else scores.draw++;

  localStorage.setItem('ticTacToeScores', JSON.stringify(scores));
  displayScores(scores);
}

// Load scores from storage
function loadScores() {
  let scores = JSON.parse(localStorage.getItem('ticTacToeScores')) || {
    x: 0, o: 0, draw: 0
  };
  displayScores(scores);
}

// Show scores in the table
function displayScores(scores) {
  playerXScoreEl.textContent = scores.x;
  playerOScoreEl.textContent = scores.o;
  drawScoreEl.textContent = scores.draw;
}

// Reset scoreboard
function resetScores() {
  localStorage.removeItem('ticTacToeScores');
  playerXScoreEl.textContent = '0';
  playerOScoreEl.textContent = '0';
  drawScoreEl.textContent = '0';
}

// JavaScript to show or hide the logo based on the page

// Get the logo element
const logoBar = document.getElementById('logoBar');

// Check if we are on the homepage (index.html or other homepage name)
if (window.location.pathname === '/index.html' || window.location.pathname === '/') {
  // Show the logo only on the homepage
  logoBar.style.display = 'block';
} else {
  // Hide the logo on all other pages (game page)
  logoBar.style.display = 'none';
}
