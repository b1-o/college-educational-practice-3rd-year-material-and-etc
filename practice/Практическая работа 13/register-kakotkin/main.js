// Регистрация на курсы: проверка полей, localStorage и отправка на сервер

const form = document.querySelector("#form");
const submit = document.querySelector("#submit");
const status = document.querySelector("#status");
const strengthBar = document.querySelector("#strength");
const strengthText = document.querySelector("#strengthText");
const usersList = document.querySelector("#users");
const emptyText = document.querySelector("#empty");
const clearButton = document.querySelector("#clear");
const fields = [...form.querySelectorAll("input, select")];

const STORAGE_KEY = "users";
const API_URL = "https://jsonplaceholder.typicode.com/users";
const YEAR_MS = 365.25 * 24 * 3600 * 1000;

// ---------- Шаблоны проверки ----------
const LETTERS = "А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі";
const NAME_RE = new RegExp(`^[${LETTERS}]{2,}( [${LETTERS}]{2,}){1,2}$`);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+7\d{10}$/;
const PASSWORD_RE = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

// Правила проверки: регулярное выражение и текст ошибки
const rules = {
  name: {
    re: NAME_RE,
    msg: "ФИО: 2–3 слова из русских и казахских букв, не короче 2 букв",
  },
  email: { re: EMAIL_RE, msg: "Введите email вида name@mail.kz" },
  phone: { re: PHONE_RE, msg: "Телефон в формате +7 и 10 цифр" },
  password: {
    re: PASSWORD_RE,
    msg: "Пароль: не меньше 8 символов, цифра, " +
         "заглавная и строчная латинская буква",
  },
};

// ---------- Сообщения об ошибках ----------
function errorBox(input) {
  return input.closest(".field").querySelector(".error");
}

function showError(input, message) {
  errorBox(input).textContent = message;
  input.classList.remove("valid");
  input.classList.add("invalid");
}

function clearError(input) {
  errorBox(input).textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

// ---------- Проверка полей ----------
function checkAge(value) {
  if (value === "") return "Укажите дату рождения";
  const age = (Date.now() - new Date(value)) / YEAR_MS;
  if (age < 14 || age > 60) return "Возраст должен быть от 14 до 60 лет";
  return "";
}

// Проверка одного поля; возвращает true, если поле верное
function validateField(input) {
  const value = input.value.trim();
  let message = "";
  switch (input.name) {
    case "name":
    case "email":
    case "phone":
    case "password":
      if (!rules[input.name].re.test(value)) message = rules[input.name].msg;
      break;
    case "birth":
      message = checkAge(value);
      break;
    case "group":
      if (value === "") message = "Выберите группу";
      break;
    case "confirm":
      if (value === "") message = "Повторите пароль";
      else if (value !== form.elements.password.value.trim()) {
        message = "Пароли не совпадают";
      }
      break;
    case "agree":
      if (!input.checked) {
        message = "Необходимо согласиться с правилами курса";
      }
      break;
  }
  if (message === "") clearError(input);
  else showError(input, message);
  return message === "";
}

// Проверка поля при уходе с него
fields.forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
});

// ---------- Индикатор надёжности пароля ----------
const LEVELS = { weak: "Слабый", medium: "Средний", strong: "Надёжный" };

function updateStrength() {
  const value = form.elements.password.value;
  let points = 0;
  if (value.length >= 8) points += 1;            // длина от 8 символов
  if (/\d/.test(value)) points += 1;              // цифра
  if (/[A-Z]/.test(value)) points += 1;           // заглавная буква
  if (/[a-z]/.test(value)) points += 1;           // строчная буква
  if (/[^A-Za-z0-9\s]/.test(value)) points += 1;  // спецсимвол
  const level = points <= 2 ? "weak" : points <= 4 ? "medium" : "strong";
  strengthBar.className = points === 0 ? "" : level;
  strengthText.className = points === 0 ? "hint" : `hint ${level}`;
  strengthText.textContent =
    points === 0 ? "" : `${LEVELS[level]}: ${points} из 5`;
}

form.elements.password.addEventListener("input", updateStrength);

// ---------- Участники: JSON и localStorage ----------
function loadUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(users) ? users : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  if (users.length === 0) localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// Имена и данные выводятся только через textContent
function renderUsers(users) {
  usersList.textContent = "";
  users.forEach((user) => {
    const li = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = user.name;
    const details = document.createElement("span");
    details.textContent =
      `${user.group} · ${user.email} · ${user.phone} · ${user.registeredAt}`;
    li.append(name, details);
    usersList.append(li);
  });
  emptyText.hidden = users.length > 0;
  clearButton.disabled = users.length === 0;
}

function setStatus(text, kind = "") {
  status.textContent = text;
  status.className = kind;
}

function resetForm() {
  // сначала снимаем фокус, чтобы blur не показал ошибку в уже пустом поле
  if (document.activeElement) document.activeElement.blur();
  form.reset();
  fields.forEach((input) => {
    input.classList.remove("valid", "invalid");
    errorBox(input).textContent = "";
  });
  updateStrength();
}

// ---------- Отправка на сервер ----------
// Возвращает { ok: true, id } или { ok: false, message }
async function sendUser(user) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) {
      return { ok: false, message: `Ошибка сервера: код ${res.status}` };
    }
    const answer = await res.json();
    return { ok: true, id: answer.id };
  } catch (error) {
    return { ok: false, message: "Ошибка сети, попробуйте позже" };
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // 1. Проверка всех полей и фокус на первом неверном
  const invalid = fields.filter((input) => !validateField(input));
  if (invalid.length > 0) {
    setStatus("Исправьте ошибки в форме", "bad");
    invalid[0].focus();
    return;
  }

  // 2. Объект участника без пароля
  const data = Object.fromEntries(new FormData(form));
  const email = data.email.trim().toLowerCase();
  const users = loadUsers();
  if (users.some((user) => user.email.toLowerCase() === email)) {
    showError(form.elements.email, "Этот email уже зарегистрирован");
    setStatus("Исправьте ошибки в форме", "bad");
    form.elements.email.focus();
    return;
  }
  const user = {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    group: data.group,
    registeredAt: new Date().toLocaleString(),
  };

  // 3. Сохранение в localStorage и вывод списка
  users.push(user);
  saveUsers(users);
  renderUsers(users);

  // 4. Отправка на сервер
  submit.disabled = true;
  submit.textContent = "Отправка...";
  setStatus("");
  const result = await sendUser(user);
  submit.disabled = false;
  submit.textContent = "Зарегистрироваться";
  if (result.ok) {
    setStatus(`Регистрация завершена, ваш номер: ${result.id}`, "ok");
    resetForm();
  } else {
    // сервер не принял данные: убираем участника из списка
    users.pop();
    saveUsers(users);
    renderUsers(users);
    setStatus(result.message, "bad");
  }
});

// ---------- Очистка списка ----------
clearButton.addEventListener("click", () => {
  if (!confirm("Очистить список участников?")) return;
  localStorage.removeItem(STORAGE_KEY);
  renderUsers([]);
  setStatus("Список участников очищен");
});

// ---------- Начальное состояние ----------
renderUsers(loadUsers());
