# Riya Chaudhary — Portfolio

A personal portfolio for a front-end developer, built with **Next.js (App Router)** and **TypeScript**. Dark editorial design, custom cursor, scroll-reveal animations, animated stats, and a fully responsive layout.

## Tech stack

- **Next.js 15** — App Router, React Server Components
- **TypeScript** — strict mode
- **next/font** — self-hosted, optimized Google Fonts (Instrument Serif · Sora · JetBrains Mono)
- **CSS custom properties** — single design-token system, no UI framework
- Accessible by default: semantic HTML, focus styles, `prefers-reduced-motion` support, and a no-JS content fallback

## Project structure

```
app/
  layout.tsx      Root layout — fonts, metadata, global chrome
  page.tsx        Page composition
  globals.css     Design tokens + all styles
components/
  Nav.tsx         Fixed nav, active-section highlighting, mobile menu
  Hero.tsx        Hero with CSS entrance + mouse-reactive glow
  About.tsx       About + quick facts
  Stats.tsx       Animated count-up metrics
  Marquee.tsx     Scrolling skills band
  Skills.tsx      Grouped skills grid
  Experience.tsx  Work history + education
  Work.tsx        Selected work cards (cursor spotlight)
  Contact.tsx     Contact links
  Footer.tsx      Footer
  Atmosphere.tsx  Grain, scroll-progress bar, custom cursor
  Reveal.tsx      Reusable scroll-reveal wrapper
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.

You'll get a `*.vercel.app` URL in under a minute. Add a custom domain later from the project's **Domains** tab.

## Customize

- **Accent color** — change `--accent` at the top of `app/globals.css` to recolor the whole site.
- **Projects** — edit the `PROJECTS` array in `components/Work.tsx`. Replace each `href: "#"` with a real live URL or GitHub repo. (This is the single biggest thing to do — recruiters love clickable work.)
- **Copy & details** — all text lives in the relevant component file.
- **Metadata** — title, description, and link-preview text are in `app/layout.tsx`.

---

© 2026 Riya Chaudhary
