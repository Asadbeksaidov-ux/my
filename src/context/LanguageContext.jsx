import { createContext, useContext, useState } from 'react'

/* ── All translations ── */
export const TRANSLATIONS = {
  en: {
    /* Navbar */
    nav: {
      home:      'Home',
      about:     'About',
      services:  'Services',
      portfolio: 'Portfolio',
      contact:   'Contact',
      hire:      'Hire Me',
    },

    /* Hero */
    hero: {
      available:  'Available for Projects',
      greeting:   "Hi, I'm",
      typewriter: ['React Developer', 'API Integrator', 'SPA Architect', 'Clean Code Advocate'],
      desc:       'I craft <strong>high-performance React SPAs</strong>, wire up complex <strong>REST APIs & automation pipelines</strong>, and convert pixel-perfect Figma designs into production-ready code — from Khiva, Uzbekistan to the world.',
      viewProjects: 'View Projects',
      letsTalk:     "Let's Talk",
      stats: {
        years:    'Years Exp.',
        projects: 'Projects',
        code:     'Clean Code',
      },
    },

    /* About */
    about: {
      tag:   'About Me',
      title: 'Turning Ideas into',
      titleAccent: 'Elegant Digital',
      titleEnd:    'Experiences',
      bio1: 'I\'m <strong>Asadbek Saidov</strong>, a passionate Frontend Developer based in the ancient city of <strong>Khiva, Uzbekistan</strong> — where the Silk Road\'s legacy of craftsmanship inspires me to build with precision and pride.',
      bio2: 'With a strong foundation in <strong>HTML5, CSS3, ES6+ JavaScript, and React.js</strong>, I specialise in Single Page Applications, complex API integrations, and automating business processes. My code is clean, scalable, and always production-ready.',
      skills: ['React.js', 'JavaScript', 'CSS3 / SASS', 'REST APIs', 'HTML5', 'Vite / Webpack'],
      highlights: [
        { title: 'Clean Architecture',   desc: 'Component-driven, DRY, and maintainable codebases.' },
        { title: 'Full SPA Lifecycle',   desc: 'From design to deployment — state, routing, & APIs covered.' },
        { title: 'Pixel-Perfect UI',     desc: 'Figma → code with sub-pixel accuracy and micro-interactions.' },
        { title: 'Always Improving',     desc: 'Continuous learner — new tools, patterns & best practices.' },
      ],
    },

    /* Services */
    services: {
      tag:      'What I Do',
      title:    'Services That',
      titleAccent: 'Drive Results',
      subtitle: 'From full-stack React applications to automated business pipelines — I deliver solutions that perform, scale, and impress.',
      cta:      'Get a Quote',
      cards: [
        {
          title:     'React Web Applications',
          subtitle:  'SPAs & Dashboards',
          desc:      'Building blazing-fast, dynamic Single Page Applications with proper state management, custom hooks, React Router, and production-ready architecture — from MVPs to complex enterprise portals.',
          highlight: 'Best for product companies needing scalable web apps.',
          tags:      ['React.js', 'Redux', 'React Router', 'Vite', 'Hooks'],
        },
        {
          title:     'API & Process Automation',
          subtitle:  'Integrations & Workflows',
          desc:      'Integrating REST APIs, configuring webhooks, building custom SMS verification gateways (e.g., Mobizon.kz), CRM synchronization pipelines, and end-to-end business process automation.',
          highlight: 'Saves hours of manual work through smart automation.',
          tags:      ['REST API', 'Webhooks', 'Mobizon.kz', 'CRM', 'Automation'],
        },
        {
          title:     'Custom Web Coding',
          subtitle:  'Pixel-Perfect Implementation',
          desc:      'Converting Figma/Adobe XD designs into flawless, responsive code. High-performance layouts, custom lightweight WordPress theme development, and bespoke UI component libraries.',
          highlight: 'Your design, executed perfectly — zero compromise.',
          tags:      ['HTML5', 'CSS3', 'Figma→Code', 'WordPress', 'SASS'],
        },
        {
          title:     'Visual Layouts (Tilda)',
          subtitle:  'Fast Landing Pages',
          desc:      'Creating beautiful, high-converting landing pages on Tilda for clients with tight budgets or fast turnarounds. Professional results without the heavyweight development cost.',
          highlight: 'Go live in days, not months — premium quality guaranteed.',
          tags:      ['Tilda', 'Landing Page', 'UX Design', 'No-Code', 'Fast Delivery'],
        },
      ],
    },

    /* Portfolio */
    portfolio: {
      tag:      'Live Projects',
      title:    'Work That',
      titleAccent: 'Speaks Itself',
      subtitle: 'Real-world projects delivered with precision, passion, and pixel-perfect results.',
      viewSite: 'View Live Site',
      ctaText:  "Interested in working together? Let's build something extraordinary.",
      ctaBtn:   'Start a Project',
      projects: [
        {
          title:    'Meros Khiva Hotel',
          subtitle: 'Hotel Presentation & Reservation',
          desc:     'An elegant hotel presentation website for Meros Khiva — featuring a fully integrated reservation system, immersive gallery, multilingual support, and smooth booking flows that reflect the historic charm of Khiva.',
        },
        {
          title:    'Meros Travel',
          subtitle: 'Travel & Tour Booking Platform',
          desc:     "An interactive travel and tour booking platform showcasing Uzbekistan's breathtaking destinations. Built with performance-first architecture, dynamic route filtering, and a seamless booking experience.",
        },
        {
          title:    'Tixaya Roskosh',
          subtitle: 'Boutique Festival Landing Page',
          desc:     'An atmospheric website for the "Quiet Luxury" boutique festival in Sochi — featuring refined typography, smooth scroll animations, live music & wellness program showcase, and ticket registration.',
        },
        {
          title:    'Profir_space',
          subtitle: 'AI Short-Video Monetization Studio',
          desc:     'A sleek dark-mode web platform for an AI-powered short-video monetization studio — built with an architectural studio grid, interactive tool showcase, and conversion-focused UX.',
        },
      ],
    },

    /* Contact */
    contact: {
      tag:         'Get in Touch',
      title:       "Let's Build Something",
      titleAccent: 'Extraordinary',
      desc:        'Whether you have a full project brief or just a rough idea — I\'d love to hear from you. Fast response, transparent pricing, and zero BS.',
      telegramLabel:  'Telegram',
      locationLabel:  'Location',
      locationValue:  'Khiva, Uzbekistan 🏺',
      timeLabel:      'Local Time',
      available:      'Currently <strong>available</strong> for freelance projects',
      formTitle:      'Send a Message',
      formSub:        'I respond within 24 hours',
      nameLabel:      'Full Name',
      namePlaceholder:'John Smith',
      emailLabel:     'Email Address',
      emailPlaceholder:'you@company.com',
      projectLabel:   'Project Details',
      projectPlaceholder: 'Describe your project, timeline, budget, and any requirements...',
      send:        'Send Message',
      sending:     'Sending...',
      successTitle: 'Message Sent! 🎉',
      successDesc:  "Thanks for reaching out, {name}! I'll get back to you within 24 hours.",
      errorTitle:   'Something went wrong 😔',
      errorDesc:    'Your message could not be sent. Please reach out directly via Telegram.',
      errors: {
        nameRequired:    'Name is required',
        emailRequired:   'Email is required',
        emailInvalid:    'Invalid email address',
        projectRequired: 'Please describe your project',
        projectShort:    'Please provide more details (20+ chars)',
      },
    },

    /* Footer */
    footer: {
      tagline:   'React Frontend Developer · Khiva, Uzbekistan',
      taglineSub:'Building clean, fast, and elegant digital experiences.',
      navTitle:  'Navigation',
      contactTitle: 'Contact',
      openToWork:'Open to work',
      copyright: 'All rights reserved.',
      crafted:   'Crafted with ♥ in Khiva, Uzbekistan',
    },
  },

  /* ════════════════════════════════════
     RUSSIAN TRANSLATIONS
     ════════════════════════════════════ */
  ru: {
    nav: {
      home:      'Главная',
      about:     'Обо мне',
      services:  'Услуги',
      portfolio: 'Портфолио',
      contact:   'Контакт',
      hire:      'Нанять',
    },

    hero: {
      available:  'Открыт для проектов',
      greeting:   'Привет, я',
      typewriter: ['React Разработчик', 'API Интегратор', 'SPA Архитектор', 'Чистый Код'],
      desc:       'Я создаю <strong>высокопроизводительные React SPA</strong>, выстраиваю <strong>REST API и автоматизацию бизнес-процессов</strong>, и перевожу Figma-дизайны в готовый к продакшну код — из Хивы, Узбекистан — для всего мира.',
      viewProjects: 'Мои проекты',
      letsTalk:     'Написать',
      stats: {
        years:    'Лет опыта',
        projects: 'Проектов',
        code:     'Чистый код',
      },
    },

    about: {
      tag:         'Обо мне',
      title:       'Превращаю идеи в',
      titleAccent: 'Элегантный Цифровой',
      titleEnd:    'Опыт',
      bio1: 'Я — <strong>Асадбек Саидов</strong>, разработчик из древнего города <strong>Хива, Узбекистан</strong> — где наследие Великого шёлкового пути вдохновляет меня создавать с точностью и гордостью.',
      bio2: 'Имея прочную основу в <strong>HTML5, CSS3, ES6+ JavaScript и React.js</strong>, я специализируюсь на одностраничных приложениях, сложных API-интеграциях и автоматизации бизнес-процессов. Мой код чист, масштабируем и всегда готов к продакшну.',
      skills: ['React.js', 'JavaScript', 'CSS3 / SASS', 'REST APIs', 'HTML5', 'Vite / Webpack'],
      highlights: [
        { title: 'Чистая архитектура',  desc: 'Компонентный подход, DRY-принципы и поддерживаемый код.' },
        { title: 'Полный цикл SPA',     desc: 'От дизайна до деплоя — стейт, роутинг и API.' },
        { title: 'Пиксельный UI',       desc: 'Figma → код с точностью до пикселя и микроанимациями.' },
        { title: 'Постоянное развитие', desc: 'Непрерывное обучение — новые инструменты и лучшие практики.' },
      ],
    },

    services: {
      tag:         'Что я делаю',
      title:       'Услуги, которые',
      titleAccent: 'Приносят Результат',
      subtitle:    'От React-приложений до автоматизации бизнеса — я создаю решения, которые работают, масштабируются и впечатляют.',
      cta:         'Получить цену',
      cards: [
        {
          title:     'React-приложения',
          subtitle:  'SPA и дашборды',
          desc:      'Создаю быстрые динамичные одностраничные приложения с управлением состоянием, кастомными хуками, React Router и production-ready архитектурой — от MVP до корпоративных порталов.',
          highlight: 'Идеально для продуктовых компаний, которым нужны масштабируемые веб-приложения.',
          tags:      ['React.js', 'Redux', 'React Router', 'Vite', 'Hooks'],
        },
        {
          title:     'API и автоматизация',
          subtitle:  'Интеграции и процессы',
          desc:      'Интеграция REST API, настройка вебхуков, создание SMS-верификации (Mobizon.kz), синхронизация с CRM и автоматизация бизнес-процессов.',
          highlight: 'Экономит часы ручного труда с помощью умной автоматизации.',
          tags:      ['REST API', 'Webhooks', 'Mobizon.kz', 'CRM', 'Автоматизация'],
        },
        {
          title:     'Кастомная разработка',
          subtitle:  'Пиксельная точность',
          desc:      'Перевод Figma/Adobe XD в безупречный адаптивный код. Высокопроизводительные лейауты, лёгкие темы WordPress и библиотеки UI-компонентов.',
          highlight: 'Ваш дизайн, реализованный идеально — без компромиссов.',
          tags:      ['HTML5', 'CSS3', 'Figma→Code', 'WordPress', 'SASS'],
        },
        {
          title:     'Лендинги на Tilda',
          subtitle:  'Быстрые посадочные страницы',
          desc:      'Красивые, высококонверсионные лендинги на Tilda для клиентов с ограниченным бюджетом или сжатыми сроками. Профессиональный результат без больших затрат.',
          highlight: 'Запуск за дни, а не месяцы — премиум качество гарантировано.',
          tags:      ['Tilda', 'Лендинг', 'UX Дизайн', 'No-Code', 'Быстро'],
        },
      ],
    },

    portfolio: {
      tag:         'Живые проекты',
      title:       'Работы, которые',
      titleAccent: 'Говорят Сами',
      subtitle:    'Реальные проекты, выполненные с точностью, страстью и идеальным результатом.',
      viewSite:    'Открыть сайт',
      ctaText:     'Хотите сотрудничать? Давайте создадим что-то выдающееся.',
      ctaBtn:      'Начать проект',
      projects: [
        {
          title:    'Отель Meros Khiva',
          subtitle: 'Презентация отеля и бронирование',
          desc:     'Элегантный сайт-презентация для отеля Meros Khiva — с интегрированной системой бронирования, иммерсивной галереей, мультиязычной поддержкой и плавным процессом заказа.',
        },
        {
          title:    'Meros Travel',
          subtitle: 'Платформа туров и бронирования',
          desc:     'Интерактивная платформа туров по Узбекистану. Производительная архитектура, динамическая фильтрация маршрутов и удобный процесс бронирования.',
        },
        {
          title:    'Тихая Роскошь',
          subtitle: 'Сайт бутик-фестиваля в Сочи',
          desc:     'Атмосферный сайт для бутик-фестиваля «Тихая Роскошь» в Сочи — с утончённой типографикой, плавными анимациями, программой практик и живой музыки, а также удобной регистрацией.',
        },
        {
          title:    'Profir_space',
          subtitle: 'AI-студия для заработка на коротких видео',
          desc:     'Современная тёмная веб-платформа для нейросетевой студии по созданию и монетизации коротких видео — с технологичным интерфейсом, витриной инструментов и продуманным UX.',
        },
      ],
    },

    contact: {
      tag:         'Связаться',
      title:       'Давайте создадим',
      titleAccent: 'Нечто Выдающееся',
      desc:        'Есть готовое ТЗ или просто идея — пишите. Быстрый ответ, прозрачное ценообразование.',
      telegramLabel:  'Telegram',
      locationLabel:  'Местоположение',
      locationValue:  'Хива, Узбекистан 🏺',
      timeLabel:      'Местное время',
      available:      'Сейчас <strong>открыт</strong> для фриланс-проектов',
      formTitle:      'Отправить сообщение',
      formSub:        'Отвечаю в течение 24 часов',
      nameLabel:      'Полное имя',
      namePlaceholder:'Иван Иванов',
      emailLabel:     'Email адрес',
      emailPlaceholder:'you@company.com',
      projectLabel:   'Детали проекта',
      projectPlaceholder: 'Опишите проект, сроки, бюджет и требования...',
      send:        'Отправить',
      sending:     'Отправка...',
      successTitle: 'Сообщение отправлено! 🎉',
      successDesc:  'Спасибо, {name}! Отвечу в течение 24 часов.',
      errorTitle:   'Что-то пошло не так 😔',
      errorDesc:    'Сообщение не отправлено. Напишите напрямую в Telegram.',
      errors: {
        nameRequired:    'Введите имя',
        emailRequired:   'Введите email',
        emailInvalid:    'Некорректный email',
        projectRequired: 'Опишите ваш проект',
        projectShort:    'Пожалуйста, напишите подробнее (от 20 символов)',
      },
    },

    footer: {
      tagline:      'React Разработчик · Хива, Узбекистан',
      taglineSub:   'Создаю чистые, быстрые и элегантные цифровые решения.',
      navTitle:     'Навигация',
      contactTitle: 'Контакты',
      openToWork:   'Открыт для работы',
      copyright:    'Все права защищены.',
      crafted:      'Сделано с ♥ в Хиве, Узбекистан',
    },
  },
}

/* ── Context ── */
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = TRANSLATIONS[lang]
  const toggleLang = () => setLang((l) => (l === 'en' ? 'ru' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
