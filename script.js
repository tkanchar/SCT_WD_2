let startTime = 0;
let elapsedTime = 0;
let intervalId;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const laps = document.getElementById('laps');

function formatTime(ms) {
  const centiseconds = Math.floor((ms % 1000) / 10);
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / 60000) % 60);
  const hours = Math.floor(ms / 3600000);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:` +
         `${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function startStopwatch() {
  startTime = Date.now() - elapsedTime;
  intervalId = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
  lapBtn.disabled = false;
}

function pauseStopwatch() {
  clearInterval(intervalId);
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
  lapBtn.disabled = true;
}

function resumeStopwatch() {
  startTime = Date.now() - elapsedTime;
  intervalId = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
  lapBtn.disabled = false;
}

function resetStopwatch() {
  clearInterval(intervalId);
  elapsedTime = 0;
  updateDisplay();
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resumeBtn.disabled = true;
  lapBtn.disabled = true;
  laps.innerHTML = '';
}

function recordLap() {
  const lapItem = document.createElement('li');
  lapItem.textContent = formatTime(elapsedTime);
  laps.appendChild(lapItem);
}

startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resumeBtn.addEventListener('click', resumeStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', recordLap);
