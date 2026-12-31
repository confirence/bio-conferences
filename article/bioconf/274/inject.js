/*
 * inject.js — добавляет на страницу оглавления статьи из data.js.
 *
 * Берёт <template id="article-tpl"> в конце contents.html, подставляет в него
 * doi из data.js, заполняет название/авторов/PDF и вставляет готовую карточку
 * в контейнер .contaner-for-js-data.
 *
 * Порядок вставки: статья N из data.js встаёт сразу после существующей статьи N
 * этого контейнера; если статей в data.js больше, чем в контейнере, —
 * оставшиеся дописываются в конец. Хотите другой контейнер — перенесите
 * класс contaner-for-js-data на нужный <div id="articles-section-...">.
 */
(function () {
    var tpl = document.getElementById('article-tpl');
    var container = document.querySelector('.contaner-for-js-data');

    if (!tpl || !container || typeof articlesData === 'undefined') return;

    // Статьи, которые уже есть в HTML (до вставок)
    var existingArticles = Array.prototype.filter.call(container.children, function (node) {
        return node.tagName === 'ARTICLE';
    });

    function buildAuthorsHTML(doi, authors) {
        var parts = [];
        authors.forEach(function (author, i) {
            var name = author[0];
            var n = i + 1;
            var isLast = i === authors.length - 1;
            var isSecondToLast = i === authors.length - 2;
            var span = '<span class="author" data-url="/component/author/?dkey=10.1051/bioconf/2026274'
                + doi + '&n=' + n + '">' + name + '</span>';

            if (isLast) {
                parts.push(authors.length > 1 ? 'and ' + span : span);
            } else if (isSecondToLast) {
                parts.push(span); // без запятой перед "and"
            } else {
                parts.push(span + ',');
            }
        });
        return parts.join('\n    ');
    }

    // Сортируем ключи по числу, чтобы порядок вставки был предсказуемым
    var keys = Object.keys(articlesData).map(Number).sort(function (a, b) { return a - b; });

    keys.forEach(function (key) {
        var data = articlesData[key];
        if (!data || !data.doi) return;

        // Плейсхолдер 01001 в шаблоне заменяем на doi статьи
        var html = tpl.innerHTML.replace(/01001/g, data.doi);

        var tmp = document.createElement('div');
        tmp.innerHTML = html;
        var el = tmp.firstElementChild;
        if (!el) return;

        // Название и ссылка на страницу статьи
        var titleEl = el.querySelector('.article_title');
        if (titleEl) {
            titleEl.textContent = data.title || '';
            titleEl.href = 'article.html?doi=' + encodeURIComponent(data.doi);
        }

        // Авторы
        var authorsEl = el.querySelector('.article-authors');
        if (authorsEl && data.authors && data.authors.length) {
            authorsEl.innerHTML = buildAuthorsHTML(data.doi, data.authors);
        }

        // Дата публикации, если задана в data.js
        if (data.date) {
            var dateEl = el.querySelector('.article_date_pub');
            if (dateEl) dateEl.textContent = 'Published online: ' + data.date;
        }

        // PDF
        var pdfEl = el.querySelector('.article_doc a[title="PDF"]');
        if (pdfEl) {
            pdfEl.href = 'pdf/bioconf_icbae2026_' + (data.pdf || data.doi) + '.pdf';
        }

        // Вставка: data[1] после существующей статьи 1, data[2] после статьи 2, ...
        var insertAfter = existingArticles[key - 1];
        if (insertAfter) {
            insertAfter.after(el);
        } else {
            container.appendChild(el);
        }
    });
})();