# Ubejd Morina — Portfolio

A minimalist, monochrome, type-led personal portfolio in the Emil Kowalski
school — built with restraint and one or two details that surprise.

## Stack

- **Next.js 16** (App Router, TypeScript strict) — note: the spec asked for
  Next 15; `create-next-app@latest` installs Next 16, which is strictly newer
  and uses the same App Router.
- **Tailwind CSS v4** (CSS-first `@theme` config)
- **Framer Motion** for all motion
- **next-themes** (dark by default) · **Sonner** toasts · **lucide-react** icons
- **Geist Sans + Geist Mono** via `next/font` (the `geist` package)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (TypeScript checked)
npm run lint     # ESLint (zero warnings)
npm run start    # serve the production build
```

> The spec uses `pnpm`; `pnpm` isn't installed on this machine, so `npm` was
> used. The scripts are identical — swap in `pnpm` if you prefer.

## Content

All copy lives in [`lib/data.ts`](lib/data.ts) — projects, experience,
education, certifications, skills, and contact details. Edit there; every page
reads from it.

## PDFs (action needed)

`public/cv`, `public/certificates`, and `public/diploma` currently hold **valid
but blank placeholder PDFs** so the links work out of the box. Replace each file
with the real document, keeping the exact filename. The mapping from your
uploaded source files is in [`public/README.md`](public/README.md).

## Routes

`/` · `/about` · `/projects` · `/projects/[slug]` · `/experience` · `/contact`

## Design notes

Pure grayscale (no accent color), a strict type scale, generous vertical rhythm,
asymmetric layouts, a cursor spotlight on the hero, magnetic CTAs, scroll-reveal
sections, an animated theme morph, a film-grain overlay, and a ⌘K command menu.
All non-essential motion is disabled under `prefers-reduced-motion`.

Update `SITE_URL` in [`app/layout.tsx`](app/layout.tsx) to your real domain so
Open Graph / canonical URLs resolve correctly.
