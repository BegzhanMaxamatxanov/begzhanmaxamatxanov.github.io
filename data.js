/** Single source of CV content (RU/EN). Used by the site (browser) and the PDF builder (node). */
const CV = {
  links: {
    telegram: 'https://t.me/begzhan_maxamatxanov',
    linkedin: 'https://www.linkedin.com/in/begzhan-maxamatxanov-0287a4316',
    github: 'https://github.com/BegzhanMaxamatxanov',
  },
  ru: {
    name: 'Бегжан Махаматханов',
    role: 'C#/.NET-разработчик (Backend)',
    tagline: 'Backend на .NET для платежей, налоговых документов и интеграций с маркетплейсами. Запускаю то, что приносит деньги, и делаю так, чтобы оно не ломалось.',
    about: 'Комфортнее всего, когда отвечаю за сервис целиком: от идеи и модели данных до интеграций, тестов и стабильной работы в продакшене. Создал AutoInvoice и DriverOnboarding с нуля, основной разработчик платформы MultiDriver на 300+ парков. 4+ года в платёжной компании, банке и финансовых системах.',
    meta: 'Ташкент · переезд: Алматы, Астана, Бишкек · разрешение на работу: Казахстан, Кыргызстан, Россия, Таджикистан, Узбекистан',
    ui: { tImpact: 'итоги', tWork: 'опыт', tStack: 'стек', tContact: 'связь', work: 'опыт', about: 'о себе', stack: 'стек', viewPdf: 'смотреть PDF', openTab: 'открыть', download: 'скачать', impact: 'ключевые результаты', experience: 'опыт работы', skills: 'навыки', education: 'образование', languages: 'языки и сертификаты', elsewhere: 'контакты', inCity: 'в ташкенте', expandHint: 'нажмите на строку, чтобы раскрыть', present: 'настоящее время', cmdPlaceholder: 'Перейти к…', navigate: '↑↓ выбор', select: '↵ открыть', close: 'esc закрыть', theme: 'Сменить тему', copy: 'копировать', hint: 'нажмите {shortcut}' },
    impact: [
      ['14–21 → ~3 дня', 'Выдача ипотеки в банке: решение по заявке за <5 минут, клиентов больше чем на половину. Реализовал скоринг по заявленному доходу и весь decision pipeline.', 'АКБ Агробанк'],
      ['Снизил нагрузку на БД', 'Нашёл причину перегрузки базы на платформе с 300+ парков: таймер каждые 2 минуты обращался к БД по каждому парку, хотя задач почти не было. Перенёс состояние в кэш в памяти: парки без задач больше не нагружают базу.', 'MultiDriver'],
      ['~12% → ~2%', 'Налоговые расходы парков на выплаты водителям, за счёт автоматизации ЭСФ. Запустил с нуля направление ЭСФ: 188 парков, ~5,5 тыс. счетов-фактур и ~130 млрд сум выплат в месяц.', 'AutoInvoice'],
    ],
    experience: [
      { company: 'MULTICARD PAYMENT', place: 'Ташкент', role: 'C#/.NET-разработчик', period: 'Окт 2025 — настоящее время', domain: 'платёжные системы, финтех',
        tags: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'MS SQL Server', 'Blazor WASM', 'JWT', 'Serilog', 'FluentValidation', 'Telegram Bot API', 'xUnit', 'Moq', 'Docker', 'GitLab CI'],
        projects: [
          { name: 'MultiDriver', desc: 'multi-tenant SaaS для таксопарков (отдельная БД на партнёра), 300+ активных парков; основной разработчик', bullets: [
            ['Построил и запустил в продакшен интеграцию с Wildberries. До этого платформа работала только с Yandex.', 'Второй маркетплейс как канал для парков и водителей: существенно вырос доход компании'],
            ['Снял перегрузку БД: парки без задач больше не обращаются к базе.', 'Таймер каждые 2 минуты делал запросы по каждому парку впустую. Состояние ожидающих транзакций перенёс в in-memory кэш .NET: в БД идём только за парками с реальной работой'],
            ['Снизил блокировки со стороны Wildberries в момент резкого роста числа парков.', 'Общий rate-limit throttle (Retry-After, jitter), TTL-кеш и воркер обновления и проверки данных: раньше блокировки были постоянными и ни один запрос не проходил, теперь около одной в день, и платформа их переживает без последствий'],
            ['Нашёл и закрыл гонку при создании черновиков счетов в продакшене,', 'из-за которой падал список счетов (SQL 8623)'] ] },
          { name: 'AutoInvoice', desc: 'отправка юридически значимых счетов-фактур (ЭСФ) через Multibank EDI; создал сервис с нуля, в эксплуатации', bullets: [
            ['Запустил новое направление: парки и их бухгалтерии раньше этим не занимались.', 'Сегодня 188 парков, ~5,5 тыс. ЭСФ и ~130 млрд сум выплат в месяц; налоговые расходы парков на выплаты водителям снизились с ~12% до ~2% за счёт автоматизации'],
            ['Спроектировал отправку без дублей поверх API без idempotency key:', 'concurrency token, heartbeat, уникальные индексы, проверка права на выплату до отправки. Юридический документ не уходит дважды'],
            ['Закрыл отказные сценарии тестами (GitLab CI):', 'неизвестный ответ Multibank, остановка хоста посреди отправки, отклонённый документ, правки данных во время отправки'] ] },
          { name: 'DriverOnboarding', desc: 'регистрация водителей на Wildberries и Yandex; создал сервис, единственный автор; в активной разработке, в продакшен пока не запущен', bullets: [
            ['Интеграция с Wildberries без публичной документации:', 'по HAR-записям собственных действий в кабинете и клиентскому JavaScript воспроизвёл формат запросов и их шифрование, написал клиент для внутренних endpoint\'ов'],
            ['Автоматизация регистрации водителей и авто на Wildberries и Yandex:', 'клиент Yandex Fleet по официальной документации; оба клиента проверены на реальных парках'],
            ['Слепой повтор после неизвестного исхода заблокирован,', 'хотя у кабинета нет idempotency key: такая заявка не уходит повторно, пока оператор не проверит кабинет; один активный воркер (блокировка SQL Server)'],
            ['Целостность данных держит сама база,', 'не приложение: уникальные индексы на паспорт, телефон, ПИНФЛ и права; проверка в CI на реальном SQL Server. Тесты покрывают настоящий хост по HTTP, доступ к каждому маршруту админки и очередь отправки по паркам'] ] },
        ] },
      { company: 'АКБ Агробанк', place: 'Ташкент', role: 'C#/.NET-разработчик', period: 'Окт 2024 — Окт 2025', domain: 'банк, ипотечный андеррайтинг',
        tags: ['C#', '.NET Framework', 'Creatio CRM', 'PostgreSQL', 'Redis', 'REST API', 'Scrum'],
        bullets: [
          ['Сократил выдачу ипотеки с 14–21 дней до ~3, решение по заявке за <5 минут.', 'Decision pipeline на .NET и Creatio CRM: документы заполняются автоматически по данным ГНК, сотруднику банка остаётся распечатать; запись в АБС'],
          ['Открыл ипотеку клиентам без справок о доходе, поток клиентов вырос больше чем на половину.', 'Скоринг по заявленному доходу, залог — сама квартира; пенсионеры и военные, до 4 заёмщиков. Решение продакт-оунера, реализовал я'] ] },
      { company: 'Smart Solutions Personnel', place: 'Алматы', role: 'C#/.NET-разработчик', period: 'Сен 2022 — Сен 2024', domain: 'внутренние финансовые системы',
        tags: ['C#', 'ASP.NET Core MVC', 'MS SQL Server', 'Redis', 'JavaScript', 'xUnit'],
        bullets: [
          ['Сократил формирование финансовой отчётности с 4–6 часов до 15–20 минут:', 'переписал SQL-агрегацию данных из нескольких источников'],
          ['Автоматизировал сверку платежей и ввод банковских выписок:', 'reconciliation engine на банковских REST API, ETL-pipeline'] ] },
    ],
    skills: [
      ['Backend', 'C#, .NET (Framework, Core, 7–10), ASP.NET Core Web API, Entity Framework Core (EF Core), LINQ, async/await, многопоточность'],
      ['Базы данных', 'MS SQL Server (MSSQL), PostgreSQL, Redis, T-SQL, оптимизация запросов'],
      ['Архитектура', 'REST API, Clean Architecture, multi-tenant, идемпотентность'],
      ['Безопасность', 'JWT и refresh-токены с ротацией, HMAC-подписи, политики доступа'],
      ['Инструменты', 'xUnit, Moq, юнит-тесты, интеграционные тесты, Serilog (логирование), Git, GitLab CI/CD, Docker, Scrum'],
      ['Интеграции', 'Yandex.Fleet, Wildberries, Multibank EDI (ЭСФ / Soliq.uz), банковские REST API, Creatio CRM'],
    ],
    education: [['Chirchiq professional college, 2023', 'электроинженер (Electric Power Engineering), среднее специальное']],
    languages: [['Русский, узбекский', 'C2'], ['Казахский', 'родной'], ['Английский, кыргызский', 'B2']],
    certs: 'SberUniversity Agile Scrum, 2025 · Creatio Developer (advanced), 2025 · PDP Academy .NET Backend Development, 2023',
  },
  en: {
    name: 'Begzhan Maxamatxanov',
    role: 'C#/.NET Developer (Backend)',
    tagline: '.NET backend for payments, tax documents and marketplace integrations. I launch what brings money in and make sure it does not break.',
    about: 'I am most effective owning a service end to end: from the idea and data model to integrations, tests and stable production. Built AutoInvoice and DriverOnboarding from scratch; primary developer of the MultiDriver platform with 300+ parks. 4+ years in payments, banking and financial systems.',
    meta: 'Tashkent · open to relocation: Almaty, Astana, Bishkek · work permit: Kazakhstan, Kyrgyzstan, Russia, Tajikistan, Uzbekistan',
    ui: { tImpact: 'impact', tWork: 'work', tStack: 'stack', tContact: 'contact', work: 'work', about: 'about', stack: 'stack', viewPdf: 'view PDF', openTab: 'open', download: 'download', impact: 'selected impact', experience: 'work', skills: 'stack', education: 'education', languages: 'languages & certs', elsewhere: 'elsewhere', inCity: 'in tashkent', expandHint: 'click a row to expand', present: 'present', cmdPlaceholder: 'Jump to…', navigate: '↑↓ navigate', select: '↵ select', close: 'esc close', theme: 'Toggle theme', copy: 'copy', hint: 'press {shortcut}' },
    impact: [
      ['14–21 → ~3 days', 'Mortgage issuance at a bank: decision in <5 minutes, client flow up by more than half. Implemented the income-based scoring and the whole decision pipeline.', 'AKB Agrobank'],
      ['Reduced database load', 'Found the cause of database overload on a platform with 300+ parks: a timer queried the database for every park every 2 minutes, although there was almost never work. Moved the state into an in-memory cache, so parks without work no longer load the database.', 'MultiDriver'],
      ['~12% → ~2%', 'Parks’ tax cost of driver payouts, through e-invoicing automation. Launched e-invoicing from scratch: 188 parks, ~5.5 thousand e-invoices and ~130 billion UZS of payouts a month.', 'AutoInvoice'],
    ],
    experience: [
      { company: 'MULTICARD PAYMENT', place: 'Tashkent', role: 'C#/.NET Developer', period: 'Oct 2025 — Present', domain: 'payments, fintech',
        tags: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'MS SQL Server', 'Blazor WASM', 'JWT', 'Serilog', 'FluentValidation', 'Telegram Bot API', 'xUnit', 'Moq', 'Docker', 'GitLab CI'],
        projects: [
          { name: 'MultiDriver', desc: 'multi-tenant SaaS for taxi parks (database per partner), 300+ active parks; primary developer', bullets: [
            ['Built and launched the Wildberries integration in production. Before it, the platform worked only with Yandex.', 'A second marketplace as a channel for parks and drivers: the company’s revenue grew significantly'],
            ['Removed a database overload: parks without work no longer query the database.', 'A timer ran queries for every park every 2 minutes for nothing. I moved the waiting-transaction state into the .NET in-memory cache, so the database is queried only for parks with real work'],
            ['Reduced the Wildberries blocks as the number of parks grew sharply.', 'Shared rate-limit throttle (Retry-After, jitter), TTL cache and a worker that updates and checks data: from constant blocks with no request getting through to about one a day, which the platform absorbs without impact'],
            ['Found and fixed a production race when creating draft invoices', 'that crashed the invoice list (SQL error 8623)'] ] },
          { name: 'AutoInvoice', desc: 'legally significant e-invoices via Multibank EDI; built the service from scratch, in production', bullets: [
            ['Launched a new line of work: parks and their accountants had never done this before.', 'Today 188 parks, ~5.5 thousand e-invoices and ~130 billion UZS of payouts a month; parks’ tax cost of driver payouts down from ~12% to ~2% through automation'],
            ['Designed duplicate-free sending on top of an API with no idempotency key:', 'concurrency token, heartbeat, unique indexes, payout eligibility checked before sending. A legal document never goes out twice'],
            ['Covered the failure paths with tests (GitLab CI):', 'unknown Multibank outcome, host stop mid-send, rejected document, data edited during a send'] ] },
          { name: 'DriverOnboarding', desc: 'driver registration on Wildberries and Yandex; built the service, sole author; in active development, not yet in production', bullets: [
            ['Wildberries integration without public documentation:', 'from HAR captures of my own cabinet actions and the cabinet’s client JavaScript, reproduced the request format and its encryption and built a client for the internal endpoints'],
            ['Driver and vehicle registration on Wildberries and Yandex:', 'the Yandex Fleet client follows the official documentation; both clients tested on real parks'],
            ['Blind resend after an unknown outcome is blocked,', 'although the cabinet has no idempotency key: such an application is not resent until an operator checks the cabinet; one active worker via a SQL Server application lock'],
            ['Data integrity is enforced by the database,', 'not the application: unique indexes on passport, phone, PINFL and licence; checked in CI against a real SQL Server. Tests cover the real host over HTTP, access to every admin route and the per-park send queue'] ] },
        ] },
      { company: 'AKB Agrobank', place: 'Tashkent', role: 'C#/.NET Developer', period: 'Oct 2024 — Oct 2025', domain: 'bank, mortgage underwriting automation',
        tags: ['C#', '.NET Framework', 'Creatio CRM', 'PostgreSQL', 'Redis', 'REST API', 'Scrum'],
        bullets: [
          ['Cut mortgage issuance from 14–21 days to ~3, decision in <5 minutes.', 'Decision pipeline on .NET and Creatio CRM: documents auto-filled from State Tax Committee data, so the bank employee only prints them; posting to the core banking system (ABS)'],
          ['Opened mortgages to clients without income certificates; client flow up by more than half.', 'Scoring by declared income, the apartment itself is the collateral; pensioners and military, up to 4 borrowers. The product owner’s decision, implemented by me'] ] },
      { company: 'Smart Solutions Personnel', place: 'Almaty', role: 'C#/.NET Developer', period: 'Sep 2022 — Sep 2024', domain: 'internal financial systems',
        tags: ['C#', 'ASP.NET Core MVC', 'MS SQL Server', 'Redis', 'JavaScript', 'xUnit'],
        bullets: [
          ['Cut financial reporting from 4–6 hours to 15–20 minutes:', 'rewrote the SQL aggregation of data from several sources'],
          ['Automated payment reconciliation and bank statement entry:', 'reconciliation engine over bank REST APIs, ETL pipeline'] ] },
    ],
    skills: [
      ['Backend', 'C#, .NET (Framework, Core, 7–10), ASP.NET Core Web API, Entity Framework Core (EF Core), LINQ, async/await, multithreading'],
      ['Databases', 'MS SQL Server (MSSQL), PostgreSQL, Redis, T-SQL, query optimization'],
      ['Architecture', 'REST API, Clean Architecture, multi-tenant, idempotency'],
      ['Security', 'JWT and rotating refresh tokens, HMAC signatures, authorization policies'],
      ['Tooling', 'xUnit, Moq, unit tests, integration tests, Serilog (logging), Git, GitLab CI/CD, Docker, Scrum'],
      ['Integrations', 'Yandex.Fleet, Wildberries, Multibank EDI (e-invoices / Soliq.uz), bank REST APIs, Creatio CRM'],
    ],
    education: [['Chirchiq Professional College, 2023', 'Electric Power Engineering (Electrical Engineer), secondary vocational']],
    languages: [['Russian, Uzbek', 'C2'], ['Kazakh', 'native'], ['English, Kyrgyz', 'B2']],
    certs: 'SberUniversity Agile Scrum, 2025 · Creatio Developer (advanced), 2025 · PDP Academy .NET Backend Development, 2023',
  },
};
if (typeof module !== 'undefined') module.exports = CV;
