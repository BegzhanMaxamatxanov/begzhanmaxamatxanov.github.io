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
    tagline: 'Строю надёжный backend для платежей и налоговых документов: защита от дублей, контроль лимитов и доступа. 4+ года в платёжной компании, банке и финансовых системах.',
    meta: 'Ташкент · переезд: Алматы, Астана, Бишкек · разрешение на работу: Казахстан, Кыргызстан, Россия, Таджикистан, Узбекистан',
    ui: { tImpact: 'итоги', tWork: 'опыт', tStack: 'стек', tContact: 'связь', work: 'опыт', about: 'о себе', stack: 'стек', downloadPdf: 'скачать pdf', impact: 'ключевые результаты', experience: 'опыт работы', skills: 'навыки', education: 'образование', languages: 'языки и сертификаты', elsewhere: 'контакты', inCity: 'в ташкенте', expandHint: 'нажмите на строку, чтобы раскрыть', present: 'настоящее время', cmdPlaceholder: 'Перейти к…', navigate: '↑↓ выбор', select: '↵ открыть', close: 'esc закрыть', theme: 'Сменить тему', copy: 'копировать', hint: 'нажмите ⌘K / Ctrl+K' },
    impact: [
      ['~3 дня вместо 14–21', 'Выдача ипотеки: решение по заявке за <5 минут, клиентов больше чем на половину. Реализовал решение продакт-оунера: скоринг по заявленному доходу, залог квартиры.', 'АКБ Агробанк'],
      ['300+ парков', 'Активных парков на одной multi-tenant платформе для таксопарков.', 'MultiDriver'],
      ['~12% → ~2%', 'Расходы парков на выплаты водителям: 188 парков, ~130 млрд сум выплат и ~5,5 тыс. счетов-фактур в месяц; отправка защищена от дублей.', 'AutoInvoice'],
    ],
    experience: [
      { company: 'MULTICARD PAYMENT', place: 'Ташкент', role: 'C#/.NET-разработчик', period: 'Окт 2025 — настоящее время', domain: 'платёжные системы, финтех',
        tags: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'MS SQL Server', 'Blazor WASM', 'JWT', 'Serilog', 'FluentValidation', 'Telegram Bot API', 'xUnit', 'Moq', 'Docker', 'GitLab CI'],
        projects: [
          { name: 'AutoInvoice', desc: 'отправка юридически значимых счетов-фактур (ЭСФ) через Multibank EDI; создал сервис, основной разработчик; в эксплуатации, ~5,5 тыс. ЭСФ в месяц', bullets: [
            ['Отправка счетов-фактур защищена от дублей,', 'хотя API без idempotency key: concurrency token, heartbeat, уникальные индексы; право водителя на выплату проверяется до отправки'],
            ['Сбои отправки проверены тестами:', 'неизвестный исход ответа Multibank удерживает счёт от повтора, остановка хоста посреди отправки, отклонённый документ, правки данных во время отправки; ~1560 тестов, GitLab CI'] ] },
          { name: 'MultiDriver', desc: 'multi-tenant SaaS для таксопарков (отдельная БД на партнёра), 300+ активных парков; платформа создана до меня, сейчас основной разработчик', bullets: [
            ['Устранил гонку при создании черновиков счетов,', 'из-за которой падал запрос списка (ошибка SQL 8623)'] ] },
          { name: 'MultiDriver: интеграция с Wildberries', desc: 'реализовал сам', bullets: [
            ['Блокировки со стороны Wildberries стали реже:', 'общий rate-limit throttle (Retry-After, jitter), TTL-кеш'] ] },
          { name: 'DriverOnboarding', desc: 'регистрация водителей на платформах Wildberries и Yandex; создал сервис, основной разработчик; в активной разработке, в продакшен пока не запущен; Wildberries и Yandex проверены на тестовых (fake) API', bullets: [
            ['Отправка в Wildberries защищена от двойной регистрации,', 'хотя у кабинета нет idempotency key: состояние «неизвестный исход» блокирует слепой повтор, один активный воркер (блокировка SQL Server)'],
            ['Дубли регистраций отклоняет сама база:', 'уникальные индексы на паспорт, телефон, ПИНФЛ и права; проверяются в GitLab CI на реальном SQL Server'],
            ['Тесты проверяют не только логику:', 'HTTP-тесты настоящего хоста, сборка DI всех хостов, защита каждого маршрута админки, один активный воркер, очередь отправки по паркам; ~3000 тестов'] ] },
        ] },
      { company: 'АКБ Агробанк', place: 'Ташкент', role: 'C#/.NET-разработчик', period: 'Окт 2024 — Окт 2025', domain: 'банк, ипотечный андеррайтинг',
        tags: ['C#', '.NET Framework', 'Creatio CRM', 'PostgreSQL', 'Redis', 'REST API', 'Scrum'],
        bullets: [
          ['Автоскоринг по заявленному доходу вместо справок:', 'реализовал решение продакт-оунера: обеспечение — залог самой квартиры; пенсионеры и военные, до 4 заёмщиков'],
          ['Срок выдачи ипотеки сократился с 14–21 дней до ~3:', 'decision pipeline на .NET и Creatio CRM, решение за <5 минут; документы (дифференцированный график, льготный период, QR-код, подпись) заполняются автоматически по данным ГНК, сотруднику банка остаётся распечатать; запись в АБС'] ] },
      { company: 'Smart Solutions Personnel', place: 'Алматы', role: 'C#/.NET-разработчик', period: 'Сен 2022 — Сен 2024', domain: 'внутренние финансовые системы',
        tags: ['C#', 'ASP.NET Core MVC', 'MS SQL Server', 'Redis', 'JavaScript', 'xUnit'],
        bullets: [
          ['Отчётность формируется за 15–20 минут вместо 4–6 часов:', 'переписана SQL-агрегация данных из нескольких источников'],
          ['Сверка платежей и ввод банковских выписок автоматизированы:', 'reconciliation engine на банковских REST API, ETL-pipeline'] ] },
    ],
    skills: [
      ['Backend', 'C#, .NET (Framework, Core, 7–10), ASP.NET Core, Entity Framework Core, LINQ, async/await, многопоточность'],
      ['Базы данных', 'MS SQL Server, PostgreSQL, Redis, T-SQL, оптимизация запросов'],
      ['Архитектура', 'REST API, Clean Architecture, multi-tenant, идемпотентность'],
      ['Безопасность', 'JWT и refresh-токены с ротацией, HMAC-подписи, политики доступа'],
      ['Инструменты', 'xUnit, Moq, Git, GitLab CI/CD, Docker, Scrum'],
      ['Интеграции', 'Yandex.Fleet, Wildberries, Multibank EDI (ЭСФ / Soliq.uz), банковские REST API, Creatio CRM'],
    ],
    education: [['Chirchiq professional college, 2023', 'электроинженер (Electric Power Engineering), среднее специальное']],
    languages: [['Русский, узбекский', 'C2'], ['Казахский', 'родной'], ['Английский, кыргызский', 'B2']],
    certs: 'SberUniversity Agile Scrum, 2025 · Creatio Developer (advanced), 2025 · HackerRank C# и SQL, 2024 · freeCodeCamp Foundational C# with Microsoft, 2024 · PDP Academy .NET Backend Development, 2023 · Anthropic Claude Academy (Claude Code, MCP), 2026',
  },
  en: {
    name: 'Begzhan Maxamatxanov',
    role: 'C#/.NET Developer (Backend)',
    tagline: 'I build reliable backends for payments and tax documents: protection from duplicates, limit and access control. 4+ years in payments, banking and financial systems.',
    meta: 'Tashkent · open to relocation: Almaty, Astana, Bishkek · work permit: Kazakhstan, Kyrgyzstan, Russia, Tajikistan, Uzbekistan',
    ui: { tImpact: 'impact', tWork: 'work', tStack: 'stack', tContact: 'contact', work: 'work', about: 'about', stack: 'stack', downloadPdf: 'download pdf', impact: 'selected impact', experience: 'work', skills: 'stack', education: 'education', languages: 'languages & certs', elsewhere: 'elsewhere', inCity: 'in tashkent', expandHint: 'click a row to expand', present: 'present', cmdPlaceholder: 'Jump to…', navigate: '↑↓ navigate', select: '↵ select', close: 'esc close', theme: 'Toggle theme', copy: 'copy', hint: 'press ⌘K / Ctrl+K' },
    impact: [
      ['~3 days instead of 14–21', 'Mortgage issuance: decision in <5 minutes, client flow up by more than half. Implemented the product owner’s decision: scoring by declared income, the apartment as collateral.', 'AKB Agrobank'],
      ['300+ parks', 'Active parks on one multi-tenant platform for taxi parks.', 'MultiDriver'],
      ['~12% → ~2%', 'Parks’ driver payout costs: 188 parks, ~130 billion UZS of payouts and ~5.5 thousand e-invoices a month; sending is protected from duplicates.', 'AutoInvoice'],
    ],
    experience: [
      { company: 'MULTICARD PAYMENT', place: 'Tashkent', role: 'C#/.NET Developer', period: 'Oct 2025 — Present', domain: 'payments, fintech',
        tags: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'MS SQL Server', 'Blazor WASM', 'JWT', 'Serilog', 'FluentValidation', 'Telegram Bot API', 'xUnit', 'Moq', 'Docker', 'GitLab CI'],
        projects: [
          { name: 'AutoInvoice', desc: 'legally significant e-invoices via Multibank EDI; created the service, primary developer; in production, ~5.5 thousand e-invoices a month', bullets: [
            ['Invoice sending is protected from duplicates although the API has no idempotency key:', 'concurrency token, heartbeat, unique indexes; payout eligibility checked before sending'],
            ['Sending failures are covered by tests:', 'unknown Multibank outcome holds the invoice back from a retry, host stop mid-send, rejected document, data edited during a send; ~1,560 tests, GitLab CI'] ] },
          { name: 'MultiDriver', desc: 'multi-tenant SaaS for taxi parks (database per partner), 300+ active parks; built before I joined, now the primary developer', bullets: [
            ['Fixed a race when creating draft invoices', 'that crashed the list request (SQL error 8623)'] ] },
          { name: 'MultiDriver: Wildberries integration', desc: 'implemented by me', bullets: [
            ['Fewer Wildberries blocks:', 'shared rate-limit throttle (Retry-After, jitter), TTL cache'] ] },
          { name: 'DriverOnboarding', desc: 'driver registration on Wildberries and Yandex; created the service, primary developer; in active development, not in production; Wildberries and Yandex tested against fake APIs', bullets: [
            ['Wildberries submission is protected from double registration although the cabinet has no idempotency key:', 'an “unknown outcome” state blocks blind retries; one active worker via a SQL Server application lock'],
            ['Duplicate registrations are refused by the database itself:', 'unique indexes on passport, phone, PINFL and licence; checked in GitLab CI against a real SQL Server'],
            ['Tests check more than logic:', 'HTTP tests of the real host, DI validation of every host, a section gate on every admin route, a single active worker, per-park send queue; ~3,000 tests'] ] },
        ] },
      { company: 'AKB Agrobank', place: 'Tashkent', role: 'C#/.NET Developer', period: 'Oct 2024 — Oct 2025', domain: 'bank, mortgage underwriting automation',
        tags: ['C#', '.NET Framework', 'Creatio CRM', 'PostgreSQL', 'Redis', 'REST API', 'Scrum'],
        bullets: [
          ['Automated scoring by declared income instead of income certificates:', 'implemented the product owner’s decision: the apartment itself is the collateral; pensioners and military, up to 4 borrowers'],
          ['Mortgage issuance time cut from 14–21 days to ~3:', 'decision pipeline on .NET and Creatio CRM, decision in <5 minutes; documents (differential schedule, grace period, QR code, signature) auto-filled from State Tax Committee data, so the bank employee only prints them; posting to the core banking system (ABS)'] ] },
      { company: 'Smart Solutions Personnel', place: 'Almaty', role: 'C#/.NET Developer', period: 'Sep 2022 — Sep 2024', domain: 'internal financial systems',
        tags: ['C#', 'ASP.NET Core MVC', 'MS SQL Server', 'Redis', 'JavaScript', 'xUnit'],
        bullets: [
          ['Financial reports from several sources in 15–20 minutes instead of 4–6 hours:', 'rewrote the SQL aggregation'],
          ['Automated payment reconciliation and bank statement entry:', 'reconciliation engine over bank REST APIs, ETL pipeline'] ] },
    ],
    skills: [
      ['Backend', 'C#, .NET (Framework, Core, 7–10), ASP.NET Core, Entity Framework Core, LINQ, async/await, multithreading'],
      ['Databases', 'MS SQL Server, PostgreSQL, Redis, T-SQL, query optimization'],
      ['Architecture', 'REST API, Clean Architecture, multi-tenant, idempotency'],
      ['Security', 'JWT and rotating refresh tokens, HMAC signatures, authorization policies'],
      ['Tooling', 'xUnit, Moq, Git, GitLab CI/CD, Docker, Scrum'],
      ['Integrations', 'Yandex.Fleet, Wildberries, Multibank EDI (e-invoices / Soliq.uz), bank REST APIs, Creatio CRM'],
    ],
    education: [['Chirchiq Professional College, 2023', 'Electric Power Engineering (Electrical Engineer), secondary vocational']],
    languages: [['Russian, Uzbek', 'C2'], ['Kazakh', 'native'], ['English, Kyrgyz', 'B2']],
    certs: 'SberUniversity Agile Scrum, 2025 · Creatio Developer (advanced), 2025 · HackerRank C# and SQL, 2024 · freeCodeCamp Foundational C# with Microsoft, 2024 · PDP Academy .NET Backend Development, 2023 · Anthropic Claude Academy (Claude Code, MCP), 2026',
  },
};
if (typeof module !== 'undefined') module.exports = CV;
