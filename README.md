# Rizaldy Fathoni — Portfolio

Personal portfolio & project showcase of **Rizaldy Fathoni**, Frontend & Android Developer at Netmonk by Telkom Indonesia.

🌐 **Live:** https://www.rizaldyfathoni.my.id

![Portfolio preview](./public/og-image.png)

## Features

- **Personal & company projects** separated into two groups, with search, technology filter chips, and "see all" pagination
- **Project detail modal** with role, year, highlights, and keyboard/focus-trap support
- **Component galleries** (chart & reusable UI components) in accessible carousels with swipe + keyboard navigation
- **All 4 personal projects** showcased: DevToolBox, Jobfinder, Gerobagital, and Design System (`@rizaldyfathoni/ui` → [ui.rizaldyfathoni.my.id](https://ui.rizaldyfathoni.my.id))
- **English / Indonesian** language toggle (persisted in `localStorage`)
- **Dark / light mode** (persisted in `localStorage`, respects `prefers-reduced-motion`)
- **Accessible**: skip link, semantic headings, ARIA wiring, focus rings, keyboard support, `aria-current` nav highlighting
- **SEO ready**: canonical URL, Open Graph/Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`
- **Mobile-first responsive** layout, optimized WebP images, lazy loading, `fetchpriority` for LCP

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router 6**
- **Vitest** + Testing Library
- **Vercel** deployment (`vercel.json` with rewrites, security headers, asset caching)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # Vitest
npm run lint      # ESLint
npm run build     # production build to dist/
npm run preview
```

## Project Structure

```
src/
  components/
    sections/       # Hero, Projects, EducationAndExperience, Skills, Contact, Footer
    NavBar.jsx      # sticky nav, scroll progress & active section tracking
    Project.jsx     # project card
    ProjectModal.jsx# accessible project detail dialog
    Carousel.jsx    # keyboard + swipe component gallery
    Reveal.jsx      # scroll reveal animation
  data/
    user_info.js    # all content (EN + ID translations)
    translations.js # UI strings (EN + ID)
  pages/            # Homepage, 404
  test/             # Vitest + Testing Library tests
public/             # images, CV (resume.pdf / resume.html), sitemap, robots
```

## CV

- [`public/resume.pdf`](./public/resume.pdf) — downloadable CV
- [`public/resume.html`](./public/resume.html) — source used to generate the PDF

## License

© Rizaldy Fathoni. All rights reserved.
