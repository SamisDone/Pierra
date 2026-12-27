<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/banner-light.svg">
    <img alt="Pierra. A bilingual site for a Montreal exterior design firm." src="docs/media/banner-light.svg" width="880">
  </picture>
</p>

<p align="center">
  The one-page website for Pierra, an exterior design and installation firm in the Montreal area: landscaping, driveways, pools and rooftop terraces. French by default, with English one click away.
</p>

<p align="center">
  <a href="https://pierrafinal.vercel.app/"><strong>Visit the site</strong></a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-15181c?style=flat-square">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-15181c?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-15181c?style=flat-square">
  <img alt="Tailwind CSS 3" src="https://img.shields.io/badge/Tailwind%20CSS-3-15181c?style=flat-square">
  <img alt="French and English" src="https://img.shields.io/badge/languages-FR%20%C2%B7%20EN-9f1239?style=flat-square">
</p>

<p align="center">
  <img alt="The hero section: a stone patio photograph under a dark red overlay, the heading The Next Horizon Of Modern Landscapes, a short description, and View Projects and Contact Us buttons. The navigation along the top has a language switch." src="docs/media/hero.webp" width="880">
</p>

## What's on the page

The site is a single scrolling page with these sections, each reachable from the navigation:

| Section | Content |
|---|---|
| Hero | Headline, short pitch and links to the projects and the contact form |
| About | Who the firm is, with headline figures |
| Services | Design, residential landscaping, and commercial and municipal work |
| Gallery | Featured projects in Montreal, Westmount, Brossard and Mount Royal, filterable by pool, walkway, landscape, rooftop terrace and driveway |
| Financing | Payment options for larger projects |
| Craftsmanship | A scrolling strip of photos of finished work |
| Testimonials | Quotes from clients |
| Contact | A consultation request form |

It also has a custom 404 page, a skip-to-content link, `robots.txt` and a generated `sitemap.xml`.

## How the two languages work

English is the source of truth. Almost every string lives in one typed dictionary, [`src/i18n/translations/en.ts`](src/i18n/translations/en.ts), so a missing string is a type error rather than a blank space. The financing section keeps its own English and French text inside its component.

French is produced in two layers:

1. **Google Translate** translates the page in the browser. The language switch sets the `googtrans` cookie and drives Google's hidden translate widget, so the choice survives a reload.
2. **Hand-written overrides** in [`fr-manual.ts`](src/i18n/translations/fr-manual.ts) replace the machine translation wherever the wording matters, such as the hero tagline and service names. They are deep-merged over the English dictionary, so only the strings you want to control need to be listed.

A first visit is shown in French unless the `googtrans` cookie already selects English.

## Run it locally

You need Node.js 20 or newer, or Bun.

```sh
git clone https://github.com/SamisDone/Pierra.git
cd Pierra
npm install        # or: bun install
npm run dev        # development server on http://localhost:3000
npm run build      # production build
```

The contact form sends through [Static Forms](https://www.staticforms.dev/). Create a key for the inbox that should receive enquiries and set it before building, in `.env.local` or in the hosting settings:

```sh
NEXT_PUBLIC_STATICFORMS_KEY=...
```

Without the key the form tells visitors that their message was not sent.

## Project structure

```
src/
├── app/                      layout, page, 404, robots and sitemap
├── components/
│   ├── layout/               Navbar, Footer
│   └── pages/home/           one component per section
├── i18n/
│   ├── LanguageContext.tsx   language state, cookie and translate-widget sync
│   └── translations/         en.ts (source) and fr-manual.ts (overrides)
└── lib/deep-merge.ts         typed deep merge for the French overrides
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 3 and Framer Motion.

## Rights

This is client work. The text, photographs and the Pierra name belong to the client and are not licensed for reuse.
