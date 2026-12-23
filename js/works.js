/* Данные о практических работах.
   lines — число непустых строк в файлах проекта: разметка, стили, скрипты.
   Стили и скрипты внутри index.html посчитаны отдельно от разметки. */

const PRACTICE = "practice/";
const REPO = "https://github.com/b1-o/college-educational-practice-3rd-year-material-and-etc";

const WORKS = [
  {
    number: 1,
    short: "Резюме",
    title: "Резюме",
    text: "Первая веб-страница: заголовки, списки и ссылки. Только HTML, без стилей.",
    folder: "Практическая работа 1",
    page: "index.html",
    report: "Отчёт по практической работе 1 — Какоткин Матвей.docx",
    lines: { html: 69, css: 0, js: 0 }
  },
  {
    number: 2,
    short: "Статья",
    title: "История компьютеров",
    text: "Статья с оглавлением, таблицей с объединёнными ячейками и ссылками на источники. Разметка на семантических тегах HTML5.",
    folder: "Практическая Работа 2",
    page: "index.html",
    report: "Отчёт по практической работе 2 — Какоткин Матвей.docx",
    lines: { html: 211, css: 0, js: 0 }
  },
  {
    number: 3,
    short: "Анкета",
    title: "Анкета олимпиады",
    text: "Регистрация на IT-олимпиаду «Код»: афиша, видео, карта и форма из 19 элементов управления.",
    folder: "Практическая работа 3",
    page: "form-kakotkin/index.html",
    report: "Отчёт_ПР3_Какоткин.docx",
    lines: { html: 146, css: 0, js: 0 }
  },
  {
    number: 4,
    short: "Визитка",
    title: "Визитка",
    text: "Первая работа с CSS: веб-шрифт, восемь видов селекторов и палитра из четырёх цветов.",
    folder: "Практическая работа 4",
    page: "card-kakotkin/index.html",
    report: "Отчёт_ПР4_Какоткин.docx",
    lines: { html: 23, css: 75, js: 0 }
  },
  {
    number: 5,
    short: "Карточки",
    title: "Кофейня «Утро»",
    text: "Каталог из восьми напитков. Карточки собраны на блочной модели, шапка прилипает к верху экрана, значки расставлены через position.",
    folder: "Практическая работа 5",
    page: "cards-kakotkin/index.html",
    report: "Отчёт_ПР5_Какоткин.docx",
    lines: { html: 80, css: 124, js: 0 }
  },
  {
    number: 6,
    short: "Лендинг",
    title: "Турагентство «Горизонт»",
    text: "Меню и преимущества разложены на Flexbox, галерея и отзывы — на CSS Grid.",
    folder: "Практическая работа 6",
    page: "landing-kakotkin/index.html",
    report: "Отчёт_ПР6_Какоткин.docx",
    lines: { html: 122, css: 205, js: 0 }
  },
  {
    number: 7,
    short: "Адаптив",
    title: "День открытых дверей",
    text: "Лендинг по принципу Mobile First: раскладка перестраивается под телефон, планшет и компьютер.",
    folder: "Практическая работа 7",
    page: "adaptive-kakotkin/index.html",
    report: "Отчёт_ПР7_Какоткин.docx",
    lines: { html: 76, css: 212, js: 0 }
  },
  {
    number: 8,
    short: "Эффекты",
    title: "Витрина эффектов",
    text: "Шесть кнопок с разными переходами, анимации по ключевым кадрам и переключатель тёмной темы. Стили карточек написаны на Sass.",
    folder: "Практическая работа 8",
    page: "effects-kakotkin/index.html",
    report: "Отчёт_ПР8_Какоткин.docx",
    lines: { html: 73, css: 293, js: 7 }
  },
  {
    number: 9,
    short: "Игра",
    title: "Угадай число",
    text: "Игра с тремя уровнями сложности, подсказками «больше» и «меньше» и историей попыток.",
    folder: "Практическая работа 9",
    page: "guess-kakotkin/index.html",
    report: "Отчёт_ПР9_Какоткин.docx",
    lines: { html: 43, css: 116, js: 105 }
  },
  {
    number: 10,
    short: "Калькулятор",
    title: "Калькулятор",
    text: "Пять действий, ввод мышью и с клавиатуры, история последних пяти операций.",
    folder: "Практическая работа 10",
    page: "calc-kakotkin/index.html",
    report: "Отчёт_ПР10_Какоткин.docx",
    lines: { html: 50, css: 133, js: 171 }
  },
  {
    number: 11,
    short: "Список дел",
    title: "Список дел",
    text: "Задачи с приоритетом, фильтры и счётчик. Двойной щелчок по задаче изменяет её текст.",
    folder: "Практическая работа 11",
    page: "todo-kakotkin/index.html",
    report: "Отчёт_ПР11_Какоткин.docx",
    lines: { html: 40, css: 181, js: 151 }
  },
  {
    number: 12,
    short: "Таймер",
    title: "Таймер и секундомер",
    text: "Секундомер с кругами и таймер с предстартовым отсчётом. Код разбит на четыре модуля.",
    folder: "Практическая работа 12",
    page: "timer-kakotkin/index.html",
    report: "Отчёт_ПР12_Какоткин.docx",
    lines: { html: 54, css: 192, js: 262 }
  },
  {
    number: 13,
    short: "Регистрация",
    title: "Регистрация на курсы",
    text: "Проверка восьми полей, индикатор надёжности пароля и отправка на учебный сервер. Данные выводятся через textContent, поэтому введённый скрипт не выполнится.",
    folder: "Практическая работа 13",
    page: "register-kakotkin/index.html",
    report: "Отчёт_ПР13_Какоткин.docx",
    lines: { html: 88, css: 199, js: 226 }
  },
  {
    number: 14,
    short: "Макет",
    title: "Макет «Запись на курс»",
    text: "Скетч, вайрфрейм, компоненты и кликабельный прототип. Фреймы экспортированы в SVG для импорта в Figma.",
    folder: "Практическая работа 14",
    page: "figma-kakotkin/prototype.html",
    report: "Отчёт_ПР14_Какоткин.docx",
    lines: { html: 150, css: 1010, js: 627 }
  }
];

/* Навыки: в каких работах приём действительно есть в коде.
   lang — язык, цветом которого закрашивается клетка. */
const SKILLS = [
  { name: "Семантическая разметка", lang: "html", works: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { name: "Формы", lang: "html", works: [3, 7, 11, 12, 13, 14] },
  { name: "Flexbox", lang: "css", works: [6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { name: "CSS Grid", lang: "css", works: [6, 7, 8, 10, 12, 14] },
  { name: "Медиа-запросы", lang: "css", works: [7, 8, 9, 11, 12, 13, 14] },
  { name: "Переменные CSS", lang: "css", works: [7, 8, 9, 10, 11, 12, 13, 14] },
  { name: "Переходы и анимации", lang: "css", works: [7, 8, 10, 12, 13, 14] },
  { name: "События и работа с DOM", lang: "js", works: [8, 9, 10, 11, 12, 13, 14] },
  { name: "Асинхронный код", lang: "js", works: [12, 13] },
  { name: "Запросы к серверу, localStorage", lang: "js", works: [13] },
  { name: "Защита от XSS", lang: "js", works: [13] }
];
