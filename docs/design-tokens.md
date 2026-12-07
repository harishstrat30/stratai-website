# StratAI design tokens (Priority 5, 4 Dec 2026)

Everything lives in `src/app/globals.css` (`:root`). Checked by `node scripts/check-design.mjs`.

## Hero rule

| Page type | Hero | Pages |
|---|---|---|
| **Hub** (a page that leads to other pages) | near-black `--bg-dark` | Home, Services, Solutions, Industries, Case studies, Knowledge hub, Blog, Claude Zone (Claude solutions) |
| **Detail, article, form or tool** | cream `--bg2` | every solution, industry and service page, case studies, blog articles, About, How we work, Free AI audit, Testimonials, Contact, Claude partner, Claude implementation, Claude training, Vendor domain test |

Text on a near-black hero is white, the eyebrow is orange, the ghost button has a white outline. On cream the heading is black, the intro is `--text2`, the eyebrow uses `--orange-ink`. The shared `Hero` in `components/pages/blocks.jsx` does both (`dark` prop).

## Colours

- `--bg-dark` **#0D0D0D**: every large dark surface (hero, dark sections, footer, top strip). Pure `#000000` stays for text, headings, the logo and the video frames.
- Everything else is unchanged from the business-card palette (orange `#FD6907`, grey `#5D5E60`, white `#FEFEFE`).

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

## Buttons

One button: Inter 15px / 600, padding 13px 24px, line height 1.2 (46px high), radius `--r-btn`. Primary = orange with black text. Ghost = transparent with a black outline (white on a dark section). Filter chips and tags are a different component and use `--r-pill`.
