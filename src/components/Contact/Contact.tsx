import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons'
import { PROFILE } from '../../data/profile'
import { SectionHeader } from '../common/SectionHeader'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{
    type: 'idle' | 'success' | 'info' | 'error'
    text: string
  }>({ type: 'idle', text: '' })
  const [submitting, setSubmitting] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMessage({ type: 'error', text: 'Please fill in your name, email, and message.' })
      return
    }

    // If a Formspree / backend endpoint is configured in profile.ts, send via fetch
    if (PROFILE.contactFormEndpoint) {
      try {
        setSubmitting(true)
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        })
        if (!res.ok) throw new Error('Submission failed')
        setStatusMessage({
          type: 'success',
          text: 'Thank you — your message has been sent successfully.',
        })
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } catch {
        setStatusMessage({
          type: 'error',
          text: 'Unable to submit right now. Please email directly at ' + PROFILE.email,
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Transparent mailto fallback when no backend endpoint is configured
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`)
    const mailBody = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`
    setStatusMessage({
      type: 'info',
      text: 'No form backend is configured yet — opened a pre-filled draft in your email client so nothing is lost.',
    })
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="hairline-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              index="06"
              label="Initiate Contact"
              title="Let's build intelligent solutions."
              description="Open to entry-level Data Analyst, Data Scientist, AI/ML, and Generative AI roles, internships, and collaborative research discussions."
            />

            <div className="mt-8 space-y-4">
              <div className="lab-panel flex items-center justify-between gap-3 p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                >
                  <Mail className="h-4.5 w-4.5 shrink-0 text-[var(--accent-cyan)]" />
                  <span className="truncate font-mono-tech text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 border border-[var(--border-hairline)] p-2 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="lab-panel flex items-center gap-3 p-4 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4.5 w-4.5 shrink-0 text-[var(--accent-cyan)]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="lab-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 border border-dashed border-[var(--border-hairline)] px-4 py-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn URL pending
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="lab-panel p-6 sm:p-8" noValidate>
              <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                  Direct Message
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  {PROFILE.contactFormEndpoint ? 'API Connected' : 'Mailto Draft Mode'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)]/70 px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)]/70 px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Entry-level Data Analyst / AI Role"
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)]/70 px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project questions, or collaboration ideas..."
                  className="w-full resize-none border border-[var(--border-hairline)] bg-[var(--bg-void)]/70 px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>

              {statusMessage.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 border p-3 text-xs leading-relaxed ${
                    statusMessage.type === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-300'
                      : statusMessage.type === 'success'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] text-[var(--text-primary)]'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  No private keys exposed client-side.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="lab-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? 'Sending...'
                    : PROFILE.contactFormEndpoint
                      ? 'Send Message'
                      : 'Compose Email'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
