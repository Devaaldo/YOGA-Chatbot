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
