'use client'

import { Navbar } from '@/components/sections/navbar'
import { useNavState } from '@/hooks/use-nav-state'

/**
 * Owns the scroll state so the page itself can stay a server component.
 * Navbar stays presentational — it takes what it renders as props.
 */
export function SiteNav() {
  const { activeSection, scrolled } = useNavState()

  return <Navbar activeSection={activeSection} scrolled={scrolled} />
}
