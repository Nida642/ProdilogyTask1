let timer;
let seconds = 0;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function updateDisplay() {
  let hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  let mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  let secs = String(seconds % 60).padStart(2, '0');
  display.textContent = `${hrs}:${mins}:${secs}`;
}

function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  running = false;
  clearInterval(timer);
}

function resetTimer() {
  running = false;
  clearInterval(timer);
  seconds = 0;
  updateDisplay();
  laps.innerHTML = '';
}

function addLap() {
  if (running) {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
}

function flashButtonColor(button) {
  button.style.backgroundColor = '#28a745'; // green when clicked
  setTimeout(() => {
    button.style.backgroundColor = '#007BFF'; // revert to original blue
  }, 200);
}

// Event listeners
[startBtn, pauseBtn, resetBtn, lapBtn].forEach(btn => {
  btn.addEventListener("click", () => flashButtonColor(btn));
});

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);
