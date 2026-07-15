'use client'

import { motion } from 'framer-motion'
import { Menu, X, Moon, Sun, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

interface NavbarProps {
  activeSection: string
}

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

export function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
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
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="focus-ring font-mono text-base font-semibold tracking-tight"
          aria-label="Kyle Masangcay — scroll to top"
        >
          Kyle Masangcay<span className="text-primary">.</span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`focus-ring font-mono text-sm transition-colors relative ${
                activeSection === item.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-px bg-primary"
                />
              )}
            </button>
          ))}

          {/* Download CV */}
          <a
            href="/resume.pdf"
            download="Christian-Kyle-Masangcay-Resume.pdf"
            className="focus-ring inline-flex items-center gap-1.5 font-mono text-sm px-3 py-1.5 rounded-lg border border-border text-foreground hover:border-primary/60 hover:text-primary transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            CV
          </a>

          {/* Theme Toggle */}
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="focus-ring p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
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
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        id="mobile-navigation-menu"
        className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 rounded-lg overflow-hidden border border-border bg-background/95 backdrop-blur-sm"
        initial={{ opacity: 0, y: -10 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-3 font-mono text-sm text-left transition-colors border-b border-border last:border-b-0 ${
                activeSection === item.id
                  ? 'text-primary bg-card'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card'
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Mobile Download CV */}
          <a
            href="/resume.pdf"
            download="Christian-Kyle-Masangcay-Resume.pdf"
            className="px-4 py-3 font-mono text-sm text-left transition-colors border-t border-border flex items-center gap-2 text-primary hover:bg-card"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>

          {/* Mobile Theme Toggle */}
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="px-4 py-3 font-mono text-sm text-left transition-colors border-t border-border flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-card"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark mode</span>
                </>
              )}
            </button>
          )}
        </div>
      </motion.div>
    </nav>
  )
}
