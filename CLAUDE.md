# cv-site — личный сайт-резюме (GitHub Pages)

- **Репозиторий:** https://github.com/BegzhanMaxamatxanov/begzhanmaxamatxanov.github.io
- **Сайт:** https://begzhanmaxamatxanov.github.io/
- **Локально:** `~/RiderProjects/cv-site`
- **Исходные тексты резюме:** `~/RiderProjects/Interview/resume/` (`cv-ru-draft.md`, `cv-en-draft.md`, правила в `cv-rules.md`). Interview-репозиторий приватный, его не публиковать.

## Структура

| Файл | Назначение |
|---|---|
| `data.js` | **Единственный источник контента** (RU/EN): имя, результаты, опыт, навыки, ссылки. Используется и сайтом, и сборкой PDF |
| `index.html`, `styles.css`, `app.js` | Сайт: hero, карточки, таймлайн, палитра ⌘K, темы, RU/EN. Без сборки и зависимостей |
| `build-pdf.js` | Генерирует `pdf/*.pdf` из `data.js` через headless Chrome |
| `pdf/` | Готовые PDF (коммитятся, сайт отдаёт их как есть) |
| `.nojekyll` | Отключает Jekyll на GitHub Pages |

## Дизайны и откат

- **Текущий (sidebar):** боковая панель слева, тёмный фон, бирюзовый акцент, анимации (имя, печать роли, счётчики, scrollspy, подсветка строк).
- **Предыдущий (bento/градиент):** git-тег `design-v1-bento`. Вернуться: `git checkout design-v1-bento -- index.html styles.css app.js && git commit -m "Revert to bento design"`. Просмотр без изменений: `git show design-v1-bento:index.html`.
- `data.js` общий для обоих дизайнов, но у v1 нет поля `about`-секции в разметке и ключей `tImpact…` не нужны; при откате проверять, что все `data-i` ключи есть.

## Рабочий процесс

```bash
open index.html              # локальный предпросмотр (?lang=en для английского)
node build-pdf.js            # пересобрать PDF после правки data.js (нужен Google Chrome в /Applications)
git add -A && git commit -m "..." && git push   # публикация
```

Pages собирается 1–2 минуты после пуша. Статус: `gh api repos/BegzhanMaxamatxanov/begzhanmaxamatxanov.github.io/pages/builds/latest --jq .status`.

Автор: `gh` установлен и авторизован (аккаунт BegzhanMaxamatxanov).

## Правила

1. **Контент правится только в `data.js`**, потом `node build-pdf.js`. Не править HTML и PDF руками.
2. **Ничего не выдумывать:** новые цифры, технологии, роли и сроки добавлять нельзя. Источник фактов: `Interview/resume/` (черновики и аудиты v2). Запреты по формулировкам: `cv-rules.md`.
3. **Телефон и email не публиковать** (боты скрапят). Контакты: только Telegram, LinkedIn, GitHub.
4. **Английская фамилия: Maxamatxanov** (не Makhamatkhanov). Русская: Махаматханов.
5. Проект платформы для таксопарков называется **MultiDriver** (не Taxi Fleet Platform).
6. **Перед публикацией показывать результат пользователю** и ждать явного «публикуй». Пуш в `main` сразу обновляет публичный сайт.
7. Файлы PDF называются `Begzhan_Maxamatxanov_CV_{RU,EN}.pdf`; при переименовании обновить `index.html`, `app.js`, `build-pdf.js`.

## Ограничения и подводные камни

- Адрес `*.github.io` определяется именем аккаунта/организации. Другое имя (например `maxamatxanov.github.io`) требует переименования аккаунта, организации с таким именем или своего домена (файл `CNAME` + DNS).
- Шрифты Onest и IBM Plex Mono грузятся с Google Fonts; без сети будет системный шрифт.
- Для проверки PDF глазами нужен `pdftoppm` (`brew install poppler`).
- Дизайн вдохновлён https://cv.shermatov.uz/ (идея), код и тексты свои.
