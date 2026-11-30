import { useEffect, useRef, useState } from 'react'

/**
 * PageLoader Component
 *
 * Full-screen architectural preloader using the exact geometric vector paths
 * from src/assets/logo.pdf, live percentage progress, brand tagline reveal,
 * and a smooth upward curtain transition. Respects prefers-reduced-motion.
 */
export function PageLoader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (prefersReducedMotion) {
      const doneTimer = window.setTimeout(() => {
        setProgress(100)
        setExiting(true)
        window.setTimeout(() => {
          document.body.style.overflow = previousOverflow
          onDoneRef.current?.()
        }, 250)
      }, 250)

      return () => {
        window.clearTimeout(doneTimer)
        document.body.style.overflow = previousOverflow
      }
    }

    const duration = 1050
    const start = performance.now()
    let rafId = 0
    let exitTimer = 0
    let unmountTimer = 0

    const tick = (now) => {
      const elapsed = now - start
      const ratio = Math.min(elapsed / duration, 1)
      // Smooth ease-out curve for natural deceleration near 100%
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true)
          unmountTimer = window.setTimeout(() => {
            document.body.style.overflow = previousOverflow
            onDoneRef.current?.()
          }, 600)
        }, 180)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <div
      role="status"
      aria-label="Loading Apex Growth Media"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-black px-6 text-brand-grey transition-all duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting
          ? 'pointer-events-none -translate-y-full opacity-95'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Subtle radial Teal studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-brand-teal/15 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Animated Geometric Apex Vector Emblem */}
        <div className="relative flex h-24 w-28 items-center justify-center sm:h-28 sm:w-32">
          <svg
            viewBox="0 0 229.39 199.35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Outer Teal Chevron */}
            <path
              d="M 206.47 159.47 L 183.48 159.47 L 114.72 39.87 L 45.92 159.47 L 22.92 159.47 L 114.70 0.00 Z"
              fill="#37AB9C"
              className="animate-loader-part"
              style={{ animationDelay: '0ms' }}
            />
            {/* Inner Right Peak & Foot */}
            <path
              d="M 229.39 199.35 L 160.40 199.35 L 103.20 99.83 L 114.70 79.82 L 171.95 179.41 L 217.93 179.41 Z"
              fill="#E9E9E9"
              className="animate-loader-part"
              style={{ animationDelay: '120ms' }}
            />
            {/* Inner Left Wing & Foot */}
            <path
              d="M 68.99 199.34 L 0.00 199.34 L 11.46 179.40 L 57.45 179.40 L 91.70 119.83 L 103.20 139.82 Z"
              fill="#E9E9E9"
              className="animate-loader-part"
              style={{ animationDelay: '220ms' }}
            />
          </svg>
        </div>

        {/* Brand Wordmark & Tagline */}
        <p className="mt-6 font-display text-base font-semibold tracking-[0.22em] text-brand-grey uppercase sm:text-lg">
          Apex Growth Media
        </p>
        <p className="mt-1.5 text-xs font-medium tracking-wide text-brand-teal sm:text-sm">
          Where Vision Becomes Digital
        </p>

        {/* Architectural Progress Rail + Counter */}
        <div className="mt-8 w-56 sm:w-64">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-brand-grey/15">
            <div
              className="h-full bg-brand-teal transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold tracking-widest text-brand-grey/55 uppercase">
            <span>Initializing</span>
            <span className="tabular-nums text-brand-teal">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
