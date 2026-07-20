'use client'

import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export interface Project {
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

interface ProjectDialogProps {
  project: Project
  onClose: () => void
}

/**
 * Lives in its own module so Radix's dialog primitives stay out of the initial
 * bundle — most visitors never open a project.
 */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain">
        <DialogHeader>
          <DialogTitle className="font-mono text-2xl font-semibold">{project.title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {project.isPartOfCapstone
              ? 'Part of the Web-Based Enrollment System capstone'
              : project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {project.image ? (
            <div className="rounded-lg overflow-hidden h-64 relative border border-border">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="space-y-2">
            <h3 className="record-label text-primary">Overview</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </div>

          {project.myRole ? (
            <div className="p-4 rounded-lg border border-border bg-card">
              <h3 className="record-label text-primary mb-2">My contribution</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.myRole}</p>
            </div>
          ) : null}

          {project.features && project.features.length > 0 ? (
            <div className="space-y-3">
              <h3 className="record-label text-primary">Key features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2.5">
                    <span className="text-ok font-mono text-sm shrink-0" aria-hidden="true">✓</span>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="space-y-2">
            <h3 className="record-label text-primary">Technologies</h3>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              {project.tags.join(' · ')}
            </p>
          </div>

          <div className="flex gap-3 pt-2 flex-wrap">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-sm font-medium"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              View code on GitHub
            </a>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live site for ${project.title}`}
                className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground hover:border-primary/60 hover:text-primary transition-colors font-mono text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Open live site
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-sm text-muted-foreground">
                Internal system — no public demo
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
