'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  duration?: number
}

// Every reveal on the page shares one observer. A dozen instances each with
// their own IntersectionObserver is a dozen callbacks for the browser to
// service on the same scroll; one shared observer costs about what the first
// one did. Created lazily so importing this module stays safe on the server.
const revealCallbacks = new WeakMap<Element, () => void>()
let sharedObserver: IntersectionObserver | null = null

function getSharedObserver(): IntersectionObserver {
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        revealCallbacks.get(entry.target)?.()
        revealCallbacks.delete(entry.target)
        sharedObserver?.unobserve(entry.target)
      }
    },
    { threshold: 0.1 }
  )

  return sharedObserver
}

function observeOnce(element: Element, onReveal: () => void): () => void {
  revealCallbacks.set(element, onReveal)
  getSharedObserver().observe(element)

  return () => {
    revealCallbacks.delete(element)
    getSharedObserver().unobserve(element)
  }
}

export function ScrollReveal({ children, delay = 0, duration = 0.6 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsVisible(true)
      return
    }

    // Captured up front: reading ref.current in the cleanup can see a
    // different element than the one that was observed.
    const element = ref.current
    if (!element) return

    return observeOnce(element, () => setIsVisible(true))
  }, [shouldReduceMotion])

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  )
}
