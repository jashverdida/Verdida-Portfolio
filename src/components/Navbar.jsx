import { useEffect, useState } from 'react'
import { CONTACT, NAV_LINKS } from '../data'

export default function Navbar({ active, scrolled, light, onToggleTheme, onNavigate, onPreviewResume }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    onNavigate(href.slice(1))
  }

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass nav-scrolled shadow-lg shadow-black/20'
            : 'bg-transparent hover:bg-deep/70 hover:shadow-lg hover:shadow-black/20 hover:backdrop-blur-xl'
        }`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
          <a href="#hero" onClick={(e) => go(e, '#hero')} className="font-head text-xl font-bold tracking-tight">
            Jashmine.<span className="text-accent">Dev</span>
          </a>

          <div className="flex items-center gap-3">
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      active === l.href.slice(1)
                        ? 'bg-accent/15 text-accent'
                        : 'text-muted hover:bg-main/8 hover:text-main'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle light/dark theme"
              className="glass glow-border flex h-9 w-9 items-center justify-center rounded-full text-accent transition-transform duration-300 hover:rotate-12"
            >
              <i className={`fas ${light ? 'fa-moon' : 'fa-sun'}`} />
            </button>

            <a
              href="#contact"
              onClick={(e) => go(e, '#contact')}
              className="hidden rounded-full border-2 border-accent bg-accent px-5 py-1.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-page hover:text-accent hover:shadow-[0_0_24px_var(--glow)] sm:inline-block"
            >
              Contact Me
            </a>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span className={`h-0.5 w-6 rounded bg-main transition-all duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-6 rounded bg-main transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-6 rounded bg-main transition-all duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-30 flex flex-col items-center justify-center bg-deep/95 px-8 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="w-full max-w-xs space-y-1">
          {[...NAV_LINKS, { href: '#contact', label: 'Contact', icon: 'fa-envelope' }].map((l, i) => {
            const isActive = active === l.href.slice(1)
            return (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
                className={`transition-all duration-400 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className={`flex items-center gap-4 rounded-2xl px-4 py-3 font-head text-xl font-semibold transition-colors ${
                    isActive ? 'bg-accent/15 text-accent' : 'text-main hover:bg-main/8 hover:text-accent'
                  }`}
                >
                  <i className={`fas ${l.icon} w-6 text-center text-base text-accent`} />
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div
          style={{ transitionDelay: open ? '350ms' : '0ms' }}
          className={`mt-8 flex flex-col items-center gap-5 transition-all duration-400 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
        >
          <button
            type="button"
            onClick={() => { setOpen(false); onPreviewResume() }}
            className="rounded-full border-2 border-accent px-6 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            <i className="fas fa-file-alt mr-2" /> Preview Resume
          </button>
          <div className="flex gap-3">
            {CONTACT.socials.map((soc) => (
              <a
                key={soc.title}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.title}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-main/15 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <i className={soc.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
