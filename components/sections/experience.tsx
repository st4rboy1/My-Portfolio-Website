'use client'

import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'

interface ExperienceItem {
  title: string
  company: string
  period: string
  current?: boolean
  highlights: string[]
  skills: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: 'Full Stack Developer Intern (Solo)',
    company: 'Titan Collection and Credit Management Inc. · Manila, PH',
    period: 'Feb 2026 – May 2026',
    current: false,
    highlights: [
      'Engineered a 12-module Material Management System as the sole developer, replacing company-wide Excel-based inventory tracking for 11–20 active users.',
      'Architected the full stack independently using React 18, TypeScript, Node.js/Express, PostgreSQL via Prisma ORM, Docker, and GitHub Actions.',
      'Built a CI/CD pipeline with 4 automated security tools and 109 automated tests across unit, integration, component, E2E (Playwright), and load (k6) layers.',
    ],
    skills: ['React 18', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Docker', 'GitHub Actions', 'Playwright', 'k6'],
  },
  {
    title: 'Full Stack Developer — Capstone Project',
    company: 'Christian Bible Heritage Learning Center',
    period: 'Feb 2025 – Nov 2025',
    current: false,
    highlights: [
      'Built multi-role authorization for 5 user types using Spatie Laravel Permission with 11 access control policies.',
      'Developed billing, invoicing, and payment tracking modules with invoice auto-generation and document workflows.',
      'Implemented PDF report generation, a 16-type email notification system via Resend, and CI/CD automation with 7 parallel GitHub Actions jobs.',
    ],
    skills: ['Laravel 12', 'React 18', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Docker', 'GitHub Actions', 'Pest PHP'],
  },
  {
    title: 'Junior Front-End Developer',
    company: 'Smart Hyperion · London, UK (Remote)',
    period: 'Jan 2021 – Dec 2022',
    highlights: [
      'Contributed to end-to-end design, development, and deployment of a web application.',
      'Built containerized component-based UI features using React, HTML, CSS, and JavaScript.',
      'Collaborated on implementation details and shipping updates in a remote environment.',
    ],
    skills: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 px-4" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading eyebrow="Experience" title="Delivery history" />
        </ScrollReveal>

        <div className="border-t border-border">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 0.05}>
              <article className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-10 border-b border-border">
                <div>
                  <p className="font-mono text-sm text-muted-foreground">{exp.period}</p>
                  {exp.current && (
                    <p className="font-mono text-xs text-primary mt-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" aria-hidden="true" />
                      current
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="font-mono text-lg md:text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-sm text-primary mt-1 mb-4">{exp.company}</p>

                  <ul className="space-y-2 text-base text-muted-foreground leading-relaxed mb-5 list-disc pl-5">
                    {exp.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex}>{highlight}</li>
                    ))}
                  </ul>

                  <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                    {exp.skills.join(' · ')}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
