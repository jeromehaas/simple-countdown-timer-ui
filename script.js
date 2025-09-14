// DEFINE TARGET DATE
const targetDate = new Date("2026-02-08T16:00:00");

// PAD NUMBERS
function pad(num, size = 2) {
  return String(num).padStart(size, "0");
}

// SHOW STOP TIMER
function showStopTimer() {
    document.getElementById("timer").textContent = "00:00:00:00:00";
}

// UPDATE TIMER
function updateTimer() {

	// GET CURRENT TIME
  const now = new Date();

	// GET DIFFERENCE
  let diff = targetDate - now;

	// CHECK IF TIME HAS PASSES
  if (diff <= 0) {
		showStopTimer();
    return;
  };

	// GET VARS
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  const centiseconds = Math.floor((diff % 1000) / 100);
  const timerString = `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(centiseconds)}`;

	// SHOW CURRENT TIME
  document.getElementById("timer").textContent = timerString;

	// UPDATE TIMER
  requestAnimationFrame(updateTimer);

};

// UPDATE TIMER
updateTimer();
