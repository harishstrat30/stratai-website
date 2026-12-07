// Images uploaded to the CMS are full-size PNGs (1 to 2.3 MB each). Served as they are, one article page carried several MB of pictures.
// Anything stored in our Supabase storage bucket is sent through Next's own image optimiser instead: it returns a resized WebP
// (about 60 to 200 KB) and caches it for 30 days. The bucket is allowed in next.config.js (images.remotePatterns); the original file is untouched.

const BUCKET = 'https://cinlfqmiiabwmeunowol.supabase.co/storage/v1/object/public/'
// widths the optimiser accepts by default (next.config.js sets no custom sizes)
export const IMG_WIDTHS = [640, 1080, 1920]

export const isOptimisable = src => typeof src === 'string' && src.startsWith(BUCKET) && !/\.(svg|gif)(\?|#|$)/i.test(src)
export const optimisedUrl = (src, w = 1080, q = 75) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`
export const optimisedSrcSet = (src, widths = IMG_WIDTHS) => widths.map(w => `${optimisedUrl(src, w)} ${w}w`).join(', ')

// props for an <img> in JSX: the optimised src and srcset when the picture is ours, the plain src otherwise
export function imgProps(src, sizes) {
  if (!isOptimisable(src)) return { src }
  return { src: optimisedUrl(src), srcSet: optimisedSrcSet(src), sizes }
}
