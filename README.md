# Homies: a concept site for a coffee and matcha cart

**This is not Homies' official website.** It is a concept I designed and built
in December 2026 as a pitch to Homies, a coffee and matcha cart in Charlotte,
NC. They chose not to go ahead with it, and it is shown here with their
permission. For their current hours and location, see
[@homies.nc](https://www.instagram.com/homies.nc/) on Instagram.

- **Live demo:** https://homies-coffee-tan.vercel.app (hidden from search engines)
- **Made by:** Edar Velasquez, https://velasanothercoder.com

The name, logo, bear artwork, menu and photos belong to Homies. The images in
`public/images` and `references/` are crops and screenshots of what they have
published, used for this demo only. They are not covered by any license to
reuse.

## What it is

One page, designed for a phone first, because most of a cart's visitors arrive
from Instagram:

- their logo and tagline on a white page, the way their posts look
- the posted hours and the address, with a Directions button
- the menu in one long list, with jump buttons that stay on screen
- Find us: the address and the week's hours again
- a label at the top and in the footer saying it is a concept, not their site

## How it was built

- **Approval before code.** The design was proposed as an interactive plan with
  live mockups and fourteen numbered decisions. The answers were the scope, and
  they are recorded in [`CLAUDE.md`](CLAUDE.md) along with what was declined.
- **Nothing invented.** Every fact on the page comes from the business's own
  Instagram bio or from their printed menu. A missing fact is left out.
- **One source of truth.** The name, address, hours and links are in
  `src/lib/site-config.ts`; the menu is typed data in `src/content/menu.ts`,
  validated with zod. Components hold no business details.
- **Accessibility as a gate (WCAG 2.2 AA).** Strict `jsx-a11y` linting, an axe
  test for every section, and contrast measured from the real color tokens in a
  unit test. Their yellow is 1.3 to 1 on white, so it only ever appears as a
  highlight behind navy words.
- **Checked in a real browser.** `scripts/browser-check.mjs` drives Chrome with
  no extra dependency at seven widths from 320 to 1440 px. It compares every
  element's edges with the viewport, measures every link and button (44 px
  minimum), and runs axe with contrast on.

Stack: Next.js 16 (App Router, fully static), React 19, TypeScript (strict),
Tailwind CSS v4, zod, Vitest, Testing Library, axe-core, Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 22 or later. No accounts or environment variables are needed.

```bash
npm run check           # lint, typecheck, tests and a production build
npm run build && npm run start
npm run check:browser   # in another terminal: real Chrome, 320 to 1440 px, with axe
```

## What was planned and not built

The plan had three more phases, cancelled when the pitch ended: an editor for
the owners (menu, photos, "sold out today", a notice for days off, and a live
"Open now" status), contact and catering, and going public on their own domain.
