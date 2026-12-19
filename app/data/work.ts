export type DiffLine = readonly [sign: '+' | '-' | ' ', text: string]

export interface Shot {
  src: string
  alt: string
  device: 'desktop' | 'phone'
  caption?: string
}

export interface CaseStudy {
  slug: string
  title: string
  client: string
  year: string
  role: string
  deck: string // one line for the list
  stack: string[]
  link?: { label: string; href: string }
  shots?: Shot[] // screenshots shown on the case-study page; files live in public/work/<slug>/
  diff: { header: string; lines: DiffLine[] }
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]
  featured: boolean
}

export const work: CaseStudy[] = [
  {
    slug: 'brails',
    title: 'Rebuilding a payments platform while it ran',
    client: 'Brails',
    year: '2026',
    role: 'Full-stack software engineer, contract',
    deck: 'Two Angular portals rebuilt in React 19 and a stablecoin service rewritten from NestJS to Go, on a live cross-border payments product.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'TanStack Query', 'Go', 'GoFiber', 'Uber FX', 'Bun ORM', 'PostgreSQL', 'Redis'],
    shots: [
      { src: '/work/brails/old-client-home.webp', device: 'desktop', alt: 'The old Angular customer dashboard: four balance cards and a recent transactions table', caption: 'Before: the Angular customer app (sample data)' },
      { src: '/work/brails/new-client-home.webp', device: 'desktop', alt: 'The new React customer dashboard: total balance, inflow and outflow chart, wallets, quick actions and a send-money panel', caption: 'After: the React 19 rebuild, Compass (sample data)' },
      { src: '/work/brails/old-client-transactions.webp', device: 'desktop', alt: 'The old Angular transactions page: a plain table of deposits and payouts', caption: 'Before: transactions in the Angular app' },
      { src: '/work/brails/new-client-transactions.webp', device: 'desktop', alt: 'The new transactions page: sent, received and swapped totals above a filterable, exportable history table', caption: 'After: transactions with daily totals, filters, columns and export' },
      { src: '/work/brails/old-admin-dashboard.webp', device: 'desktop', alt: 'The old Angular admin dashboard: total balances per currency and provider balances', caption: 'Before: the Angular admin dashboard' },
      { src: '/work/brails/new-admin-dashboard.webp', device: 'desktop', alt: 'The React admin dashboard: platform balances per currency, provider float with a low-balance warning, and per-company balances', caption: 'After: the React admin keeps the layout ops knew, adds USDT and USDC totals and flags low provider float in red (sample data)' },
      { src: '/work/brails/new-admin-transactions.webp', device: 'desktop', alt: 'The React admin transactions list across all companies, with company, amount, fees, type, channel and status', caption: 'Admin: every company\'s transactions in one list' },
      { src: '/work/brails/new-client-phone.webp', device: 'phone', alt: 'The new customer dashboard on a phone, with a bottom tab bar', caption: 'Compass works on a phone, with an app-style tab bar' },
      { src: '/work/brails/new-client-install-phone.webp', device: 'phone', alt: 'A sheet inviting the user to add Brails to their home screen, with two install steps', caption: 'It installs to the home screen as an app' },
    ],
    diff: {
      header: 'customer app, admin dashboard, stablecoin service',
      lines: [
        ['-', 'Angular 16 customer app'],
        ['+', 'React 19, six weeks, feature parity'],
        ['-', 'Angular 14 admin dashboard, 18 modules'],
        ['+', 'React 19, five weeks'],
        ['-', 'NestJS stablecoin service'],
        ['+', 'Go (Fiber) with the complete send and receive flow'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Brails gives African businesses cross-border payments, multi-currency wallets and virtual cards through an API. When I joined, the platform was mid-migration: the original TypeScript and NestJS services were being rewritten in Go, and the Angular customer portal was due to be rebuilt in React. Customers were sending money through all of it the whole time.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'Three migrations in six months, each on a product with paying users and a compliance team watching.',
        ],
        bullets: [
          'The customer-facing application, from Angular 16 to React 19 in six weeks with feature parity: authentication, KYC and compliance, wallets, transactions, virtual cards and accounts, beneficiaries, bulk payments, stablecoin, developer keys and webhooks.',
          'The internal operations dashboard, 18 modules for the ops, compliance and finance teams, from Angular 14 to React in five weeks.',
          'The stablecoin payment service, from NestJS to Go, delivering the complete send and receive flow from deposit-address generation through provider callbacks, plus its React integration.',
          'USD virtual-account creation, and the KYC and compliance onboarding defects that were blocking customers.',
          'Production incident investigation across fiat and stablecoin rails, traced from the UI through the Go services to provider webhooks.',
        ],
      },
      {
        heading: 'How',
        paragraphs: [
          'The React rewrite started with a baseline other engineers could inherit: TypeScript, Vite, Tailwind v4 with shadcn and Radix, TanStack Query for server state, React Hook Form with Zod for forms, code-split routes, and lint, format and commit hooks wired in on day one. The Go side sat inside a platform built on GoFiber, Uber FX for dependency injection, Bun ORM, PostgreSQL and Redis, with goose migrations.',
          'Sequencing mattered more than any single component. Work was ordered so each new Go endpoint shipped alongside the screen that consumed it, and the legacy calls were shimmed through a rewrite layer rather than cut over all at once.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'Both applications reached parity and replaced their Angular predecessors in eleven weeks combined. The stablecoin flow moved onto the Go service. I also wrote the stablecoin API documentation and the end-to-end sequence diagrams, client to API to payments service to custody provider, that the frontend and integration partners worked from.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'crochet',
    title: 'Two shops online, from the logo to the checkout',
    client: 'CrochetKids NG and Crochet Shop NG',
    year: '2026',
    role: 'Brand and full-stack engineer',
    deck: 'Brand, two websites, an owner dashboard and a design-your-own customiser with WhatsApp, email and Paystack checkout for two handmade-crochet brands, on Cloudflare Workers.',
    stack: ['Cloudflare Workers', 'Workers KV', 'D1', 'HTMLRewriter', 'JavaScript', 'SVG', 'Paystack', 'Resend', 'Zoho Mail', 'Python', 'ImageMagick', 'ffmpeg', 'Headless Chrome'],
    link: { label: 'crochetkids.ng', href: 'https://crochetkids.ng' },
    shots: [
      { src: '/work/crochet/kids-desktop.webp', device: 'desktop', alt: 'The crochetkids.ng home page on a desktop, with crochet cardigans, hats and booties', caption: 'crochetkids.ng: the home page' },
      { src: '/work/crochet/kids-design-desktop.webp', device: 'desktop', alt: 'The design-your-own section: a drawn name blanket, item choices, yarns and a live price', caption: 'Design your own: the drawing, options and price update as you choose' },
      { src: '/work/crochet/shop-desktop.webp', device: 'desktop', alt: 'The crochetshop.ng home page in wine and gold, with crocheted tops on mannequins', caption: 'crochetshop.ng: the adult brand on the same platform' },
      { src: '/work/crochet/kids-phone.webp', device: 'phone', alt: 'crochetkids.ng on a phone, with the app-style bottom bar', caption: 'Phone first, with an app-style tab bar' },
      { src: '/work/crochet/kids-design-phone.webp', device: 'phone', alt: 'The customiser on a phone, with the drawing and price pinned at the top', caption: 'The preview stays pinned while you choose' },
      { src: '/work/crochet/shop-phone.webp', device: 'phone', alt: 'crochetshop.ng on a phone', caption: 'Crochet Shop NG on a phone' },
    ],
    diff: {
      header: 'how the shops sold',
      lines: [
        ['-', 'photos on a phone, home location hidden in every file'],
        ['-', 'orders and prices negotiated one chat at a time'],
        ['+', 'crochetkids.ng and crochetshop.ng, an owner dashboard, Google profiles'],
        ['+', 'customers design their own piece and send the order in one tap'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'A Nigerian handmade-crochet business with two brands: one for babies and kids, one for adults, with customers across Nigeria and in Ghana, the UK and the US. Everything is made to order and was sold by sending photos on WhatsApp. I built the whole online side: brand, websites, ordering, email, search and the tooling behind them.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [],
        bullets: [
          'Two phone-first websites on Cloudflare Workers, moved from Vercel, deployed on every push. The gallery is rendered at the edge from KV with HTMLRewriter, so the owner’s edits go live without a deploy, under a strict Content Security Policy.',
          'An owner dashboard shared by both brands: passwordless login with 8-digit email codes tied to the requesting browser, HMAC-signed sessions with idle and absolute expiry, rate limits counted from a D1 security log, alert emails, version history, and photos re-drawn in the browser to strip GPS and EXIF before upload.',
          'A design-your-own customiser: pick the item, yarn, colours and size, and a procedurally drawn SVG garment changes as you tap, with yarn textures, sizes drawn to scale and live prices. Name blankets rotate example names balanced across Nigerian ethnic groups and religions, with letter limits and per-letter pricing by blanket size.',
          'Checkout that works before the business could take card payments: orders go to the owner on WhatsApp or by email, then Paystack switches on with one secret, with HMAC-SHA512 webhook verification, private order links and unpaid orders that expire after 30 days.',
          'The brand: a generator for the woven-yarn logo mark, full brand kits, a design system and a banner maker, plus a pipeline that sorted 927 photos and videos and watermarked 880 of them with the location data removed.',
        ],
      },
      {
        heading: 'How',
        paragraphs: [
          'No frameworks on the front: plain JavaScript and SVG keep the pages small for phones on mobile data. Every price is recalculated on the server, and I tested the checkout against tampered baskets, impossible sizes, injected names and forged webhooks before it went live. New features went onto a branch and were tested on a local Worker first. The customiser code was then made brand-neutral, so both sites run identical files, and the adult shop gained quoted shipping for customers abroad.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'Both shops are live with their own brands, Google Business Profiles, email on their domains, terms, refund and privacy pages, and a checkout that turns a design into an order. The same pieces are now the starting kit for LaunchBox, a studio I am setting up to do this for other small businesses.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'papershift',
    title: 'Absence and shift planning for 10,000 people a day',
    client: 'Papershift GmbH',
    year: '2021 to 2024',
    role: 'Frontend engineer, freelance',
    deck: 'A component library, a TypeScript migration and two product modules built end to end on a German workforce-management platform.',
    stack: ['Vue 2.6', 'TypeScript', 'Composition API', 'Vuex', 'Vue I18n', 'Buefy', 'Tailwind', 'Mobiscroll', 'Jest', 'Storybook', 'Chromatic', 'Sentry', 'Rails API'],
    link: { label: 'papershift.com', href: 'https://www.papershift.com/en' },
    shots: [
      { src: '/work/papershift/absence-add-form.webp', device: 'desktop', alt: 'Add Absence modal with an employee picked through search, absence type Training, a quick-range list (Today, Tomorrow, Until Friday, Next Week) next to a month date picker with 21 to 27 December selected, and an auto-calculated 5 days and 40 hours.', caption: 'Creating an absence: employee search, date-range presets and automatic day and hour calculation.' },
      { src: '/work/papershift/absence-overlap-dialog.webp', device: 'desktop', alt: 'Overlap of absences dialog comparing the new Training absence (21 to 27 Dec) with the employee\'s existing unconfirmed vacation (14 to 24 Dec), with a warning that they overlap.', caption: 'Overlap detection: the form checks the API for clashes before saving and shows them side by side.' },
    ],
    diff: {
      header: 'a Vue 2.6 product with 10,000+ daily active users',
      lines: [
        ['-', 'untyped modules, ad-hoc UI'],
        ['+', 'TypeScript, 78% coverage, 15% faster'],
        ['+', 'shared component library, 12% fewer regression bugs'],
        ['+', 'legacy modules refactored, 22% fewer crash reports'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Papershift is a cloud HR platform used for legally compliant time tracking, shift rostering, absence management and payroll preparation across hospitality, retail, healthcare and manufacturing. The frontend was a Vue 2.6 application backed by a Rails API, with a Mobiscroll scheduler at its centre. I worked on it as a freelance frontend engineer for four years, remote from Lagos, embedded with the team in Karlsruhe.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: ['Two kinds of work: the foundations, and the product modules that sat on them.'],
        bullets: [
          'A library of reusable Vue components, which cut regression bugs by 12% and sped up feature delivery, measured in the fortnightly retrospectives.',
          'The TypeScript migration, bringing the Composition API into the Vue 2.6 codebase and reaching 78% code coverage with a 15% performance improvement.',
          'The absence-management module: the calendar timeline integration, overlap detection and notification, date-range filters, attachment validation, employee search, timezone-correct absence creation and the mobile layouts.',
          'The shift-plan module from an empty directory: module types, store, routes and components, then area sections, shift cards, shift templates and staffing-state colouring on the scheduler.',
          'Automated testing in the workflow with Jest, Storybook and Chromatic, plus Hotjar, numbered web releases and a Jira board cleanup.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'Crash reports fell 22% after the legacy refactor. The absence and shift-plan modules shipped to production and are part of the product today. Papershift’s managing director issued an employment certificate describing the work as designing scalable, maintainable user-facing applications, crafting modular and reusable components, and introducing automated testing into the development workflow.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'vue-mastery',
    title: 'Keeping the Vue ecosystem’s classroom running',
    client: 'Vue Mastery',
    year: '2021 to present',
    role: 'Full-stack engineer, contract',
    deck: 'Cloud Functions, storage hardening, content migrations and campaign launches for the platform that teaches Vue.js.',
    stack: ['Nuxt 2', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Cloud Storage', 'Flamelink CMS', 'Chargebee', 'MailerLite', 'Algolia', 'CircleCI', 'Sentry', 'GTM'],
    link: { label: 'vuemastery.com', href: 'https://www.vuemastery.com' },
    shots: [
      { src: '/work/vue-mastery/home-desktop.webp', device: 'desktop', alt: 'Vue Mastery homepage with an illustrated space-themed hero, a Black Friday 70% off banner across the top, and a row of featured Vue 3 course cards', caption: 'The public Vue Mastery homepage, a Nuxt 2 app backed by Firebase and Flamelink, with this year\'s Black Friday banner running sitewide.' },
      { src: '/work/vue-mastery/pricing-desktop.webp', device: 'desktop', alt: 'Vue Mastery pricing page showing Monthly $25, Annual $15 per month with two discounts applied, and Free plans, with a Personal/Team toggle', caption: 'Pricing page with stacked campaign discounts on the annual plan; subscriptions run through Chargebee.' },
      { src: '/work/vue-mastery/black-friday-desktop.webp', device: 'desktop', alt: 'Vue Mastery Black Friday landing page reading \'Get 70% off a year of Vue Mastery\' with a \'Get the deal - Save $210\' button', caption: 'The Black Friday landing page, one of the yearly Black Friday, Holiday and Free Weekend campaigns shipped since 2021.' },
      { src: '/work/vue-mastery/learning-path-beginner-desktop.webp', device: 'desktop', alt: 'Vue Mastery Learning Paths page with Beginner, Intermediate and Advanced tabs, a Vue 3/Vue 2 toggle, and the first course on the path', caption: 'Learning paths guide students from beginner to advanced courses, with Vue 3 and Vue 2 tracks.' },
      { src: '/work/vue-mastery/course-desktop.webp', device: 'desktop', alt: 'Vue 3 Deep Dive with Evan You course page with a video player and a lesson list where later lessons show lock icons', caption: 'A course page: the first lesson is free and the rest are locked behind a subscription.' },
      { src: '/work/vue-mastery/pricing-phone.webp', device: 'phone', alt: 'Vue Mastery pricing page on a phone showing the Annual plan at $15 per month, billed $180 yearly, with two discounts applied', caption: 'The pricing page on mobile, with the discounted annual plan first.' },
    ],
    diff: {
      header: 'storage, downloads and deployments',
      lines: [
        ['-', 'storage bucket readable and writable by anyone'],
        ['+', 'authenticated, read-only, CORS scoped to production, staging and local'],
        ['-', 'lesson videos served only from Vimeo'],
        ['+', '207 lessons in Cloud Storage behind subscription-gated signed URLs'],
        ['-', '4,724 profile images uploaded at any size'],
        ['+', 'optimised in place, 2 MB limit on new uploads'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Vue Mastery is the video-course platform run by Vue.js core team members and instructors. It is a Nuxt 2 application on Firebase, with Flamelink as the CMS and Chargebee for subscriptions, maintained by a very small team. I joined in September 2021 as the engineer for the platform and its campaigns, full-time through the end of that year and on a part-time retainer since.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: ['The first month was infrastructure; after that, whatever the platform needed.'],
        bullets: [
          'A signed-URL download service as a Firebase Cloud Function, gated by subscription state and allowing free-tagged courses through, with the IAM roles and CORS scoped to exactly what it needed.',
          'Storage hardening: the bucket went from public read and write to authenticated read-only.',
          'The migration of 207 lesson videos from Vimeo into Cloud Storage, with Flamelink schema changes to track upload state, and a production run that optimised 4,724 user profile images.',
          'An IP-to-location function so visitors in countries where Vimeo is blocked see a banner explaining why a video will not play.',
          'The Chargebee cancel-subscription function, GA4 and Google Ads conversion tracking through Google Tag Manager, MailerLite reconciliation cron jobs, and GDPR compliance.',
          'Every Black Friday, Holiday and Free Weekend campaign since 2021: landing pages, banners, coupon flows, countdowns and pricing changes, reviewed on staging with the founders and shipped on the day.',
          'CircleCI deployments for staging and production, including recovering from a maxed-out deployment limit and a service-key incident.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'Downloads, storage and billing stopped generating support tickets. The retainer has run for five years. Along the way I had pull requests merged into the Vue.js docs, Pinia and Vue Router repositories, mostly for Vue Mastery banners and links.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'spendive',
    title: 'Three products onto one modern Nuxt stack',
    client: 'Spendive',
    year: '2025',
    role: 'Full-stack engineer, contract',
    deck: 'The customer app, vendor portal and admin dashboard of a spend-management SaaS modernised onto TypeScript, Vue 3 and Nuxt 4.',
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Nuxt UI', 'Reka UI', 'Tailwind v4', 'Pinia', 'Pinia Colada', 'TanStack Table', 'Vue Flow', 'TipTap', 'Paystack', 'Laravel Echo', 'Playwright', 'Vitest', 'Contentful', 'Vercel', 'Go'],
    link: { label: 'spendive.com', href: 'https://www.spendive.com' },
    shots: [
      { src: '/work/spendive/site-home-desktop.webp', device: 'desktop', alt: 'Spendive marketing site home page with the headline \'Every spend. Every decision. One platform.\' on a dark animated background', caption: 'The public marketing site, built on Nuxt 3 and Contentful' },
      { src: '/work/spendive/site-home-phone.webp', device: 'phone', alt: 'Spendive marketing site home page on a phone, with the headline and \'Book a demo\' and \'Explore the platform\' buttons', caption: 'The marketing site home page on a phone' },
      { src: '/work/spendive/app-dashboard-desktop.webp', device: 'desktop', alt: 'Spendive customer app dashboard showing total payouts, pending orders, outstanding total and order count, a monthly spending bar chart and an expenses donut chart', caption: 'Customer app: company spend overview (sample data)' },
      { src: '/work/spendive/app-approval-workflow-desktop.webp', device: 'desktop', alt: 'Approval workflow setup screen listing four approval steps beside a Vue Flow diagram of the same steps, from line manager review to CFO approval', caption: 'Customer app: a multi-step approval workflow drawn with Vue Flow (sample data)' },
      { src: '/work/spendive/app-vendors-desktop.webp', device: 'desktop', alt: 'Vendors list in the customer app with counts of onboarded and verified vendors and a table of suppliers with category, location and verification status', caption: 'Customer app: the vendor directory (sample data)' },
      { src: '/work/spendive/vendor-dashboard-desktop.webp', device: 'desktop', alt: 'Spendive vendor portal dashboard showing available balance, pending orders, an earnings line chart, an order delivery status donut and latest orders', caption: 'Vendor portal: the supplier\'s dashboard (sample data)' },
      { src: '/work/spendive/vendor-orders-desktop.webp', device: 'desktop', alt: 'Vendor portal orders page with order counts and a table of purchase orders from customers, with line items, amounts and status badges', caption: 'Vendor portal: incoming purchase orders (sample data)' },
      { src: '/work/spendive/vendor-dashboard-phone.webp', device: 'phone', alt: 'Vendor portal dashboard on a phone with stacked stat cards for balance, pending orders, outstanding total and order count', caption: 'Vendor portal dashboard on a phone (sample data)' },
    ],
    diff: {
      header: 'customer app, vendor portal, admin dashboard, marketing site',
      lines: [
        ['-', 'three separately ageing Vue applications'],
        ['+', 'TypeScript, Vue 3 and Nuxt 4, shared conventions across all three'],
        ['-', 'marketing site invisible to search'],
        ['+', 'sitemap, robots and schema.org structured data'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Spendive is a spend and procurement platform built for businesses in Nigeria: expenses, procurement and approvals, budgets, vendor onboarding, corporate cards and accounting integrations. It has three applications with three audiences, plus a public marketing site on Contentful.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: ['I led the modernisation of all three applications and kept releases stable while it landed.'],
        bullets: [
          'The customer application: onboarding, expenses, procurement, invoicing, wallet, requests, approvals, vendors, marketplace, insights and settings, with approval workflows drawn as diagrams using Vue Flow and Dagre.',
          'The vendor portal, the supplier side of the procurement flow: catalogues, RFQs, orders, invoices, messages and wallet.',
          'The admin dashboard on shadcn-nuxt and Reka UI with TanStack Vue Table and VeeValidate with Zod.',
          'Realtime updates over Laravel Echo, rich text with TipTap, inline Paystack payments, and Playwright and Vitest coverage.',
          'SEO on the public site with the Nuxt SEO suite, and backend features and fixes in Go where the frontends needed them.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: [
          'Deployments set up for four applications with releases kept stable throughout the engagement, and improved search visibility for the public site.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'ehcc',
    title: 'A reporting platform for a church network, from zero',
    client: 'EHCC',
    year: '2025',
    role: 'Sole engineer, frontend and backend',
    deck: 'Locations, directorates and departments file periodic reports up a hierarchy. This replaced the spreadsheets with templates, workflows and analytics.',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Pinia Colada', 'Reka UI', 'Tailwind', 'TipTap', 'ApexCharts', 'NestJS 11', 'TypeORM', 'PostgreSQL', 'Redis', 'AWS S3', 'AWS Lambda'],
    link: { label: 'Live app', href: 'https://main.d39df4f843f0jh.amplifyapp.com/login' },
    shots: [
      { src: '/work/ehcc/02-dashboard-desktop.webp', device: 'desktop', alt: 'Dashboard with report counts (248 reports, 196 approved, 37 pending, 15 queried), directorates and members, above a table of recent directorate reports with status badges and commenter avatars', caption: 'Admin dashboard: report status at a glance, with the latest directorate reports and their review threads.' },
      { src: '/work/ehcc/03-analytics-desktop.webp', device: 'desktop', alt: 'Analytics page with department tabs, an attendance pie chart broken down by men, women, youth, teenagers, children and first timers, and a stats grid', caption: 'Department analytics: attendance breakdowns per directorate, filterable by period and branch.' },
      { src: '/work/ehcc/04-report-review-desktop.webp', device: 'desktop', alt: 'Report review screen with section navigation, Approve Report and Query Report buttons, document details and a comment thread between a director and a head of department', caption: 'Report workflow: reviewers step through each section, comment, then approve or query the report.' },
      { src: '/work/ehcc/05-template-builder-desktop.webp', device: 'desktop', alt: 'Directorate report template editor with a section list, Add Section button, a rich-text field and a configurable attendance table', caption: 'Dynamic template builder: sections, rich-text fields and tables the organisation defines itself.' },
      { src: '/work/ehcc/07-members-desktop.webp', device: 'desktop', alt: 'Members table with search, filter, export and add-member actions, listing names, EA numbers, phones, departments, addresses and status', caption: 'Members directory with search, filters and Excel export.' },
      { src: '/work/ehcc/08-analytics-phone.webp', device: 'phone', alt: 'Analytics page on a phone showing the attendance pie chart and legend with a hamburger menu', caption: 'Analytics on mobile: the sidebar collapses to a menu and charts stack.' },
    ],
    diff: {
      header: 'how reports move through the organisation',
      lines: [
        ['-', 'reports compiled by hand at every level of the hierarchy'],
        ['+', 'templated reports filed once, aggregated by directorate and location'],
        ['+', 'role-based access down to the department'],
        ['+', 'analytics dashboards and Excel export for the people who still want a spreadsheet'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'The Evangelical Holiness Church of Christ is a church body whose locations, directorates and departments file periodic reports upward. I designed and built both halves of the platform that digitises it.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [],
        bullets: [
          'The API on NestJS 11 with TypeORM and PostgreSQL: locations, directorates, departments, members and users; template-driven directorate and department reports; document uploads to S3 and Cloudinary; analytics; JWT authentication with role-based permissions; Excel and CSV import and export; email. Deployable as an AWS Lambda.',
          'The application on Vue 3 with Vite and TypeScript: dashboard, members, reports, report templates, configuration, user management, analytics and settings, with TanStack tables, TipTap editing, ApexCharts dashboards and an embedded AI chat panel.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['In production, with granular role-based administration and dynamic report templates the organisation maintains itself.'],
      },
    ],
    featured: true,
  },
  {
    slug: 'security-hub',
    title: 'A security hub that reads the whole request path',
    client: 'Independent, for financial services',
    year: '2026',
    role: 'Engineer, detection engine and dashboard',
    deck: 'A Go service that ingests logs from the edge to the host, runs MITRE ATT&CK-mapped detection rules and streams alerts to a triage dashboard.',
    stack: ['Go', 'GoFiber', 'pgx', 'PostgreSQL', 'goose', 'zerolog', 'Server-Sent Events', 'React 19', 'Vite', 'Tailwind v4', 'TanStack Query', 'Recharts'],
    link: { label: 'github.com/i5dr0id/sentinel-api', href: 'https://github.com/i5dr0id/sentinel-api' },
    shots: [
      { src: '/work/security-hub/01-hub-overview.webp', device: 'desktop', alt: 'Sentinel Security Hub dashboard in dark mode showing KPI cards for alerts, active threats, critical, unassigned, blocked requests and MTTR, a priority-threat card for a Sequential Port Scan mapped to MITRE T1046 with ASN and geo enrichment, and a live triage queue.', caption: 'Security Hub: live posture at a glance, with the highest-priority detection enriched with ASN and geo and a triage queue that updates in real time.' },
      { src: '/work/security-hub/03-alerts-queue.webp', device: 'desktop', alt: 'Alerts table listing detections with MITRE technique badges, severity, enriched source IP with country flag, asset, request and block counts, and OPEN or ASSIGNED status.', caption: 'Alert triage queue: repeat hits merge into one alert, with active alerts first, then severity, and filters by status, severity, asset and free text.' },
      { src: '/work/security-hub/04-investigate-sqli.webp', device: 'desktop', alt: 'Investigation view of a critical SQLi Pattern alert in progress, showing request counts, window, confidence, analyst actions, a request log of injection payloads, source intelligence for the IP and extracted indicators of compromise.', caption: 'Investigate: one SQLi case with source intelligence, extracted indicators, the raw request log and one-click analyst actions.' },
      { src: '/work/security-hub/05-respond-containment.webp', device: 'desktop', alt: 'Respond screen with response-control options for block source IP, rate limit and WAF rule, a deploy form, and a containment lifecycle table of four active controls with expiry times and revoke buttons.', caption: 'Respond: deploy IP blocks, rate limits and WAF rules that the live pipeline enforces before detection. Each control is time-boxed and can be revoked.' },
      { src: '/work/security-hub/06-respond-runbooks.webp', device: 'desktop', alt: 'Runbook cards for directory scanning, port scanning, brute force, SQL injection and web shell, each tagged with a MITRE technique and kill-chain phase, beside a one-click response panel with Block IP and Ack buttons.', caption: 'MITRE-mapped runbooks for each detection rule, next to one-click Block IP and Ack actions for the open queue.' },
    ],
    diff: {
      header: 'where the security signal lived',
      lines: [
        ['-', 'Cloudflare WAF logs in one place, nginx in another, app and auth logs in a third'],
        ['+', 'one HTTP ingestion path, one normalised event shape'],
        ['+', 'geo and ASN enrichment, MITRE ATT&CK-mapped rules'],
        ['+', 'a triage queue and a live request stream on the dashboard'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Financial services platforms see a lot of hostile traffic, and the evidence for any one incident is usually spread across the WAF, the API gateway, the application servers and the hosts. I built the security hub as an independent project to put that in one place, with the ingestion and detection core kept separate so it can sit in front of any product.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [],
        bullets: [
          'The detection engine in Go: HTTP ingestion for Cloudflare WAF and CDN, gateway and nginx, application and host or auth logs; normalisation into one event shape; enrichment with geo and ASN data; a rule engine mapped to MITRE ATT&CK techniques; an alert triage queue; and a live request stream over Server-Sent Events. PostgreSQL through pgx with goose migrations, structured logging with zerolog, and a traffic simulator for development.',
          'The dashboard in React 19: five screens, Hub for live traffic and posture, Alerts for the triage queue, Investigate, Respond and Settings.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['A standalone service with its own data model, a dashboard that shows the request stream as it happens, and a core that is not tied to the product it was built for.'],
      },
    ],
    featured: true,
  },
  {
    slug: 'cutnjoin',
    title: 'A post-production studio’s site, store and footage library',
    client: 'CUT&JOIN Studios',
    year: '2025 to 2026',
    role: 'Engineer, design to deployment',
    deck: 'Marketing site, CMS, a free 4K drone-footage library, a merch store with Paystack checkout and a protected quote form, on Next.js and Sanity.',
    stack: ['Next.js', 'App Router', 'TypeScript', 'Tailwind v4', 'Motion', 'Sanity', 'React Hook Form', 'Zod', 'Resend', 'Paystack', 'Cloudflare R2', 'Cloudflare Turnstile', 'GA4', 'Lenis', 'Vercel'],
    link: { label: 'cutnjoin.vercel.app', href: 'https://cutnjoin.vercel.app' },
    shots: [
      { src: '/work/cutnjoin/desktop.webp', device: 'desktop', alt: 'The CUT&JOIN Studios home page on a desktop', caption: 'cutnjoin.vercel.app: the home page' },
      { src: '/work/cutnjoin/phone.webp', device: 'phone', alt: 'The CUT&JOIN Studios home page on a phone', caption: 'On a phone' },
    ],
    diff: {
      header: 'what a studio website has to do',
      lines: [
        [' ', 'services, portfolio and a showreel'],
        ['+', 'a free 4K aerial footage library served from Cloudflare R2'],
        ['+', 'a merch store with Paystack checkout and an order-confirmation webhook'],
        ['+', 'a quote form behind Turnstile, and a Sanity studio at /studio'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'CUT&JOIN is a digital post-production house in Lagos, eight years and two hundred projects in: editing, colour grading, video production, sound design, rentals and training. They needed a site that did more than describe the services.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [],
        bullets: [
          'The site on the Next.js App Router with Sanity as the content layer, the Studio mounted at /studio so the team edits in place.',
          'A footage library of free 4K drone clips of Lagos and Abuja under a free-footage licence, served from Cloudflare R2.',
          'A merch store with Paystack checkout and a webhook that confirms orders, a quote form protected by Cloudflare Turnstile, newsletter signup, and transactional email through Resend.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['Live on Vercel with Cloudflare Web Analytics and GA4, and a content workflow the studio runs without an engineer.'],
      },
    ],
    featured: true,
  },
  {
    slug: 'toviri',
    title: 'An admin console for a travel-safety app',
    client: 'Toviri',
    year: '2026',
    role: 'Frontend engineer, contract',
    deck: 'The admin dashboard behind a travel-planning app: travellers, trips and itineraries, live SOS alerts, subscription plans and admin roles.',
    stack: ['Next.js 16', 'App Router', 'React 19', 'TypeScript', 'TanStack Query', 'TanStack Table', 'Zustand', 'Tailwind v4', 'shadcn/ui', 'Radix', 'React Hook Form', 'Zod', 'Recharts', 'Nivo', 'axios'],
    shots: [
      { src: '/work/toviri/dashboard.webp', device: 'desktop', alt: 'Toviri admin dashboard with four stat cards, a trip statistics circle-packing chart, a monthly travellers growth bar chart and a list of recent SOS alerts', caption: 'Dashboard overview: traveller, sign-up, active-trip and premium-subscriber totals, trip statistics, traveller growth and recent SOS alerts.' },
      { src: '/work/toviri/sos.webp', device: 'desktop', alt: 'Safety and monitoring table listing SOS alerts with traveller name, map location link, time, date and a pending or resolved status dropdown', caption: 'SOS alerts table: search, filters, and a status that admins can switch between pending and resolved.' },
      { src: '/work/toviri/users.webp', device: 'desktop', alt: 'User management table with name, email, country, subscription type, join date and active or inactive status', caption: 'User management: a paginated table of travellers with subscription type and account status.' },
      { src: '/work/toviri/trips.webp', device: 'desktop', alt: 'Trip itinerary and insight page with trip stat cards, a top destinations chart and a monthly trip growth bar chart', caption: 'Trip itinerary and insight: trip totals, top destinations and monthly trip growth.' },
      { src: '/work/toviri/subscription.webp', device: 'desktop', alt: 'Payment and subscription page showing plan cards with prices and feature checklists and an Add new plan button', caption: 'Subscription plans: admins create and edit plans and their feature lists.' },
    ],
    diff: {
      header: 'what the operations team needed',
      lines: [
        ['+', 'one dashboard for travellers, sign-ups, active trips and premium subscribers'],
        ['+', 'an SOS queue that admins can filter and resolve, with emergency contacts a click away'],
        ['+', 'trip itineraries day by day, subscription plans, and admin invites'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Toviri is a travel-planning app with a safety side: travellers can raise an SOS while away. The team needed an admin console to see who is travelling where, respond to alerts and run the subscription business.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: ['I wrote 51 of the project’s 60 commits between January and February 2026, from the first setup to the build fixes before launch.'],
        bullets: [
          'The project setup, layout and sidebar, and the full auth flow: login, forgot password, OTP verification and password reset, wired to the API.',
          'The dashboard: stat cards, trip statistics, traveller growth, recent trips and SOS alerts.',
          'User management with a detail page for each traveller’s trips, interests and emergency contacts.',
          'The SOS alerts table with filters and a pending or resolved status, and the trip itinerary and insight screens.',
          'Subscription plans with a create-plan form and a subscribers table, admin management, profile settings and notifications.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['Handed over with the screens in place; other engineers on the team finished connecting the dashboard, admin and notification screens to the API. The screenshots run the app locally against a mock API with invented travellers.'],
      },
    ],
    featured: false,
  },
  {
    slug: 'blazesoft',
    title: 'A software studio’s website, from Figma to export',
    client: 'Blazesoft Studio',
    year: '2024',
    role: 'Frontend engineer, freelance',
    deck: 'A Figma-driven company site on Next.js 15 with responsive pages, scroll animations and a contact form that emails the team.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Nodemailer'],
    link: { label: 'blazesoftstudio.com', href: 'https://blazesoftstudio.com' },
    shots: [
      { src: '/work/blazesoft/desktop.webp', device: 'desktop', alt: 'The Blazesoft Studio home page: a dark hero over a blurred code screen, with the headline Transforming Ideas Into Digital Reality', caption: 'The live home page' },
      { src: '/work/blazesoft/phone.webp', device: 'phone', alt: 'The Blazesoft Studio home page on a phone', caption: 'The same page on a phone' },
    ],
    diff: {
      header: 'Figma file to live site',
      lines: [
        ['+', 'home, about, services, case studies and contact pages, desktop and mobile'],
        ['+', 'a themed navbar that changes on scroll, and entrance animations'],
        ['+', 'a contact form backed by a mail API route'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: ['Blazesoft Studio is a software studio that needed its Figma designs turned into a fast, responsive company site it could host anywhere.'],
      },
      {
        heading: 'What I built',
        paragraphs: ['Built between November and December 2024; I wrote nearly every commit.'],
        bullets: [
          'The pages from the Figma file, responsive down to phone widths, with a mobile navigation and a navbar that changes theme on scroll.',
          'Entrance animations, tuned so they behave on small screens.',
          'A contact page and a mail API route with Nodemailer, so enquiries land in the team’s inbox.',
          'A static build and export setup so the site deploys as plain files.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['Live at blazesoftstudio.com.'],
      },
    ],
    featured: false,
  },
  {
    slug: 'comicpad',
    title: 'Sketch in, storyboard out: an AI comic and storyboard tool',
    client: 'ComicPad',
    year: '2024',
    role: 'Frontend engineer, freelance',
    deck: 'An AI visual-story product that grew from text-to-comic generation into storyboards for ads, videos and games: pose stick figures, scribble, prompt, render.',
    stack: ['Next.js 14', 'React 18', 'TypeScript', 'Konva', 'Redux Toolkit', 'Prisma', 'PostgreSQL', 'NextAuth', 'Stripe', 'OpenAI', 'Replicate', 'Tailwind CSS', 'styled-components', 'Framer Motion', 'AWS S3'],
    shots: [
      { src: '/work/comicpad/01-landing-desktop.webp', device: 'desktop', alt: 'Landing page hero reading \'Save Big on Storyboards for Your Next Video\' beside a stick-figure sketch turning into a rendered storyboard frame', caption: 'Marketing landing page: doodles in, AI-rendered storyboard frames out.' },
      { src: '/work/comicpad/02-storyboard-desktop.webp', device: 'desktop', alt: 'Storyboard view with a scenes-and-shots sidebar and a grid of six sketched shots for a short film about a lighthouse keeper', caption: 'Storyboard workspace: scenes and shots in the sidebar, shot cards with descriptions in the grid.' },
      { src: '/work/comicpad/03-editor-desktop.webp', device: 'desktop', alt: 'Shot editor with a sketch canvas holding a posable stick figure, a circle and pen lines, plus a prompt box, Generate button and primitives toolbar', caption: 'Shot editor: pose stick figures, add shapes, scribble, then prompt the AI to render the frame.' },
      { src: '/work/comicpad/04-pricing-desktop.webp', device: 'desktop', alt: 'Pricing page with Free ($0), Pro ($25/month) and Studio ($75/month) plan cards', caption: 'Stripe-backed pricing tiers: Free, Pro and Studio.' },
      { src: '/work/comicpad/05-landing-phone.webp', device: 'phone', alt: 'Landing page on iPhone 14 with stacked headline, full-width buttons and the hero sketch-to-render image', caption: 'Responsive landing page on mobile.' },
    ],
    diff: {
      header: 'the storyboard editor',
      lines: [
        ['+', 'right-click menu on canvas shapes: duplicate, delete, backspace to delete'],
        ['+', 'image-edit mode: paint a mask, describe the change, re-render that area'],
        ['+', 'a refactored scribble canvas with a tool sidebar'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'ComicPad started as an AI app for creating and reading comics from a text prompt: stories, chapters, pages and panels. By late 2024 it was turning into a storyboard tool for ad, video and game teams, where you rough out a shot with stick figures and shapes and the AI renders the frame. The product has since closed.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: ['45 commits between October and November 2024, mostly in the editor.'],
        bullets: [
          'A right-click context menu for everything on the Konva canvas, with duplicate and delete, and keyboard delete.',
          'The image-edit (inpainting) mode: a brush cursor to paint a mask and a prompt box for what should change.',
          'A refactor of the scribble canvas and a right-hand tool sidebar for primitives and actions.',
          'Onboarding that drops new users straight into their first shot, the landing-page banner and prompt-box animations, fixes from UI review, and a markdown blog with preview.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['The service is no longer online. The screenshots run the last version locally with invented projects, code-drawn sketches and every outside service switched off.'],
      },
    ],
    featured: false,
  },
  {
    slug: 'spicy-pickle',
    title: 'Ordering salads and juices from a phone, in 2018',
    client: 'Spicy Pickle Food & Beverages',
    year: '2018',
    role: 'Frontend engineer, at AlgoStacks',
    deck: 'A mobile-first progressive web app for a Lagos salad and juice kitchen: photo menus, a persistent cart and checkout, also packaged as a Cordova app.',
    stack: ['Vue 2.5', 'Quasar 0.17', 'Vuex', 'Vue Router', 'axios', 'vue-i18n', 'Workbox', 'Cordova', 'Express'],
    shots: [
      { src: '/work/spicy-pickle/desktop-home.webp', device: 'desktop', alt: 'Spicy Pickle web app home screen on desktop with a dark navigation drawer and food photo tiles for Meal of the Day, Breakfast, Lunch and Juice', caption: 'Home: photo-tile categories with a side drawer for menu, offers, cart, orders and account.' },
      { src: '/work/spicy-pickle/phone-home.webp', device: 'phone', alt: 'Spicy Pickle PWA home on a phone showing Meal of the Day, Breakfast, Lunch, Juice, Salads Main and Soup tiles', caption: 'Mobile-first PWA home with tappable meal categories.' },
      { src: '/work/spicy-pickle/phone-juice-menu.webp', device: 'phone', alt: 'Juice category menu on a phone listing juices with naira prices and Add to cart and Buy now buttons', caption: 'Category menu with prices, ratings and one-tap Add to cart / Buy now.' },
      { src: '/work/spicy-pickle/phone-cart.webp', device: 'phone', alt: 'Shopping cart modal on a phone with four juices, quantity controls and a 5,400 naira total with a Check Out button', caption: 'Cart modal with quantity controls, running total and checkout (sample data).' },
    ],
    diff: {
      header: 'ordering from the kitchen',
      lines: [
        [' ', 'a menu of salads, meals, juices and parfaits'],
        ['+', 'a PWA that installs to the home screen and works on slow connections'],
        ['+', 'category menus in naira, a cart that remembers you, Buy now, and checkout'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: ['Spicy Pickle is a Nigerian kitchen selling salads, meals, juices, parfaits and fruit. They wanted customers to browse the menu and order from a phone without installing anything from a store.'],
      },
      {
        heading: 'What I built',
        paragraphs: ['All 28 commits, September to December 2018.'],
        bullets: [
          'A Quasar PWA with a photo-tile home: meal of the day, breakfast, lunch, juice, salads, soup, fruit and parfait.',
          'Category menus with prices and ratings, product pages with recently viewed items, offers and a weekly meal-of-the-day schedule.',
          'A cart kept in Vuex and local storage, with quantity controls, an order summary, Buy now and checkout.',
          'Login, registration, password recovery and an account area behind a route guard, against the kitchen’s REST API.',
          'A Workbox service worker for offline caching, a Cordova build for app stores, and an Express server for hosting.',
        ],
      },
      {
        heading: 'Outcome',
        paragraphs: ['The screenshots are the 2018 production build served locally against a mock menu, since the original API is no longer running.'],
      },
    ],
    featured: false,
  },
  {
    slug: 'oxbridge',
    title: 'Procurement for oil and gas engineering teams',
    client: 'Oxbridge Tech Advanced Systems',
    year: '2017 to 2018',
    role: 'Software engineer',
    deck: 'A procurement and materials platform: requisitions with endorse-and-approve chains, RFPs and bids, evaluation and award, purchase orders, vendors and warehouse stock.',
    stack: ['Vue 2.5', 'Vuex', 'Vue Router', 'Element UI', 'Buefy', 'Pug', 'Sass', 'Chart.js', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'Redis', 'Passport', 'JWT', 'AWS S3', 'AWS SES'],
    shots: [
      { src: '/work/oxbridge/requisitions-list.webp', device: 'desktop', alt: 'Oxbridge purchasing management screen listing requisitions with code, buyer, material count, delivery site, dates and status', caption: 'Requisition processing: a sortable, filterable list with approval status icons.' },
      { src: '/work/oxbridge/requisition-overview.webp', device: 'desktop', alt: 'Requisition review page with endorse, approve, hold and reject actions, workflow tabs from overview to award, and a materials table', caption: 'Requisition review: the full sourcing workflow, from instructions to bidders to bid analysis and award.' },
      { src: '/work/oxbridge/requisition-approval-chain.webp', device: 'desktop', alt: 'Approval Status tab showing an endorser and two approvers connected by progress lines, with Add New Personnel and Issue RFP buttons', caption: 'Configurable approval chain: drag to reorder endorsers and approvers before issuing the RFP.' },
      { src: '/work/oxbridge/vendors-list.webp', device: 'desktop', alt: 'Vendor management table listing suppliers with vendor ID, contact person, email, city and state', caption: 'Vendor catalogue with search, filters, CSV import and vendor creation (sample data).' },
    ],
    diff: {
      header: 'from requisition to award',
      lines: [
        ['+', 'requisitions with configurable endorse, approve, hold and reject chains'],
        ['+', 'RFPs, instructions to bidders, technical and commercial bids, evaluation and award'],
        ['+', 'purchase orders, contracts, vendors, inventory, transfers and shipping'],
      ],
    },
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Oxbridge Tech Advanced Systems built software for procurement teams in oil and gas and engineering, where a single requisition passes through several people and a formal bidding process before anything is bought.',
        ],
      },
      {
        heading: 'The platform',
        paragraphs: ['A Vue single-page app on an Express, Sequelize and PostgreSQL API, organised per organisation:'],
        bullets: [
          'Requisitions (RFP and RFQ) with an approval chain that can be reordered before the RFP is issued.',
          'Instructions to bidders, technical and commercial bid documents, vendor invitations and responses, bid evaluation, bid analysis and award.',
          'Purchase orders, customs duties, contracts and revisions.',
          'Vendor management with a catalogue, CSV import and vendor creation, and materials management: inventory, bins, transfers, expediting and shipping.',
        ],
      },
      {
        heading: 'Screenshots',
        paragraphs: ['The 2018 build, run locally against a mock API with invented requisitions, vendors and approvers.'],
      },
    ],
    featured: false,
  },
]

/** Smaller pieces that get a line, not a page. */
export const moreWork: { name: string; text: string; href?: string; page?: string }[] = [
  { name: 'LaunchBox', text: 'A studio in formation that packages the crochet work for other small Nigerian businesses: brand, website, Google, social media and ordering as fixed "business-in-a-box" packages, with playbooks and a do-it-yourself ebook.' },
  { name: 'Crochet Shop NG', text: 'The adult sister shop to CrochetKids NG, on the same codebase: adult sizes, quoted international shipping.', href: 'https://crochetshop.ng' },
  { name: 'Sieve', text: 'An auditable automated crypto trading engine: 13 risk checks, a rules judge, mechanical exits, daily loss limits and a live dashboard. Python, later ported to Rust.', href: 'https://github.com/i5dr0id/sieve' },
  { name: 'webos-dlna-server + webOS TV toolkit', text: 'Open-source tools for rooted LG webOS TVs: a DLNA media server, native exFAT USB support, a USB media browser and a Swift remote.', href: 'https://github.com/i5dr0id/webos5' },
  { name: 'wally-mac', text: 'Looping video wallpaper for the macOS desktop, with menu bar controls and screen saver and lock screen support. Swift.', href: 'https://github.com/i5dr0id/wally-mac' },
  { name: 'ntfsremount', text: 'Makes NTFS drives writeable in Finder on macOS, kext-less via FUSE-T and ntfs-3g. Swift.', href: 'https://github.com/i5dr0id/ntfsremount' },
  { name: 'Outfit.ng', text: 'Nigerian fashion marketplace: a Nuxt 2 PWA storefront with Paystack, a Vuetify admin, an Express and MongoDB API, and a Sharp-based media service.', href: 'https://outfit.ng' },
  { name: 'Halogen Group', text: 'Corporate site for West Africa’s largest integrated security provider, with an interactive coverage map. Next.js.' },
  { name: 'Toviri admin', text: 'Admin dashboard for a travel-tech platform: users, trips, live SOS alerts, subscriptions. Next.js, TanStack, Zustand.', page: 'toviri' },
  { name: 'ComicPad', text: 'AI comic creation and reading: text-to-comic generation, a storyboard editor, sharing and paid tiers. Next.js, Prisma, Stripe.', page: 'comicpad' },
  { name: 'Blazesoft Studio', text: 'Figma-driven company site with a contact-form mail API. Next.js 15.', href: 'https://blazesoftstudio.com', page: 'blazesoft' },
  { name: 'Enthronement Assembly', text: 'Church website with ministries, messages, giving and a member portal.', href: 'https://enthronementassembly.org' },
  { name: 'Spicy Pickle', text: 'A 2018 progressive web app for a Lagos salad and juice kitchen: photo menus, cart and checkout. Vue, Quasar, Workbox, Cordova.', page: 'spicy-pickle' },
  { name: 'PS4 package browser', text: 'A self-hosted Flask app for a home media server: reads package feeds, caches cover art, queues downloads through aria2 with progress and disk-usage tracking, and sends installs to a console on the local network. Python.' },
  { name: 'Oxbridge', text: 'Procurement for oil and gas engineering teams: requisitions, approval chains, bids, purchase orders and vendors. Vue, Express, PostgreSQL.', page: 'oxbridge' },
  { name: 'Kafene', text: 'Customer, merchant and admin dashboards for a New York lease-to-own financing platform, in partnership through Enyata. Nuxt, Vuetify, Aurelia.' },
]
