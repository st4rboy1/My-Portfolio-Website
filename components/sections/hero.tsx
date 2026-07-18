'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Download } from 'lucide-react'

const verificationLines = [
  { kind: 'check' as const, text: '2 systems running in production' },
  { kind: 'check' as const, text: '109/109 automated tests passing' },
  { kind: 'check' as const, text: '40+ REST endpoints — solo build' },
  { kind: 'check' as const, text: '1,575+ commits — team capstone' },
  { kind: 'status' as const, text: 'open to full-time & remote roles' },
]

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    section?.scrollIntoView({ behavior: 'smooth' })
  }

  // Reduced motion must only change timing, never rendered styles:
  // branching on it in `initial`/variant states makes the SSR HTML
  // differ from the client render and breaks hydration.
  const container = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: 0.45, delayChildren: 0.8 },
    },
  }

  const line = {
    hidden: { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.25 } },
  }

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay },
  })

  return (
    <section className="min-h-[92vh] flex items-center px-4 pt-28 pb-16 md:pt-20">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        {/* Identity */}
        <div>
          <motion.p {...fadeUp(0)} className="record-label text-primary mb-6">
            Full-Stack Developer · Metro Manila
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-mono text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6"
          >
            Christian Kyle
            <br />
            Masangcay<span className="text-primary">.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-10"
          >
            I build web systems and keep them running in production: two
            deployed systems, one built solo end to end, both shipped with
            CI/CD pipelines, security scanning, and multi-layer test suites.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="focus-ring px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              View the work
            </button>
            <a
              href="/resume.pdf"
              download="Christian-Kyle-Masangcay-Resume.pdf"
              className="focus-ring inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border font-mono text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="focus-ring py-3 rounded-lg font-mono text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Get in touch
            </button>
          </motion.div>
        </div>

        {/* Verification run */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.5 }}
          className="rounded-lg border border-border bg-card"
          aria-label="Portfolio highlights, presented as a passing verification run"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
            <span className="font-mono text-xs text-muted-foreground">ck@manila · verification</span>
            <span className="font-mono text-xs text-muted-foreground">gmt+8</span>
          </div>

          <motion.ul
            variants={container}
            initial="hidden"
            animate="visible"
            className="p-4 md:p-5 space-y-2.5 font-mono text-sm"
          >
            {verificationLines.map((entry) => (
              <motion.li key={entry.text} variants={line} className="flex items-baseline gap-2.5">
                {entry.kind === 'check' && (
                  <>
                    <span className="text-ok shrink-0" aria-hidden="true">✓</span>
                    <span className="text-foreground/90">{entry.text}</span>
                  </>
                )}
                {entry.kind === 'status' && (
                  <>
                    <span
                      className="w-2 h-2 rounded-full bg-primary shrink-0 self-center animate-pulse motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    <span className="text-primary">{entry.text}</span>
                  </>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
