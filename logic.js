document.addEventListener('DOMContentLoaded', () => {

let score = 0;
let lives = 3;
let gameOver = true;
let playerX = 0;
const speed = 20;
let spawnInterval;
let highScore = localStorage.getItem("highScore") || 0;
//DOM ELEMENTS
const player = document.getElementById('player');
const gameArea = document.querySelector('.game-area');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const gameOverCard = document.getElementById('gameOverCard');
const finalScoreText = document.getElementById('finalScore');
const highScoreText = document.getElementById('highScoreText');
const restartGame = document.getElementById('restartGame');
// CENTER PLAYER
function setPlayerToCenter() {
    const gameWidth = gameArea.clientWidth;
    const playerWidth = player.clientWidth;

    playerX = gameWidth / 2 - playerWidth / 2;
    updatePlayer();
}

function updatePlayer() {
    player.style.left = playerX + 'px';
}
// GAME OVER
function showGameOver() {
    gameOver = true;
    clearInterval(spawnInterval);

    gameOverCard.style.display = "block";
    finalScoreText.textContent = "Score: " + score;

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        highScoreText.textContent = "🎉 New High Score!";
    } else {
        highScoreText.textContent = "High Score: " + highScore;
    }
}
// START
startBtn.addEventListener('click', () => {
    gameOver = false;
    score = 0;
    lives = 3;

    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;

    gameOverCard.style.display = "none";

    setPlayerToCenter();
    clearInterval(spawnInterval);
    spawnInterval = setInterval(createFallingObject, 1000);
});
// RESET
resetBtn.addEventListener('click', () => {
    gameOver = true;
    clearInterval(spawnInterval);

    score = 0;
    lives = 3;

    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;

    document.querySelectorAll('.falling').forEach(obj => obj.remove());

    setPlayerToCenter();
    gameOverCard.style.display = "none";
});
// RESTART
restartGame.addEventListener('click', () => {
    gameOverCard.style.display = "none";
    startBtn.click();
});
// MOVEMENT
document.addEventListener('keydown', (e) => {
    if (gameOver) return;

    const gameWidth = gameArea.clientWidth;
    const playerWidth = player.clientWidth;

    if (e.key === 'ArrowRight') {
        playerX += speed;
        if (playerX > gameWidth - playerWidth) {
            playerX = gameWidth - playerWidth;
        }
    }
    if (e.key === 'ArrowLeft') {
        playerX -= speed;
        if (playerX < 0) playerX = 0;
    }
    updatePlayer();
});
// CREATE OBJECT
function createFallingObject() {
    if (gameOver) return;

    const obj = document.createElement('div');
    obj.classList.add('falling');
    obj.style.width = "40px";
    obj.style.height = "120px";
    obj.style.position = "absolute";
    obj.style.top = "0px";
    obj.style.backgroundImage = "url('arrow_asset.png')";
    obj.style.backgroundSize = "contain";
    obj.style.backgroundRepeat = "no-repeat";
    obj.style.backgroundPosition = "center";
    obj.style.left = Math.random() * (gameArea.clientWidth - 20) + 'px';

    gameArea.appendChild(obj);

    moveObject(obj);
}
// MOVE OBJECT
function moveObject(obj) {
    if (gameOver) {
        obj.remove();
        return;
    }
    let top = parseInt(obj.style.top) || 0;
    top += 5;
    obj.style.top = top + 'px';

    const playerRect = player.getBoundingClientRect();
    const objRect = obj.getBoundingClientRect();
    // COLLISION → LOSE LIFE
    if (
        objRect.bottom >= playerRect.top &&
        objRect.top <= playerRect.bottom &&
        objRect.right >= playerRect.left &&
        objRect.left <= playerRect.right
    ) {
        lives--;
        livesDisplay.textContent = lives;
        obj.remove();

        if (lives <= 0) {
            showGameOver();
        }
        return;
    }
    // DODGE → SCORE
    if (top > gameArea.clientHeight) {
        score++;
        scoreDisplay.textContent = score;
        obj.remove();
        return;
    }

    requestAnimationFrame(() => moveObject(obj));
}
// INIT
setPlayerToCenter();

});