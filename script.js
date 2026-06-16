const startBtn = document.querySelector("#startBtn");
const restartBtn = document.querySelector("#restart");

const timeSpan = document.querySelector("#time");
const scoreSpan = document.querySelector("#score");

const gameScreen = document.querySelector(".gameScreen");
const gameOverScreen = document.querySelector("#gameOver");

let score = 0;
let time = 0;

let gameRunning = false;
let moveInterval;
let gameTimeout;

const GAME_DURATION = 10000;
const MOVE_SPEED = 1000;

function createTriggerBox() {
  const box = document.createElement("div");
  box.id = "triggerDiv";
  return box;
}

function updateScore() {
  score++;
  scoreSpan.textContent = score;
}

function moveBox(box) {
  const maxTop = gameScreen.clientHeight - box.offsetHeight;
  const maxLeft = gameScreen.clientWidth - box.offsetWidth;

  const top = Math.random() * maxTop;
  const left = Math.random() * maxLeft;

  box.style.top = `${top}px`;
  box.style.left = `${left}px`;

  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);

  box.style.background = `rgb(${r}, ${g}, ${b})`;

  box.style.boxShadow = `
    0 0 10px rgb(${r}, ${g}, ${b}),
    0 0 25px rgb(${r}, ${g}, ${b}),
    0 0 45px rgb(${r}, ${g}, ${b})
  `;
}

function endGame(box) {
  clearInterval(moveInterval);
  clearTimeout(gameTimeout);

  box.remove();

  gameOverScreen.style.display = "flex";

  gameRunning = false;
}

function startGame() {
  if (gameRunning) return;

  gameRunning = true;

  score = 0;
  time = 0;

  scoreSpan.textContent = score;
  timeSpan.textContent = time;

  gameOverScreen.style.display = "none";

  const triggerBox = createTriggerBox();

  gameScreen.appendChild(triggerBox);

  moveBox(triggerBox);

  triggerBox.addEventListener("click", () => {
    updateScore();
    moveBox(triggerBox);
  });

  moveInterval = setInterval(() => {
    time++;
    timeSpan.textContent = time;

    moveBox(triggerBox);
  }, MOVE_SPEED);

  gameTimeout = setTimeout(() => {
    endGame(triggerBox);
  }, GAME_DURATION);
}

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", () => {
  gameOverScreen.style.display = "none";
  startGame();
});
