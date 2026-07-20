import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { SiteNav } from '@/components/sections/site-nav'

export default function Home() {
  const currentYear = new Date().getFullYear()

  return (
    <main id="main" className="overflow-x-hidden">
      <SiteNav />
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
