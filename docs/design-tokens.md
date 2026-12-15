# StratAI design tokens (Priority 5, 4 Dec 2026)

Everything lives in `src/app/globals.css` (`:root`). Checked by `node scripts/check-design.mjs`.

## Hero rule

**Every page opens on the near-black `--bg-dark`, like the home page** (changed 2026-12-08; before that, hub pages were black and detail pages cream). That covers hubs and detail pages alike: Home, Services and its four service pages, Solutions and every solution page, Industries and every industry page, Case studies and every case study, Knowledge hub, Blog and every article, Claude Zone, About, How we work, Free AI audit, Testimonials, Contact, Claude partner, Claude implementation, Claude training, Vendor domain test, the 404 page.

Text on the hero is white, the eyebrow is orange, the ghost button has a white outline, cards inside the hero (forms, glance box, horizon card) stay white with dark text. Three ways to build it, all the same look:
- the shared `Hero` in `components/pages/blocks.jsx` with the `dark` prop (pages built from the shared blocks);
- the `sv-herodark` class (services-hub/styles.js) on the hero `<section>` of the `sp-` pages (About, How we work, the four service pages, the two hubs);
- a hero wrapper with `background: var(--bg-dark)` that swaps the text tokens (`--text:#fff`, `--text2`, `--text3`, `--orange-ink:var(--orange)`, `--border`) so the existing inline styles turn light (Contact, Testimonials, Knowledge hub item, Vendor test, case study, `.bt-hero` on articles).
The sections below the hero stay white and cream, so the page still alternates.

## Colours

- `--bg-dark` **#0D0D0D**: every large dark surface (hero, dark sections, footer, top strip). Pure `#000000` stays for text, headings, the logo and the video frames.
- Everything else is unchanged from the business-card palette (orange `#FD6907`, grey `#5D5E60`, white `#FEFEFE`).
- **One palette, checked.** Every hex colour typed in the source must be one of the `:root` tokens in `globals.css` (38 colours), plus pure white and the WhatsApp and LinkedIn brand colours. `node scripts/check-colours.mjs` lists any other hex with the closest palette colour. It skips `globals.css`, the CMS colour-rewrite rules in `components/blog/prepareHtml.js` (they match colours stored in old posts) and the rollback folders `components/home/` and `components/sections/`.
- **Status colours** come in families, for pills, badges and the sample dashboards. Text: `--ok` #166534, `--warn-ink` #8A5A00, `--danger-ink` #A32619, `--info-ink` #1E4F9C. Soft panel: `--ok-bg`, `--warn-bg`, `--danger-bg`, `--info-bg`. Border: `--ok-line`, `--warn-line`, `--danger-line`. Plain dots, bars and icons use `--ok`, `--warn` #D97706, `--danger` #DC2626, `--info` #2563EB.
- **On dark surfaces:** `--peach` #FF8A3D (orange text), `--dark-card` #161616, `--dark-line` #262626, `--on-dark-muted` #9A9B9D, `--danger-on-dark` #FF6B5E and `--ok-on-dark` #4ADE80 (a loss and a saving figure on dark, the home calculator).
- **Knowledge Hub types** use one map, `src/lib/typeColors.js`, shared by the list and the detail page.
- Need a new colour? Add a token to `:root` first, then use it. Typing a hex that is not in `:root` fails the check.

## Radius (four sizes)

| Token | Size | Use |
|---|---|---|
| `--r-sm` | 6px | tags, small chips, thumbnails, inner elements of a card |
| `--r-btn` | 9px | every button and form field |
| `--r-card` | 14px | every card, panel and image frame |
| `--r-pill` | 9999px | filter chips, badges, status pills |

Circles use `50%`. Hairline details (bars, bullets, code) may use 2 to 4px. Nothing else.

## Spacing

