// Модуль таймера обратного отсчёта

let intervalId = null;       // идентификатор интервала
let endTime = 0;             // момент окончания, мс (Date.now())

// Идёт ли отсчёт
export function isRunning() {
  return intervalId !== null;
}

// Запустить таймер на totalSeconds секунд.
// onTick(осталось) вызывается каждую секунду, onFinish() — по окончании.
export function startTimer(totalSeconds, onTick, onFinish) {
  stopTimer();                               // старый интервал, если он был
  endTime = Date.now() + totalSeconds * 1000;
  onTick(totalSeconds);                      // сразу показываем исходное время
  intervalId = setInterval(() => {
    const left = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    onTick(left);
    if (left === 0) {
      clearInterval(intervalId);
      intervalId = null;
      onFinish();
    }
  }, 1000);
}

// Остановить таймер
export function stopTimer() {
  if (intervalId === null) return false;
  clearInterval(intervalId);
  intervalId = null;
  return true;
}
