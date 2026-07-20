'use client'

import { useEffect, useState } from 'react'

export const sectionIds = ['about', 'experience', 'projects', 'contact']

interface NavState {
  activeSection: string
  scrolled: boolean
}

/**
 * Tracks everything the navbar needs from scroll position behind a single
 * listener. Both values change on the same event, so they live in one state
 * object: two `useState` calls would mean two listeners and two renders.
 */
export function useNavState(): NavState {
  const [state, setState] = useState<NavState>({
    activeSection: sectionIds[0],
    scrolled: false,
  })

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0

      // The active section is the last one whose top has scrolled past a line
      // 30% down the viewport. Intersection ratios don't work here: sections
      // are taller than the viewport, so ratio thresholds never fire.
      const line = window.innerHeight * 0.3
      let activeSection = sectionIds[0]

      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId)
        if (element && element.getBoundingClientRect().top <= line) {
          activeSection = sectionId
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        activeSection = sectionIds[sectionIds.length - 1]
      }

      const scrolled = window.scrollY > 50

      setState((previous) =>
        previous.activeSection === activeSection && previous.scrolled === scrolled
          ? previous
          : { activeSection, scrolled }
      )
    }

    // Scroll fires far more often than layout can change, and the measurement
    // above forces a reflow, so coalesce bursts into one read per frame.
    const handleScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(measure)
      }
    }

    measure()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame !== 0) {
        cancelAnimationFrame(frame)
      }
    }
  }, [])

  return state
}
