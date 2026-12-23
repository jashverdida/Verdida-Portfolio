import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '../data'
import Icon from './Icons'

export default function Navbar({ active, dark, onToggleTheme, onPreviewResume }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const quick = 'flex h-11 items-center px-1.5 text-[0.9rem] font-bold underline-offset-[6px] hover:underline sm:px-2.5 sm:text-base'

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-[3px] border-line bg-page px-3 sm:px-5">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1">
        <a href="#hero" aria-label="Jashmine Verdida, back to top" className="flex h-11 items-center font-head text-xl font-extrabold tracking-tight">
          <span className="sm:hidden">JV</span>
          <span className="hidden sm:inline">Jashmine Verdida</span>
        </a>

        <div className="flex items-center">
          <ul className="hidden items-center xl:flex">
            {NAV_LINKS.filter((l) => l.href !== '#projects').map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={active === l.href.slice(1) ? 'true' : undefined} className={`${quick} ${active === l.href.slice(1) ? 'underline decoration-[3px]' : ''}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Always visible, at every width: one click to the things recruiters need. */}
          <a href="#projects" aria-current={active === 'projects' ? 'true' : undefined} className={`${quick} ${active === 'projects' ? 'underline decoration-[3px]' : ''}`}>Projects</a>
          <button type="button" onClick={onPreviewResume} className={quick}>Resume</button>
          <a href="#contact" aria-current={active === 'contact' ? 'true' : undefined} className={`${quick} ${active === 'contact' ? 'underline decoration-[3px]' : ''}`}>Contact</a>

          <button type="button" onClick={onToggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="flex h-11 w-11 items-center justify-center">
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center xl:hidden"
          >
            {open ? <Icon name="close" /> : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M3.5 6.300c5.700-.4 11.300-.3 17-.1M3.700 12.200c5.500.2 11 .1 16.500-.2M3.5 17.900c5.700-.3 11.300-.2 16.800.1" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="site-menu" className="-mx-3 border-t-[3px] border-line px-3 py-3 sm:-mx-5 sm:px-5 xl:hidden">
          {[{ href: '#hero', label: 'Home' }, ...NAV_LINKS, { href: '#contact', label: 'Contact' }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center font-head text-xl font-bold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
