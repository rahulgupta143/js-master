// ===== SHOW GAME FUNCTION =====
function showGame(game) {
  document
    .querySelectorAll(".game-container")
    .forEach((g) => g.classList.remove("show"));
  document.getElementById(game).classList.add("show");

  // clear previous intervals
  clearIntervals();

  if (game === "catch") startCatchGame();
  if (game === "mole") startMoleGame();
  if (game === "guess") startGuessGame();
  if (game === "snake") startSnakeGame();
}

// ===== CLEAR INTERVALS =====
let catchInterval, catchTimer, moleInterval, moleTimer, snakeRequest;
function clearIntervals() {
  clearInterval(catchInterval);
  clearInterval(catchTimer);
  clearInterval(moleInterval);
  clearInterval(moleTimer);
  cancelAnimationFrame(snakeRequest);
}

// ===== 1. CATCH THE BALL =====
let catchScore = 0,
  catchTime = 30;
function startCatchGame() {
  const board = document.getElementById("ball-game");
  const msg = document.getElementById("catch-msg");
  board.innerHTML = "";
  msg.textContent = "";
  catchScore = 0;
  catchTime = 30;
  document.getElementById("catch-score").textContent = catchScore;
  document.getElementById("catch-time").textContent = catchTime;

  catchInterval = setInterval(() => {
    const ball = document.createElement("div");
    ball.className = "ball";
    ball.style.top = Math.random() * (board.clientHeight - 50) + "px";
    ball.style.left = Math.random() * (board.clientWidth - 50) + "px";
    ball.onclick = () => {
      catchScore++;
      document.getElementById("catch-score").textContent = catchScore;
      ball.remove();
    };
    board.appendChild(ball);
    setTimeout(() => ball.remove(), 1200);
  }, 1000);

  catchTimer = setInterval(() => {
    catchTime--;
    document.getElementById("catch-time").textContent = catchTime;
    if (catchTime <= 0) {
      clearIntervals();
      msg.textContent = "🎯 Game Over! Your Score: " + catchScore;
    }
  }, 1000);
}

// ===== 2. WHACK-A-MOLE =====
let moleScore = 0,
  moleTime = 30;
function startMoleGame() {
  const board = document.getElementById("mole-game");
  const msg = document.getElementById("mole-msg");
  board.innerHTML = "";
  msg.textContent = "";
  moleScore = 0;
  moleTime = 30;
  document.getElementById("mole-score").textContent = moleScore;
  document.getElementById("mole-time").textContent = moleTime;

  for (let i = 0; i < 6; i++) {
    const hole = document.createElement("div");
    hole.className = "mole-hole";
    board.appendChild(hole);
  }
  const holes = board.querySelectorAll(".mole-hole");

  moleInterval = setInterval(() => {
    holes.forEach((h) => (h.innerHTML = ""));
    const randomHole = holes[Math.floor(Math.random() * holes.length)];
    const mole = document.createElement("div");
    mole.className = "mole";
    mole.onclick = () => {
      moleScore++;
      document.getElementById("mole-score").textContent = moleScore;
      mole.remove();
    };
    randomHole.appendChild(mole);
  }, 800);

  moleTimer = setInterval(() => {
    moleTime--;
    document.getElementById("mole-time").textContent = moleTime;
    if (moleTime <= 0) {
      clearIntervals();
      msg.textContent = "🔨 Game Over! Score: " + moleScore;
    }
  }, 1000);
}

// ===== 3. NUMBER GUESS =====
let guessNumber, guessTries;
function startGuessGame() {
  guessNumber = Math.floor(Math.random() * 50) + 1;
  guessTries = 5;
  document.getElementById("guess-message").textContent =
    "Guess a number 1-50. Tries left: " + guessTries;
  document.getElementById("guess-input").value = "";
}

// Make sure button calls this function
function checkGuess() {
  const userGuess = parseInt(document.getElementById("guess-input").value);
  const msg = document.getElementById("guess-message");
  if (isNaN(userGuess)) {
    msg.textContent = "⚠️ Enter a valid number!";
    return;
  }
  guessTries--;
  if (userGuess === guessNumber) {
    msg.textContent = "🎉 Correct! Number was " + guessNumber;
  } else if (guessTries <= 0) {
    msg.textContent = "💀 Game Over! Number was " + guessNumber;
  } else if (userGuess < guessNumber) {
    msg.textContent = "⬆️ Too Low! Tries left: " + guessTries;
  } else {
    msg.textContent = "⬇️ Too High! Tries left: " + guessTries;
  }
}

// ===== 4. SNAKE GAME =====
function startSnakeGame() {
  const canvas = document.getElementById("snake-canvas");
  const ctx = canvas.getContext("2d");
  const grid = 20;
  const rows = 20;
  const cols = 20;
  let snake = [{ x: 8, y: 8 }];
  let dir = { x: 1, y: 0 };
  let apple = { x: 10, y: 10 };
  let snakeScore = 0;
  let count = 0;

  document.getElementById("snake-score").textContent = snakeScore;
  document.getElementById("snake-msg").textContent = "";

  // reset canvas
  canvas.width = grid * cols;
  canvas.height = grid * rows;

  function gameLoop() {
    count++;
    if (count < 4) {
      snakeRequest = requestAnimationFrame(gameLoop);
      return;
    }
    count = 0;

    // draw background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // move snake
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    snake.unshift(head);

    // eat apple
    if (head.x === apple.x && head.y === apple.y) {
      snakeScore++;
      document.getElementById("snake-score").textContent = snakeScore;
      apple = {
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows),
      };
    } else {
      snake.pop();
    }

    // draw apple
    ctx.fillStyle = "#ff6f61";
    ctx.fillRect(apple.x * grid, apple.y * grid, grid - 2, grid - 2);

    // draw snake
    ctx.fillStyle = "#1a73e8";
    snake.forEach((s) =>
      ctx.fillRect(s.x * grid, s.y * grid, grid - 2, grid - 2),
    );

    // collision check
    if (
      head.x < 0 ||
      head.x >= cols ||
      head.y < 0 ||
      head.y >= rows ||
      snake.slice(1).some((s) => s.x === head.x && s.y === head.y)
    ) {
      document.getElementById("snake-msg").textContent =
        "💀 Game Over! Score: " + snakeScore;
      return;
    }

    snakeRequest = requestAnimationFrame(gameLoop);
  }

  // controls
  window.onkeydown = function (e) {
    if (e.key === "ArrowUp" && dir.y === 0) dir = { x: 0, y: -1 };
    if (e.key === "ArrowDown" && dir.y === 0) dir = { x: 0, y: 1 };
    if (e.key === "ArrowLeft" && dir.x === 0) dir = { x: -1, y: 0 };
    if (e.key === "ArrowRight" && dir.x === 0) dir = { x: 1, y: 0 };
  };

  gameLoop();
}
