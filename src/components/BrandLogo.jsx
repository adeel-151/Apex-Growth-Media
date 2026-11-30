/**
 * BrandLogo Component
 *
 * Renders the geometric Apex Growth Media emblem extracted from src/assets/logo.pdf
 * alongside the optional brand wordmark and tagline.
 *
 * Strictly uses official brand colours:
 *   - Teal: #37AB9C (outer chevron)
 *   - Black: #231F20 / Light Grey: #E9E9E9 (inner legs & typography, adapting to surface)
 */
export function BrandLogo({
  variant = 'light',
  showWordmark = true,
  showTagline = false,
  markClassName = 'h-8 w-auto',
  className = '',
}) {
  const isDarkSurface = variant === 'dark'
  const primaryInk = isDarkSurface ? '#E9E9E9' : '#231F20'
  const textColorClass = isDarkSurface ? 'text-brand-grey' : 'text-brand-black'
  const taglineColorClass = isDarkSurface
    ? 'text-brand-grey/75'
    : 'text-brand-black/70'

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Exact vector coordinates normalized from src/assets/logo.pdf */}
      <svg
        viewBox="0 0 229.39 199.35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${markClassName}`}
        aria-hidden={showWordmark ? 'true' : undefined}
        role={showWordmark ? undefined : 'img'}
        aria-label={showWordmark ? undefined : 'Apex Growth Media'}
      >
        {/* Outer Teal Chevron */}
        <path
          d="M 206.47 159.47 L 183.48 159.47 L 114.72 39.87 L 45.92 159.47 L 22.92 159.47 L 114.70 0.00 Z"
          fill="#37AB9C"
        />
        {/* Inner Right Peak & Foot */}
        <path
          d="M 229.39 199.35 L 160.40 199.35 L 103.20 99.83 L 114.70 79.82 L 171.95 179.41 L 217.93 179.41 Z"
          fill={primaryInk}
        />
        {/* Inner Left Wing & Foot */}
        <path
          d="M 68.99 199.34 L 0.00 199.34 L 11.46 179.40 L 57.45 179.40 L 91.70 119.83 L 103.20 139.82 Z"
          fill={primaryInk}
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-sm font-semibold tracking-[-0.02em] sm:text-base ${textColorClass}`}
          >
            Apex Growth Media
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[11px] font-medium tracking-normal ${taglineColorClass}`}
            >
              Where Vision Becomes Digital
            </span>
          )}
        </span>
      )}
    </span>
  )
}
