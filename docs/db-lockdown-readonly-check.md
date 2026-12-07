# Database lockdown: read-only check (2026-12-07)

Project `cinlfqmiiabwmeunowol` (shared with the live site). Nothing was changed: only SELECT queries, the security advisor, and a read of the last 24 hours of API logs. No row contents of the at-risk tables were read, and no email addresses were read (only counts from `auth.users`).

## What the website uses

The site code (`src/`, `middleware.js`) touches these tables and views, and nothing else:

- Content, read only: `posts`, `pages`, `case_studies`, `services`, `resources`, `categories`, `team_members`, `clients`, `settings`, `site_config`, `redirects`, `nav_menus`, `nav_items`, `claude_solutions`, and the views `v_published_posts`, `v_published_pages`, `v_published_case_studies`, `v_published_resources`, `v_published_testimonials`, `v_featured_testimonials`, `v_featured_services`, `v_knowledge_hub`, `v_content_images`, `v_site_config`.
- Forms, insert only: `leads` (five forms) and `claude_solution_leads` (the Claude solutions page).
- `authors`: read only (the author box and the views).

**None of the other 14 at-risk tables appear anywhere in the site code.**

## Traffic in the last 24 hours

About 9,900 API requests. All were GETs on the content tables and views above, using the public key. There were no writes of any kind (no POST, PATCH or DELETE), and no request touched any of the 16 at-risk tables except `authors` (through views).

## The 16 at-risk tables

| Table | Rows | Lifetime writes since 2026-02-12 | Used by the site | Today's exposure |
|---|---|---|---|---|
| authors | 2 | 2 ins, 10 upd | read only | anyone can edit or delete (anon_write_authors); shows on every blog post |
| claude_solution_leads | 0 | 0 | insert only | anyone can read (anon_read_leads); no lead has ever been stored |
| lkn_listings | 63 | 74 ins, 11 del, last touched 2026-03-26 | no | RLS off: open to read and write |
| lkn_ads_pla, lkn_ads_pca, lkn_orders | 0 | 0 | no | RLS off |
| agent_logs | 0 | 0 | no | RLS off |
| agent_instructions | 7 | 7 ins, never updated | no | RLS off |
| platform_configs | 10 | 10 ins, 14 upd | no | RLS off, plus an anon_write policy that does nothing while RLS is off |
| agent_configs | 11 | 11 ins | no | anon_write + public read |
| agent_prompts | 10 | 10 ins | no | anon_write + public read |
| business_context | 39 | 39 ins | no | anon_write + public read |
| content_queue | 1 | 2 ins, 2 upd, 1 del; 11,092 lifetime reads | no | anon_write + public read |
| content_schedule | 8 | 8 ins, 10 upd | no | anon_write + public read |
| social_metrics | 10 | 10 ins | no | anon_write + public read |
| topic_notes | 0 | 0 | no | anon_write + public read |

The agent and content set looks like one content-automation tool. Whatever used it is not active in the last 24 hours. The lifetime counters cannot say who read or wrote.

## Other findings

- **Table grants:** `anon` and `authenticated` hold SELECT, INSERT, UPDATE and DELETE on every table and view (Supabase default). RLS is the only barrier, so enabling it on the 7 open tables closes them. Anything using the service-role key (the dashboard, server-side tools) bypasses RLS and keeps working. Only tools using the public key would stop.
- **Users:** one account in total (created 2026-03-26, last sign-in 2026-12-01), no new users in 30 days, one row in `admin_users`. Every write policy trusts "any signed-in user", which today means one person. Whether public sign-up is open is a dashboard setting I could not read. If it is open, anyone could sign up and then edit posts, pages and leads.
- **admin_users:** its insert, select and update policies also trust any signed-in user, so a signed-in user could add themselves as an admin.
- **Views:** four views run as their creator (SECURITY DEFINER): `v_published_posts`, `v_knowledge_hub`, `v_featured_testimonials`, `v_published_testimonials`. The other nine already use `security_invoker`. All the tables behind the four already have public read policies for published rows, so switching them is low risk. One check first: `authors` read policy is `is_active = true`, so a post whose author is inactive would lose its author name. Confirm both authors are active.
- **Auth:** leaked-password protection is off (advisor warning). `set_updated_at` has a mutable search path (advisor warning).
- **Dependencies:** `authors` has 13 foreign keys from content tables, and two update triggers. Dropping only the `anon_write_authors` policy touches none of them. The CMS keeps its own authenticated write, update and delete policies on `authors`.
- **Not checked:** `ClaudeSolutionsView.jsx` was not opened. After `anon_read_leads` is dropped, that form must insert without asking for the row back. The `leads` table already works that way (insert-only for the public, read for signed-in users), and it is the pattern to copy.

## Proposed order (not run)

**Phase A, nothing depends on these:**
1. Drop `anon_write_authors`.
2. Drop `anon_read_leads` (keep `anon_insert_leads`).
3. Enable RLS on `lkn_listings`, `lkn_ads_pla`, `lkn_ads_pca`, `lkn_orders`, `agent_logs`.
4. Switch the four views to `security_invoker`.

**Phase B, needs your answers:**
5. Enable RLS on `agent_instructions` and `platform_configs`.
6. Drop the `anon_write_*` policies on the seven agent and content tables.
7. Decide whether the public read on `agent_prompts` and `business_context` should stay.
8. Restrict signed-in writes to users listed in `admin_users`.
9. In the dashboard (yours to switch): turn off public sign-up if not needed, and turn on leaked-password protection.

Each phase comes with a rollback script rebuilt from the policy list captured in this check.

## Questions for you

1. Does any tool (an automation, an AI content agent, the CMS) write to the agent and content tables with the public key? If it uses the service-role key it is unaffected.
2. Is anything still using the `lkn_*` tables (63 listings, last touched 2026-03-26)?
3. Is public sign-up switched on in Supabase (Authentication, then Sign In / Providers)?
