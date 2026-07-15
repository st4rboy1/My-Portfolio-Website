'use client'

import Image from 'next/image'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface Project {
  title: string
  description: string
  fullDescription?: string
  features?: string[]
  myRole?: string
  tags: string[]
  image: string
  github: string
  live: string
  meta?: string
  status?: string
  isPartOfCapstone?: boolean
}

const GITHUB_REPO = 'https://github.com/st4rboy1'

const projects: Project[] = [
  {
    title: 'Material Management System',
    description:
      'Solo-built 12-module Material Management System deployed at Titan Collection and Credit Management Inc., replacing company-wide Excel-based inventory tracking for 11–20 active users. Delivered production-ready within 3 months.',
    fullDescription:
      'A comprehensive, production-ready Material Management System built solo in 3 months for Titan Collection and Credit Management Inc. Replaces Excel-based inventory tracking with a real-time analytics dashboard, purchase order lifecycle management, automated low-stock email alerts, and a full audit log — providing management visibility previously unavailable.',
    myRole:
      'Sole developer — owned all frontend, backend, database design, and internal server deployment. Built React 18 + TypeScript frontend, Node.js/Express backend with 40+ REST endpoints, PostgreSQL via Prisma ORM, Docker deployment, and a GitHub Actions CI/CD pipeline with 4 security tools and 109 automated tests (unit, integration, component, E2E with Playwright, load with k6).',
    features: [
      '12 fully integrated modules',
      'Real-time analytics dashboard',
      'Purchase order lifecycle management',
      'Automated low-stock email alerts',
      'Full audit log & activity tracking',
      '40+ REST endpoints (Node.js/Express)',
      '109 automated tests across 5 layers',
      '4 security tools in CI/CD pipeline',
    ],
    tags: ['React 18', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Docker', 'GitHub Actions', 'Playwright', 'k6'],
    image: '/projects/material-management-system.jpg',
    github: GITHUB_REPO,
    live: '',
    meta: 'Solo build · internship',
    status: 'in production',
  },
  {
    title: 'Web-Based Enrollment System',
    description:
      'Production-grade enrollment system for Christian Bible Heritage Learning Center built with a team of 4. Covers the full student enrollment lifecycle: multi-role access control, billing & invoicing, document management, email notifications, and PDF report generation.',
    fullDescription:
      'A comprehensive, production-grade enrollment system built for Christian Bible Heritage Learning Center. Handles the full student enrollment lifecycle with sophisticated role-based access control, financial management, document verification, and automated communications. Built with a team of 4, deployed via Docker and GitHub Actions CI/CD.',
    myRole:
      'Key contributor with the team (1,575+ commits total). Built multi-role authorization (5 roles, 11 access control policies), billing, invoicing, payment tracking, document management, and 16-type email notification system via Resend. Contributed to CI/CD pipeline with 7 parallel GitHub Actions jobs and 50% minimum coverage across 163 test files.',
    features: [
      'Multi-role authorization — 5 roles, 11 policies',
      'Guardian & student management interface',
      'Automated billing and invoice generation',
      'Document upload and verification workflows',
      'Email notification system — 16 types via Resend',
      'PDF report generation (DomPDF)',
      'Docker containerization + GitHub Actions CI/CD',
      '163 test files, Pest PHP + PHPStan/Larastan',
    ],
    tags: ['Laravel 12', 'React 18', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Docker'],
    image: '/projects/enrollment-system.jpg',
    github: GITHUB_REPO,
    live: '',
    meta: 'Team of 4 · capstone',
    status: 'in production',
  },
  {
    title: 'TrustABro Website',
    description:
      'A responsive business website for TrustABro focused on clear service presentation, mobile-friendly sections, and a conversion-oriented contact flow.',
    fullDescription:
      'A polished website built for TrustABro with a strong emphasis on clean layout, responsive design, and user-friendly navigation. The project presents the brand clearly and makes it easy for visitors to understand the offering and get in touch.',
    myRole:
      'Developed the website structure, responsive sections, and content presentation to keep the experience clear across desktop and mobile.',
    tags: ['Website Design', 'Responsive UI', 'Frontend Development'],
    image: '/projects/trustabro-website.jpg',
    github: 'https://github.com/st4rboy1/TrustABro-Website',
    live: 'https://trust-a-bro-website.vercel.app/#how-it-works',
    meta: 'Client website',
    status: 'live',
  },
  {
    title: 'Digital Equity Website',
    description:
      'A responsive website for Digital Equity designed to present information clearly, support accessibility, and work well across screen sizes.',
    fullDescription:
      'A modern website experience for Digital Equity that focuses on clear communication, responsive layouts, and accessible presentation. The project is structured to help visitors quickly understand the content and navigate through the site smoothly.',
    myRole:
      'Built the front-facing website experience with attention to structure, readability, and responsive behavior.',
    tags: ['Website Design', 'Accessibility', 'Responsive UI'],
    image: '/projects/digital-equity-website.jpg',
    github: 'https://github.com/st4rboy1/Digital-Equity-Website',
    live: 'https://digital-equity-two.vercel.app/',
    meta: 'Client website',
    status: 'live',
  },
]

const moduleProjects: Project[] = [
  {
    title: 'Billing & Invoice Module',
    description:
      'Guardian-focused billing system with automated invoice generation, payment tracking, and email notifications.',
    fullDescription:
      'A sophisticated billing module designed for guardians to manage tuition and fees. Automates invoice generation, tracks payment status, and sends timely notifications about pending and confirmed payments.',
    myRole: 'Sole developer for this module. Built the invoice generation pipeline, PDF export, and payment status tracking from scratch.',
    features: [
      'Automated invoice generation on enrollment',
      'Payment status tracking & history',
      'Email notifications for invoices and reminders',
      'Guardian portal for viewing invoices',
      'PDF invoice download via DomPDF',
      'Comprehensive financial reporting dashboard',
    ],
    tags: ['Laravel 12', 'React 18', 'DomPDF', 'MySQL'],
    image: '',
    github: GITHUB_REPO,
    live: '',
    isPartOfCapstone: true,
  },
  {
    title: 'Multi-Role Authorization',
    description:
      'Granular access control for 5 user roles — Super Admin, Admin, Registrar, Guardian, and Student — using Spatie Laravel Permission.',
    fullDescription:
      'Built with Spatie Laravel Permission, this module provides granular role-based access control across all system features. Each role has specific permissions tuned to their responsibilities, with activity logging and audit trails.',
    myRole: 'Designed the permission matrix and implemented role assignment, guards, and middleware across the entire application.',
    features: [
      'Super Admin — full system control',
      'Admin — system management and reporting',
      'Registrar — student records management',
      'Guardian — financial and student info access',
      'Student — personal records and account',
      'Granular permission assignment per role',
      'Activity logging and audit trails',
    ],
    tags: ['Laravel 12', 'Spatie Permission', 'MySQL'],
    image: '',
    github: GITHUB_REPO,
    live: '',
    isPartOfCapstone: true,
  },
  {
    title: 'Document Management',
    description:
      'Upload, verify, and reject student documents with a full approval workflow — integrated into the enrollment system.',
    fullDescription:
      'Handles student record documentation with a complete verification workflow. Documents uploaded by guardians are reviewed by administrators, and can be approved or rejected with structured feedback.',
    myRole: 'Built the document upload UI, verification dashboard, and rejection feedback mechanism.',
    features: [
      'Document upload interface for guardians',
      'Document categorization and organization',
      'Admin verification workflow',
      'Rejection with structured feedback',
      'Document history and version tracking',
      'Secure file storage and retrieval',
    ],
    tags: ['React 18', 'Laravel 12', 'MySQL'],
    image: '',
    github: GITHUB_REPO,
    live: '',
    isPartOfCapstone: true,
  },
  {
    title: 'Email Notification System',
    description:
      '16-type automated notification system for enrollment status, document updates, payment events, and system announcements.',
    fullDescription:
      'Keeps all stakeholders informed with 16 distinct notification types covering enrollment progress, document status, payments, and system events. Built with queued jobs for reliability.',
    myRole: 'Designed the notification taxonomy and implemented queued mail delivery, template system, and notification logs.',
    features: [
      'Enrollment & admission status notifications',
      'Document verification alerts',
      'Payment reminders and confirmations',
      'System announcement distribution',
      'Customizable email templates',
      'Queued delivery and notification history',
    ],
    tags: ['Laravel 12', 'Laravel Mail', 'Queue'],
    image: '',
    github: GITHUB_REPO,
    live: '',
    isPartOfCapstone: true,
  },
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showModules, setShowModules] = useState(false)

  return (
    <section id="projects" className="py-20 md:py-28 px-4" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Projects"
            title="Shipped work"
            description="Two production systems and two client websites."
          />
        </ScrollReveal>

        {/* Featured projects */}
        <div className="space-y-8 md:space-y-10 mb-10 md:mb-14">
          {projects.map((project) => (
            <ScrollReveal key={project.title} delay={0.05}>
              <article
                onClick={() => setSelectedProject(project)}
                className="group rounded-lg border border-border bg-card overflow-hidden cursor-pointer transition-colors hover:border-primary/50"
              >
                {/* Metadata row */}
                <div className="flex items-center justify-between px-5 md:px-6 py-2.5 border-b border-border flex-wrap gap-2">
                  <span className="record-label text-muted-foreground">{project.meta}</span>
                  <span className="font-mono text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ok inline-block" aria-hidden="true" />
                    <span className="text-ok">{project.status}</span>
                  </span>
                </div>

                <div className="md:grid md:grid-cols-2">
                  <div className="relative h-56 md:h-auto md:min-h-[300px] overflow-hidden border-b md:border-b-0 md:border-r border-border">
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="font-mono text-xl md:text-2xl font-semibold mb-3 text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-base text-muted-foreground mb-5 leading-relaxed">{project.description}</p>

                    <p className="font-mono text-xs text-muted-foreground leading-relaxed mb-6">
                      {project.tags.join(' · ')}
                    </p>

                    <div className="flex gap-5 items-center">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="focus-ring inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline underline-offset-4"
                      >
                        <Github className="w-4 h-4" />
                        View code
                      </a>
                      <span className="font-mono text-sm text-muted-foreground flex items-center gap-1 group-hover:text-foreground transition-colors">
                        Full details
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Capstone sub-modules */}
        <ScrollReveal delay={0.1}>
          <div className="rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-3">
              <div>
                <h3 className="font-mono text-lg font-semibold text-foreground">Enrollment system sub-modules</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Modules I built inside the enrollment system above — each a significant piece of engineering on its own.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModules(!showModules)}
                className="focus-ring font-mono text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 flex-shrink-0"
                aria-expanded={showModules}
              >
                {showModules ? 'Hide modules' : 'Show modules'}
                <ChevronRight className={`w-4 h-4 transition-transform ${showModules ? 'rotate-90' : ''}`} />
              </button>
            </div>

            <p className="font-mono text-xs text-muted-foreground">
              {moduleProjects.map((m) => m.title).join(' · ')}
            </p>

            {showModules && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="grid md:grid-cols-2 gap-4 mt-6"
              >
                {moduleProjects.map((project) => (
                  <button
                    type="button"
                    key={project.title}
                    onClick={() => setSelectedProject(project)}
                    className="focus-ring text-left rounded-lg border border-border bg-background p-5 transition-colors hover:border-primary/50"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <h4 className="font-mono text-base font-semibold text-foreground">{project.title}</h4>
                      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{project.description}</p>
                    <p className="font-mono text-xs text-muted-foreground">{project.tags.join(' · ')}</p>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </ScrollReveal>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="font-mono text-2xl font-semibold">{selectedProject.title}</DialogTitle>
                {selectedProject.isPartOfCapstone && (
                  <p className="text-sm text-muted-foreground">Part of the Web-Based Enrollment System capstone</p>
                )}
              </DialogHeader>

              <div className="space-y-6">
                {selectedProject.image && (
                  <div className="rounded-lg overflow-hidden h-64 relative border border-border">
                    <Image
                      src={selectedProject.image}
                      alt={`${selectedProject.title} screenshot`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="record-label text-primary">Overview</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.fullDescription || selectedProject.description}
                  </p>
                </div>

                {selectedProject.myRole && (
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <h3 className="record-label text-primary mb-2">My contribution</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selectedProject.myRole}</p>
                  </div>
                )}

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="record-label text-primary">Key features</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-baseline gap-2.5">
                          <span className="text-ok font-mono text-sm shrink-0" aria-hidden="true">✓</span>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="record-label text-primary">Technologies</h3>
                  <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                    {selectedProject.tags.join(' · ')}
                  </p>
                </div>

                <div className="flex gap-3 pt-2 flex-wrap">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${selectedProject.title} on GitHub`}
                    className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    View code on GitHub
                  </a>
                  {selectedProject.live ? (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${selectedProject.title}`}
                      className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground hover:border-primary/60 hover:text-primary transition-colors font-mono text-sm font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open live site
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-sm text-muted-foreground">
                      Internal system — no public demo
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
