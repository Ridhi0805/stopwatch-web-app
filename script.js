// ============================
// GET HTML ELEMENTS
// ============================

const minutesElement =
  document.getElementById("minutes");

const secondsElement =
  document.getElementById("seconds");

const millisecondsElement =
  document.getElementById("milliseconds");

const statusElement =
  document.getElementById("status");

const lastLapElement =
  document.getElementById("lastLap");

const lapList =
  document.getElementById("lapList");

const lapCount =
  document.getElementById("lapCount");

const progressRing =
  document.querySelector(".progress-ring");


// Buttons

const startBtn =
  document.getElementById("startBtn");

const pauseBtn =
  document.getElementById("pauseBtn");

const lapBtn =
  document.getElementById("lapBtn");

const resetBtn =
  document.getElementById("resetBtn");


// ============================
// VARIABLES
// ============================

let startTime = 0;

let elapsedTime = 0;

let timerInterval = null;

let lastLapTime = 0;

let laps = [];


// ============================
// FORMAT TIME
// ============================

function formatTime(time) {

  const minutes =
    Math.floor(time / 60000);

  const seconds =
    Math.floor(
      (time % 60000) / 1000
    );

  const milliseconds =
    Math.floor(
      (time % 1000) / 10
    );


  return {
    minutes:
      String(minutes).padStart(2, "0"),

    seconds:
      String(seconds).padStart(2, "0"),

    milliseconds:
      String(milliseconds).padStart(2, "0")
  };
}


// ============================
// UPDATE DISPLAY
// ============================

function updateDisplay() {

  elapsedTime =
    Date.now() - startTime;


  const time =
    formatTime(elapsedTime);


  minutesElement.textContent =
    time.minutes;

  secondsElement.textContent =
    time.seconds;

  millisecondsElement.textContent =
    time.milliseconds;


  // Update circular progress

  const seconds =
    (elapsedTime / 1000) % 60;

  const degrees =
    seconds * 6;


  progressRing.style.background =
    `conic-gradient(
      #4ba8f5 ${degrees}deg,
      #d7ebf7 ${degrees}deg
    )`;
}


// ============================
// START
// ============================

startBtn.addEventListener(
  "click",
  function () {

    // Prevent multiple timers

    if (timerInterval !== null) {
      return;
    }


    startTime =
      Date.now() - elapsedTime;


    statusElement.textContent =
      "RUNNING";


    statusElement.style.color =
      "#36c59b";


    timerInterval =
      setInterval(
        updateDisplay,
        10
      );
  }
);


// ============================
// PAUSE
// ============================

pauseBtn.addEventListener(
  "click",
  function () {

    if (timerInterval === null) {
      return;
    }


    clearInterval(timerInterval);

    timerInterval = null;


    updateDisplay();


    statusElement.textContent =
      "PAUSED";


    statusElement.style.color =
      "#f0a83b";
  }
);


// ============================
// LAP
// ============================

lapBtn.addEventListener(
  "click",
  function () {

    // Lap only works while running

    if (timerInterval === null) {
      return;
    }


    const currentLap =
      elapsedTime - lastLapTime;


    lastLapTime =
      elapsedTime;


    laps.push({
      total: elapsedTime,
      split: currentLap
    });


    displayLaps();


    const splitTime =
      formatTime(currentLap);


    lastLapElement.textContent =
      `${splitTime.minutes}:${splitTime.seconds}:${splitTime.milliseconds}`;
  }
);


// ============================
// DISPLAY LAPS
// ============================

function displayLaps() {

  lapList.innerHTML = "";


  laps
    .slice()
    .reverse()
    .forEach(
      function (lap, index) {

        const total =
          formatTime(lap.total);

        const split =
          formatTime(lap.split);


        const row =
          document.createElement("div");


        row.className =
          "lap-row";


        row.innerHTML = `

          <span class="lap-number">
            Lap ${laps.length - index}
          </span>

          <span class="lap-split">
            +${split.minutes}:${split.seconds}:${split.milliseconds}
          </span>

          <span class="lap-total">
            ${total.minutes}:${total.seconds}:${total.milliseconds}
          </span>

        `;


        lapList.appendChild(row);
      }
    );


  lapCount.textContent =
    `${laps.length} ${laps.length === 1 ? "LAP" : "LAPS"}`;
}


// ============================
// RESET
// ============================

resetBtn.addEventListener(
  "click",
  function () {

    clearInterval(timerInterval);


    timerInterval = null;

    startTime = 0;

    elapsedTime = 0;

    lastLapTime = 0;

    laps = [];


    // Reset timer

    minutesElement.textContent =
      "00";

    secondsElement.textContent =
      "00";

    millisecondsElement.textContent =
      "00";


    // Reset status

    statusElement.textContent =
      "READY";

    statusElement.style.color =
      "#4ba8f5";


    // Reset last lap

    lastLapElement.textContent =
      "00:00:00";


    // Reset progress ring

    progressRing.style.background =
      `conic-gradient(
        #4ba8f5 0deg,
        #d7ebf7 0deg
      )`;


    // Clear laps

    lapList.innerHTML = `
      <div class="empty">
        No lap records yet
      </div>
    `;


    lapCount.textContent =
      "0 LAPS";
  }
);