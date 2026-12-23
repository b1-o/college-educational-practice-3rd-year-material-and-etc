/* Портфолио: диаграмма работ, стенд с живым проектом, таблица навыков и тема.
   Данные (WORKS, SKILLS, PRACTICE, REPO) описаны в works.js. */

const LANGS = { html: "HTML", css: "CSS", js: "JavaScript" };
const DEFAULT_WORK = 7; // без фотографий: страница открывается быстрее

const root = document.documentElement;
const chart = document.querySelector("#chart");
const stand = document.querySelector("#stand");
const screenBox = document.querySelector("#screen");
const sizeValue = document.querySelector("#sizeValue");
const sizeButtons = document.querySelectorAll(".sizes__button");
const themeButton = document.querySelector("#theme");
const phone = window.matchMedia("(max-width: 720px)");

let current = null;
let screenWidth = 1280;

/* Вспомогательные функции */

function total(work) {
  return work.lines.html + work.lines.css + work.lines.js;
}

function linesWord(count) {
  const tens = count % 100;
  const ones = count % 10;
  if (tens >= 11 && tens <= 14) return "строк";
  if (ones === 1) return "строка";
  if (ones >= 2 && ones <= 4) return "строки";
  return "строк";
}

function pageUrl(work) {
  return encodeURI(`${PRACTICE}${work.folder}/${work.page}`);
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* Диаграмма */

function createColumn(work, index, max) {
  const column = element("button", "column");
  column.type = "button";
  column.id = `tab-${work.number}`;
  column.dataset.work = work.number;
  column.setAttribute("role", "tab");
  column.setAttribute("aria-controls", "stand");

  const bar = element("span", "bar");
  bar.style.setProperty("--share", total(work) / max);
  bar.style.setProperty("--index", index);
  Object.keys(LANGS).forEach((lang) => {
    if (work.lines[lang] === 0) return;
    const part = element("span", `bar__part bar__part--${lang}`);
    part.style.flexGrow = work.lines[lang];
    bar.append(part);
  });

  // Программа чтения с экрана произносит: «288 строк кода. Работа 7. Адаптив»
  const label = element("span", "column__label");
  const hidden = `${linesWord(total(work))} кода. Работа `;
  label.append(
    element("span", "visually-hidden", hidden),
    element("span", "column__number", work.number),
    element("span", "column__name", work.short)
  );
  column.append(element("span", "column__total", total(work)), bar, label);
  return column;
}

function renderChart() {
  const max = Math.max(...WORKS.map(total));
  chart.append(...WORKS.map((work, index) => createColumn(work, index, max)));
}

/* Стенд */

function renderLines(work) {
  const items = Object.keys(LANGS).map((lang) => {
    const item = element("div", `lines__item lines__item--${lang}`);
    item.append(element("dt", "", LANGS[lang]), element("dd", "", work.lines[lang]));
    return item;
  });
  document.querySelector("#workLines").replaceChildren(...items);
}

function renderPoster(work) {
  const link = element("a", "screen__poster");
  const image = element("img");
  link.href = pageUrl(work);
  image.src = `images/works/${String(work.number).padStart(2, "0")}.webp`;
  image.width = 780;
  image.height = 1000;
  image.alt = `Работа «${work.title}» на экране телефона. Открыть`;
  link.append(image);
  screenBox.replaceChildren(link);
}

/* Для каждой работы создаётся новый iframe: так смена работы
   не добавляет лишних шагов в кнопку «Назад» браузера. */
function renderFrame(work) {
  const frame = element("iframe", "screen__frame");
  frame.title = `Работа ${work.number}. ${work.title}`;
  frame.src = pageUrl(work);
  frame.addEventListener("load", () => {
    // Некоторые работы сами ставят курсор в поле ввода — возвращаем фокус на диаграмму
    if (document.activeElement === frame) {
      document.querySelector(`#tab-${work.number}`).focus({ preventScroll: true });
    }
  }, { once: true });
  screenBox.replaceChildren(frame);
  fitFrame();
}

/* Окно рисуется в настоящую ширину экрана и при нехватке места уменьшается */
function fitFrame() {
  const frame = screenBox.querySelector("iframe");
  if (!frame) return;
  const scale = Math.min(1, screenBox.clientWidth / screenWidth);
  frame.style.width = `${screenWidth}px`;
  frame.style.height = `${screenBox.clientHeight / scale}px`;
  frame.style.left = `${(screenBox.clientWidth - screenWidth * scale) / 2}px`;
  frame.style.transform = `scale(${scale})`;
  sizeValue.textContent = `${screenWidth} px, масштаб ${Math.round(scale * 100)} %`;
}

function renderScreen() {
  if (phone.matches) renderPoster(current);
  else renderFrame(current);
}

function selectWork(number) {
  const work = WORKS.find((item) => item.number === number);
  if (!work || work === current) return;
  current = work;

  chart.querySelectorAll(".column").forEach((column) => {
    const selected = Number(column.dataset.work) === number;
    column.setAttribute("aria-selected", String(selected));
    column.tabIndex = selected ? 0 : -1;
  });
  stand.setAttribute("aria-labelledby", `tab-${number}`);

  document.querySelector("#workNumber").textContent = number;
  document.querySelector("#workTitle").textContent = work.title;
  document.querySelector("#workText").textContent = work.text;
  document.querySelector("#workOpen").href = pageUrl(work);
  document.querySelector("#workCode").href =
    encodeURI(`${REPO}/tree/main/${PRACTICE}${work.folder}`);
  document.querySelector("#workReport").href =
    encodeURI(`${PRACTICE}${work.folder}/${work.report}`);
  renderLines(work);
  renderScreen();
}

function workFromHash() {
  const match = location.hash.match(/^#work-(\d+)$/);
  return match ? Number(match[1]) : null;
}

function openFromHash() {
  const number = workFromHash();
  if (!number) return;
  selectWork(number);
  stand.scrollIntoView();
}

/* Навыки */

function renderSkills() {
  const table = element("table", "skills__table");
  table.append(element("caption", "visually-hidden", "В каких работах использован каждый приём"));

  const head = element("tr");
  const corner = element("th");
  corner.append(element("span", "visually-hidden", "Приём"));
  head.append(corner, ...WORKS.map((work) => {
    const cell = element("th");
    const link = element("a", "", work.number);
    cell.scope = "col";
    link.href = `#work-${work.number}`;
    link.setAttribute("aria-label", `Работа ${work.number}. ${work.title}`);
    cell.append(link);
    return cell;
  }));
  table.createTHead().append(head);

  const body = table.createTBody();
  SKILLS.forEach((skill) => {
    const row = element("tr");
    const name = element("th", "", skill.name);
    name.scope = "row";
    row.append(name, ...WORKS.map(({ number }) => {
      const cell = element("td");
      if (!skill.works.includes(number)) return cell;
      const mark = element("span", "skills__cell skills__cell--used");
      mark.style.setProperty("--color", `var(--${skill.lang})`);
      mark.classList.toggle("skills__cell--start", !skill.works.includes(number - 1));
      mark.classList.toggle("skills__cell--end", !skill.works.includes(number + 1));
      mark.append(element("span", "visually-hidden", "да"));
      cell.append(mark);
      return cell;
    }));
    body.append(row);
  });
  document.querySelector("#skillsTable").append(table);
}

/* Тема */

function updateThemeButton() {
  themeButton.textContent = root.dataset.theme === "dark" ? "Светлая тема" : "Тёмная тема";
}

/* События */

chart.addEventListener("click", (event) => {
  const column = event.target.closest(".column");
  if (!column) return;
  selectWork(Number(column.dataset.work));
  history.replaceState(null, "", `#work-${column.dataset.work}`);
});

chart.addEventListener("keydown", (event) => {
  const last = WORKS.length;
  const next = {
    ArrowRight: current.number % last + 1,
    ArrowLeft: (current.number + last - 2) % last + 1,
    Home: 1,
    End: last
  }[event.key];
  if (!next) return;
  event.preventDefault();
  document.querySelector(`#tab-${next}`).focus();
  selectWork(next);
  history.replaceState(null, "", `#work-${next}`);
});

// Ссылка сработает и тогда, когда эта работа уже выбрана
document.querySelector("#skillsTable").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  event.preventDefault();
  history.replaceState(null, "", link.hash);
  openFromHash();
  stand.focus({ preventScroll: true });
});

sizeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    screenWidth = Number(button.dataset.width);
    sizeButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    fitFrame();
  });
});

themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("portfolio-theme", root.dataset.theme);
  } catch (error) {
    console.warn("Тема не сохранена:", error.message);
  }
  updateThemeButton();
});

phone.addEventListener("change", renderScreen);
window.addEventListener("resize", fitFrame);
window.addEventListener("hashchange", openFromHash);

/* Запуск */

renderChart();
renderSkills();
updateThemeButton();
selectWork(DEFAULT_WORK);
openFromHash();
