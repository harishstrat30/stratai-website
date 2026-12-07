// Two service pages were renamed in the new menu structure. The content still lives in the same database rows,
// so the new public URL maps back to the old row slug (the old URL 301-redirects to the new one, see src/lib/urlRules.js).
const PUBLIC_TO_DB = {
  'ai-strategy-consulting': 'ai-transformation-strategy',
  'zoho-crm-ai': 'crm-sales-intelligence',
}
const DB_TO_PUBLIC = Object.fromEntries(Object.entries(PUBLIC_TO_DB).map(([p, d]) => [d, p]))

export const serviceDbSlug = slug => PUBLIC_TO_DB[slug] || slug
export const servicePublicSlug = slug => DB_TO_PUBLIC[slug] || slug
