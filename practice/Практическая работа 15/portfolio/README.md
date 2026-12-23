# Портфолио Матвея Какоткина

Учебный сайт-портфолио: обо мне, навыки, проекты и контакты.
Сделан на HTML, CSS и JavaScript без сторонних библиотек.

## Структура проекта

```
portfolio/
├── index.html        — главная страница
├── css/
│   └── style.css     — стили сайта
├── js/
│   └── main.js       — меню для телефона и кнопка «Наверх»
├── images/           — снимки проектов и значок сайта
├── README.md         — этот файл
└── .gitignore        — файлы, которые не попадают в репозиторий
```

## Как открыть

Двойной щелчок по `index.html` — сайт откроется в браузере.
В VS Code можно использовать расширение Live Server: правый щелчок
по `index.html` → «Open with Live Server».

## Публикация на GitHub Pages

1. Создать на GitHub публичный репозиторий `portfolio` без файла README.
2. В папке проекта выполнить команды:

   ```
   git remote add origin https://github.com/<ваш-логин>/portfolio.git
   git push -u origin main
   ```

3. Открыть Settings → Pages, выбрать Source: Deploy from a branch,
   ветку `main`, папку `/ (root)` и нажать Save.
4. Через минуту сайт будет доступен по адресу
   `https://<ваш-логин>.github.io/portfolio/`.

Перед публикацией замените в `index.html` учебные заглушки: адрес почты
`kakotkin@example.com` и ссылку `github.com/your-login`.

## Автор

Какоткин Матвей, Инновационный технический колледж города Алматы, 3 курс.
