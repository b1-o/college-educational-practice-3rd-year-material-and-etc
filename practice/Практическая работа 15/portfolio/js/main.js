// Меню для телефона, подсветка активного раздела и кнопка «Наверх».

const burger = document.querySelector(".burger");
const menu = document.querySelector("#menu");
const links = document.querySelectorAll(".menu__link");
const sections = document.querySelectorAll("main .section");
const up = document.querySelector(".up");

// ---------- Меню для телефона ----------

function setMenu(isOpen) {
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  menu.classList.toggle("menu--open", isOpen);
}

burger.addEventListener("click", () => {
  const isOpen = burger.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

links.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// ---------- Подсветка активного раздела и кнопка «Наверх» ----------

function highlight() {
  const isBottom = window.innerHeight + window.scrollY
    >= document.documentElement.scrollHeight - 2;
  let current = sections[0];

  sections.forEach((section, index) => {
    const isVisible = section.getBoundingClientRect().top <= 120;
    const isLast = index === sections.length - 1;
    if (isVisible || (isBottom && isLast)) {
      current = section;
    }
  });

  links.forEach((link) => {
    const isActive = link.hash === "#" + current.id;
    link.classList.toggle("menu__link--active", isActive);
  });

  up.classList.toggle("up--visible", window.scrollY > 400);
}

window.addEventListener("scroll", highlight);
highlight();

up.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
