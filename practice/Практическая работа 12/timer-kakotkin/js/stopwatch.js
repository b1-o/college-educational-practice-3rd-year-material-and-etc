// Модуль секундомера: состояние и функции управления

const TICK_MS = 10;          // шаг обновления табло, мс

let startTime = 0;           // момент последнего старта, мс (Date.now())
let elapsed = 0;             // время, накопленное до паузы, мс
let intervalId = null;       // идентификатор интервала
let lapCount = 0;            // число кругов

// Идёт ли отсчёт
export function isRunning() {
  return intervalId !== null;
}

// Текущее время секундомера в миллисекундах
export function getTime() {
  return intervalId === null ? elapsed : elapsed + (Date.now() - startTime);
}

// Запустить отсчёт; onTick вызывается каждые 10 мс
export function start(onTick) {
  if (intervalId !== null) return false;     // второй интервал не создаётся
  startTime = Date.now();
  intervalId = setInterval(() => {
    if (onTick) onTick();
  }, TICK_MS);
  return true;
}

// Поставить на паузу: запомнить накопленное время
export function pause() {
  if (intervalId === null) return false;
  elapsed += Date.now() - startTime;
  clearInterval(intervalId);
  intervalId = null;
  return true;
}

// Сбросить секундомер
export function reset() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
  startTime = 0;
  elapsed = 0;
  lapCount = 0;
}

// Зафиксировать круг: вернуть его номер и время
export function lap() {
  lapCount += 1;
  return { number: lapCount, time: getTime() };
}
