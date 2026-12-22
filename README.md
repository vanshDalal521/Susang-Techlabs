# Susang TechLabs — Website (React + Vite)

React 18 · Vite 5 · Framer Motion. Multi-page SPA architecture with zero backend required.

## Run it
```bash
npm install
npm run dev        # starts Vite dev server
npm run build      # production build -> dist/
npm run preview    # test the production build
```

## Design
Warm editorial tech-studio look: Instrument Serif display type, Manrope body, IBM Plex Mono labels, and a hand-tuned palette (paper `#f4efe4`, sand `#eae2d1`, pine `#12362c`, ink `#15191e`, terracotta `#bc431f`, brass `#c79a54`). Full-bleed sections with a fluid container (`max-width: 2400px`). All tokens live at the top of `src/styles/base.css`.

## Pages & Navigation
Every topic from the Susang TechLabs brand poster is covered as its own dedicated page, reachable from the top header mega-menus, mobile drawer, homepage cards, breadcrumbs, sibling switchers, and footer:
- `/` — Home (Hero, Trust Strip, Studio Overview, Process, Services, Industries, Why Us, FAQ, CTA, Contact)
- `/services` — All 7 Services overview + Engagement Models
  - `/services/mobile-app-development`
  - `/services/web-application-development`
  - `/services/cloud-devops-solutions`
  - `/services/ai-machine-learning`
  - `/services/enterprise-software-solutions`
  - `/services/data-analytics-automation`
  - `/services/system-integration-api-services`
- `/industries` — All 8 Industries overview
  - `/industries/manufacturing`
  - `/industries/healthcare`
  - `/industries/poultry-agriculture`
  - `/industries/education`
  - `/industries/retail-ecommerce`
  - `/industries/logistics`
  - `/industries/startups`
  - `/industries/professional-services`
- `/process` — Full 6-stage Innovate • Transform • Succeed lifecycle & Engagement Models
- `/why-us` — Standards, engineering principles & studio overview
- `/contact` — Full contact page (supports `?service=...` and `?industry=...` pre-selection)

## Deploy
Upload the project to GitHub and import it on Vercel (`vercel.json` SPA rewrite included) or Netlify (`public/_redirects` included). Build command `npm run build`, output directory `dist`.

## Folder structure
```
susang-techlabs/
├─ index.html              page shell, fonts, meta tags
├─ vercel.json             SPA rewrite for Vercel
├─ public/
│  ├─ favicon.svg          S logo favicon
│  └─ _redirects           SPA rewrite for Netlify
└─ src/
   ├─ main.jsx             entry (respects reduced-motion setting)
   ├─ App.jsx              route table
   ├─ router/Router.jsx    History API SPA router, Link & meta helper
   ├─ data/
   │  ├─ content.js        brand info, nav, process, why us, FAQs, WhatsApp helpers
   │  ├─ services.js       full content for all 7 services
   │  └─ industries.js     full content for all 8 industries
   ├─ pages/               dedicated pages (Home, Services, Industries, Process, Why Us, Contact)
   ├─ components/          Navbar (mega-menus), Footer, PageHero, Breadcrumbs, FaqAccordion, Icon, Logo, etc.
   ├─ sections/            reusable page sections
   └─ styles/              base, navbar, hero, sections, pages, contact
```
