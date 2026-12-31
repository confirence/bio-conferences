# bio-conferences

Статическая версия оглавления **BIO Web of Conferences, том 274 (2026)** — конференция ICBAE 2026 (Киото, 10–12 октября 2026).

Статьи, которых нет в официальном оглавлении (или которые нужно добавить/поправить), добавляются одной записью в `data.js` — без правки HTML: карточка статьи появляется в оглавлении, а страница статьи открывается по `?doi=`.

## Структура

```
index.html                      — редирект на оглавление (article/bioconf/274/contents.html)
httrack-index.html              — старый локальный индекс HTTrack (не используется)
article/bioconf/274/
  contents.html                 — оглавление тома 274 (живая страница)
  template-contents.html        — шаблон карточки статьи для inject.js (копия <template> из contents.html)
  data.js                       — список добавляемых статей (правится руками)
  inject.js                     — вставляет статьи из data.js в contents.html
  article.html                  — страница статьи: article.html?doi=<doi>
  pdf/                          — PDF-файлы: bioconf_icbae2026_<doi>.pdf
www.bio-conferences.org/        — дамп HTTrack (ассеты сайта + оригинальное оглавление) + ассеты
                                страницы статьи (com_article.css, article.js, bookmarking и т.д.)
example.html                    — сохранённый body оригинальной страницы статьи (эталон разметки)
hts-cache/, hts-log.txt, ...    — служебные файлы HTTrack (не трогать)
```

`contents.html` и `article.html` подгружают стили/скрипты из `www.bio-conferences.org/...`, поэтому работают офлайн.

### Страница статьи `article.html`

Сверстана по оригинальной странице статьи сайта (эталон — `example.html`): шапка-таблица (Issue / Article Number / Number of page(s) / Section / DOI / Published online), заголовок, авторы с аффилиациями и `*` у corresponding, аннотация, копирайт и блок лицензии CC-BY, правый сайдбар (Table of Contents + Previous/Next, Article contents: Abstract / PDF / References, Services, Related Articles, Bookmarking, Reader's services).

Из `data.js` подставляются: `title`, `doi` (номер статьи, DOI `10.1051/bioconf/2026274<doi>`, PDF, ссылки), `authors`, `university`, `text`, `mail`, `date`, `pages`, `section`, `pdf`.

- «Previous article» / «Next article» и «Related Articles» строятся из соседних записей `data.js`.
- Метрики (внешний сервис EDP) не подключены — блока Metrics на странице нет.

## Как добавить статью

Откройте `article/bioconf/274/data.js` и добавьте запись с новым номером-ключом:

```js
var articlesData = {
    1: {
        title: `Название статьи`,
        doi: `0100198`,
        authors: [
            ['Иван Петров', 1, true],     // [имя, номер аффилиации, corresponding]
            ['Мария Сидорова', 2, false],
        ],
        university: [
            `Первый университет`,
            `Второй университет`,
        ],
        text: `Аннотация статьи...`,
        mail: 'author@example.com',        // необязательно
        date: '16 December 2026',          // необязательно, по умолчанию 16 December 2026
        pdf: 'bioconf_icbae2026_0100198',  // необязательно, если имя файла не равно doi
    },
};
```

После сохранения откройте `contents.html` — карточка появится в списке, а клик по названию откроет `article.html?doi=0100198`.

Что подставляется автоматически (плейсхолдер `01001` в шаблоне заменяется на `doi`):

| поле data.js | куда попадает |
|---|---|
| `title` | заголовок карточки и `article.html`, `document.title` |
| `doi` | номер страницы, DOI `10.1051/bioconf/2026274<doi>`, ссылка `article.html?doi=<doi>`, имя PDF |
| `authors` | список авторов (с надстрочными аффилиациями и `*` у corresponding) |
| `university` | список аффилиаций на странице статьи |
| `text` | аннотация на странице статьи |
| `mail` | `mailto:` на странице статьи |
| `date` | строка «Published online: …» в шапке |
| `pages` | «Number of page(s)» в шапке |
| `section` | «Section» в шапке |
| `pdf` | файл в `pdf/` (по умолчанию `bioconf_icbae2026_<doi>.pdf`) |

PDF кладите в `article/bioconf/274/pdf/` с именем `bioconf_icbae2026_<doi>.pdf`.

## Как это работает

1. В конце `contents.html` лежит `<template id="article-tpl">` — пустая карточка с плейсхолдером `01001`.
2. `data.js` объявляет `var articlesData = { ... }`.
3. `inject.js` для каждой записи берёт шаблон, заменяет `01001` на `doi`, заполняет название/авторов/дату/PDF и вставляет карточку в контейнер `.contaner-for-js-data` (это `<div id="articles-section-10.1051/bioconf/202627401001">` — секция «Environmental Microbiology…»).
   - Порядок: статья N из `data.js` встаёт после существующей статьи N этого контейнера, остальные дописываются в конец.
   - Хотите другой контейнер — перенесите класс `contaner-for-js-data` на нужный `<div id="articles-section-...">` в `contents.html`.
4. `article.html` читает `?doi=` из адреса, находит запись в `data.js` и заполняет страницу статьи. Если записи нет — показывает сообщение и ссылку назад.

## Локальный просмотр

```bash
python3 -m http.server 8000     # затем http://localhost:8000/
```

или в VS Code: расширение Live Server (порт 5501 уже прописан в `.vscode/settings.json`) — открывать `index.html` или `article/bioconf/274/contents.html`.

> Открывать `contents.html` двойным кликом (file://) тоже можно, но некоторые браузеры режут `fetch`/скрипты на `file://` — надёжнее через локальный сервер.

## Деплой

Подойдёт любой статический хостинг (Vercel / GitHub Pages) из корня репозитория: `index.html` сразу редиректит на оглавление.