# Homies

A website for Homies, a coffee and matcha cart in Charlotte, NC. It is a demo:
hidden from search engines, and built only from what the business has published
on its Instagram, @homies.nc, and from images the developer supplied.

- **Project rules, decisions and phases:** [`CLAUDE.md`](CLAUDE.md)
- **The approved plan, with live mockups:** https://claude.ai/artifact/RzQ8sB65f3wV9HrDUQHaws

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 22 or later. No accounts or environment variables are needed. To set the
site's address or allow indexing, copy `.env.example` to `.env.local`.

```bash
npm run check           # lint, typecheck, tests and a production build
npm run build && npm run start
npm run check:browser   # in another terminal: real Chrome, 320 to 1440 px, with axe
```

## What is here (phase 1)

One page, designed for a phone first:

- their logo and tagline
- the posted hours and the address, with a Directions button
- the menu in one long list, with jump buttons that stay on screen
- Find us: the address and the week's hours again

The menu is in `src/content/menu.ts`. The name, address, hours and Instagram
link are in `src/lib/site-config.ts`.

## What is not here yet

Each of these is a later phase and needs a go-ahead first:

1. **Owner editing:** a private editor on the site where the owners change the
   menu, add photos, mark a drink sold out, post a notice and mark a day closed.
   The live "Open now" status arrives with it.
2. **Contact and catering.**
3. **Going public:** their domain, search switched on.

## Before the business takes it over

- Replace the logo and bear art (`public/images/brand`), which are crops of
  screenshots, with their original files.
- Replace the drink photos (`public/images/menu`), which are 100 px crops of a
  photo of the printed menu, with originals they have the rights to.
- Confirm the address and hours. Their post of 29 November 2026 says they are
  looking for an indoor spot.
- Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING=true`.
