'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X, Moon, Sun, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

interface NavbarProps {
  activeSection: string
  scrolled?: boolean
}

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

export function Navbar({ activeSection, scrolled = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // next-themes only resolves the stored theme after mount, so `theme` is
  // undefined for the server render and the first client render alike. Falling
  // back to dark keeps both in agreement — the toggle can render immediately
  // instead of popping in and shifting the nav.
  const isDark = theme !== 'light'

  // Section links are real anchors now, so the browser does the scrolling —
  // `scroll-behavior: smooth` in globals.css, and it drops to an instant jump
  // under prefers-reduced-motion. This only has to dismiss the mobile menu.
  const closeMenu = () => setIsOpen(false)

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding,background-color,border-color] duration-300 ${
        scrolled
          ? 'py-3 bg-background/90 backdrop-blur-sm border-b border-border'
          : 'py-5 md:py-6 border-b border-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          className="focus-ring font-mono text-base font-semibold tracking-tight"
          aria-label="Kyle Masangcay — scroll to top"
        >
          Kyle Masangcay<span className="text-primary">.</span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`focus-ring font-mono text-sm transition-colors relative ${
                activeSection === item.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
              {activeSection === item.id ? (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-px bg-primary"
                  transition={shouldReduceMotion ? { duration: 0 } : undefined}
                />
              ) : null}
            </a>
          ))}

          {/* Download CV */}
          <a
            href="/resume.pdf"
            download="Christian-Kyle-Masangcay-Resume.pdf"
            className="focus-ring inline-flex items-center gap-1.5 font-mono text-sm px-3 py-1.5 rounded-lg border border-border text-foreground hover:border-primary/60 hover:text-primary transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            CV
          </a>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="focus-ring p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            suppressHydrationWarning
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="focus-ring md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
          aria-haspopup="menu"
        >
          {isOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        id="mobile-navigation-menu"
        className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 rounded-lg overflow-hidden overscroll-contain border border-border bg-background/95 backdrop-blur-sm"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        // `inert` (not just pointer-events) so the closed menu leaves the tab
        // order — it is still in the DOM behind the collapsed panel.
        inert={!isOpen}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className={`focus-ring px-4 py-3 font-mono text-sm text-left transition-colors border-b border-border last:border-b-0 ${
                activeSection === item.id
                  ? 'text-primary bg-card'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card'
              }`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}

          {/* Mobile Download CV */}
          <a
            href="/resume.pdf"
            download="Christian-Kyle-Masangcay-Resume.pdf"
            className="focus-ring px-4 py-3 font-mono text-sm text-left transition-colors border-t border-border flex items-center gap-2 text-primary hover:bg-card"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download CV
          </a>

          {/* Mobile Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="focus-ring px-4 py-3 font-mono text-sm text-left transition-colors border-t border-border flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-card"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            suppressHydrationWarning
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Light mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>Dark mode</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </nav>
  )
}
