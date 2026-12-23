/* Прототип: переходы «On click → Navigate to» между экранами телефона.
   Перед переходом на экран «Заявка принята» форма проверяется: пустая
   заявка не отправляется, а под полями появляются подсказки. */

const stage = document.getElementById("stage");
const ui = window.SCREENS;
const state = { courseId: "web", name: "", phone: "" };

const RULES = {
  name: (value) => value.trim().length >= 2 || ui.errors.name,
  phone: (value) =>
    /^\+?[\d\s()-]{10,}$/.test(value.trim()) || ui.errors.phone,
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || ui.errors.email,
};

function show(screen) {
  let html = ui.mockPhone();
  if (screen === "signup") {
    html = ui.mockSignup(state.courseId, { prefix: "proto" });
  } else if (screen === "success") {
    html = ui.mockSuccess(state.courseId, state);
  }
  stage.innerHTML = html;
  stage.dataset.screen = screen;
  stage.classList.remove("is-entering");
  void stage.offsetWidth; // перезапуск анимации перехода
  stage.classList.add("is-entering");
  document.querySelectorAll("[data-step]").forEach((step) => {
    step.classList.toggle("is-current", step.dataset.step === screen);
  });
}

function showError(error, message) {
  error.innerHTML = message
    ? ui.icon("alert", 16) + ui.escapeHtml(message)
    : "";
  error.hidden = !message;
}

function setFieldError(input, message) {
  showError(input.closest(".field").querySelector(".field__error"), message);
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

function setConsentError(check, message) {
  const error = check.closest(".consent").querySelector(".field__error");
  showError(error, message);
}

/* Проверка формы: подсказки под полями и переход к первому незаполненному */
function submit() {
  const form = stage.querySelector(".form");
  const invalid = [];
  for (const [name, rule] of Object.entries(RULES)) {
    const input = form.elements[name];
    const message = rule(input.value);
    setFieldError(input, message === true ? "" : message);
    if (message !== true) invalid.push(input);
  }
  const check = form.querySelector(".check");
  const agreed = check.getAttribute("aria-checked") === "true";
  setConsentError(check, agreed ? "" : ui.errors.consent);
  if (!agreed) invalid.push(check);
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  state.name = form.elements.name.value.trim();
  state.phone = form.elements.phone.value.trim();
  show("success");
}

stage.addEventListener("click", (event) => {
  // Фильтр по категориям
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    const value = filter.dataset.filter;
    stage.querySelectorAll("[data-filter]").forEach((chip) => {
      chip.classList.toggle("is-active", chip === filter);
    });
    stage.querySelectorAll("[data-category]").forEach((card) => {
      card.hidden = value !== "all" && card.dataset.category !== value;
    });
    return;
  }

  // Флажок согласия
  const check = event.target.closest(".check");
  if (check) {
    const checked = check.getAttribute("aria-checked") === "true";
    check.setAttribute("aria-checked", String(!checked));
    if (!checked) setConsentError(check, "");
    return;
  }

  // Переход на другой экран
  const link = event.target.closest("[data-goto]");
  if (!link) return;
  if (link.dataset.goto === "success") {
    submit();
    return;
  }
  if (link.dataset.course) state.courseId = link.dataset.course;
  show(link.dataset.goto);
});

/* Подсказка исчезает, как только поле заполнено верно */
stage.addEventListener("input", (event) => {
  const input = event.target.closest(".field__input");
  if (!input || !input.hasAttribute("aria-invalid")) return;
  if (RULES[input.name](input.value) === true) setFieldError(input, "");
});

show("courses");
