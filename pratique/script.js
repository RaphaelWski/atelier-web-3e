/* ============================================================
   Atelier Dev Web — petites interactions de la page hub
   - Chronomètre 45 min pour l'atelier
   - Mémo des missions « réussies » (sauvegardé sur le PC)
   ============================================================ */

/* ---------- Chronomètre ---------- */
const DURATION_SECONDS = 45 * 60;
const timerDisplay = document.getElementById("timer-display");
const timerStart = document.getElementById("timer-start");
const timerReset = document.getElementById("timer-reset");

let remaining = DURATION_SECONDS;
let intervalId = null;

function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function render() {
  timerDisplay.textContent = fmt(remaining);
  timerDisplay.style.color =
    remaining <= 60 ? "var(--pink)" : "var(--violet)";
}

function tick() {
  if (remaining > 0) {
    remaining -= 1;
    render();
  }
  if (remaining === 0) {
    clearInterval(intervalId);
    intervalId = null;
    timerStart.textContent = "▶";
    if (confirm("⏰ Le temps de l'atelier est écoulé ! On se retrouve pour le point final ?")) {
      // Petit coup de pouce : remettre 5 minutes pour le debrief.
      remaining = 5 * 60;
      render();
      startTimer();
    }
  }
}

function startTimer() {
  if (intervalId) return;
  timerStart.textContent = "⏸";
  intervalId = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  timerStart.textContent = "▶";
}

function resetTimer() {
  stopTimer();
  remaining = DURATION_SECONDS;
  render();
}

timerStart.addEventListener("click", () => {
  intervalId ? stopTimer() : startTimer();
});
timerReset.addEventListener("click", resetTimer);

render();

/* ---------- Mémo des missions réussies ---------- */
const CHECK_KEY = "atelier-missions-reussies";

function loadDone() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CHECK_KEY)) || []);
  } catch {
    return new Set();
  }
}

const doneSet = loadDone();

document.querySelectorAll('input[data-flag]').forEach((checkbox) => {
  checkbox.checked = doneSet.has(checkbox.dataset.flag);
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      doneSet.add(checkbox.dataset.flag);
    } else {
      doneSet.delete(checkbox.dataset.flag);
    }
    localStorage.setItem(CHECK_KEY, JSON.stringify([...doneSet]));
  });
});
