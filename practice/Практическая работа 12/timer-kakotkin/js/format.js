// Модуль форматирования времени и вспомогательных функций

// Ведущие нули: pad(7) -> "07", pad(7, 3) -> "007"
export function pad(n, len = 2) {
  return String(n).padStart(len, "0");
}

// Миллисекунды -> "03:07.45" (минуты, секунды, сотые доли)
export function formatStopwatch(ms) {
  const total = Math.max(0, Math.floor(ms));
  const minutes = Math.floor(total / 60000);
  const seconds = Math.floor(total / 1000) % 60;
  const hundredths = Math.floor(total / 10) % 100;
  return `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
}

// Секунды -> "04:59" (минуты и секунды)
export function formatTimer(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// Промис, который выполнится через ms миллисекунд
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
