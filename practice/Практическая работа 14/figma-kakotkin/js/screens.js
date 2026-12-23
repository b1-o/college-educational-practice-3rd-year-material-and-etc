/* Фреймы макета «Какоткин — запись на курс».
   Каждый фрейм — обычная разметка на Flexbox и Grid (аналог Auto Layout в Figma).
   Атрибут data-layer — имя слоя, которое попадает в SVG для импорта в Figma. */

const ICONS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  grid:
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/>' +
    '<rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/>' +
    '<rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/>' +
    '<rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  calendar:
    '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/>' +
    '<path d="M3.5 10h17M8 3v4M16 3v4"/>',
  user:
    '<circle cx="12" cy="8" r="4"/>' +
    '<path d="M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
  code: '<path d="M8.5 7l-5 5 5 5M15.5 7l5 5-5 5"/>',
  network:
    '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/>' +
    '<circle cx="19" cy="19" r="2.5"/>' +
    '<path d="M10.6 7.2l-4.2 9.6M13.4 7.2l4.2 9.6M7.5 19h9"/>',
  shield:
    '<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/>' +
    '<path d="M8.5 12l2.5 2.5 4.5-5"/>',
  cap:
    '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/>' +
    '<path d="M6.5 11.2v4.3c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4.3"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16.3v.2"/>',
};

