'use client'

import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Hero } from '@/components/sections/hero'
import { Navbar } from '@/components/sections/navbar'
import { Projects } from '@/components/sections/projects'
import { useEffect, useState } from 'react'

const sectionIds = ['about', 'experience', 'projects', 'contact']

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    // The active section is the last one whose top has scrolled past a line
    // 30% down the viewport. Intersection ratios don't work here: sections
    // are taller than the viewport, so ratio thresholds never fire.
    const handleScroll = () => {
      const line = window.innerHeight * 0.3
      let current = sectionIds[0]

      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId)
        if (element && element.getBoundingClientRect().top <= line) {
          current = sectionId
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sectionIds[sectionIds.length - 1]
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <main id="main" className="overflow-x-hidden">
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-2 font-mono text-xs text-muted-foreground">
          <p>© {currentYear} Christian Kyle Masangcay</p>
          <p>Metro Manila · GMT+8</p>
        </div>
      </footer>
    </main>
  )
}
