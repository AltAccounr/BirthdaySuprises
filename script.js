function startConfetti() {
  const duration = 5 * 1000; // 5 seconds
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
function startBalloons() {
  const balloonContainer = document.createElement("div");
  balloonContainer.style.position = "fixed";
  balloonContainer.style.top = "0";
  balloonContainer.style.left = "0";
  balloonContainer.style.width = "100%";
  balloonContainer.style.height = "100%";
  balloonContainer.style.pointerEvents = "none";
  balloonContainer.style.overflow = "hidden";
  document.body.appendChild(balloonContainer);

  const emojis = ["🎈", "🎉", "🎂", "🥳", "✨"]; // party emojis

  function createBalloon() {
    const balloon = document.createElement("div");
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    balloon.textContent = emoji;

    balloon.style.position = "absolute";
    balloon.style.fontSize = Math.random() * 30 + 50 + "px"; // 40–80px
    balloon.style.left = Math.random() * 90 + "vw";
    balloon.style.top = "100%";
    balloon.style.opacity = Math.random() * 0.3 + 0.7; // 0.7–1.0 opacity
    balloon.style.transform = `rotate(${Math.random() * 360}deg)`;

    balloonContainer.appendChild(balloon);

    const duration = Math.random() * 5 + 5; // 5–10s float
    balloon.animate(
      [
        { transform: `translateY(0) rotate(${Math.random() * 360}deg)` },
        { transform: `translateY(-120vh) rotate(${Math.random() * 720}deg)` },
      ],
      {
        duration: duration * 1000,
        easing: "ease-out",
        iterations: 1,
        fill: "forwards",
      }
    ).onfinish = () => balloon.remove();
  }

  setInterval(createBalloon, 400); // release more often
}

// Countdown to midnight
const countdownDuration = 0 * 0 * 60 * 1000; // 4 hours in ms
const target = new Date(new Date().getTime() + countdownDuration);
function updateCountdown() {
  const timeLeft = target - new Date();
  // const now = new Date();
  // const midnight = new Date();
  // midnight.setHours(24, 0, 0, 0); // Set to 12:00 AM next day

  // const timeLeft = midnight - now;
  const birthdayMessage = document.getElementById("birthdayMessage");
  const puzzleSections = document.querySelectorAll(".puzzle-section");
  const hidePLS = document.querySelector(".hidePLS");
  const messageDiv = document.querySelector(".message");
  const puzzleNav = document.querySelector(".puzzle-nav");

  if (timeLeft <= 0) {
    // AFTER midnight: show birthday message for 1 minutes
    const birthdayEnd = Date.now() + 1 * 60 * 1000; // 1 minutes in ms

    birthdayMessage.style.display = "block";
    hidePLS.style.display = "none";
    messageDiv.style.display = "none";
    puzzleNav.style.display = "none";
    puzzleSections.forEach((s) => (s.style.display = "none"));

    startConfetti();
    startBalloons();

    function countdownBirthday() {
      const remaining = birthdayEnd - Date.now();
      if (remaining <= 0) {
        // Hide birthday message and show puzzles
        birthdayMessage.style.display = "none";
        hidePLS.style.display = "block";
        messageDiv.style.display = "block";
        puzzleNav.style.display = "flex";
        puzzleSections.forEach((s) => (s.style.display = "block"));

        // Start 10-hour puzzle countdown
        startPuzzleCountdown(10 * 60 * 60 * 1000); // 10 hours
        return;
      }
      const m = Math.floor(remaining / (1000 * 60));
      const s = Math.floor((remaining % (1000 * 60)) / 1000);
      document.getElementById("countdown").textContent = `Birthday ends in: ${m
        .toString()
        .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
      requestAnimationFrame(countdownBirthday);
    }
    countdownBirthday();
    return;
  }

  // BEFORE midnight: normal countdown to midnight
  const h = Math.floor(timeLeft / (1000 * 60 * 60));
  const m = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((timeLeft % (1000 * 60)) / 1000);
  document.getElementById("countdown").textContent = `Time left: ${h
    .toString()
    .padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}`;

  setTimeout(updateCountdown, 1000);
}

// Generic 10-hour puzzle countdown
function startPuzzleCountdown(duration) {
  const endTime = Date.now() + duration;

  function tick() {
    const remaining = endTime - Date.now();
    if (remaining <= 0) {
      document.getElementById("countdown").textContent = `Time left: 00:00:00`;

      // Show birthday message once after 10 hours
      const birthdayMessage = document.getElementById("birthdayMessage");
      const hidePLS = document.querySelector(".hidePLS");
      birthdayMessage.style.display = "block";
      hidePLS.style.display = "none";
      startConfetti();
      startBalloons();

      // Hide after 1 minute and return to puzzles
      setTimeout(() => {
        birthdayMessage.style.display = "none";
        hidePLS.style.display = "block";
      }, 60 * 1000); // 1 minute

      return;
    }
    const h = Math.floor(remaining / (1000 * 60 * 60));
    const m = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((remaining % (1000 * 60)) / 1000);
    document.getElementById("countdown").textContent = `Time left: ${h
      .toString()
      .padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
    requestAnimationFrame(tick);
  }
  tick();
}

// Puzzle navigation
document.querySelectorAll(".puzzle-btn").forEach((button) => {
  button.addEventListener("click", function () {
    const targetId = this.getAttribute("data-target");

    // Hide all puzzle sections
    document.querySelectorAll(".puzzle-section").forEach((section) => {
      section.classList.remove("active");
    });

    // Show the selected puzzle section
    document.getElementById(targetId).classList.add("active");

    // Update active button
    document.querySelectorAll(".puzzle-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    this.classList.add("active");
  });
});

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[.,]/g, "") // remove commas and full stops
    .replace(/\s+/g, " ") // collapse multiple spaces
    .trim();
}

function checkAllPuzzlesComplete() {
  for (let i = 1; i <= 4; i++) {
    if (!localStorage.getItem(`puzzle${i}`)) {
      return false; // At least one puzzle is incomplete
    }
  }

  // All puzzles are complete → show congrats
  const congratsDiv = document.getElementById("congrats");
  congratsDiv.style.display = "block";
  congratsDiv.scrollIntoView({ behavior: "smooth", block: "center" });

  // Launch confetti and balloons
  startConfetti();
  startBalloons();

  return true;
}

// Check puzzle answers
function checkAnswer(puzzleNumber, correctAnswer) {
  // Get user answer depending on puzzle
  let userAnswer;
  if (puzzleNumber === 2) {
    userAnswer = document.getElementById("sudokuSum").value.trim();
  } else if (puzzleNumber === 4) {
    userAnswer = document
      .getElementById("koreanTranslation")
      .value.toLowerCase()
      .trim();
  } else {
    userAnswer = document
      .getElementById(`answer${puzzleNumber}`)
      .value.toLowerCase();
  }

  const giftHint = document.getElementById(`gift${puzzleNumber}`);

  // Normalize and check answer
  if (normalizeText(userAnswer) === normalizeText(correctAnswer)) {
    giftHint.style.display = "block";

    // ✅ Save progress to localStorage
    localStorage.setItem(`puzzle${puzzleNumber}`, userAnswer);

    startConfetti();
    setTimeout(() => {
      if (puzzleNumber < 4) {
        document
          .querySelector(`.puzzle-btn[data-target="puzzle${puzzleNumber + 1}"]`)
          .click();
      }
    }, 1500);
  } else {
    alert("Not quite right. Try again!");
  }
}

function loadProgress() {
  for (let i = 1; i <= 4; i++) {
    const saved = localStorage.getItem(`puzzle${i}`);
    if (saved) {
      if (i === 2) {
        document.getElementById("sudokuSum").value = saved;
      } else if (i === 4) {
        document.getElementById("koreanTranslation").value = saved;
      } else {
        document.getElementById(`answer${i}`).value = saved;
      }
      document.getElementById(`gift${i}`).style.display = "block";
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadProgress();
});

// Puzzle 4 - Korean Sentence by Sentence Translation
const englishTranslations = [
  "Happy birthday, cute younger sibling. I love you a lot.",
  "This is my last gift. I made it with heart and effort.",
  "I hope you had a fun time.",
  "Even if we’re far apart, my heart is always by your side.",
  "I hope you have a great day ahead!",
];
const koreanSentences = [
  "생일 축하해 귀여운 동생아. 너를 많이 사랑해",
  "이것이 내 마지막 선물이야. 마음과 노력으로 만든 거야.",
  "즐거운 시간 보냈길 바래.",
  "비록 우리가 멀리 떨어져 있어도, 내 마음은 항상 네 곁에 있어.",
  "앞으로 좋은 하루 보내길 바라!",
];

const hints = [
  "saeng-il chu-ka-hae gwi-yeo-un dong-saeng-a. neo-reul ma-ni sa-rang-hae",
  "i-geo-shi nae ma-ji-mak seon-mu-ri-ya. ma-eum-gwa no-ryeok-eu-ro man-deun geo-ya.",
  "jeul-geo-un shi-gan bo-naet-gil ba-rae",
  "bi-rok u-ri-ga meol-li tteo-reo-jyeo i-sseo-do, nae ma-eu-meun hang-sang ne gyeo-te i-sseo",
  "a-peu-ro jo-heun ha-ru bo-nae-gil ba-ra!",
];

const mainKeywords = [
  ["happy", "birthday", "younger", "love"],
  ["last", "gift", "made", "heart", "effort"],
  ["hope", "fun", "time"],
  ["far", "heart", "always", "your", "side"],
  ["hope", "great", "day", "ahead"],
];

const container = document.getElementById("translation-container");
const congratsDiv = document.getElementById("congrats");

function createSentenceBlock(index) {
  const block = document.createElement("div");
  block.className = "sentence-block";

  const koreanText = document.createElement("div");
  koreanText.className = "korean-text";
  koreanText.textContent = koreanSentences[index];
  block.appendChild(koreanText);

  const textarea = document.createElement("textarea");
  textarea.placeholder = "Type English translation here...";
  block.appendChild(textarea);

  // --- buttons on one line ---
  const btnRow = document.createElement("div");
  btnRow.className = "button-group"; // <- flex row in CSS
  block.appendChild(btnRow);

  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Check";
  checkBtn.className = "check-btn";
  btnRow.appendChild(checkBtn);

  const hintBtn = document.createElement("button");
  hintBtn.textContent = "Hint";
  hintBtn.className = "hint-btn";
  btnRow.appendChild(hintBtn);

  const resultDiv = document.createElement("div");
  resultDiv.className = "result";
  block.appendChild(resultDiv);

  // --- hidden translation reveal ---
  const translationEl = document.createElement("div");
  translationEl.className = "translation-text";
  translationEl.style.display = "none";
  translationEl.textContent = `🎉 It means: "${englishTranslations[index]}"`;
  block.appendChild(translationEl);

  checkBtn.onclick = () => {
    let input = textarea.value
      .trim()
      .toLowerCase()
      .replace(/[.,!?]/g, "");
    const ok = checkKeywordsInOrder(input, mainKeywords[index]); // or use order-free check

    if (ok) {
      resultDiv.textContent = "Correct! 🎉";
      resultDiv.classList.remove("incorrect");
      resultDiv.classList.add("correct");

      // show the meaning
      translationEl.style.display = "block";

      checkAllCorrect();
    } else {
      resultDiv.textContent = "Not quite right. Try again.";
      resultDiv.classList.remove("correct");
      resultDiv.classList.add("incorrect");
    }
  };

  hintBtn.onclick = () => alert("Hint: " + hints[index]);

  return block;
}

function checkKeywordsInOrder(input, keywords) {
  let pos = 0;
  for (let keyword of keywords) {
    const idx = input.indexOf(keyword, pos);
    if (idx === -1) return false;
    pos = idx + keyword.length;
  }
  return true;
}

function closePopup() {
  congratsDiv.style.display = "none";
}

function checkAllCorrect() {
  const results = document.querySelectorAll(".result.correct");
  if (results.length === koreanSentences.length) {
    congratsDiv.style.display = "block";
    congratsDiv.scrollIntoView({ behavior: "smooth", block: "center" });

    // ✅ Unlock the gift hint
    document.getElementById("gift4").style.display = "block";
  }
}

document.getElementById("closeCongrats").addEventListener("click", () => {
  document.getElementById("congrats").style.display = "none";
});

// Build UI
koreanSentences.forEach((_, idx) => {
  container.appendChild(createSentenceBlock(idx));
});

// Show hints
function showHint(puzzleNumber) {
  const hint = document.getElementById(`hint${puzzleNumber}`);
  hint.style.display = "block";
}

// Sudoku implementation
const FIXED_PUZZLE = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

const FIXED_SOLUTION = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

let sudokuPuzzle = [];
let sudokuGiven = [];
let selectedCell = { r: null, c: null };

function initSudoku() {
  sudokuPuzzle = FIXED_PUZZLE.map((row) => [...row]);
  sudokuGiven = sudokuPuzzle.map((row) => row.map((v) => v > 0));
  buildSudokuGrid();
  renderSudokuBoard();
  buildSudokuKeypad();
}

function buildSudokuGrid() {
  const gridEl = document.getElementById("sudokuGrid");
  gridEl.innerHTML = "";

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("div");
      cell.className = "sudoku-cell";
      cell.dataset.r = r;
      cell.dataset.c = c;
      cell.addEventListener("click", () => selectSudokuCell(r, c));
      gridEl.appendChild(cell);
    }
  }
}

function renderSudokuBoard() {
  document.querySelectorAll(".sudoku-cell").forEach((cell) => {
    const r = +cell.dataset.r;
    const c = +cell.dataset.c;
    const val = sudokuPuzzle[r][c];
    cell.textContent = val || "";
    cell.classList.toggle("given", sudokuGiven[r][c]);
    cell.classList.remove("selected");
  });

  if (selectedCell.r !== null) {
    highlightSelectedCell();
  }
}

function selectSudokuCell(r, c) {
  selectedCell = { r, c };
  renderSudokuBoard();
}

function highlightSelectedCell() {
  const cell = document.querySelector(
    `.sudoku-cell[data-r="${selectedCell.r}"][data-c="${selectedCell.c}"]`
  );
  if (cell) {
    cell.classList.add("selected");
  }
}

function fillSudokuCell(num) {
  if (selectedCell.r === null || sudokuGiven[selectedCell.r][selectedCell.c])
    return;
  sudokuPuzzle[selectedCell.r][selectedCell.c] = num;
  renderSudokuBoard();
}

function buildSudokuKeypad() {
  const keypadEl = document.getElementById("sudokuKeypad");
  keypadEl.innerHTML = "";

  for (let i = 1; i <= 9; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.addEventListener("click", () => fillSudokuCell(i));
    keypadEl.appendChild(btn);
  }

  const clearBtn = document.createElement("button");
  clearBtn.textContent = "Clear";
  clearBtn.addEventListener("click", () => fillSudokuCell(0));
  keypadEl.appendChild(clearBtn);
}

function sumGrid(grid) {
  let s = 0;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) s += grid[r][c];
  }
  return s;
}
const SOLUTION_SUM = sumGrid(FIXED_SOLUTION);
document.getElementById("checkSudoku").addEventListener("click", () => {
  let allCorrect = true;

  // Check every cell against the solution (0/blanks are incorrect)
  for (let r = 0; r < 9 && allCorrect; r++) {
    for (let c = 0; c < 9 && allCorrect; c++) {
      if (sudokuPuzzle[r][c] !== FIXED_SOLUTION[r][c]) {
        allCorrect = false;
      }
    }
  }

  if (allCorrect) {
    // Either use the known constant 405 (SOLUTION_SUM) or sum the user's grid
    document.getElementById("sudokuSum").value = SOLUTION_SUM; // 405
    alert("Sudoku solved correctly! The sum is " + SOLUTION_SUM);
  } else {
    alert("There are errors or blanks in your solution. Please check again.");
  }
});

