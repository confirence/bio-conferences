/*
 * data.js — статьи, которые добавляются на страницу оглавления.
 *
 * Как это работает:
 *   1. Добавляете сюда новую запись с уникальным номером-ключом (1, 2, 3, ...).
 *   2. Открываете contents.html — карточка статьи появляется в списке
 *      (inject.js вставляет её между уже существующими статьями).
 *   3. Клик по названию открывает article.html?doi=<doi> — там из этой же
 *      записи подставляются название, авторы, аннотация, PDF и e-mail.
 *
 * Поля записи:
 *   title      — название статьи (обязательно)
 *   doi        — номер статьи, которым заменяется плейсхолдер 01001 в шаблоне
 *                (например 0100198 -> DOI 10.1051/bioconf/20262740100198,
 *                 PDF pdf/bioconf_icbae2026_0100198.pdf)
 *   authors    — массив [имя, номер аффилиации, флаг corresponding (true/false)]
 *   university — массив аффилиаций (нумеруются по порядку)
 *   text       — аннотация
 *   mail       — e-mail для связи (необязательно)
 *   date       — дата публикации в виде строки, напр. '16 December 2026' (необязательно)
 *   pages      — число страниц для шапки статьи, напр. '10' (необязательно)
 *   section    — название секции для шапки статьи (необязательно)
 *   pdf        — имя файла в папке pdf/ без расширения, если оно не равно doi (необязательно)
 */

var articlesData = {
    // Пример — скопируйте блок, поменяйте ключ и данные:
    //
    // 1: {
    //     title: `Название статьи`,
    //     doi: `0100198`,
    //     authors: [
    //         ['Имя Фамилия', 1, true],
    //         ['Имя Фамилия', 2, false],
    //     ],
    //     university: [
    //         `Организация 1`,
    //         `Организация 2`,
    //     ],
    //     text: `Аннотация статьи...`,
    //     mail: 'author@example.com',
    // },
     1: {
        title: `Personalized medicine and biomedical technologies as a factor in increasing the effectiveness of prevention and treatment of chronic diseases`,
        doi: `010012`,
        authors: [
            ['Abdirashid Mirzakhmedov', 1, true],
            ['Khurshid Mirzakhmedov', 2, false],
            ['Igor Totrov', 3, false],
        ],
        university: [
            `Namangan Institute of Engineering and Technology, Kasansay Street, 7, Namangan, 160115, Republic of Uzbekistan`,
            `Namangan State University, 161, Boburshokh Street, Namangan, 160107, Republic of Uzbekistan`,
            `North Ossetian State Medical Academy`,
        ],
        text: `Chronic non-communicable diseases, including cardiovascular diseases, diabetes mellitus, oncological diseases, and chronic respiratory diseases, account for over 70% of global mortality and represent a significant burden on healthcare systems worldwide. Traditional approaches to prevention and treatment, based on average protocols,demonstrate limited effectiveness due to substantial interindividual variability in disease pathogenesis, drug metabolism, and treatment response. In this context, personalized medicine, leveraging advances in biomedical technologies, offers a paradigm shift toward tailored healthcare strategies, making it essential to analyze the role of these approaches in increasing the effectiveness of prevention and treatment of chronic diseases and to evaluate their clinical and economic outcomes. A comprehensive analysis of scientific literature and clinical data was conducted, focusing on genomic and proteomic technologies, biomarker discovery, pharmacogenomics, artificial intelligence applications, and digital health monitoring systems, with evaluation of the impact of personalized approaches on diagnostic accuracy, treatment efficacy, adverse drug reaction prevention, and healthcare cost optimization across major chronic disease categories.`,
        mail: '',
    },
    
};
