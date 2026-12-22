import { useEffect, useState } from 'react'
import { SECTIONS } from '../data'

const LOAD_MS = 1000

export function LoadingScreen() {
  const [phase, setPhase] = useState('loading') // loading -> leaving -> gone
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('leaving'), LOAD_MS + 100)
    const t2 = setTimeout(() => setPhase('gone'), LOAD_MS + 800)
    let raf
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / LOAD_MS, 1)
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { clearTimeout(t1); clearTimeout(t2); cancelAnimationFrame(raf) }
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      className={`loader ${phase === 'leaving' ? 'loader-out' : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loader-center">
        <div className="loader-word font-head">
          <span><span className="loader-word-in">Jashmine<span className="text-accent">.Dev</span></span></span>
        </div>
        <div className="loader-role">
          <span><span className="loader-role-in">QA Engineer &middot; Web Developer</span></span>
        </div>
      </div>

      <div className="loader-foot">
        <span className="loader-meta">Portfolio &mdash; 2026</span>
        <span className="loader-count font-head tabular-nums">{pct}<small>%</small></span>
      </div>
      <div className="loader-line"><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
    </div>
  )
}

export function CursorGlow() {
  const [pos, setPos] = useState(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }))
    }
    document.addEventListener('mousemove', onMove)
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])
  if (!pos) return null
  return <div className="cursor-glow" style={{ transform: `translate(${pos.x - 200}px, ${pos.y - 200}px)` }} />
}

/** Right-edge vertical dot rail — the spatial map of the deck. */
export function SectionDots({ active, onNavigate }) {
  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          aria-label={`Go to ${s.label}`}
          onClick={() => onNavigate(s.id)}
          className="group relative flex h-4 w-4 items-center justify-center"
        >
          <span
            className={`rounded-full transition-all duration-400 ${
              active === s.id
                ? 'h-4 w-4 border-2 border-accent bg-accent/20 shadow-[0_0_12px_var(--glow)]'
                : 'h-2 w-2 bg-muted/50 group-hover:bg-accent/70'
            }`}
          />
          <span className="glass pointer-events-none absolute right-7 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-main opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}

export function Toast({ message, show }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`glass fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition-all duration-400 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <i className="fas fa-check-circle text-accent3" />
      <span>{message}</span>
    </div>
  )
}

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8 text-center md:mb-10">
      <h2 className="gradient-text font-head text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-muted md:text-base">{subtitle}</p>}
    </div>
  )
}