document.getElementById("hintSudoku").addEventListener("click", () => {
  if (selectedCell.r === null || sudokuGiven[selectedCell.r][selectedCell.c])
    return;

  sudokuPuzzle[selectedCell.r][selectedCell.c] =
    FIXED_SOLUTION[selectedCell.r][selectedCell.c];
  renderSudokuBoard();
});
window.addEventListener("DOMContentLoaded", () => {
  const birthdayMessage = document.getElementById("birthdayMessage");
  const hidePLS = document.querySelector(".hidePLS");
  const messageDiv = document.querySelector(".message");
  const puzzleNav = document.querySelector(".puzzle-nav");
  const countdownEl = document.getElementById("countdown");

  // 1️⃣ Show birthday message first
  birthdayMessage.style.display = "block";
  hidePLS.style.display = "none";
  messageDiv.style.display = "none";
  puzzleNav.style.display = "none";
  countdownEl.style.display = "none";

  // Confetti + balloons for initial message
  startConfetti();
  startBalloons();

  // 2️⃣ After 1 minute, hide birthday and show puzzles + start 10-hour countdown
  setTimeout(() => {
    birthdayMessage.style.display = "none";
    hidePLS.style.display = "block";
    messageDiv.style.display = "block";
    puzzleNav.style.display = "flex";
    countdownEl.style.display = "block";

    // Load progress and initialize puzzles
    loadProgress();
    initSudoku();

    // Start 10-hour countdown for puzzles
    startPuzzleCountdown(10 * 60 * 60 * 1000); // 10 hours
  }, 60 * 1000); // 1 minute
});
