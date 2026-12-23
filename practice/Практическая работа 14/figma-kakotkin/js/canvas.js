/* Холст: подставляет фреймы из screens.js в артборды страницы. */

document.querySelectorAll("[data-frame]").forEach((board) => {
  const name = board.dataset.frame;
  const label = board.dataset.label || "";
  const html = window.SCREENS[name]();
  board.innerHTML =
    `<div class="artboard__label">${label}</div>` +
    `<div class="artboard__frame">${html}</div>`;
});
