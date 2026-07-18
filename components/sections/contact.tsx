'use client'

import React from "react"
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { Mail, Github, Linkedin, Twitter, MapPin } from 'lucide-react'
import { useState } from 'react'

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, company: honeypot }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        setError(data?.error ?? 'Failed to send message. Please try again, or email me directly.')
        return
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch {
      setError('Failed to send message. Please try again, or email me directly.')
    } finally {
      setLoading(false)
    }
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors'

  const socialLinks = [
    {
      icon: <Mail className="w-4 h-4" />,
      label: 'Email',
      sublabel: 'masangcaykyle11@gmail.com',
      href: 'mailto:masangcaykyle11@gmail.com',
    },
    {
      icon: <Github className="w-4 h-4" />,
      label: 'GitHub',
      sublabel: 'github.com/st4rboy1',
      href: 'https://github.com/st4rboy1',
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      label: 'LinkedIn',
      sublabel: 'in/kyle-masangcay',
      href: 'https://www.linkedin.com/in/kyle-masangcay-12a9923a7/',
    },
    {
      icon: <Twitter className="w-4 h-4" />,
      label: 'X / Twitter',
      sublabel: '@kaayl_x',
      href: 'https://x.com/kaayl_x',
    },
  ]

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
            <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
              {/* Honeypot: invisible to humans, screen readers, and tab order */}
              <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  type="text"
                  id="contact-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="contact-name" className="record-label block mb-2 text-muted-foreground">
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="record-label block mb-2 text-muted-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClasses}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="record-label block mb-2 text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell me about the opportunity or project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading || submitted}
                className="focus-ring w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending…' : submitted ? '✓ Message sent' : 'Send message'}
              </button>

              {error && (
                <div className="p-4 rounded-lg border border-destructive/40 bg-destructive/10 text-destructive text-sm" role="alert">
                  {error}
                </div>
              )}

              {submitted && (
                <div className="p-4 rounded-lg border border-ok/40 bg-ok/10 text-ok text-sm" role="status">
                  Thanks for reaching out! I&apos;ll get back to you within 24–48 hours.
                </div>
              )}
            </form>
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
                  <p className="text-muted-foreground">Usually responds within 24–48 hours</p>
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
