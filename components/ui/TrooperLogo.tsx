type TrooperLogoProps = {
  className?: string
  /** @deprecated Kept for call-site compat; wordmark is a single image. */
  characterClassName?: string
  /** @deprecated Kept for call-site compat; wordmark is a single image. */
  textClassName?: string
  asLink?: boolean
  priority?: boolean
  /** Fixes the wordmark for a surface that does not follow the page theme. */
  theme?: 'light' | 'dark'
}

export default function TrooperLogo({
  className = '',
  asLink = false,
  priority = false,
  theme,
}: TrooperLogoProps) {
  // ?v=9 is the vector wordmark. The query busts the earlier raster.
  const mark = (dark: boolean, only = '') => (
    <img
      src={dark ? '/images/trooper-wordmark-dark.svg?v=9' : '/images/trooper-wordmark.svg?v=9'}
      alt=""
      width={123}
      height={31}
      className={`block h-7 w-auto object-left object-contain sm:h-8 ${className} ${only}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'low'}
      decoding="async"
      aria-hidden
    />
  )
  const content = theme ? (
    mark(theme === 'dark')
  ) : (
    <>
      {mark(false, 'theme-only-light')}
      {mark(true, 'theme-only-dark')}
    </>
  )

  if (asLink) {
    return (
      <a href="/" className="inline-flex shrink-0 items-center" aria-label="Trooper">
        {content}
      </a>
    )
  }

  return content
}
