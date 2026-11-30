import { useEffect, useRef, useState } from 'react'

/**
 * Tracks which page section is currently visible in the viewport using
 * IntersectionObserver so the navigation bar highlights the active link
 * reliably in both scroll directions.
 *
 * @param {string[]} sectionIds - Ordered list of DOM section IDs to observe.
 * @param {boolean} enabled - Re-attaches observers when returning to the landing view.
 * @returns {string} The currently active section ID.
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')
  const ratiosRef = useRef(new Map())

  useEffect(() => {
    if (
      !enabled ||
      !sectionIds.length ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return undefined
    }

    const ratios = ratiosRef.current
    ratios.clear()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          )
        })

        // Pick the observed section with the highest current intersection ratio
        let bestId = ''
        let bestRatio = 0
        sectionIds.forEach((id) => {
          const ratio = ratios.get(id) ?? 0
          if (ratio >= bestRatio && ratio > 0) {
            bestRatio = ratio
            bestId = id
          }
        })

        if (bestId) {
          setActiveId(bestId)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      },
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds, enabled])

  return activeId
}
