# Deploy checklist (stratai.io)

Added 2026-12-08, after the four service pages went live in their OLD database version while localhost showed the new ones.

**Why it happened:** `src/app/services/[slug]/page.js` listed the four services in `generateStaticParams`, so the production build prerendered the old database page at the same address as the designed fixed routes (`src/app/services/<slug>/page.js`). A dev server lets the fixed route win, so localhost looked right. Fixed by leaving those four slugs out of the list (`FIXED_PAGE_SLUGS`).

**Rule:** a green build and 200 status codes do not prove the live site is the localhost site. Compare the pages.

1. Run the local checks on localhost: `check-colours`, `check-design`, `check-copy`, `check-links`, `check-redirects`, `check-tags` (all in `scripts/`).
2. Commit on a new branch, push, wait for the Vercel preview to be READY.
3. Compare the preview with localhost, page by page. The preview is protected, so get a cookie from a share link first:
   `CHECK_COOKIE="_vercel_jwt=..." node scripts/check-live-matches-local.mjs https://<preview>.vercel.app`
   It must print `EVERY PAGE MATCHES` (title, description, canonical, h1, h2 list and at least 90% of the visible words equal on all pages in the sitemap).
4. Only then fast-forward `main` (`git push origin <commit>:main`) and wait for the production deploy to be READY.
5. Compare the live site with localhost: `node scripts/check-live-matches-local.mjs https://stratai.io` must print `EVERY PAGE MATCHES`. Then `check-redirects`, `check-links` and `check-tags` against `https://stratai.io`, and open two or three pages in the browser.
6. If any page differs, fix it before saying it is live. Never report "deployed" on status codes alone.

Watch for the same trap anywhere a `[slug]` route sits next to a fixed route with the same address (today only `services/`). Dev mode hides it; only a hosted build shows it.
