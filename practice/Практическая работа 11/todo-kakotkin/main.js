// ---------- Элементы страницы ----------
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const prioritySelect = document.querySelector("#priority");
const filters = document.querySelector("#filters");
const list = document.querySelector("#list");
const counter = document.querySelector("#counter");
const errorText = document.querySelector("#error");

// ---------- Замыкание: генератор номеров задач ----------
function createCounter() {
  let count = 0;                 // переменная внешней функции
  return () => ++count;          // внутренняя функция помнит count
}
const nextId = createCounter();

// ---------- Текущий фильтр ----------
let currentFilter = "all";

// ---------- Создание задачи ----------
function createTask(text, priority) {
  const li = document.createElement("li");
  li.classList.add("task", priority);      // task + high | medium | low
  li.dataset.id = nextId();                // номер задачи

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Отметить выполненной");

  const num = document.createElement("small");
  num.className = "num";
  num.textContent = `#${li.dataset.id}`;

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = text;                 // textContent — безопасно
  span.setAttribute("title", "Двойной щелчок — изменить");

  const del = document.createElement("button");
  del.type = "button";
  del.className = "delete";
  del.textContent = "×";
  del.setAttribute("aria-label", "Удалить задачу");

  li.append(checkbox, num, span, del);     // все части одной командой
  return li;
}

// ---------- Счётчик ----------
function updateCounter() {
  const total = list.children.length;
  const done = list.querySelectorAll("li.done").length;
  counter.textContent = `Всего: ${total} · Выполнено: ${done} · Осталось: ${total - done}`;
}

// ---------- Фильтры ----------
function applyFilter(filter) {
  currentFilter = filter;

  list.querySelectorAll("li").forEach((li) => {
    const isDone = li.classList.contains("done");
    const visible = filter === "all"
      || (filter === "active" && !isDone)
      || (filter === "done" && isDone);
    li.classList.toggle("hidden", !visible);
  });

  filters.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
}

// ---------- Добавление задачи ----------
function addTask(text, priority) {
  const li = createTask(text, priority);
  if (priority === "high") {
    list.prepend(li);                      // высокий приоритет — в начало списка
  } else {
    list.append(li);                       // остальные — в конец
  }
  applyFilter(currentFilter);              // новая задача подчиняется фильтру
  updateCounter();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();                  // не перезагружать страницу
  const text = input.value.trim();         // убрать пробелы по краям
  if (text === "") {
    errorText.textContent = "Введите текст задачи";
    input.focus();
    return;
  }
  errorText.textContent = "";
  addTask(text, prioritySelect.value);
  input.value = "";
  input.focus();
});

input.addEventListener("input", () => {
  errorText.textContent = "";              // сообщение исчезает при вводе
});

// ---------- Делегирование: отметка и удаление ----------
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");   // строка списка по нажатому элементу
  if (!li) return;

  if (event.target.type === "checkbox") {
    li.classList.toggle("done");           // отметить выполненной
  } else if (event.target.classList.contains("delete")) {
    if (confirm("Удалить задачу?")) {
      li.remove();                         // удалить строку
    }
  } else {
    return;
  }
  applyFilter(currentFilter);
  updateCounter();
});

// ---------- Делегирование: редактирование по двойному щелчку ----------
list.addEventListener("dblclick", (event) => {
  if (event.target.tagName !== "SPAN") return;
  startEdit(event.target);
});

// замыкание: обработчики поля ввода помнят span и edit
function startEdit(span) {
  const edit = document.createElement("input");
  edit.type = "text";
  edit.className = "edit";
  edit.value = span.textContent;           // текущий текст
  edit.setAttribute("aria-label", "Новый текст задачи");

  let finished = false;
  const finish = (save) => {
    if (finished) return;
    finished = true;
    const text = edit.value.trim();
    if (save && text !== "") {
      span.textContent = text;
    }
    edit.replaceWith(span);                // вернуть span
  };

  edit.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finish(true);                        // сохранить
    } else if (event.key === "Escape") {
      event.preventDefault();
      finish(false);                       // отменить изменения
    }
  });
  edit.addEventListener("blur", () => finish(true));

  span.replaceWith(edit);                  // заменить span на поле ввода
  edit.focus();
  edit.select();
}

// ---------- Фильтры: делегирование на общем родителе ----------
filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  applyFilter(button.dataset.filter);
});

// ---------- Начальные данные ----------
const startTasks = [
  ["Сдать отчёт по практике", "high"],
  ["Повторить лекцию про DOM", "medium"],
  ["Купить тетрадь", "low"],
];
startTasks.forEach(([text, priority]) => addTask(text, priority));
