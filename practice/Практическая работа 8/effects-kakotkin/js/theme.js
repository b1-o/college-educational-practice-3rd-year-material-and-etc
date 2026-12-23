const btn = document.getElementById("themeBtn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");          // включить или выключить тёмную тему
  const isDark = document.body.classList.contains("dark");
  btn.textContent = isDark ? "☀️ Светлая тема" : "🌙 Тёмная тема";
  btn.setAttribute("aria-pressed", String(isDark));
});
