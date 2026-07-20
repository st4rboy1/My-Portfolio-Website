import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { ContactForm } from '@/components/sections/contact-form'
import { SectionHeading } from '@/components/section-heading'
import { Mail, Github, Linkedin, Twitter, MapPin } from 'lucide-react'

const socialLinks = [
  {
    icon: <Mail className="w-4 h-4" aria-hidden="true" />,
    label: 'Email',
    sublabel: 'masangcaykyle11@gmail.com',
    href: 'mailto:masangcaykyle11@gmail.com',
  },
  {
    icon: <Github className="w-4 h-4" aria-hidden="true" />,
    label: 'GitHub',
    sublabel: 'github.com/st4rboy1',
    href: 'https://github.com/st4rboy1',
  },
  {
    icon: <Linkedin className="w-4 h-4" aria-hidden="true" />,
    label: 'LinkedIn',
    sublabel: 'in/kyle-masangcay',
    href: 'https://www.linkedin.com/in/kyle-masangcay-12a9923a7/',
  },
  {
    icon: <Twitter className="w-4 h-4" aria-hidden="true" />,
    label: 'X / Twitter',
    sublabel: '@kaayl_x',
    href: 'https://x.com/kaayl_x',
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 px-4" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch"
            description="Open to full-time junior roles, freelance work, and collaboration."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <ScrollReveal delay={0.1}>
            <ContactForm />
          </ScrollReveal>

          {/* Status & links */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              <div className="rounded-lg border border-border bg-card">
                <div className="px-5 py-3 border-b border-border">
                  <span className="record-label text-primary">Status</span>
                </div>
                <div className="p-5 space-y-4 font-mono text-sm">
                  <p className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-ok inline-block" aria-hidden="true" />
                    <span className="text-foreground/90">Available for full-time roles</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-muted-foreground">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Metro Manila, Philippines (GMT+8) · remote or on-site
                  </p>
                  <p className="text-muted-foreground">I usually respond within 24–48 hours</p>
                </div>
              </div>

              <div>
                <p className="record-label text-muted-foreground mb-4">Connect</p>
                <div className="border-t border-border">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('mailto') ? undefined : '_blank'}
                      rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      aria-label={`${social.label}: ${social.sublabel}`}
                      className="focus-ring flex items-center justify-between gap-3 py-3.5 border-b border-border text-foreground hover:text-primary transition-colors group"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-muted-foreground group-hover:text-primary transition-colors">
                          {social.icon}
                        </span>
                        <span className="font-mono text-sm font-medium">{social.label}</span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{social.sublabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