/* Иконка 24 × 24 с толщиной линии 2 px при любом размере */
function icon(name, size = 24) {
  const width = ((2 * 24) / size).toFixed(2).replace(/\.?0+$/, "");
  return (
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" ` +
    `fill="none" stroke="currentColor" stroke-width="${width}" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    `${ICONS[name]}</svg>`
  );
}

const COURSES = [
  {
    id: "web",
    category: "web",
    title: "Веб-разработка",
    details: "3 месяца · старт 15 сентября",
    price: "45 000 ₸",
    icon: "code",
  },
  {
    id: "net",
    category: "net",
    title: "Сетевое администрирование",
    details: "4 месяца · старт 22 сентября",
    price: "52 000 ₸",
    icon: "network",
  },
  {
    id: "sec",
    category: "sec",
    title: "Информационная безопасность",
    details: "4 месяца · старт 1 октября",
    price: "60 000 ₸",
    icon: "shield",
  },
  {
    id: "appsec",
    category: "sec",
    title: "Безопасность веб-приложений",
    details: "2 месяца · старт 13 октября",
    price: "40 000 ₸",
    icon: "shield",
  },
];

function courseById(id) {
  return COURSES.find((course) => course.id === id) || COURSES[0];
}

/* Тексты подсказок об ошибках — общие для макета и прототипа */
const FORM_ERRORS = {
  name: "Укажите имя",
  phone: "Проверьте номер телефона",
  email: "Проверьте адрес email",
  consent: "Подтвердите согласие с правилами",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Поле формы: видимая подпись, подсказка об ошибке связана с полем */
function field(name, label, type, placeholder, autocomplete, prefix, error) {
  return `
      <label class="field" data-layer="Поле ${label}">
        <span class="field__label">${label}</span>
        <input class="field__input" type="${type}" name="${name}" placeholder="${placeholder}" autocomplete="${autocomplete}" aria-describedby="${prefix}-${name}"${error ? ' aria-invalid="true"' : ""}>
        <span class="field__error" id="${prefix}-${name}"${error ? "" : " hidden"}>${error ? icon("alert", 16) + error : ""}</span>
      </label>`;
}

/* Компонент «Карточка курса»: вариант для телефона и для компьютера */
function courseCard(course, number, desktop) {
  const button =
    '<button type="button" class="btn btn--primary' +
    (desktop ? " btn--block" : "") +
    `" data-layer="Кнопка Записаться" data-goto="signup" data-course="${course.id}">` +
    "Записаться</button>";
  return `
    <article class="card${desktop ? " card--desktop" : ""}" data-layer="Карточка курса ${number}" data-category="${course.category}">
      ${desktop ? `<div class="card__icon" data-layer="Значок курса">${icon(course.icon)}</div>` : ""}
      <div class="card__body">
        <h3 class="text-card-title card__title" data-layer="Название курса">${course.title}</h3>
        <p class="text-caption card__details" data-layer="Срок и старт">${course.details}</p>
      </div>
      <div class="card__footer">
        <span class="text-h2 card__price" data-layer="Цена">${course.price}</span>
        ${button}
      </div>
    </article>`;
}

/* Компонент «Пункт меню» нижней панели */
function tabItem(name, label, active) {
  return `
    <button type="button" class="menu-item${active ? " is-active" : ""}" data-layer="Пункт ${label}">
      ${icon(name)}<span>${label}</span>
    </button>`;
}

/* 2. Вайрфрейм телефона */
function wirePhone() {
  const chips = [1, 2, 3, 4]
    .map(
      (n) =>
        `<div class="wf" style="height:44px;border-radius:22px" data-layer="Фильтр ${n}">Фильтр</div>`
    )
    .join("");
  const cards = [1, 2, 3, 4]
    .map(
      (n) => `
      <div class="wf-card" data-layer="Карточка курса ${n}">
        <span>Карточка курса</span>
        <div class="wf-bar" style="width:150px;height:10px"></div>
        <div class="wf-card__footer">
          <div class="wf-bar" style="width:80px;height:20px"></div>
          <div class="wf wf--dark" style="width:111px;height:44px">Кнопка</div>
        </div>
      </div>`
    )
    .join("");
  const tabs = [1, 2, 3]
    .map(
      (n) => `
      <div class="wf-tab" data-layer="Пункт меню ${n}">
        <div class="wf-square"></div><span>Меню</span>
      </div>`
    )
    .join("");
  return `
  <div class="screen screen--phone wire" data-layer="Вайрфрейм телефона">
    <div class="app-bar" data-layer="Шапка">
      <div class="wf-col">
        <div class="wf-bar" style="width:120px;height:20px"></div>
        <div class="wf-bar" style="width:90px;height:10px"></div>
      </div>
      <div class="wf wf--circle" style="width:44px;height:44px" data-layer="Аватар"></div>
    </div>
    <div class="chips" data-layer="Фильтры">${chips}</div>
    <div class="card-list" data-layer="Список курсов">${cards}</div>
    <div class="tab-bar" data-layer="Нижнее меню">${tabs}</div>
  </div>`;
}

/* 2. Вайрфрейм компьютера */
function wireDesktop() {
  const menu = [72, 60, 96, 80]
    .map((w, i) => `<div class="wf-bar" style="width:${w}px" data-layer="Пункт меню ${i + 1}"></div>`)
    .join("");
  const cards = [1, 2, 3, 4]
    .map(
      (n) => `
      <div class="wf-card wf-card--desktop" data-layer="Карточка курса ${n}">
        <div class="wf" style="width:40px;height:40px"></div>
        <div class="wf-col">
          <div class="wf-bar" style="width:200px;height:16px"></div>
          <div class="wf-bar" style="width:160px;height:16px"></div>
          <div class="wf-bar" style="width:150px;height:10px"></div>
        </div>
        <div class="wf-card__footer">
          <div class="wf-bar" style="width:110px;height:24px"></div>
          <div class="wf wf--dark" style="height:44px">Кнопка</div>
        </div>
      </div>`
    )
    .join("");
  return `
  <div class="screen screen--desktop wire" data-layer="Вайрфрейм компьютера">
    <div class="site-header" data-layer="Шапка">
      <div class="wf" style="width:180px;height:36px" data-layer="Логотип">Логотип</div>
      <div class="menu">${menu}</div>
      <div class="wf wf--dark" style="width:92px;height:44px" data-layer="Кнопка Войти">Кнопка</div>
    </div>
    <div class="hero container" data-layer="Первый экран">
      <div class="wf-col" style="gap:12px">
        <div class="wf-bar" style="width:140px;height:10px"></div>
        <div class="wf-bar" style="width:420px;height:28px"></div>
        <div class="wf-bar" style="width:300px;height:28px"></div>
        <div class="wf-bar" style="width:500px"></div>
        <div class="wf-bar" style="width:500px"></div>
        <div class="wf-bar" style="width:360px"></div>
        <div class="wf-row" style="margin-top:12px">
          <div class="wf wf--dark" style="width:180px;height:52px">Кнопка</div>
          <div class="wf" style="width:240px;height:52px">Кнопка</div>
        </div>
      </div>
      <div class="wf" style="height:320px" data-layer="Иллюстрация">Иллюстрация</div>
    </div>
    <div class="container" data-layer="Популярные курсы">
      <div class="section-head">
        <div class="wf-bar" style="width:240px;height:24px"></div>
        <div class="wf-bar" style="width:100px"></div>
      </div>
      <div class="course-grid">${cards}</div>
    </div>
    <div class="site-footer" data-layer="Подвал">
      <div class="wf-bar" style="width:200px"></div>
      <div class="wf-row">
        <div class="wf-bar" style="width:110px"></div>
        <div class="wf-bar" style="width:80px"></div>
      </div>
    </div>
  </div>`;
}

/* 4. Макет телефона, экран 1 «Курсы» */
function mockPhone() {
  const chips = [
    ["all", "Все", true],
    ["web", "Веб", false],
    ["net", "Сети", false],
    ["sec", "ИБ", false],
  ]
    .map(
      ([value, label, active]) => `
      <button type="button" class="chip${active ? " is-active" : ""}" data-filter="${value}" data-layer="Фильтр ${label}">
        ${active ? icon("check", 18) : ""}${label}
      </button>`
    )
    .join("");
  return `
  <div class="screen screen--phone" data-layer="Экран Курсы">
    <header class="app-bar" data-layer="Шапка">
      <div class="app-bar__titles">
        <h1 class="text-h1" data-layer="Заголовок">Курсы</h1>
        <p class="text-caption text-secondary" data-layer="Подзаголовок">Осенний набор 2026</p>
      </div>
      <button type="button" class="avatar" data-layer="Аватар" aria-label="Профиль">МК</button>
    </header>
    <nav class="chips" data-layer="Фильтры" aria-label="Категории курсов">${chips}</nav>
    <section class="card-list" data-layer="Список курсов">
      ${COURSES.map((course, i) => courseCard(course, i + 1, false)).join("")}
    </section>
    <nav class="tab-bar" data-layer="Нижнее меню" aria-label="Основное меню">
      ${tabItem("grid", "Курсы", true)}
      ${tabItem("calendar", "Расписание", false)}
      ${tabItem("user", "Профиль", false)}
    </nav>
  </div>`;
}

/* 4. Макет телефона, экран 2 «Запись на курс» */
function mockSignup(courseId = "web", options = {}) {
  const course = courseById(courseId);
  const prefix = options.prefix || "signup";
  const errors = options.errors || {};
  return `
  <div class="screen screen--phone" data-layer="Экран Запись на курс">
    <div class="nav-row">
      <button type="button" class="btn btn--ghost" data-goto="courses" data-layer="Кнопка Назад">
        ${icon("arrow-left", 20)}<span>Назад</span>
      </button>
    </div>
    <h1 class="text-h1" data-layer="Заголовок">Запись на курс</h1>
    <div class="summary" data-layer="Выбранный курс">
      <h2 class="text-card-title" data-layer="Название курса">${course.title}</h2>
      <p class="text-caption text-secondary" data-layer="Срок и старт">${course.details}</p>
      <p class="text-h2 summary__price" data-layer="Цена">${course.price}</p>
    </div>
    <form class="form" data-layer="Форма">
      ${field("name", "Ваше имя", "text", "Например, Матвей Какоткин", "name", prefix, errors.name)}
      ${field("phone", "Телефон", "tel", "+7 701 123 45 67", "tel", prefix, errors.phone)}
      ${field("email", "Email", "email", "matvey@mail.kz", "email", prefix, errors.email)}
      <div class="consent" data-layer="Согласие">
        <button type="button" class="check" role="checkbox" aria-checked="false">
          <span class="check__box">${icon("check", 14)}</span><span>Согласен с правилами курса</span>
        </button>
        <span class="field__error" id="${prefix}-consent"${errors.consent ? "" : " hidden"}>${errors.consent ? icon("alert", 16) + errors.consent : ""}</span>
      </div>
      <div class="form__submit">
        <button type="button" class="btn btn--primary btn--large btn--block" data-goto="success" data-layer="Кнопка Отправить заявку">Отправить заявку</button>
        <p class="text-caption text-secondary" data-layer="Подпись">Оплата после подтверждения заявки</p>
      </div>
    </form>
  </div>`;
}

/* 4. Макет телефона, экран 3 «Заявка принята» */
function mockSuccess(courseId = "web", applicant = {}) {
  const course = courseById(courseId);
  const name = escapeHtml(applicant.name || "Матвей Какоткин");
  const phone = escapeHtml(applicant.phone || "+7 701 123 45 67");
  return `
  <div class="screen screen--phone screen--center" data-layer="Экран Заявка принята">
    <div class="success" data-layer="Сообщение">
      <div class="success__icon" data-layer="Значок успеха">${icon("check", 36)}</div>
      <h1 class="text-h1" data-layer="Заголовок">Заявка принята</h1>
      <p class="text-body success__text" data-layer="Текст">${name}, мы свяжемся с вами по номеру ${phone} в течение рабочего дня и подтвердим место в группе.</p>
      <div class="summary summary--full" data-layer="Выбранный курс">
        <h2 class="text-card-title" data-layer="Название курса">${course.title}</h2>
        <p class="text-caption text-secondary" data-layer="Срок и старт">${course.details}</p>
        <p class="text-h2 summary__price" data-layer="Цена">${course.price}</p>
      </div>
    </div>
    <button type="button" class="btn btn--secondary btn--large btn--block" data-goto="courses" data-layer="Кнопка Вернуться к курсам">Вернуться к курсам</button>
  </div>`;
}

/* 4. Макет компьютера */
function mockDesktop() {
  const links = ["Главная", "Курсы", "Расписание", "Контакты"]
    .map(
      (label, i) => `
      <button type="button" class="menu-link${i === 1 ? " is-active" : ""}" data-layer="Пункт ${label}">${label}</button>`
    )
    .join("");
  return `
  <div class="screen screen--desktop" data-layer="Экран компьютера">
    <header class="site-header" data-layer="Шапка">
      <div class="logo" data-layer="Логотип">
        <span class="logo__mark">${icon("cap", 22)}</span>
        <span class="text-card-title">Колледж Курсы</span>
      </div>
      <nav class="menu" data-layer="Меню" aria-label="Основное меню">${links}</nav>
      <button type="button" class="btn btn--secondary" data-layer="Кнопка Войти">Войти</button>
    </header>
    <section class="hero container" data-layer="Первый экран">
      <div class="hero__content" data-layer="Текст">
        <p class="text-caption hero__eyebrow" data-layer="Надзаголовок">Осенний набор 2026</p>
        <h1 class="text-h1 hero__title" data-layer="Заголовок">Запишитесь на курс<br>этой осенью</h1>
        <p class="text-body hero__text" data-layer="Описание">Вечерние курсы по веб-разработке, сетям, базам данных и информационной безопасности. Оплата после подтверждения заявки.</p>
        <div class="hero__actions" data-layer="Кнопки">
          <button type="button" class="btn btn--primary btn--large" data-layer="Кнопка Выбрать курс">Выбрать курс</button>
          <button type="button" class="btn btn--secondary btn--large" data-layer="Кнопка Смотреть расписание">Смотреть расписание</button>
        </div>
      </div>
      <div class="art" data-layer="Иллюстрация" aria-hidden="true">
        <div class="art__card">
          <div class="art__row">
            <div class="art__avatar"></div>
            <div class="art__bars">
              <div class="art__bar" style="width:120px"></div>
              <div class="art__bar" style="width:80px"></div>
            </div>
          </div>
          <div class="art__course">
            <div class="art__tile">${icon("code", 20)}</div>
            <div class="art__bars">
              <div class="art__bar" style="width:150px"></div>
              <div class="art__bar" style="width:100px"></div>
            </div>
          </div>
          <div class="art__course">
            <div class="art__tile">${icon("shield", 20)}</div>
            <div class="art__bars">
              <div class="art__bar" style="width:130px"></div>
              <div class="art__bar" style="width:90px"></div>
            </div>
          </div>
          <div class="art__button">Записаться</div>
        </div>
        <div class="art__badge">${icon("check", 32)}</div>
      </div>
    </section>
    <section class="container" data-layer="Популярные курсы">
      <div class="section-head">
        <h2 class="text-h2" data-layer="Заголовок раздела">Популярные курсы</h2>
        <button type="button" class="section-link" data-layer="Ссылка Все курсы">Все курсы${icon("arrow-right", 18)}</button>
      </div>
      <div class="course-grid">
        ${COURSES.map((course, i) => courseCard(course, i + 1, true)).join("")}
      </div>
    </section>
    <footer class="site-footer" data-layer="Подвал">
      <p class="text-caption">© 2026 Колледж Курсы</p>
      <div class="footer-links">
        <p class="text-caption">Правила курсов</p>
        <p class="text-caption">Контакты</p>
      </div>
    </footer>
  </div>`;
}

/* 3. Лист цветовых и текстовых стилей */
const COLORS = [
  ["Фон", "#F1F5F9", "60 %"],
  ["Поверхность", "#FFFFFF", "30 %"],
  ["Акцент", "#0F766E", "10 %"],
  ["Основной текст", "#0F172A", ""],
  ["Вторичный текст", "#475569", ""],
  ["Граница", "#CBD5E1", ""],
  ["Ошибка", "#B91C1C", ""],
];

const TYPE_STYLES = [
  ["text-h1", "H1", "Bold · 32 / 40 px", "Курсы"],
  ["text-h2", "H2", "Bold · 24 / 32 px", "Популярные курсы"],
  ["text-card-title", "Заголовок карточки", "Bold · 20 / 28 px", "Веб-разработка"],
  ["text-body", "Основной текст", "Regular · 16 / 24 px", "Вечерние курсы"],
  ["text-caption", "Подпись", "Regular · 13 / 20 px", "3 месяца · старт 15 сентября"],
];

function stylesSheet() {
  const swatches = COLORS.map(
    ([name, hex, share]) => `
      <div class="swatch" data-layer="Цвет ${name}">
        <div class="swatch__color" style="background:${hex}"></div>
        <p class="text-body"><b>${name}</b>${share ? ` · ${share}` : ""}</p>
        <p class="text-caption swatch__hex">${hex}</p>
      </div>`
  ).join("");
  const samples = TYPE_STYLES.map(
    ([cls, name, params, sample]) => `
      <div class="type-sample" data-layer="Стиль ${name}">
        <span class="${cls}">${sample}</span>
        <span class="text-caption type-sample__label">${name} · ${params}</span>
      </div>`
  ).join("");
  return `
  <div class="sheet" data-layer="Лист стилей">
    <section data-layer="Цветовые стили">
      <h2 class="text-h2 sheet__title">Цветовые стили</h2>
      <div class="swatches">${swatches}</div>
    </section>
    <section data-layer="Стили текста">
      <h2 class="text-h2 sheet__title">Стили текста · Roboto</h2>
      ${samples}
    </section>
  </div>`;
}

/* 3. Лист компонентов */
function componentsSheet() {
  return `
  <div class="sheet" data-layer="Лист компонентов">
    <section data-layer="Компонент Кнопка">
      <h2 class="text-h2 sheet__title">Кнопка</h2>
      <div class="comp">
        <div class="comp__row">
          <button type="button" class="btn btn--primary">Записаться</button>
          <button type="button" class="btn btn--secondary">Войти</button>
        </div>
        <div class="comp__row">
          <button type="button" class="btn btn--primary btn--large">Отправить заявку</button>
        </div>
        <div class="comp__row">
          <button type="button" class="btn btn--ghost">${icon("arrow-left", 20)}<span>Назад</span></button>
        </div>
        <p class="text-caption comp__label">Основная и вторичная 44 px, крупная 52 px, с иконкой</p>
      </div>
    </section>
    <section data-layer="Компонент Карточка курса">
      <h2 class="text-h2 sheet__title">Карточка курса</h2>
      <div class="comp">
        <div style="width:358px">${courseCard(COURSES[0], 1, false)}</div>
        <p class="text-caption comp__label">Телефон 358 × 140 px, компьютер 282 × 272 px</p>
      </div>
    </section>
    <section data-layer="Компонент Поле ввода">
      <h2 class="text-h2 sheet__title">Поле ввода и флажок</h2>
      <div class="comp" style="width:358px">
        <label class="field">
          <span class="field__label">Телефон</span>
          <input class="field__input" type="tel" placeholder="+7 701 123 45 67">
        </label>
        <button type="button" class="check" role="checkbox" aria-checked="false">
          <span class="check__box">${icon("check", 14)}</span><span>Согласен с правилами курса</span>
        </button>
        <p class="text-caption comp__label">Подпись видна всегда, высота поля 48 px</p>
      </div>
    </section>
    <section data-layer="Компонент Пункт меню">
      <h2 class="text-h2 sheet__title">Пункт меню и фильтр</h2>
      <div class="comp">
        <div class="comp__box">
          <button type="button" class="menu-item is-active">${icon("grid")}<span>Курсы</span></button>
          <button type="button" class="menu-item">${icon("calendar")}<span>Расписание</span></button>
        </div>
        <div class="comp__row" style="width:358px">
          <button type="button" class="chip is-active">${icon("check", 18)}Все</button>
          <button type="button" class="chip">Веб</button>
        </div>
        <div class="comp__row">
          <button type="button" class="menu-link is-active">Курсы</button>
          <button type="button" class="menu-link">Расписание</button>
        </div>
        <p class="text-caption comp__label">Активный пункт: заливка или подчёркивание, не только цвет</p>
      </div>
    </section>
  </div>`;
}

window.SCREENS = {
  wirePhone,
  wireDesktop,
  mockPhone,
  mockSignup,
  mockSignupErrors: () => mockSignup("web", { prefix: "errors", errors: FORM_ERRORS }),
  mockSuccess,
  mockDesktop,
  styles: stylesSheet,
  components: componentsSheet,
  errors: FORM_ERRORS,
  icon,
  escapeHtml,
};
