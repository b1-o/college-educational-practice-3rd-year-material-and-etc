// ---------- Состояние калькулятора ----------
let current = "0";        // число на экране (строкой)
let previous = null;      // первое число
let operator = null;      // выбранное действие
let resetNext = false;    // true — следующая цифра заменит число на экране

// ---------- История вычислений: массив объектов ----------
const history = [];       // каждый элемент: { a, b, op, result }

// ---------- Элементы страницы ----------
const display = document.getElementById("display");
const historyList = document.getElementById("history");
const statsText = document.getElementById("stats");

// ---------- Вычисление ----------
// стрелочная функция: округление до 8 знаков после точки
const round = (x) => (Math.abs(x) < 1e15 ? Math.round(x * 1e8) / 1e8 : x);

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Ошибка" : a / b;
    case "%": return b === 0 ? "Ошибка" : a % b;   // остаток от деления
    default: return "Ошибка";
  }
}

// считает результат, записывает его в историю и возвращает
function compute(a, b, op) {
  let result = calculate(a, b, op);
  if (typeof result === "number") {
    result = Number.isFinite(result) ? round(result) : "Ошибка";
  }
  history.push({ a, b, op, result });
  return result;
}

// ---------- Экран и ввод ----------
function updateDisplay() {
  display.textContent = current;
  display.classList.toggle("long", current.length > 12);
}

function inputDigit(d) {
  if (resetNext) {
    current = d;                 // начинаем новое число
    resetNext = false;
  } else if (current === "0") {
    current = d;                 // «0» заменяем цифрой
  } else if (current.length < 15) {
    current += d;
  }
  updateDisplay();
}

function inputDot() {
  if (resetNext) {
    current = "0.";
    resetNext = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function backspace() {
  if (resetNext && operator !== null) {
    return;                      // второе число ещё не введено
  }
  current = current === "Ошибка" ? "0" : current.slice(0, -1);
  if (current === "" || current === "-") {
    current = "0";
  }
  resetNext = false;
  updateDisplay();
}

// ---------- Действия ----------
// завершает начатое действие: результат на экран, запись в историю
function finishCalculation() {
  current = String(compute(previous, Number(current), operator));
  previous = null;
  operator = null;
  resetNext = true;
  updateDisplay();
  showHistory();
}

function chooseOperator(op) {
  if (Number.isNaN(Number(current))) {
    return;                      // на экране «Ошибка»
  }

  // цепочка действий: 5 + 3 × — сначала выполняется 5 + 3
  if (operator !== null && !resetNext) {
    finishCalculation();
    if (Number.isNaN(Number(current))) {
      return;                    // в цепочке получилась «Ошибка»
    }
  }

  previous = Number(current);
  operator = op;
  resetNext = true;
  updateDisplay();
}

function equals() {
  if (operator === null) {
    return;                      // действие не выбрано
  }
  finishCalculation();
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
  updateDisplay();
}

// ---------- История и статистика ----------
function showHistory() {
  historyList.textContent = "";

  // последние 5 операций
  history.slice(-5).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.a} ${item.op} ${item.b} = ${item.result}`;
    historyList.append(li);
  });

  // только числовые результаты
  const numbers = history
    .map((item) => item.result)
    .filter((result) => typeof result === "number");
  const sum = numbers.reduce((total, result) => total + result, 0);
  const additions = history.filter((item) => item.op === "+").length;

  statsText.textContent =
    `Операций: ${history.length}, сумма результатов: ${round(sum)}, сложений: ${additions}`;
}

function clearHistory() {
  history.length = 0;
  showHistory();
}

// ---------- Обработчики событий ----------
function onDigit(event) {
  inputDigit(event.target.dataset.value);
}

function onOperator(event) {
  chooseOperator(event.target.dataset.op);
}

function onKeyDown(event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputDigit(key);
  } else if (key === "." || key === ",") {
    inputDot();
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    equals();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return;                      // остальные клавиши не трогаем
  }

  event.preventDefault();        // отменяем действие браузера для обработанных клавиш
}

document.querySelectorAll(".digit").forEach((btn) => {
  btn.addEventListener("click", onDigit);
});

document.querySelectorAll(".op").forEach((btn) => {
  btn.addEventListener("click", onOperator);
});

document.getElementById("dot").addEventListener("click", inputDot);
document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("backspace").addEventListener("click", backspace);
document.getElementById("equals").addEventListener("click", equals);
document.getElementById("clearHistory").addEventListener("click", clearHistory);
document.addEventListener("keydown", onKeyDown);

// ---------- Запуск ----------
updateDisplay();
showHistory();
