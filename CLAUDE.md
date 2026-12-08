@AGENTS.md

# Homies — Project Guide

Website for **Homies**, a coffee and matcha cart in **Charlotte, NC**. Most
visitors arrive on a phone from Instagram (@homies.nc), so the site is designed
for a phone first and for Instagram's in-app browser in particular.

**Status (2026-12-08): closed as client work; kept as a portfolio piece.** The
developer showed the demo to Homies. They chose not to go ahead, and gave the
developer permission to show it in a portfolio. Phases 2 to 4 will not be
built; do not propose them. Phase 1 is live as a demo at
https://homies-coffee-tan.vercel.app, and this repository is public. The plan
the developer approved on 2026-12-07 and its decisions are in §2.

Every rule below is a hard requirement unless the user explicitly overrides it.

---

## 1. What the site is for

A visitor who taps the link must see three things straight away, without
hunting through pages:

1. **What is on the menu**, with photos of the products.
2. **Where the cart is.**
3. **When it is open.**

The site is about the product and the service. **Contact and catering come
later** and are not part of the first build.

**The menu changes often.** The owners must be able to change menu items and
product photos themselves, without the developer, so the site stays current.
How they do that is a plan decision (§2).

## 2. How work proceeds here (approval first)

The same process as the Motion Specialty Coffee project:

1. **Research and a plan come first.** A new feature or page is proposed as a
   decision artifact (the `decision-artifact` skill): live mockups, the reasons,
   and numbered decisions.
2. **The user answers the decisions** and pastes them back. Those answers are
   the scope. A note typed on a decision overrides the option picked.
3. **Build one approved phase, then stop and report.** Never roll into the next
   phase or add scope without a go-ahead.
4. **Record the decisions here** once they are made, including what was
   declined, so it is not proposed again.

### Phases

| Phase | Scope                                                          | State                        |
| ----- | -------------------------------------------------------------- | ---------------------------- |
| 1     | The public page: hours, address, menu, Find us                 | Built and checked 2026-12-07 |
| 2     | Owner editing: sign-in, menu and photo storage, today's notice | Cancelled 2026-12-08         |
| 3     | Contact and catering                                           | Cancelled 2026-12-08         |
| 4     | Going public: domain, original artwork, search switched on     | Cancelled 2026-12-08         |

The go-ahead was **"Phase 1 only, then check in"** (D14).

**Live demo:** https://homies-coffee-tan.vercel.app (Vercel project
`homies-coffee`, team `edar-velasquezs-projects`), deployed at the developer's
request on 2026-12-07 so the business can be shown a first draft.

- Deploy by hand from this folder: `vercel deploy --prod --yes`. A push to
  GitHub does not deploy.
- `NEXT_PUBLIC_SITE_URL` is set there for production. Indexing stays off.
- **`homies-coffee.vercel.app` is someone else's site.** Never share or link
  that address; ours ends in `-tan`.
- After every deploy, check the live address signed out: the page returns 200,
  the `og:image` tag points at the live address, `robots.txt` says
  `Allow: /`, the page still carries `<meta name="robots" content="noindex, nofollow">`,
  and `npm run check:browser -- https://homies-coffee-tan.vercel.app` passes.

### The developer's decisions of 2026-12-08 (showcasing)

- **The repository is public**, with a README written as a portfolio piece.
  This replaces "private" in D13; the commit rules stay.
- **Every page says it is a concept.** One line at the top and in the footer:
  "Concept site by Edar Velasquez. Not the official Homies site. Current hours
  are on @homies.nc." Nobody keeps the hours and address current, so the label
  must stay for as long as the demo is live. The wording is in
  `content/pages.ts`; the developer's name and address are `conceptBy` in
  `lib/site-config.ts`.
