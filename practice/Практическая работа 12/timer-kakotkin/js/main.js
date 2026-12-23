// Главный модуль: связывает кнопки страницы с функциями секундомера и таймера
import { formatStopwatch, formatTimer, delay } from "./format.js";
import { start, pause, reset, lap, getTime, isRunning } from "./stopwatch.js";
import { startTimer, stopTimer } from "./timer.js";

// ---------- Секундомер ----------
const swDisplay = document.querySelector("#swDisplay");
const swStart = document.querySelector("#swStart");
const swPause = document.querySelector("#swPause");
const swLap = document.querySelector("#swLap");
const swReset = document.querySelector("#swReset");
const laps = document.querySelector("#laps");

function showStopwatch() {
  swDisplay.textContent = formatStopwatch(getTime());
}

function updateStopwatchButtons() {
  const running = isRunning();
  swStart.disabled = running;              // «Старт» не создаёт второй интервал
  swPause.disabled = !running;
  swLap.disabled = !running;
  swReset.disabled = !running && getTime() === 0 && laps.children.length === 0;
}

swStart.addEventListener("click", () => {
  start(showStopwatch);
  showStopwatch();
  updateStopwatchButtons();
});

swPause.addEventListener("click", () => {
  pause();
  showStopwatch();
  updateStopwatchButtons();
});

swLap.addEventListener("click", () => {
  const { number, time } = lap();
  const li = document.createElement("li");
  li.textContent = `Круг ${number} — ${formatStopwatch(time)}`;
  laps.append(li);
});

swReset.addEventListener("click", () => {
  reset();
  laps.textContent = "";                       // очистить список кругов
  showStopwatch();
  updateStopwatchButtons();
});

// ---------- Таймер ----------
const timerForm = document.querySelector("#timerForm");
const minutesInput = document.querySelector("#minutes");
const secondsInput = document.querySelector("#seconds");
const timerStart = document.querySelector("#timerStart");
const timerStop = document.querySelector("#timerStop");
const timerDisplay = document.querySelector("#timerDisplay");
const timerMessage = document.querySelector("#timerMessage");

const pageTitle = document.title;
let runId = 0;           // номер запуска, меняется при нажатии «Стоп»
let timerState = "idle"; // idle | countdown | running | finished

function setTimerState(state) {
  timerState = state;
  const busy = state === "countdown" || state === "running";
  minutesInput.disabled = busy;
  secondsInput.disabled = busy;
  timerStart.disabled = busy;
  timerStop.disabled = state === "idle";
}

// Пустое поле — ноль, не целое число — NaN
function parseField(value) {
  const text = value.trim();
  if (text === "") return 0;
  const n = Number(text);
  return Number.isInteger(n) ? n : NaN;
}

// Сколько секунд введено; NaN, если ввод неверный
function inputSeconds() {
  const minutes = parseField(minutesInput.value);
  const seconds = parseField(secondsInput.value);
  if (Number.isNaN(minutes) || Number.isNaN(seconds)) return NaN;
  if (minutes < 0 || seconds < 0 || seconds > 59) return NaN;
  return minutes * 60 + seconds;
}

// Проверка ввода: при ошибке бросается Error
function readTotalSeconds() {
  const minutes = parseField(minutesInput.value);
  const seconds = parseField(secondsInput.value);
  if (Number.isNaN(minutes) || minutes < 0) {
    throw new Error("Минуты должны быть целым неотрицательным числом");
  }
  if (Number.isNaN(seconds) || seconds < 0 || seconds > 59) {
    throw new Error("Секунды должны быть целым числом от 0 до 59");
  }
  const total = minutes * 60 + seconds;
  if (total === 0) {
    throw new Error("Введите время больше нуля");
  }
  return total;
}

function showMessage(text, isError = false) {
  timerMessage.textContent = text;
  timerMessage.classList.toggle("error", isError);
}

function showInputTime() {
  const total = inputSeconds();
  if (!Number.isNaN(total)) {
    timerDisplay.textContent = formatTimer(total);
  }
}

// Функция обратного вызова: осталось left секунд
function onTick(left) {
  timerDisplay.textContent = formatTimer(left);
  // последние 10 секунд табло красное
  timerDisplay.classList.toggle("danger", left <= 10);
}

// Функция обратного вызова: время вышло
function onFinish() {
  timerDisplay.classList.add("danger", "blink");
  showMessage("Время вышло!");
  document.title = "⏰ Время вышло!";
  setTimerState("finished");
}

// Асинхронный запуск: отсчёт «3… 2… 1… Поехали!» и затем таймер
async function runTimer() {
  // повторный «Старт» игнорируется
  if (timerState === "countdown" || timerState === "running") return;
  const id = ++runId;
  const total = readTotalSeconds();             // может бросить Error
  setTimerState("countdown");
  showMessage("");
  timerDisplay.classList.remove("danger", "blink");
  document.title = pageTitle;
  for (const word of ["3", "2", "1", "Поехали!"]) {
    timerDisplay.textContent = word;
    await delay(word === "Поехали!" ? 500 : 1000);
    if (id !== runId) return;                   // нажат «Стоп» — отсчёт отменён
  }
  setTimerState("running");
  startTimer(total, onTick, onFinish);
}

function stopAll() {
  runId += 1;   // отменить отсчёт «3… 2… 1», если он идёт
  stopTimer();
  timerDisplay.classList.remove("danger", "blink");
  document.title = pageTitle;
  showInputTime();
  showMessage("Таймер остановлен");
  setTimerState("idle");
}

timerForm.addEventListener("submit", async (event) => {
  event.preventDefault();                       // страница не перезагружается
  try {
    await runTimer();
  } catch (error) {
    // неверный ввод — сообщение, таймер не запускается
    showMessage(error.message, true);
  }
});

timerStop.addEventListener("click", stopAll);

minutesInput.addEventListener("input", () => {
  if (timerState === "idle") showInputTime();
});
secondsInput.addEventListener("input", () => {
  if (timerState === "idle") showInputTime();
});

// ---------- Начальное состояние ----------
showStopwatch();
updateStopwatchButtons();
setTimerState("idle");
showInputTime();
