// Game State
let currentPlayer = '🐱';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = {
    player1: 0,
    player2: 0,
    ties: 0
};

// Player icons
const players = {
    player1: '🐱',
    player2: '🐶'
};

// Winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// DOM Elements
const cells = document.querySelectorAll('[data-cell]');
const gameStatus = document.getElementById('gameStatus');
const currentPlayerIcon = document.getElementById('currentPlayerIcon');
const restartBtn = document.getElementById('restartBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');
const player1Score = document.getElementById('player1Score');
const player2Score = document.getElementById('player2Score');
const tieScore = document.getElementById('tieScore');
const winningOverlay = document.getElementById('winningOverlay');
const winnerText = document.getElementById('winnerText');
const playAgainBtn = document.getElementById('playAgainBtn');
const themeBtns = document.querySelectorAll('.theme-btn');

// Initialize game
function init() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    
    restartBtn.addEventListener('click', restartGame);
    resetScoreBtn.addEventListener('click', resetScores);
    playAgainBtn.addEventListener('click', () => {
        winningOverlay.classList.remove('show');
        restartGame();
    });
    
    themeBtns.forEach(btn => {
        btn.addEventListener('click', handleThemeChange);
    });
    
    loadScores();
    updateScoreDisplay();
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    const cellIndex = Array.from(cells).indexOf(cell);
    
    if (gameBoard[cellIndex] !== '' || !gameActive) {
        return;
    }
    
    updateCell(cell, cellIndex);
    checkResult();
}

// Update cell
function updateCell(cell, index) {
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('taken');
    
    // Add animation
    cell.style.animation = 'none';
    setTimeout(() => {
        cell.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// Check game result
function checkResult() {
    let roundWon = false;
    let winningCombo = null;
    
    for (let i = 0; i < winningCombinations.length; i++) {
        const combo = winningCombinations[i];
        const a = gameBoard[combo[0]];
        const b = gameBoard[combo[1]];
        const c = gameBoard[combo[2]];
        
        if (a === '' || b === '' || c === '') {
            continue;
        }
        
        if (a === b && b === c) {
            roundWon = true;
            winningCombo = combo;
            break;
        }
    }
    
    if (roundWon) {
        handleWin(winningCombo);
        return;
    }
    
    if (!gameBoard.includes('')) {
        handleTie();
        return;
    }
    
    switchPlayer();
}

// Handle win
function handleWin(winningCombo) {
    gameActive = false;
    
    // Highlight winning cells
    winningCombo.forEach(index => {
        cells[index].classList.add('winning');
    });
    
    // Update score
    if (currentPlayer === players.player1) {
        scores.player1++;
    } else {
        scores.player2++;
    }
    
    saveScores();
    updateScoreDisplay();
    
    // Show winning overlay
    setTimeout(() => {
        winnerText.textContent = `${currentPlayer} Wins! 🎉`;
        winningOverlay.classList.add('show');
    }, 500);
}

// Handle tie
function handleTie() {
    gameActive = false;
    scores.ties++;
    saveScores();
    updateScoreDisplay();
    
    setTimeout(() => {
        winnerText.textContent = "It's a Tie! 👔";
        winningOverlay.classList.add('show');
    }, 500);
}

// Switch player
function switchPlayer() {
    currentPlayer = currentPlayer === players.player1 ? players.player2 : players.player1;
    currentPlayerIcon.textContent = currentPlayer;
}

// Restart game
function restartGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = players.player1;
    currentPlayerIcon.textContent = currentPlayer;
    gameStatus.textContent = '';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'winning');
        cell.style.animation = '';
    });
}

// Reset scores
function resetScores() {
    if (confirm('Are you sure you want to reset all scores?')) {
        scores = {
            player1: 0,
            player2: 0,
            ties: 0
        };
        saveScores();
        updateScoreDisplay();
        restartGame();
    }
}

// Update score display
function updateScoreDisplay() {
    player1Score.textContent = scores.player1;
    player2Score.textContent = scores.player2;
    tieScore.textContent = scores.ties;
}

// Save scores to localStorage
function saveScores() {
    localStorage.setItem('ticTacToeScores', JSON.stringify(scores));
}

// Load scores from localStorage
function loadScores() {
    const savedScores = localStorage.getItem('ticTacToeScores');
    if (savedScores) {
        scores = JSON.parse(savedScores);
    }
}

// Handle theme change
function handleThemeChange(e) {
    const theme = e.target.dataset.theme;
    
    // Remove active class from all buttons
    themeBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Apply theme
    document.documentElement.setAttribute('data-theme', theme);
    
    // Save theme preference
    localStorage.setItem('ticTacToeTheme', theme);
}

// Load theme preference
function loadTheme() {
    const savedTheme = localStorage.getItem('ticTacToeTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeBtns.forEach(btn => {
            if (btn.dataset.theme === savedTheme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

// Load theme on page load
loadTheme();

// Start game
init();