- **Search stays off** (D12). Never set `NEXT_PUBLIC_ALLOW_INDEXING=true` here.
- **`robots.txt` allows crawlers** (the developer's request, 2026-12-08), so
  LinkedIn and other apps can build a link preview; `Disallow: /` had blocked
  it. Search stays off through the `noindex` tag in the layout. Do not put
  `Disallow: /` back: a search engine that may not read a page never sees its
  `noindex` tag and can still list the bare address.
- The demo is listed on the developer's own site (`~/Projects/personalWebsite`,
  `src/content/projects.ts`). That project has its own rules and branches.

### The developer's decisions of 2026-12-07

- **D1** Yellow is a highlight behind navy headings. Declined: yellow headings
  with a black outline like the logo; a dark gold for small words.
- **D2** Type is heavy and tight, the closest free match to their menu: Inter
  Tight. Declined: a wider face (Archivo); a rounded face (Fredoka).
- **D3** The menu in `references/menu-photo.jpg` is current: use it as written.
- **D4** The first screen: hours and address on top, the menu right under.
  Declined: menu on top with a status bar fixed to the bottom.
- **D5** **Hours only at first.** The page says "Open now" only once the owners
  can mark a day closed (phase 2). Until then it shows the posted hours and
  points to Instagram for the day's changes.
- **D6** A small photo beside each drink, like their printed menu. Declined:
  photo cards two across; words only.
- **D7** One long menu, with jump buttons that stay on screen. Declined: tabs.
- **D8** A sold-out drink stays on the menu, marked "Sold out today".
- **D9** An address and a Directions button. Declined: an embedded Google map.
- **D10** (phase 2) Owners can post a notice and mark today closed.
- **D11** (phase 2) A private editor on the site, built for their phone.
  Declined: a hosted editor from another company; a Google Sheet.
- **D12** **This is a demo**, hidden from search for now. Crops of their posts
  and menu photo may be used as images until the owners send originals.
- **D13** A private GitHub repository with the commit rules of Motion and
  Streamline (§9).
- **D14** Phase 1 only, then check in.

Phase 2, as it was planned (cancelled 2026-12-08, kept as a record): port the owner sign-in from
Streamline's `origin/main` (read it with `git archive`; never edit Streamline),
store the menu and photos (a database and photo storage on Vercel, to be
confirmed then), and replace the body of `src/content/menu.ts` with the store.
The page's components already take the menu as data and already render
`soldOut`. The live "Open now" status, the notice and "closed today" arrive
with it; the rule for the status is in the plan artifact's table.

## 3. Content rules

- **Never invent a fact about the business**: no menu item, price, photo
  caption, hours, history or quote that the business or the developer has not
  supplied. A missing fact is left out or marked `TODO(owner)`. No Lorem Ipsum.
- **Everything taken from their Instagram or from reference images is shown to
  the developer for approval before it goes on the site.** What is posted may
  be out of date, and the developer decides what is current. Keep a note of
  where each item came from and the date it was read.
- **One source of truth.** The business's name, address, hours and social
  links live in one config file; menu content lives in one place. Hard-coding
  either in a component is a bug.

What is known, and from where:

| Fact         | Value                                                  | Source                                         |
| ------------ | ------------------------------------------------------ | ---------------------------------------------- |
| Instagram    | @homies.nc                                             | Developer, 2026-12-07                          |
| Address      | 1324 The Plaza, Charlotte, NC                          | Developer; matches the Instagram bio           |
| Hours        | Monday to Friday, 8 AM to 2 PM                         | Developer; matches the Instagram bio           |
| Bio          | "come kick it with the homies", "coffee & matcha cart" | Instagram bio, read 2026-12-07                 |
| Name         | Homies                                                 | Their logo                                     |
| Menu, prices | 12 drinks and 7 add-ons, approved 2026-12-07 (D3)      | `references/menu-photo.jpg`, undated           |
| Logo         | Three bears behind the name                            | `references/logo-main.jpg` (a screenshot crop) |

- **The location and days may change.** Their post of 2026-11-29 says the cold
  means they "cannot continue serving coffee outside everyday" and that they
  are looking for an indoor spot to partner with. The address and hours must
  be things the owners can change, and the site must not sound surer about
  "Open now" than the owners' own updates allow.