- Scale: `--sp-1` 4 · `--sp-2` 8 · `--sp-3` 12 · `--sp-4` 16 · `--sp-5` 24 · `--sp-6` 32 · `--sp-7` 48 · `--sp-8` 64.
- Section padding top and bottom: `--sec-y` 80px (standard), `--sec-y-sm` 56px (compact band, hero of a detail page), `--sec-y-lg` 96px (large hero). On phones (768px and below): 56 / 44 / 64.
- Page container: max-width 1280px, side padding `--gutter` 24px (20px on phones). The page heading starts at the same left edge as the logo on every page.

## Touch targets and small text

- **Text floor: 12px.** Nothing in the page is set below 12px, including the sample dashboards on the home and Solutions pages (they were 11px; their frame is now 226px tall so the larger text does not clip). Code samples use `font: 12px/1.5` mono and a line short enough not to be cut at 360px.
- **Links: 24px hit area** (WCAG 2.2, 2.5.8). Breadcrumb links are `inline-flex` with `min-height: 24px` (`.sp-crumb a`, `.crumbs-nav a`). On phones (768px and below) every standalone text link without a class gets `padding-block: 5px`, as do `.sp-a` and `.hp-a` (see the end of `globals.css`). Links inside a paragraph or list item are left alone.
- Review dots in the case-studies slideshow are 24px wide (`.cs-dot`).
- Accordions: the FAQ in the Claude Zone detail panel is always open (question, then answer). No plus signs, no fixed `max-height` that can cut an answer off.

## Buttons

One button: Inter 15px / 600, padding 13px 24px, line height 1.2 (46px high), radius `--r-btn`. Primary = orange with black text. Exception (2026-12-08): every "Book your free AI audit" button wears the class `.audit-btn` (globals.css) and looks the same as the button in the menu: white background, 1px orange outline, orange letters (`--audit-ink` #B84400, 4.9:1 on white; a fixed token because dark sections re-set `--orange-ink` to full orange), and on hover it fills orange with white letters (`--on-audit-btn`). The menu versions (header `.hn-cta`, the cards in the menu panels, the phone menu) use the same look. Ghost = transparent with a black outline (white on a dark section). Filter chips and tags are a different component and use `--r-pill`.

## Fonts and reading comfort (final audit, 7 Dec 2026)

- **Three families only:** Chakra Petch (headings, numbers), Inter (text), IBM Plex Mono (labels and code). Inter loads 300, 400, 500, 600 and an **italic 400**, so italic text (quotes, "Source:" lines in articles) is a real italic and not a slanted copy. Bold 700 uses the 600 face.
- **Article text:** body paragraphs and list items stop at **68ch** (`.bt-body` in `blog/templateStyles.js`), about 75 characters a line, so a wide screen never gives 100-character lines. Links in article text that carry no class use `--orange-ink` (readable orange).
- **Card excerpts** (Knowledge Hub, Blog list) use `--fs-small` (14px). Hero sub-lines (`.sv-sub`) have line height 1.4.
- **Phone link** on the contact page uses the international format, `tel:+918925313148`, so it dials correctly from any country.
- **Knowledge Hub resources with no body text** are set to `noindex, follow` so thin pages do not weigh on search results.

## Articles and case studies from the CMS (cleaned when shown, nothing written to the database)

`components/blog/prepareHtml.js` and `lib/urlRules.js` repair stored HTML on every render:

- **Colours:** the old orange, greys, pale tints and stray greens and blues are mapped to tokens (`--ok`, `--info-ink`, `--text2`, `--ok-bg`, `--info-bg`, `--orange-light`, `--bg2`). The purple category colour (#6C3483) is kept on purpose. Orange text becomes `--orange-ink`; white text on an orange cell becomes black.
- **Buttons:** a call-to-action link saved as a small mono pill (12px mono, fully round) is redrawn as the site's one button (Inter 15 / 600, 13px 24px, `--r-btn`), keeping its colours.
- **Links:** links to this site written in full (`https://stratai.io/...`) are shown as relative paths, so a visitor on a preview or a laptop stays on the site they are on; a page of this site opens in the same tab; the old StratIntel form link behind "Run the 5-Layer Domain Test" goes to `/vendor-domain-test/`; the dead energy.gov link is unwrapped (the words stay). The live StratIntel readiness assessment link is left as it is.
