const isDev = process.env.NODE_ENV !== 'production'

// Headers sent with every page. The Content-Security-Policy is REPORT-ONLY for now: the browser lists anything it
// would block in the console, but nothing is blocked, so a missed source can not break a page. Once a full
// browse of the site shows no violations, rename the key to 'Content-Security-Policy' to enforce it.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval' " : ''}https://www.googletagmanager.com https://www.google-analytics.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://cinlfqmiiabwmeunowol.supabase.co https://img.youtube.com https://i.ytimg.com https://i.postimg.cc https://www.google-analytics.com https://www.googletagmanager.com https://*.google.com https://*.gstatic.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://cinlfqmiiabwmeunowol.supabase.co https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // The CMS does not embed the site, so only our own pages may frame it (stops clickjacking).
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cinlfqmiiabwmeunowol.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    // Only the default, safest output format. AVIF and SVG are not used, so the image optimiser never has to
    // process either (the open Next.js image advisories concern those two formats).
    formats: ['image/webp'],
    dangerouslyAllowSVG: false,
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  // Every page address ends with a closing slash (/contact/), as the "StratAI 301 Redirect Sheet" asks.
  // Next.js's own slash redirect is a 308, so it is switched off: src/middleware.js sends the 301s itself,
  // together with every renamed address (see src/lib/urlRules.js), each in a single hop.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig
