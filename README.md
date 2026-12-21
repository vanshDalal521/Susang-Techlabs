# Susang TechLabs — Website (React + Vite)

React 18 · Vite 5 · Framer Motion. No backend needed.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173 (or -- --port 5174 if busy)
npm run build      # production build -> dist/
npm run preview    # test the production build
```

## Design
Warm editorial tech-studio look: Instrument Serif display type, Manrope body, IBM Plex Mono labels, and a hand-tuned palette (paper `#f4efe4`, sand `#eae2d1`, pine `#12362c`, ink `#15191e`, terracotta `#bc431f`, brass `#c79a54`). Full-bleed sections with a fluid container (`max-width: 2400px`). All tokens live at the top of `src/styles/base.css`.

## Deploy
Upload the project to GitHub and import it on Vercel or Netlify
(build command `npm run build`, output directory `dist`), or upload the `dist/` folder anywhere.

## Folder structure
```
susang-techlabs/
├─ index.html              page shell, fonts, meta tags
├─ vite.config.js
├─ package.json
├─ public/
│  └─ favicon.svg          S logo favicon
└─ src/
   ├─ main.jsx             entry (respects reduced-motion setting)
   ├─ App.jsx              page order
   ├─ data/
   │  └─ content.js        ALL text, services, industries, phone, email, WhatsApp message
   ├─ components/          reusable pieces
   │  ├─ Logo.jsx  Icon.jsx  Navbar.jsx  Footer.jsx
   │  ├─ WhatsAppButton.jsx  ScrollProgress.jsx  SectionHead.jsx
   │  └─ Reveal.jsx  Magnetic.jsx  TiltCard.jsx     (animation helpers)
   ├─ sections/            one file per page section
   │  ├─ Hero.jsx  Process.jsx  Services.jsx  Industries.jsx
   │  └─ Why.jsx  CtaBanner.jsx  Contact.jsx
   └─ styles/
      ├─ base.css  navbar.css  hero.css  sections.css  contact.css
```

## Common edits
- Change text, services, phone, email, WhatsApp number or the pre-filled WhatsApp message: `src/data/content.js`
- Brand colours: CSS variables at the top of `src/styles/base.css`
- Replace the logo with the client's real file: edit `src/components/Logo.jsx` and `public/favicon.svg`
