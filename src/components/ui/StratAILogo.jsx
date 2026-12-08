/**
 * StratAI logo: the orange three-bar mark with the "stratai" wordmark, "strat" in black and "ai" in orange (two-tone version supplied 8 Dec 2026;
 * the 4 Dec 2026 version had an all-black wordmark).
 * Source artwork is vector: /public/brand/stratai-logo.svg (black "strat"), stratai-logo-white.svg (white "strat", for dark backgrounds), stratai-mark.svg (bars only).
 * PNG copies of each sit beside them for places that need a raster (emails, social cards).
 * size: height of the logo is about size * 0.95, so the old size={34} gives a ~32 px tall logo
 * dark: use the white-wordmark version for dark backgrounds
 * showText: false shows the three-bar mark alone
 * animated / showTM: kept so existing callers keep working; the artwork has no trademark sign and no entrance animation
 */
export default function StratAILogo({
  size = 32,
  dark = false,
  showText = true,
  className = '',
  style = {},
}) {
  const h = Math.round(size * 0.95)
  // full logo is 1133.04 x 215.04 (tight crop), mark is 206.8 x 193.2
  const w = showText ? Math.round(h * (1133.04 / 215.04)) : Math.round(h * (206.8 / 193.2))
  const src = showText ? (dark ? '/brand/stratai-logo-white.svg' : '/brand/stratai-logo.svg') : '/brand/stratai-mark.svg'
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', lineHeight: 0, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="StratAI" width={w} height={h} decoding="async" style={{ display: 'block', width: w, height: h }} />
    </span>
  )
}
