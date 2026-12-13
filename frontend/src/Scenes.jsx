// Editorial painterly landscape scenes of DIY (16:9 WebP assets in /art/).

export const ART_PATHS = {
  hero: '/art/hero-jogja.webp',
  Sleman: '/art/sleman.webp',
  'Kota Yogyakarta': '/art/kota-yogyakarta.webp',
  Bantul: '/art/bantul.webp',
  Gunungkidul: '/art/gunungkidul.webp',
  'Kulon Progo': '/art/kulon-progo.webp',
  search: '/art/search-jogja.webp',
}

// Kawung (four-petal batik motif) brand mark. Proposed mark, swap here if a real logo arrives.
export function KawungMark({ size = 32, ground = '#5a3214', petal = '#d9961a', eye = '#faf4e8' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="kawung-mark">
      <circle cx="20" cy="20" r="20" fill={ground} />
      <ellipse cx="20" cy="10" rx="5" ry="8" fill={petal} />
      <ellipse cx="20" cy="30" rx="5" ry="8" fill={petal} />
      <ellipse cx="10" cy="20" rx="8" ry="5" fill={petal} />
      <ellipse cx="30" cy="20" rx="8" ry="5" fill={petal} />
      <circle cx="20" cy="20" r="2.5" fill={eye} />
    </svg>
  )
}

export function KawungBand({ height = 56 }) {
  return (
    <svg className="kawung-band" width="100%" height={height} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`kawung-${height}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#5a3214" />
          <ellipse cx="20" cy="9" rx="5.5" ry="9" fill="#d9961a" />
          <ellipse cx="20" cy="31" rx="5.5" ry="9" fill="#d9961a" />
          <ellipse cx="9" cy="20" rx="9" ry="5.5" fill="#d9961a" />
          <ellipse cx="31" cy="20" rx="9" ry="5.5" fill="#d9961a" />
          <circle cx="20" cy="20" r="2.5" fill="#faf4e8" />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#kawung-${height})`} />
    </svg>
  )
}

export function HeroScene({ alt = '' }) {
  return (
    <img
      src={ART_PATHS.hero}
      alt={alt}
      width="1920"
      height="1072"
      className="scene hero-art"
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />
  )
}

export function RegionScene({ name, alt = '', className = 'scene region-art', loading = 'lazy' }) {
  const src = ART_PATHS[name]
  if (!src) return null
  return (
    <img
      src={src}
      alt={alt}
      width="1200"
      height="670"
      className={className}
      loading={loading}
      decoding="async"
    />
  )
}
