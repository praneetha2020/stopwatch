let startTime = 0;
let elapsed = 0;
let running = false;
let interval;
let laps = [];

const timeEl = document.getElementById("time");
const statusEl = document.getElementById("status");
const lapsContainer = document.getElementById("laps");
const noLaps = document.getElementById("noLaps");

function formatTime(ms){
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  const hundredths = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return `${minutes}:${seconds}.${hundredths}`;
}

function start(){
  if(running) return;
  running = true;
  startTime = Date.now() - elapsed;
  interval = setInterval(update, 10);
  statusEl.textContent = "Running";
}

function update(){
  elapsed = Date.now() - startTime;
  timeEl.textContent = formatTime(elapsed);
}

function pause(){
  running = false;
  clearInterval(interval);
  statusEl.textContent = "Paused";
}

function reset(){
  running = false;
  clearInterval(interval);
  elapsed = 0;
  timeEl.textContent = "00:00.00";
  statusEl.textContent = "Stopped";
  laps = [];
  renderLaps();
}

function lap(){
  if(elapsed === 0) return;
  laps.unshift(formatTime(elapsed));
  renderLaps();
}

function renderLaps(){
  lapsContainer.innerHTML = "";
  if(laps.length === 0){
    lapsContainer.appendChild(noLaps);
    return;
  }
  laps.forEach((lapTime, i) =>{
    const div = document.createElement("div");
    div.classList.add("lap");
    div.innerHTML = `<span>Lap ${i+1}</span><span>${lapTime}</span>`;
    lapsContainer.appendChild(div);
  });
}

document.getElementById("startBtn").onclick = start;
document.getElementById("pauseBtn").onclick = pause;
document.getElementById("resetBtn").onclick = reset;
document.getElementById("lapBtn").onclick = lap;
