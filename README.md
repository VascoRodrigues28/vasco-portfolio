# Vasco Rodrigues — Portfolio

Personal portfolio of Vasco Rodrigues, a junior full stack developer. It is bilingual (Portuguese and English) and features the **TaskFlow** case study (Next.js · FastAPI · PostgreSQL).

## Stack

- **Next.js 16** (App Router, Turbopack, statically generated per locale)
- **React 19** and **TypeScript**
- **next-intl** for `pt` (default) and `en` routing and messages
- **Tailwind CSS v4** with a hand-written design system in `app/globals.css`
- **Motion** for layout animations (filters, tabs, active nav pill)
- `next/font` (Geist, Geist Mono, Instrument Serif), `next/image`, `next/og`

## Highlights

- Vibrant indigo → violet → magenta brand gradient, in light and dark themes that follow the OS setting, with a manual toggle and no flash on load
- Animations:
  - an animated colour mesh behind the hero
  - a word-by-word headline entrance
  - a 3D preview that tilts with the pointer
  - magnetic buttons
  - a scrolling technology marquee
  - a glow that follows the cursor
  - scroll reveals in every browser
  - animated counters
  - "data packets" flowing through the architecture diagram
  - a circular theme transition
- Interactive sections:
  - a technology explorer with filters and "where I used it"
  - experience tabs you can use with the keyboard
  - a screenshot gallery with a lightbox
- Accessibility:
  - all motion respects `prefers-reduced-motion`
  - content stays visible without JavaScript
  - keyboard and screen-reader support, and forced-colors styles
- SEO:
  - per-locale metadata and `hreflang`
  - generated Open Graph image
  - `sitemap.xml` and `robots.txt`
  - JSON-LD `Person` data
  - a server-rendered bilingual 404

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Configuration

| Variable               | Purpose                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for canonical URLs, Open Graph, sitemap and robots (e.g. `https://example.com`) |

On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when `NEXT_PUBLIC_SITE_URL` is not set.

## Project structure

```
app/
  [locale]/          layout (fonts, theme, metadata), page, OG image, not-found
  global-not-found.tsx, sitemap.ts, robots.ts, apple-icon.tsx
components/          page sections and client islands (Navbar, Effects, TechExplorer, ExperienceTabs…)
i18n/                next-intl routing, request config and navigation helpers
lib/tech.tsx         every technology (name, icon, colour, category, where it was used)
messages/            pt.json, en.json
public/projects/     project screenshots
```

To add a project, append an entry to `projects` in `components/Projects.tsx`, add its screenshots under `public/projects/<id>/` and add its texts under `Projects.<id>` in both message files. When there is more than one project, the 3D carousel turns on automatically. To record where a technology was used, add the place to its `usedIn` list in `lib/tech.tsx`.
