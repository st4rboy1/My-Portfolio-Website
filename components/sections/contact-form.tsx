'use client'

import React from 'react'
import { useEffect, useRef, useState } from 'react'

const inputClasses =
  'w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-colors'

const emptyForm = { name: '', email: '', message: '' }

/**
 * Split out from the Contact section so a keystroke re-renders the form and
 * nothing else — the status card and links beside it are static markup that
 * used to re-render on every character typed.
 */
export function ContactForm() {
  const [formData, setFormData] = useState(emptyForm)
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const errorRef = useRef<HTMLDivElement>(null)

  const isDirty = formData.name !== '' || formData.email !== '' || formData.message !== ''

  // A half-written message is easy to lose to a stray back-navigation.
  useEffect(() => {
    if (!isDirty) return

    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])

  // The server rejects for reasons no field can show (rate limit, mail down),
  // so send focus to the message itself rather than a guessed field.
  useEffect(() => {
    if (error) {
      errorRef.current?.focus()
    }
  }, [error])

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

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
      setFormData(emptyForm)
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch {
      setError('Failed to send message. Please try again, or email me directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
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
          onChange={handleChange}
          className={inputClasses}
          placeholder="Jane Dela Cruz…"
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
          spellCheck={false}
          value={formData.email}
          onChange={handleChange}
          className={inputClasses}
          placeholder="jane@example.com…"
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
          onChange={handleChange}
          className={`${inputClasses} resize-none`}
          placeholder="Tell me about the opportunity or project…"
        />
      </div>

      <button
        type="submit"
        disabled={loading || submitted}
        className="focus-ring w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending…' : submitted ? '✓ Message Sent' : 'Send Message'}
      </button>

      {error ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          className="focus-ring p-4 rounded-lg border border-destructive/40 bg-destructive/10 text-destructive text-sm"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      {submitted ? (
        <div className="p-4 rounded-lg border border-ok/40 bg-ok/10 text-ok text-sm" role="status">
          Thanks for reaching out! I&apos;ll get back to you within 24–48 hours.
        </div>
      ) : null}
    </form>
  )
}
