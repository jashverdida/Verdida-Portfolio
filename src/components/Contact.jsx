import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionTitle } from './Chrome'
import { CONTACT, NAV_LINKS } from '../data'

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.4 },
}

const MAX_MESSAGE = 1000

export default function Contact({ onToast, onNavigate, onPreviewResume }) {
  const [length, setLength] = useState(0)

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text)
      onToast(`${label} copied to clipboard`)
    } catch {
      onToast(`Couldn't copy — please select the ${label.toLowerCase()} manually`)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`
    onToast('Opening your email app...')
    setTimeout(() => { form.reset(); setLength(0) }, 2000)
  }

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.location)}`

  const rows = [
    { icon: 'fa-envelope', label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}`, copy: CONTACT.email },
    { icon: 'fa-phone', label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phoneHref}`, copy: CONTACT.phone },
    { icon: 'fa-map-marker-alt', label: 'Location', value: CONTACT.location, href: mapsHref, external: true },
  ]

  const fieldClass =
    'glass w-full rounded-xl px-4 py-3 text-sm text-main placeholder:text-muted/60 outline-none transition-all duration-300 focus:border-accent/60 focus:shadow-[0_0_20px_var(--glow)]'
  const labelClass = 'mb-1.5 block text-xs font-semibold text-muted'

  return (
    <section id="contact" className="deck-section bg-deep/55">
      <div className="mx-auto w-full max-w-5xl px-5 pb-6 pt-20">
        <SectionTitle
          title="Let's Work Together"
          subtitle="I'm always interested in hearing about new projects and opportunities."
        />

        <div className="grid gap-6 md:grid-cols-[1fr_1.15fr]">
          {/* ---- Left: ways to reach me ---- */}
          <motion.div {...fadeUp} className="space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="glass glow-border flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent">
                  <i className={`fas ${r.icon}`} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">{r.label}</h3>
                  <a
                    href={r.href}
                    target={r.external ? '_blank' : undefined}
                    rel={r.external ? 'noreferrer' : undefined}
                    className="break-words text-sm font-medium transition-colors hover:text-accent"
                  >
                    {r.value}
                  </a>
                </div>
                {r.copy && (
                  <button
                    type="button"
                    onClick={() => copy(r.copy, r.label)}
                    aria-label={`Copy ${r.label.toLowerCase()}`}
                    title={`Copy ${r.label.toLowerCase()}`}
                    className="glass flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs text-muted transition-colors hover:text-accent"
                  >
                    <i className="far fa-copy" />
                  </button>
                )}
              </div>
            ))}

            <div className="grid grid-cols-3 gap-3 pt-1">
              {CONTACT.socials.map((s) => (
                <a
                  key={s.title}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glow-border flex flex-col items-center gap-1.5 rounded-2xl py-3 text-accent transition-transform duration-300 hover:-translate-y-1"
                >
                  <i className={`${s.icon} text-xl`} />
                  <span className="text-[11px] font-semibold text-muted">{s.title}</span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onPreviewResume}
              className="glass glow-border flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-accent transition-transform duration-300 hover:-translate-y-0.5"
            >
              <i className="fas fa-file-alt" /> Preview my resume
            </button>
          </motion.div>

          {/* ---- Right: message form ---- */}
          <motion.form
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            onSubmit={submit}
            className="glass glow-border space-y-4 rounded-3xl p-5 md:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={labelClass}>Name</label>
                <input id="c-name" name="name" type="text" autoComplete="name" placeholder="Your name" required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="c-email" className={labelClass}>Email</label>
                <input id="c-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required className={fieldClass} />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className={labelClass}>Subject</label>
              <input id="c-subject" name="subject" type="text" placeholder="What's this about?" required className={fieldClass} />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="c-message" className="text-xs font-semibold text-muted">Message</label>
                <span className={`text-[11px] tabular-nums ${length > MAX_MESSAGE * 0.9 ? 'text-accent' : 'text-muted/70'}`}>
                  {length}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="c-message"
                name="message"
                rows="5"
                maxLength={MAX_MESSAGE}
                placeholder="Tell me about your project or opportunity..."
                required
                onChange={(e) => setLength(e.target.value.length)}
                className={`${fieldClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_32px_var(--glow)]"
            >
              Send Message <i className="fas fa-paper-plane text-xs" />
            </button>
            <p className="text-center text-[11px] text-muted/80">
              This opens your email app with the message ready to send.
            </p>
          </motion.form>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-main/10 pt-5 text-xs text-muted md:flex-row">
          <p>© 2026 Jashmine Verdida. All Rights Reserved.</p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); onNavigate(l.href.slice(1)) }}
                className="transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={() => onNavigate('hero')} className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent">
            Back to top <i className="fas fa-arrow-up text-[10px]" />
          </button>
        </footer>
      </div>
    </section>
  )
}
