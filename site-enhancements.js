(() => {
  if (window.__cloudpathEnhancementsLoaded) return;
  window.__cloudpathEnhancementsLoaded = true;

  // Legacy pages still carry their original inline CSS. Load the current
  // CloudPath design last so every section uses the same shell as Schedule.
  const ensureSharedStylesheet = (file) => {
    const current = [...document.querySelectorAll('link[rel="stylesheet"]')]
      .find((link) => {
        try { return new URL(link.href, location.href).pathname.endsWith(`/${file}`); }
        catch { return false; }
      });
    if (current) {
      current.href = `${file}?v=20261026-1`;
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${file}?v=20261026-1`;
    document.head.append(link);
  };
  ensureSharedStylesheet('dashboard.css');
  ensureSharedStylesheet('enhanced.css');

  // Keep the original CloudPath icon on every page.
  let favicon = document.querySelector('link[rel~="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.append(favicon);
  }
  favicon.type = 'image/svg+xml';
  favicon.href = 'cloudpath-icon.svg';

  const LANGS = ['ru', 'pl', 'en'];
  const langMeta = {
    ru: { label: 'Русский', switcher: 'Язык страницы', top: 'Наверх' },
    pl: { label: 'Polski', switcher: 'Język strony', top: 'Do góry' },
    en: { label: 'English', switcher: 'Page language', top: 'Back to top' }
  };

  const navLabels = {
    'index.html': ['⌂ Главная', '⌂ Start', '⌂ Home'],
    'schedule.html': ['🗓 Расписание', '🗓 Plan zajęć', '🗓 Schedule'],
    'lectures.html': ['📖 Конспекты', '📖 Notatki', '📖 Notes'],
    'tasks.html': ['✓ Задания', '✓ Zadania', '✓ Tasks'],
    'python-basics.html': ['🌱 Python с нуля', '🌱 Python od zera', '🌱 Python from scratch'],
    'asd-zero.html': ['🌱 ASD с нуля', '🌱 ASD od zera', '🌱 ASD from scratch'],
    'physics-zero.html': ['🌱 Физика с нуля', '🌱 Fizyka od zera', '🌱 Physics from scratch'],
    'deadlines.html': ['⏰ Сроки и зачёты', '⏰ Terminy i zaliczenia', '⏰ Deadlines & credits'],
    'student-guide.html': ['🎓 Справочник студента', '🎓 Poradnik studenta', '🎓 Student guide'],
    'subject-cards.html': ['📋 Карты предметов', '📋 Karty przedmiotów', '📋 Course cards'],
    'physics-cheatsheet.html': ['📄 Шпаргалка: физика', '📄 Ściąga: fizyka', '📄 Cheat sheet: physics'],
    'physics-plan-2026-11-25.html': ['📅 План: коллоквиум физика 25.11', '📅 Plan: kolokwium z fizyki 25.11', '📅 Plan: physics colloquium 25 Nov'],
    'analysis-2026-12-04.html': ['📐 Матанализ 04.12', '📐 Analiza 04.12', '📐 Analysis 4 Dec'],
    'algebra-2026-12-04.html': ['🧮 Алгебра 04.12', '🧮 Algebra 04.12', '🧮 Algebra 4 Dec'],
    'physics-2026-12-04.html': ['🪐 Физика 04.12', '🪐 Fizyka 04.12', '🪐 Physics 4 Dec'],
    'analysis-2026-12-11.html': ['📐 Матанализ 11.12', '📐 Analiza 11.12', '📐 Analysis 11 Dec'],
    'algebra-2026-12-11.html': ['🧮 Алгебра 11.12', '🧮 Algebra 11.12', '🧮 Algebra 11 Dec'],
    'asd-sciaga.html': ['📄 Шпаргалка: ASD', '📄 Ściąga: ASD', '📄 Cheat sheet: ASD'],
    'informatics-trainer.html': ['🎯 Тренажёр информатики', '🎯 Trener: informatyka', '🎯 Informatics trainer'],
    'asd-trainer.html': ['🎯 Тренажёр ASD', '🎯 Trener: ASD', '🎯 Algorithms trainer'],
    'physics-trainer.html': ['🎯 Тренажёр физики', '🎯 Trener: fizyka', '🎯 Physics trainer'],
    'math-trainer.html': ['🎯 Тренажёр математики', '🎯 Trener: matematyka', '🎯 Maths trainer'],
    'informatics-prep-2026-12-15.html': ['💻 Информатика 15.12 · Тьюринг', '💻 Informatyka 15.12 · Turing', '💻 CS 15 Dec · Turing'],
    'python-2026-12-07.html': ['🐍 Python 07.12', '🐍 Python 07.12', '🐍 Python 7 Dec'],
    'algorithms-2026-12-07.html': ['🌳 ASD 07.12 · Хаффман', '🌳 ASD 07.12 · Huffman', '🌳 ASD 7 Dec · Huffman'],
    'algorithms-2026-12-07-dp.html': ['🎒 ASD 07.12 · ДП', '🎒 ASD 07.12 · PD', '🎒 ASD 7 Dec · DP'],
    'physics-2026-11-20.html': ['⚙️ Физика 20.11', '⚙️ Fizyka 20.11', '⚙️ Physics 20 Nov'],
    'python-2026-11-20.html': ['🐍 Python 20.11 · ООП', '🐍 Python 20.11 · OOP', '🐍 Python 20.11 · OOP'],
    'stypendium.html': ['💰 Стипендия ректора', '💰 Stypendium rektora', '💰 Rector scholarship'],
    'colloquium-alg1.html': ['📝 Коллоквиум · алгебра', '📝 Kolokwium · algebra', '📝 Colloquium · algebra'],
    'colloquium.html': ['📝 Коллоквиум · матанализ', '📝 Kolokwium · analiza', '📝 Colloquium · analysis'],
    'practice.html': ['✍ Тренировочные задания', '✍ Ćwiczenia', '✍ Practice'],
    'glossary.html': ['Глоссарий (чайник)', 'Słowniczek (dla początkujących)', 'Glossary (beginner)'],
    'semesters.html': ['Семестры 1–7', 'Semestry 1–7', 'Semesters 1–7'],
    'specdeep.html': ['Спец. курсы подробно', 'Kursy specjalizacyjne szczegółowo', 'Specialization courses in detail'],
    'languages.html': ['Языки', 'Języki', 'Languages'],
    'syntax.html': ['Синтаксис языков', 'Składnia języków', 'Language syntax'],
    'courses.html': ['Бесплатные курсы', 'Darmowe kursy', 'Free courses'],
    'english.html': ['Английский', 'Angielski', 'English'],
    'ai.html': ['Работа с ИИ', 'Praca z AI', 'Working with AI'],
    'tools.html': ['Приложения', 'Aplikacje', 'Apps'],
    'setup.html': ['Установка с нуля', 'Instalacja od zera', 'Setup from scratch'],
    'certs.html': ['Сертификаты', 'Certyfikaty', 'Certificates'],
    'finance.html': ['Финансы / RKM', 'Finanse / RKM', 'Finance / RKM'],
    'housing.html': ['Жильё', 'Mieszkanie', 'Housing'],
    'parttime.html': ['Подработка', 'Praca dodatkowa', 'Part-time work'],
    'legal.html': ['Легализация пребывания', 'Legalizacja pobytu', 'Stay legalization'],
    'faq.html': ['FAQ — если что-то пошло не так', 'FAQ — gdy coś pójdzie nie tak', 'FAQ — if something goes wrong'],
    'resources.html': ['Ресурсы', 'Zasoby', 'Resources'],
    'university.html': ['ABC студента DSW Ideis', 'ABC studenta DSW Ideis', 'DSW Ideis student ABC']
  };

  const globalText = {
    'Перейти к содержанию': ['Перейти к содержанию', 'Przejdź do treści', 'Skip to content'],
    'Открыть →': ['Открыть →', 'Otwórz →', 'Open →'],
    'Новый конспект': ['Новый конспект', 'Nowa notatka', 'New note'],
    'Редактировать конспект': ['Редактировать конспект', 'Edytuj notatkę', 'Edit note'],
    'Название': ['Название', 'Tytuł', 'Title'],
    'Дата': ['Дата', 'Data', 'Date'],
    'Предмет': ['Предмет', 'Przedmiot', 'Subject'],
    'Теги': ['Теги', 'Tagi', 'Tags'],
    'Конспект': ['Конспект', 'Notatka', 'Note'],
    'Отмена': ['Отмена', 'Anuluj', 'Cancel'],
    'Сохранить': ['Сохранить', 'Zapisz', 'Save'],
    'Удалить': ['Удалить', 'Usuń', 'Delete'],
    'Конспект сохранён': ['Конспект сохранён', 'Notatka zapisana', 'Note saved'],
    'Конспект удалён': ['Конспект удалён', 'Notatka usunięta', 'Note deleted'],
    'Удалено': ['Удалено', 'Usunięto', 'Deleted'],
    'Добавь название': ['Добавь название', 'Dodaj tytuł', 'Add a title'],
    'Пока нет конспектов. Нажми «Новый конспект» и создай первую запись.': [
      'Пока нет конспектов. Нажми «Новый конспект» и создай первую запись.',
      'Nie ma jeszcze notatek. Kliknij „Nowa notatka”, aby utworzyć pierwszą.',
      'No notes yet. Click “New note” to create the first one.'
    ],
    'Ничего не найдено. Создай первый конспект или измени поиск.': [
      'Ничего не найдено. Создай первый конспект или измени поиск.',
      'Nic nie znaleziono. Utwórz notatkę albo zmień wyszukiwanie.',
      'Nothing found. Create a note or change the search.'
    ],
    'Python — полный конспект с нуля': ['Python — полный конспект с нуля', 'Python — pełne notatki od zera', 'Python — complete notes from scratch'],
    'Структуры данных — полный базовый конспект': ['Структуры данных — полный базовый конспект', 'Struktury danych — pełne podstawy', 'Data structures — complete basics'],
    'Векторы — с нуля: формулы и примеры': ['Векторы — с нуля: формулы и примеры', 'Wektory od zera — wzory i przykłady', 'Vectors from scratch — formulas and examples'],
    'От переменных и if до функций, коллекций, файлов, JSON и классов.': [
      'От переменных и if до функций, коллекций, файлов, JSON и классов.',
      'Od zmiennych i if po funkcje, kolekcje, pliki, JSON i klasy.',
      'From variables and if statements to functions, collections, files, JSON and classes.'
    ],
    'Как хранить данные и какую структуру выбирать под разные операции.': [
      'Как хранить данные и какую структуру выбирать под разные операции.',
      'Jak przechowywać dane i dobierać strukturę do różnych operacji.',
      'How to store data and choose a structure for different operations.'
    ],
    'Стрелка, координаты, длина, сложение, скалярное произведение и угол.': [
      'Стрелка, координаты, длина, сложение, скалярное произведение и угол.',
      'Strzałka, współrzędne, długość, dodawanie, iloczyn skalarny i kąt.',
      'Arrow, coordinates, length, addition, dot product and angle.'
    ],
    'Переменные': ['Переменные', 'Zmienne', 'Variables'],
    'Функции': ['Функции', 'Funkcje', 'Functions'],
    'Файлы': ['Файлы', 'Pliki', 'Files'],
    'Ошибки': ['Ошибки', 'Błędy', 'Errors'],
    'Координаты': ['Координаты', 'Współrzędne', 'Coordinates'],
    'Длина': ['Длина', 'Długość', 'Length'],
    'Сложение': ['Сложение', 'Dodawanie', 'Addition'],
    'Умножение': ['Умножение', 'Mnożenie', 'Multiplication'],
    'Скалярное произведение': ['Скалярное произведение', 'Iloczyn skalarny', 'Dot product'],
    'Угол': ['Угол', 'Kąt', 'Angle'],
    'Базис': ['Базис', 'Baza', 'Basis'],
    'Организация учёбы': ['Организация учёбы', 'Organizacja nauki', 'Study organization'],
    'CloudPath теперь работает как мой учебный блокнот. Здесь будут конспекты с лекций, формулы, код и материалы к экзаменам.': [
      'CloudPath теперь работает как мой учебный блокнот. Здесь будут конспекты с лекций, формулы, код и материалы к экзаменам.',
      'CloudPath działa teraz jako mój notatnik do nauki. Będą tu notatki z wykładów, wzory, kod i materiały do egzaminów.',
      'CloudPath now works as my study notebook. It will contain lecture notes, formulas, code and exam materials.'
    ],
    '03 окт. 2026 г.': ['03 окт. 2026 г.', '03 paź 2026', 'Oct 3, 2026'],
    '30 сент. 2026 г.': ['30 сент. 2026 г.', '30 wrz 2026', 'Sep 30, 2026']
  };

  const globalPlaceholders = {
    'Поиск по конспектам, предметам и тегам…': [
      'Поиск по конспектам, предметам и тегам…',
      'Szukaj w notatkach, przedmiotach i tagach…',
      'Search notes, subjects and tags…'
    ],
    'Например: Матрицы и определители': [
      'Например: Матрицы и определители',
      'Np. Macierze i wyznaczniki',
      'For example: Matrices and determinants'
    ],
    'экзамен, важное, повторить': [
      'экзамен, важное, повторить',
      'egzamin, ważne, powtórzyć',
      'exam, important, review'
    ],
    'Пиши сюда конспект: определения, формулы, код, ссылки, вопросы…': [
      'Пиши сюда конспект: определения, формулы, код, ссылки, вопросы…',
      'Wpisz notatkę: definicje, wzory, kod, linki, pytania…',
      'Write your note here: definitions, formulas, code, links, questions…'
    ]
  };

  const pageTitles = {
    '/': ['CloudPath — учебный кабинет', 'CloudPath — panel nauki', 'CloudPath — study dashboard'],
    '/index.html': ['CloudPath — учебный кабинет', 'CloudPath — panel nauki', 'CloudPath — study dashboard'],
    '/schedule.html': ['Расписание — CloudPath', 'Plan zajęć — CloudPath', 'Schedule — CloudPath']
  };

  const idx = lang => LANGS.indexOf(lang);
  const pick = (tr, lang) => tr[Math.max(0, idx(lang))] || tr[0];

  // Navigation markup is generated below; presentation belongs to enhanced.css.
  const canonicalNav = document.querySelector('.toc');
  if(canonicalNav){
    const rawPage = location.pathname.split('/').pop() || 'index.html';
    const currentPage = rawPage.includes('.') ? rawPage : rawPage + '.html';
    const navGroups = [
      [null, ['index.html']],
      [['Учёба','Nauka','Study'], ['schedule.html','lectures.html','tasks.html','practice.html','deadlines.html','student-guide.html','subject-cards.html']],
      [['С нуля','Od zera','From scratch'], ['python-basics.html','asd-zero.html','physics-zero.html']],
      [['Подготовка','Przygotowanie','Prep'], ['colloquium-alg1.html','colloquium.html','informatics-trainer.html','asd-trainer.html','physics-trainer.html','math-trainer.html','informatics-prep-2026-12-15.html','asd-sciaga.html','physics-cheatsheet.html','physics-plan-2026-11-25.html','physics-2026-11-20.html','python-2026-11-20.html']],
      [['Программирование и ИИ','Programowanie i AI','Coding & AI'], ['languages.html','syntax.html','courses.html','setup.html','tools.html','ai.html','glossary.html','english.html']],
      [['Университет и жизнь','Uczelnia i życie','University & life'], ['semesters.html','specdeep.html','university.html','stypendium.html','certs.html','finance.html','housing.html','parttime.html','legal.html','faq.html','resources.html']]
    ];
    const grouped = new Set(navGroups.flatMap(g => g[1]));
    const rest = Object.keys(navLabels).filter(h => !grouped.has(h));
    if (rest.length) navGroups.push([['Ещё','Więcej','More'], rest]);
    const linkHtml = href => {
      const labels = navLabels[href];
      if (!labels) return '';
      const active = href===currentPage?' class="active" aria-current="page"':'';
      return '<a href="'+href+'"'+active+' data-i18n-ru="'+labels[0]+'" data-i18n-pl="'+labels[1]+'" data-i18n-en="'+labels[2]+'">'+labels[0]+'</a>';
    };
    const navHtml = navGroups.map(([title, hrefs]) =>
      (title ? '<div class="nav-group" data-i18n-ru="'+title[0]+'" data-i18n-pl="'+title[1]+'" data-i18n-en="'+title[2]+'">'+title[0]+'</div>' : '') + hrefs.map(linkHtml).join('')
    ).join('');
    canonicalNav.innerHTML='<div class="brand">CloudPath</div>'+navHtml;
  }

  const nav = document.querySelector('.toc');
  if (nav) {
    nav.setAttribute('aria-label', 'Основная навигация');
    const current = nav.querySelector('a.active');
    if (current) current.setAttribute('aria-current', 'page');
  }

  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.rel = 'noopener noreferrer';
  });

  const style = document.createElement('style');
  style.textContent = `
    html,body,*{scrollbar-width:none!important;-ms-overflow-style:none!important}
    html::-webkit-scrollbar,body::-webkit-scrollbar,*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
    body>nav.toc{position:fixed!important;inset:0 auto 0 0!important;display:block!important;width:250px!important;height:100vh!important;padding:24px 16px!important;margin:0!important;overflow-x:hidden!important;overflow-y:auto!important;background:#0d1826!important;border:0!important;border-right:1px solid #223349!important;border-radius:0!important;z-index:50!important;box-sizing:border-box!important;white-space:normal!important}
    body>nav.toc .brand{display:block!important;width:auto!important;margin:0 10px 18px!important;padding:0!important;color:#4fd8c4!important;font:800 18px/1.5 "SFMono-Regular",Consolas,"Liberation Mono",monospace!important;letter-spacing:.08em!important;text-transform:none!important;background:none!important;border:0!important}
    body>nav.toc .brand::before,body>nav.toc .brand::after{content:none!important;display:none!important}
    body>nav.toc a{display:block!important;width:auto!important;margin:2px 0!important;padding:8px 10px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:#7e92a8!important;font:400 13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Inter,sans-serif!important;letter-spacing:normal!important;text-transform:none!important;text-decoration:none!important;box-shadow:none!important;white-space:normal!important}
    body>nav.toc .nav-group{display:block!important;margin:16px 10px 4px!important;padding:0!important;color:#4fd8c4!important;opacity:.75!important;font:700 10.5px/1.4 "SFMono-Regular",Consolas,monospace!important;letter-spacing:.14em!important;text-transform:uppercase!important}
    body>nav.toc a:hover,body>nav.toc a.active{color:#e7ecf2!important;background:#152536!important;border:0!important;text-decoration:none!important}
    body>nav.toc a.active{color:#4fd8c4!important}
    body>nav.toc~.main{margin-left:250px!important}
    #langSwitcher{position:fixed!important;top:14px!important;right:18px!important;bottom:auto!important;z-index:9999!important;display:flex!important;gap:5px!important;padding:5px!important;border:1px solid rgba(126,146,168,.34)!important;background:rgba(11,20,32,.96)!important;backdrop-filter:blur(10px);border-radius:10px!important;box-shadow:0 8px 28px rgba(0,0,0,.35)!important}
    #langSwitcher .lang-btn{border:1px solid #2d4258!important;background:#111d2c!important;color:#9fb0c2!important;padding:7px 10px!important;border-radius:7px!important;cursor:pointer!important;font:700 11px ui-monospace,SFMono-Regular,Consolas,monospace!important;box-shadow:none!important}
    #langSwitcher .lang-btn:hover{color:#e7ecf2!important;border-color:#4fd8c4!important}
    #langSwitcher .lang-btn[aria-pressed="true"]{background:#4fd8c4!important;color:#071a18!important;border-color:#4fd8c4!important}
    @media(max-width:850px){body>nav.toc{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;max-height:190px!important;padding:12px 14px!important;border-right:0!important;border-bottom:1px solid #223349!important}body>nav.toc .brand{margin-bottom:8px!important}body>nav.toc~.main{margin-left:0!important}#langSwitcher{top:10px!important;right:10px!important;bottom:auto!important}}
  `;
  document.head.append(style);

  let languageSwitcher = document.querySelector('#langSwitcher');
  if (!languageSwitcher) {
    languageSwitcher = document.createElement('div');
    languageSwitcher.id = 'langSwitcher';
    languageSwitcher.innerHTML = '<button class="lang-btn" data-lang="ru" type="button">RU</button><button class="lang-btn" data-lang="pl" type="button">PL</button><button class="lang-btn" data-lang="en" type="button">EN</button>';
    document.body.append(languageSwitcher);
  }

  const previousSetLang = typeof window.setLang === 'function' ? window.setLang.bind(window) : null;
  const originalText = new WeakMap();
  const originalPlaceholder = new WeakMap();
  let currentLang = 'ru';

  function translateDataAttributes(lang) {
    document.querySelectorAll('[data-i18n-ru]').forEach(element => {
      const key = `i18n${lang.charAt(0).toUpperCase()}${lang.slice(1)}`;
      const text = element.dataset[key] || element.dataset.i18nRu;
      const counter = element.querySelector('.cnt');
      if (counter) {
        const value = counter.textContent;
        element.textContent = text + ' ';
        const span = document.createElement('span');
        span.className = 'cnt';
        span.textContent = value;
        element.append(span);
      } else {
        element.textContent = text;
      }
    });
  }

  function translateNav(lang) {
    document.querySelectorAll('.toc a[href]').forEach(link => {
      let path;
      try { path = new URL(link.getAttribute('href'), location.href).pathname.split('/').pop() || 'index.html'; }
      catch (_) { return; }

      // Prefer the translation stored directly on the navigation link.
      // This keeps the sidebar reliable on dashboard/schedule pages even
      // when another script has already changed the link text.
      const dataKey = `i18n${lang.charAt(0).toUpperCase()}${lang.slice(1)}`;
      const direct = link.dataset[dataKey];
      const labels = navLabels[path];
      const translated = direct || (labels ? pick(labels, lang) : null);
      if (translated) link.textContent = translated;
    });
  }

  function shouldSkipTextNode(node) {
    const p = node.parentElement;
    if (!p) return true;
    if (['SCRIPT', 'STYLE', 'CODE', 'PRE'].includes(p.tagName)) return true;
    return !!p.closest('#langSwitcher');
  }

  function translateTextNode(node, lang) {
    if (shouldSkipTextNode(node) || !node.nodeValue.trim()) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const original = originalText.get(node);
    const key = original.trim();
    const tr = globalText[key];
    if (!tr) return;
    node.nodeValue = original.replace(key, pick(tr, lang));
  }

  function translateGlobalText(root, lang) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root, lang);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node, lang);

    const elements = root.matches?.('[placeholder]') ? [root] : [...root.querySelectorAll?.('[placeholder]') || []];
    elements.forEach(el => {
      if (!originalPlaceholder.has(el)) originalPlaceholder.set(el, el.getAttribute('placeholder') || '');
      const original = originalPlaceholder.get(el);
      const tr = globalPlaceholders[original];
      if (tr) el.setAttribute('placeholder', pick(tr, lang));
    });
  }

  function translateTitle(lang) {
    if (!document.documentElement.dataset.originalTitle) {
      document.documentElement.dataset.originalTitle = document.title;
    }
    const path = location.pathname || '/';
    if (pageTitles[path]) {
      document.title = pick(pageTitles[path], lang);
      return;
    }
    const original = document.documentElement.dataset.originalTitle;
    const dictionaries = {
      pl: typeof I18N_PL !== 'undefined' ? I18N_PL : {},
      en: typeof I18N_EN !== 'undefined' ? I18N_EN : {}
    };
    document.title = lang === 'ru' ? original : (dictionaries[lang]?.[original] || original);
  }

  function syncSwitcher(lang) {
    languageSwitcher.setAttribute('role', 'group');
    languageSwitcher.setAttribute('aria-label', langMeta[lang].switcher);
    languageSwitcher.querySelectorAll('.lang-btn').forEach(button => {
      button.setAttribute('aria-label', `${langMeta[lang].switcher}: ${langMeta[button.dataset.lang]?.label || button.textContent.trim()}`);
      button.setAttribute('aria-pressed', button.dataset.lang === lang ? 'true' : 'false');
    });
  }

  window.setLang = lang => {
    if (!LANGS.includes(lang)) lang = 'ru';
    currentLang = lang;
    if (previousSetLang) previousSetLang(lang);
    document.documentElement.lang = lang;
    translateDataAttributes(lang);
    translateNav(lang);
    translateGlobalText(document.body, lang);
    translateTitle(lang);
    syncSwitcher(lang);
    try { localStorage.setItem('cloudpath-language', lang); } catch (_) {}
    window.dispatchEvent(new CustomEvent('cloudpath:language', { detail: { lang } }));
  };

  languageSwitcher.querySelectorAll('.lang-btn').forEach(button => {
    button.removeAttribute('onclick');
    button.addEventListener('click', () => window.setLang(button.dataset.lang));
  });

  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(node => translateGlobalText(node, currentLang));
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  let savedLanguage = 'ru';
  try { savedLanguage = localStorage.getItem('cloudpath-language') || 'ru'; } catch (_) {}
  window.setLang(savedLanguage);

  const main = document.querySelector('.main');
  if (main) {
    main.id ||= 'main-content';
    main.tabIndex = -1;
  }

  // The language control is the only floating utility. A separate “back to
  // top” arrow made the pages noisier and duplicated normal browser scrolling.
  document.querySelectorAll('.back-to-top').forEach(button => button.remove());

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
  }

  if (location.pathname.endsWith('/physics-list-1.html') || location.pathname === '/physics-list-1.html') {
    const authored = document.createElement('script');
    authored.src = 'physics-authored.js?v=20261026-1';
    document.body.append(authored);
  }
})();

(function () { const s = document.createElement('script'); s.src = 'content-i18n.js?v=2'; document.body.append(s); })();
