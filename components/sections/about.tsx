'use client'

import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'

interface StackItem {
  name: string
  production: boolean
}

const stackManifest: { category: string; items: StackItem[] }[] = [
  {
    category: 'Languages',
    items: [
      { name: 'TypeScript', production: true },
      { name: 'JavaScript', production: true },
      { name: 'PHP', production: true },
      { name: 'SQL', production: true },
      { name: 'Java', production: false },
      { name: 'C#', production: false },
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Node.js / Express', production: true },
      { name: 'Laravel 12', production: true },
      { name: 'PostgreSQL', production: true },
      { name: 'MySQL', production: true },
      { name: 'Prisma ORM', production: true },
      { name: 'Inertia.js', production: true },
      { name: 'Redis', production: false },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React 18/19', production: true },
      { name: 'Tailwind CSS', production: true },
      { name: 'shadcn/ui · Radix', production: true },
      { name: 'Recharts', production: true },
      { name: 'Vite', production: false },
    ],
  },
  {
    category: 'Delivery & Testing',
    items: [
      { name: 'Docker', production: true },
      { name: 'GitHub Actions', production: true },
      { name: 'Playwright', production: true },
      { name: 'Jest / Vitest', production: true },
      { name: 'Pest PHP', production: true },
      { name: 'k6 load testing', production: true },
      { name: 'Trivy / Gitleaks', production: true },
      { name: 'Laravel Forge', production: false },
    ],
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-4" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading eyebrow="About" title="Who I am and how I work" />
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          <ScrollReveal delay={0.1}>
            <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m an IT student who has shipped two production systems: a{' '}
                <strong className="text-foreground font-medium">Material Management System</strong> I
                built alone in three months for Titan Collection and Credit Management Inc. (Node.js,
                React, PostgreSQL), replacing company-wide Excel tracking for 11–20 daily users, and a{' '}
                <strong className="text-foreground font-medium">Laravel 12 enrollment system</strong>{' '}
                built with a team of four for a real school.
              </p>
              <p>
                The way I work: every feature lands with tests, every push runs through CI with
                security scanning, and every action that matters gets audit-logged. I build systems
                meant to be operated, not just demoed: role-based access control, billing pipelines,
                document workflows, and dashboards people rely on daily.
              </p>
              <p>
                I&apos;m looking for a{' '}
                <strong className="text-foreground font-medium">full-time or remote junior role</strong>{' '}
                where that delivery discipline is useful from day one.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border flex-wrap gap-2">
                <span className="record-label text-primary">Stack manifest</span>
                <span className="font-mono text-xs text-muted-foreground">
                  <span className="text-ok">✓</span> shipped to production
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 p-5 md:p-6">
                {stackManifest.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3">
                      {group.category}
                    </h3>
                    <ul className="space-y-1.5 font-mono text-sm">
                      {group.items.map((item) => (
                        <li key={item.name} className="flex items-baseline gap-2.5">
                          {item.production ? (
                            <span className="text-ok shrink-0" aria-hidden="true">✓</span>
                          ) : (
                            <span className="text-muted-foreground/60 shrink-0" aria-hidden="true">·</span>
                          )}
                          <span className={item.production ? 'text-foreground/90' : 'text-muted-foreground'}>
                            {item.name}
                          </span>
                          {item.production && <span className="sr-only">(used in production)</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
