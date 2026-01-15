const colors = ["green", "red", "yellow", "blue"];
let gamePattern = [];
let userPattern = [];
let level = 0;
let started = false;

const levelTitle = document.getElementById("level-title");
const startBtn = document.getElementById("start");

startBtn.addEventListener("click", startGame);
document.addEventListener("keydown", startGame);

function startGame() {
  if (!started) {
    level = 0;
    gamePattern = [];
    started = true;
    nextSequence();
  }
}

function nextSequence() {
  userPattern = [];
  level++;
  levelTitle.textContent = "Level " + level;

  const randomColor = colors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  flashButton(randomColor);
  playSound(randomColor);
}

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function () {
    if (!started) return;

    const userColor = this.id;
    userPattern.push(userColor);

    flashUser(this);
    playSound(userColor);
    checkAnswer(userPattern.length - 1);
  });
});

function checkAnswer(index) {
  if (userPattern[index] === gamePattern[index]) {
    if (userPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    gameOver();
  }
}

function gameOver() {
  playSound("wrong");
  document.body.classList.add("game-over");
  levelTitle.textContent = `Game Over! Your score was ${level}. Press Start`;

  setTimeout(() => {
    document.body.classList.remove("game-over");
  }, 300);

  started = false;
}

function flashButton(color) {
  const btn = document.getElementById(color);
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 300);
}

function flashUser(btn) {
  btn.classList.add("userFlash");
  setTimeout(() => btn.classList.remove("userFlash"), 150);
}

function playSound(name) {
  const audio = new Audio(
    name === "wrong"
      ? "https://s3.amazonaws.com/freecodecamp/simonSound4.mp3"
      : `https://s3.amazonaws.com/freecodecamp/simonSound${
          colors.indexOf(name) + 1
        }.mp3`
  );
  audio.play();
}