- They announce days off and restocks in posts (2026-11-21: "open this monday,
  closed on thanksgiving", "matcha restocked!").
- The developer approved the menu photo's items as current on 2026-12-07 (D3).
  Two of the five specialty drinks are Christmas ones, so expect it to change.
- `references/` holds the images the developer supplied on 2026-12-07. Instagram
  posts cannot be read without signing in; only the bio is public to a script.

## 4. Accessibility — WCAG 2.2 AA (non-negotiable)

The level is the one the developer's other sites are held to.

- **Landmarks and headings:** one `<main>`, one `<h1>` per page, no skipped
  heading levels, every `<nav>` labelled, a skip link first.
- **Keyboard:** everything works by keyboard, with a visible focus ring that the
  sticky header never covers.
- **Contrast:** text 4.5:1, large text and interface parts 3:1. Measure every
  color pair in a test; add the pair when adding a color.
- **Target size:** every link and button is at least 44×44 CSS px.
- **Color is never the only signal:** "Open", "Closed" and "Sold out" are always
  written as words.
- **Motion:** nothing essential animates; honor "reduce motion".
- **Images:** every product photo has alt text that names the product.
  Decorative art has empty alt text.
- **Enforcement:** `jsx-a11y` strict, an axe test per section, and a check in a
  real browser with contrast on before a page is called done.

## 5. Mobile first (non-negotiable)

- Base styles are written for a **320px** phone; wider screens are additions.
- Check at 320, 375, 390, 768, 1024, 1280 and 1440. Nothing may sit off screen
  or scroll sideways. Compare element edges with the viewport; a `scrollWidth`
  check alone can miss it.
- The first screen on a phone carries the open-or-closed status, the address
  and the start of the menu.
- Test in **Instagram's in-app browser** on a real phone before a release. It
  has less height than Safari or Chrome and handles some links differently.
- Keep pages light: static where possible, images sized for a phone, no
  third-party embeds without a reason.
- Passing tests is not enough. Look at the built page in a real browser at
  phone width, and check the live address after every deploy (status codes, the
  link-preview image, `robots.txt`).

## 6. Brand

Measured from the images in `references/` on 2026-12-07. Screenshots shift
color slightly; the owners' original files settle the final values.

- **Keep their look (the developer's instruction):** a white page with the bear
  art laid over it, as in their posts. No blocks of navy as backgrounds.
- **Navy `#233A80`:** the bears' outline and every word. 10.5:1 on white.
- **Yellow `#F5DC35`:** the name, and highlights behind navy words (navy on
  yellow is 7.6:1). It is 1.3:1 on white, so it is never plain text on white.
  Their logo uses a black outline to carry yellow letters; where else yellow
  appears is plan decision D1.
- **Seasonal touches:** green `#79C364` (the "matcha restocked!" stamp) and red
  `#D22D27` (the bear's scarf). Not part of the core palette.
- **Mascot:** teddy bears drawn in navy outline with white fill. Use their
  artwork as it is; never redraw it.
- **Type:** their menu and posts use a heavy, tightly spaced sans-serif; the
  exact font is unknown. The web face is plan decision D2.
- **Voice:** lowercase and warm, in their own words where they exist.
- **Menu layout:** modelled on their printed menu: section name left, sizes
  right, a thin rule, a small photo beside each specialty drink.

Colors, typefaces and artwork are recorded as tokens and never hard-coded in
components.

## 7. Time and hours

- Hours are Charlotte wall time (`America/New_York`), whatever zone the visitor
  is in.
- "Open now" is worked out in the visitor's browser to the minute, from one
  tested function, so a static page never shows a stale status.

## 8. Stack, commands and folders

| Concern     | Choice                                                             |
| ----------- | ------------------------------------------------------------------ |
| Framework   | Next.js 16.5 (App Router, Server Components, Cache Components on)  |
| Language    | TypeScript, `strict`, `noUncheckedIndexedAccess`, no `any`, no `!` |
| Styling     | Tailwind CSS v4, design tokens in `src/styles/globals.css`         |
| Validation  | `zod` for the menu and the environment                             |
| Lint/format | ESLint (`next/core-web-vitals`, `jsx-a11y` strict) and Prettier    |
| Tests       | Vitest, Testing Library and axe-core (`src/test`)                  |
| Package mgr | npm (`package-lock.json` is the lockfile of record)                |

```bash
npm run dev            # http://localhost:3000
npm run check          # lint, typecheck, tests and a production build
npm run start          # serve the production build
npm run check:browser  # the built site in real Chrome, 320 to 1440 px, with axe
npm run format         # Prettier
```

`npm run check:browser` needs the built site running (`npm run build && npm run
start`). It compares element edges with the viewport, measures every target,
runs axe with contrast on, and saves screenshots to `.browser-check/`.

```
src/
  app/                  # Routes only: layout (fonts, metadata, noindex), the one page,
                        # not-found, robots, icon.png, opengraph-image.png
  components/
    ui/                 # ButtonLink, HighlightHeading
    layout/             # SkipLink, SiteHeader and SiteFooter (both carry the concept label)
    sections/           # VisitCard, Menu, MenuItemRow, FindUs
  content/              # menu.ts (the menu), images.ts, pages.ts (all copy)
  lib/
    site-config.ts      # SINGLE SOURCE OF TRUTH: name, address, hours, Instagram
    hours.ts            # formatting the posted hours
    menu/               # model (zod schema), format (prices shown and spoken)
    env.ts utils.ts
  styles/globals.css    # tokens and base styles
  test/                 # Vitest setup and the axe helpers
scripts/browser-check.mjs
references/             # the developer's source images; not part of the site
public/images/          # brand art and menu photos, cropped from references/
```

Rules:

- `app/` files compose sections and export metadata. No logic, no repeated markup.
- Content lives in `content/` as typed data, never inline in JSX. Identity comes
  from `lib/site-config.ts`.
- Server Components by default. Phase 1 has no client components.
- Images: always `next/image`, from an entry in `content/images.ts`. A menu
  photo's description is its drink's name; decorative art has empty alt text.
- Fonts: `next/font` only.
- The link-preview image is `src/app/opengraph-image.png`. Never set
  `openGraph.images` in metadata: an explicit list replaces the file.
- `NEXT_PUBLIC_ALLOW_INDEXING=true` is the only thing that lets search engines
  in: it removes the `noindex` tag. `robots.txt` allows crawling either way.
  `NEXT_PUBLIC_SITE_URL` must be set on any deployment, or the preview image's
  address points at localhost.
- Next.js 16: `priority` on images is deprecated, use `preload`. Layouts are
  typed with `LayoutProps<"/">`. `typedRoutes` is on. The installed version's
  docs are in `node_modules/next/dist/docs/`.

Definition of done for a page or component: `npm run check` passes, it has an
axe test, and `npm run check:browser` passes against the built site.

## 9. Git

- A public GitHub repository since 2026-12-08 (it was private under D13):
  https://github.com/velas017/homies-coffee. Nothing private goes in a commit.
  Commit and push only when asked.
- **Commit messages carry no AI attribution.** Never add `Co-Authored-By: Claude …`,
  `Claude-Session: …`, "Generated with Claude Code", or any similar trailer to a
  commit message or pull request. The repo owner is the sole author. (The
  developer chose the commit rules of Motion and Streamline, D13.)
- Subject line: imperative, at most 72 characters; the body explains why.

## 10. Don'ts

- Don't start a phase, or add scope to one, without the user's approval.
- Don't invent facts about the business or publish content the developer has
  not approved.
- Don't hard-code business details, colors or copy in components.
- Don't build contact or catering features until they are asked for.
- Don't add a dependency without saying why an existing one cannot do the job.
