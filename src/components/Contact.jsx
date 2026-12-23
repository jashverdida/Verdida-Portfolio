import { useState } from 'react'
import { CONTACT, ROLE } from '../data'
import { Bug } from './BugHunt'
import { SectionTitle } from './Chrome'
import Icon from './Icons'

const MAX_MESSAGE = 1000
const LABEL = 'mb-1 block font-bold'

export default function Contact({ hunt, onToast, onPreviewResume }) {
  const [length, setLength] = useState(0)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      onToast('Email copied')
    } catch {
      onToast("Couldn't copy. Please select the email instead.")
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`
    onToast('Opening your email app...')
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="relative">
          <SectionTitle title="Contact" subtitle="Have a role or a project in mind? I'd like to hear about it." />
          <Bug id="BUG-007" hunt={hunt} className="absolute right-1 -top-3 w-14 md:top-0 md:w-16" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="min-w-0">
            <p className="text-muted">Email</p>
            <a href={`mailto:${CONTACT.email}`} className="font-head text-lg font-bold underline underline-offset-4 [overflow-wrap:anywhere] sm:text-2xl">{CONTACT.email}</a>
            <p className="mt-4 text-muted">Location</p>
            <p className="font-head text-lg font-bold sm:text-2xl">{CONTACT.location}</p>
            <div className="mt-6 flex flex-wrap gap-x-3 gap-y-4">
              <button type="button" onClick={copyEmail} className="btn"><Icon name="mail" /> Copy email</button>
              <button type="button" onClick={onPreviewResume} className="btn"><Icon name="file" /> Preview resume</button>
            </div>
            <ul className="-ml-2 mt-5 flex flex-wrap gap-x-2">
              {CONTACT.socials.map((s) => (
                <li key={s.title}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1.5 px-2 font-bold underline-offset-4 hover:underline">
                    <Icon name={s.title.toLowerCase()} /> {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} className="min-w-0 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={LABEL}>Name</label>
                <input id="c-name" name="name" type="text" autoComplete="name" required className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className={LABEL}>Email</label>
                <input id="c-email" name="email" type="email" autoComplete="email" required className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className={LABEL}>Subject</label>
              <input id="c-subject" name="subject" type="text" required className="field" />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="c-message" className={LABEL}>Message</label>
                <span className="text-muted">{length}/{MAX_MESSAGE}</span>
              </div>
              <textarea id="c-message" name="message" rows="5" maxLength={MAX_MESSAGE} required onChange={(e) => setLength(e.target.value.length)} className="field resize-y" />
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" className="btn btn-main">Send message</button>
              <p className="text-muted">This opens your email app with the message ready to send.</p>
            </div>
          </form>
        </div>
      </div>

      <footer className="wrap mt-16 flex flex-col items-start justify-between gap-4 border-t-[3px] border-line pt-6 md:flex-row md:items-center">
        <p>© 2026 Jashmine Verdida, {ROLE}</p>
        <a href="#hero" className="text-link">Back to top</a>
      </footer>
    </section>
  )
}
