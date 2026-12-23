# Oguz Aydiner — Illustrated Background & Portfolio

An interactive, chronological illustrated CV & portfolio built with React, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features
- **Scroll Story Mode**: Vertical illustrated chronicle (2016–2026) with a sticky left-hand chronology rail synced to scroll position.
- **Slide Deck Mode**: Interactive chronological slide presentation with `Prev / Next` controls, keyboard arrow support (`←` / `→`), and clickable milestone scrubber.
- **10 Custom Animated SVG Plates**: Bespoke vector scenes for Yeditepe University, IBM Ambassador, Teksan Internship, Robotaxi (4th Place), IJETER Graduation Thesis (with interactive subsystem switcher), Tosyalı Machinery, Insight Software & Consulting, Digital Turbine triple merger, AppSamurai (with interactive A/B toggle & fraud radar), and AI Consultant (with interactive multi-agent workflow nodes).
- **Toolkit & Credentials**: Skills bento, Google Data Analytics certifications, languages, and direct links to the published IJETER paper.
- **Contact**: One-click copy for email and phone plus LinkedIn.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & GitHub Pages
`vite.config.ts` is preconfigured with `base: '/portfolio/'` for `https://oztwyt-lab.github.io/portfolio/`.

```bash
npm run build
npm run preview
```

To deploy automatically to GitHub Pages, push this project to your `oztwyt-lab/portfolio` repository (on `main`) and enable **Settings → Pages → Source: GitHub Actions**. The included workflow at `.github/workflows/deploy.yml` handles building and publishing.
