// ---------- Состояние игры ----------
let secret;            // загаданное число
let max;               // верхняя граница
let maxAttempts;       // лимит попыток
let attempts = 0;      // сделано попыток
let isGameOver = true; // игра окончена
let history = "";      // история попыток

// ---------- Элементы страницы ----------
const levelSelect = document.getElementById("level");
const newBtn = document.getElementById("newBtn");
const guessInput = document.getElementById("guess");
const checkBtn = document.getElementById("checkBtn");
const rangeText = document.getElementById("range");
const hint = document.getElementById("hint");
const attemptsText = document.getElementById("attempts");
const historyText = document.getElementById("history");
const reportText = document.getElementById("report");

// ---------- Новая игра ----------
function startNewGame() {
  const level = levelSelect.value;

  // по уровню сложности выбираем максимум и число попыток
  switch (level) {
    case "easy":   max = 10;   maxAttempts = 4;  break;
    case "medium": max = 100;  maxAttempts = 7;  break;
    case "hard":   max = 1000; maxAttempts = 10; break;
    default:       max = 100;  maxAttempts = 7;
  }

  secret = Math.floor(Math.random() * max) + 1;   // случайное целое от 1 до max
  attempts = 0;
  isGameOver = false;
  history = "";

  const levelName = levelSelect.options[levelSelect.selectedIndex].text;
  rangeText.textContent = `Уровень: ${levelName}. Попыток: ${maxAttempts}.`;
  hint.textContent = `Я загадал число от 1 до ${max}. Введите число и нажмите «Проверить»`;
  hint.style.color = "blue";
  attemptsText.textContent = `Попытка 0 из ${maxAttempts}`;
  historyText.textContent = "История: ";
  reportText.textContent = "";
  guessInput.value = "";
  guessInput.placeholder = `От 1 до ${max}`;
  guessInput.focus();

  console.log(`Новая игра: уровень ${level}, загадано число ${secret}`);
}

// ---------- Проверка числа ----------
function checkGuess() {
  if (isGameOver) {
    // игра окончена: новые попытки не засчитываются
    hint.textContent = "Игра окончена. Нажмите «Новая игра»";
    hint.style.color = "blue";
    return;
  }

  const value = guessInput.value;   // строка из поля ввода
  const guess = Number(value);      // переводим строку в число

  // неверный ввод: пустое поле, не число, число вне диапазона
  if (value === "" || isNaN(guess) || guess < 1 || guess > max) {
    hint.textContent = `Ошибка: введите число от 1 до ${max}`;
    hint.style.color = "blue";
    return;                          // попытка не засчитывается
  }

  attempts++;
  attemptsText.textContent = `Попытка ${attempts} из ${maxAttempts}`;

  const isWin = guess === secret;
  const isLose = !isWin && attempts >= maxAttempts;

  if (isWin) {
    // поздравление: слово выбираем тернарным оператором
    const word = attempts === 1 ? "попытку" : attempts <= 4 ? "попытки" : "попыток";
    history += `${guess} ✓ `;
    hint.textContent = `Поздравляю! Вы угадали число ${secret} за ${attempts} ${word}`;
  } else {
    const more = guess < secret;               // загаданное число больше
    const diff = Math.abs(guess - secret);     // расстояние до загаданного числа
    history += `${guess} ${more ? "↑" : "↓"} `;

    if (isLose) {
      hint.textContent = `Вы проиграли, было загадано число ${secret}`;
    } else {
      let text = more ? "Загаданное число больше" : "Загаданное число меньше";
      if (diff < 5) {
        text += ". Очень близко!";
      }
      hint.textContent = text;
    }
  }

  historyText.textContent = "История: " + history;
  hint.style.color = isWin ? "green" : isLose ? "red" : "blue";

  if (isWin || isLose) {
    isGameOver = true;

    // отчёт: квадраты за использованные попытки, пустые — за оставшиеся
    let strip = "";
    for (let i = 0; i < maxAttempts; i++) {
      strip += i < attempts ? "■" : "□";
    }
    reportText.textContent = strip;
  }

  guessInput.value = "";
  guessInput.focus();
}

// ---------- Кнопки и запуск ----------
newBtn.addEventListener("click", startNewGame);
checkBtn.addEventListener("click", checkGuess);
guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});

startNewGame();   // при загрузке страницы сразу начинается игра со средним уровнем
