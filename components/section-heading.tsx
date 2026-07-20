import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  eyebrow?: string
  description?: string
  className?: string
}

export function SectionHeading({ title, eyebrow, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 md:mb-16', className)}>
      {eyebrow ? (
        <div className="flex items-center gap-4 mb-5">
          <p className="record-label text-primary shrink-0">{eyebrow}</p>
          <div className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
      ) : null}
      <h2 className="font-mono text-2xl md:text-4xl font-semibold tracking-tight text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mt-3">
          {description}
        </p>
      ) : null}
    </div>
  )
}
