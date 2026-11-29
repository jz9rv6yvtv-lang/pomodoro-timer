const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

let timeLeft = WORK_TIME;
let isWorkMode = true;
let timerId = null;

const timerDisplay = document.getElementById('timer');
const modeLabel = document.getElementById('mode-label');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const switchBtn = document.getElementById('switch-btn');

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function switchMode() {
  pauseTimer();
  isWorkMode = !isWorkMode;
  timeLeft = isWorkMode ? WORK_TIME : BREAK_TIME;
  modeLabel.textContent = isWorkMode ? '作業時間 (25分)' : '休憩時間 (5分)';
  document.body.className = isWorkMode ? 'work-mode' : 'break-mode';
  updateDisplay();
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      alert(isWorkMode ? '作業終了です！休憩しましょう。' : '休憩終了です！作業を再開しましょう。');
      switchMode();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = isWorkMode ? WORK_TIME : BREAK_TIME;
  updateDisplay();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
switchBtn.addEventListener('click', switchMode);

updateDisplay();
