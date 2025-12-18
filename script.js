const openModalBtn = document.getElementById("openModal");
const modal = document.getElementById("date-modal");
const dateInput = document.getElementById("targetDate");
const startBtn = document.getElementById("startCountdown");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const savedDate = localStorage.getItem("countdownTargetDate");

let targetDate = new Date("2026-01-01T23:59:59");
let countdownInterval = null;

openModalBtn.addEventListener("click", () => {
  modal.classList.add("active");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("active");
  }
});

startBtn.addEventListener("click", () => {
  const selectedDate = dateInput.value;
  debugger;
  if (!selectedDate) {
    alert("Insira a data");
    return;
  }

  const parsedDate = new Date(`${selectedDate}T23:59:59`);

  if (isNaN(parsedDate.getTime())) {
    alert("Informe uma data válida");
    return;
  }

  const now = new Date();

  if (parsedDate <= now) {
    alert("Escolha uma data futura");
    return;
  }

  targetDate = parsedDate;

  localStorage.setItem("countdownTargetDate", targetDate.toISOString());

  updateCountdown();
  modal.classList.remove("active");
});

if (savedDate) {
  targetDate = new Date(savedDate);
  updateCountdown();
}

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    clearInterval(countdownInterval);
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds / (60 * 60)) % 24);
  const minutes = Math.floor((totalSeconds / 60) % 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");

  let displayDays = days;

  if (days > 999) {
    displayDays = "999+";
  }

  daysEl.textContent = displayDays;
}

updateCountdown();
countdownInterval = setInterval(updateCountdown, 1000);

/* ouvir um evento -> ler o valor e atualizar o estado */
