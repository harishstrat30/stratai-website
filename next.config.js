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
  },
  // Every page address ends with a closing slash (/contact/), as the "StratAI 301 Redirect Sheet" asks.
  // Next.js's own slash redirect is a 308, so it is switched off: src/middleware.js sends the 301s itself,
  // together with every renamed address (see src/lib/urlRules.js), each in a single hop.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig
