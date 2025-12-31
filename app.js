window.onload = function () {
  let minutes = 0;
  let seconds = 0;
  let tens = 0;
  let interval = null;
  let isRunning = false;
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const tensEl = document.getElementById("tens");
  const startBtn = document.getElementById("start");
  const stopBtn = document.getElementById("stop");
  const resetBtn = document.getElementById("reset");
  function formatTime(value) {
    return value < 10 ? "0" + value : value;
  }

  function startTimer() {
    tens++;
    if (tens > 99) {
      tens = 0;
      seconds++;
    }

    if (seconds > 59) {
      seconds = 0;
      minutes++;
    }

    tensEl.textContent = formatTime(tens);
    secondsEl.textContent = formatTime(seconds);
    minutesEl.textContent = formatTime(minutes);
  }

  startBtn.onclick = function () {
    if (!isRunning) {
      interval = setInterval(startTimer, 10);
      isRunning = true;
    }
  };

  stopBtn.onclick = function () {
    clearInterval(interval);
    isRunning = false;
  };

  resetBtn.onclick = function () {
    clearInterval(interval);
    isRunning = false;
    minutes = 0;
    seconds = 0;
    tens = 0;
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    tensEl.textContent = "00";
  };
};