import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionTitle } from './Chrome'
import { FEATURED_MILESTONES, ACHIEVEMENTS, ACHIEVEMENT_STATS, ACHIEVEMENT_FILTERS } from '../data'

const milestoneTone = {
  gold: {
    badge: 'bg-yellow-400/15 text-yellow-300 border-yellow-400/40',
    glow: 'shadow-[0_0_48px_rgba(250,204,21,0.18)]',
    gradient: 'from-yellow-500/25 via-amber-400/10 to-transparent',
    icon: 'text-yellow-300',
  },
  bronze: {
    badge: 'bg-orange-400/15 text-orange-300 border-orange-400/40',
    glow: 'shadow-[0_0_48px_rgba(251,146,60,0.18)]',
    gradient: 'from-orange-500/25 via-amber-500/10 to-transparent',
    icon: 'text-orange-300',
  },
  violet: {
    badge: 'bg-purple-400/15 text-purple-300 border-purple-400/40',
    glow: 'shadow-[0_0_48px_rgba(192,132,252,0.18)]',
    gradient: 'from-purple-500/25 via-violet-400/10 to-transparent',
    icon: 'text-purple-300',
  },
  blue: {
    badge: 'bg-sky-400/15 text-sky-300 border-sky-400/40',
    glow: 'shadow-[0_0_48px_rgba(56,189,248,0.18)]',
    gradient: 'from-sky-500/25 via-blue-400/10 to-transparent',
    icon: 'text-sky-300',
  },
  silver: {
    badge: 'bg-slate-300/15 text-slate-300 border-slate-300/40',
    glow: 'shadow-[0_0_48px_rgba(203,213,225,0.15)]',
    gradient: 'from-slate-400/25 via-slate-300/10 to-transparent',
    icon: 'text-slate-300',
  },
  green: {
    badge: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40',
    glow: 'shadow-[0_0_48px_rgba(52,211,153,0.18)]',
    gradient: 'from-emerald-500/25 via-green-400/10 to-transparent',
    icon: 'text-emerald-300',
  },
  pink: {
    badge: 'bg-pink-400/15 text-pink-300 border-pink-400/40',
    glow: 'shadow-[0_0_48px_rgba(244,114,182,0.18)]',
    gradient: 'from-pink-500/25 via-rose-400/10 to-transparent',
    icon: 'text-pink-300',
  },
}

/* ============ IMAGE LIGHTBOX ============ */
function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index]
  const closeRef = useRef(null)
  const go = (d) => onChange((index + d + items.length) % items.length)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close image"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
      >
        &times;
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); go(-1) }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
          >
            <i className="fas fa-chevron-left" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); go(1) }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
          >
            <i className="fas fa-chevron-right" />
          </button>
        </>
      )}

      <img
        key={item.image}
        src={item.image}
        alt={item.title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[78svh] max-w-full rounded-xl object-contain shadow-2xl"
      />
      <div className="mt-4 max-w-xl text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="font-head text-base font-semibold md:text-lg">{item.title}</p>
        <p className="mt-1 text-xs text-white/60">
          {item.rank} · {item.year}
          {items.length > 1 && <span className="ml-2 tabular-nums">({index + 1}/{items.length})</span>}
        </p>
      </div>
    </motion.div>
  )
}

/* ============ FEATURED MILESTONES (trophy vault) ============
   One large champion card beside two stacked columns of smaller cards.
   The rest of the milestones sit behind a "show all" toggle. */
const VAULT = {
  main: ['Lambo 2026', 'N-Compass TV'],
  left: ['PSITE CV', 'ASEAN AI'],
  right: ['ICT Congress', 'CodeKada'],
}
const matchKey = (m, key) => m.title.includes(key)

function MilestoneCard({ m, featured = false, onOpen }) {
  const tone = milestoneTone[m.tone]
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3 }}
      className="glass glow-border relative flex flex-col overflow-hidden rounded-3xl p-4 md:p-5"
    >
      <div className={`relative mb-4 overflow-hidden rounded-2xl border border-main/10 ${featured ? 'aspect-[16/10]' : 'aspect-video'}`}>
        {m.image ? (
          <button
            type="button"
            onClick={() => onOpen(m)}
            aria-label={`View photo: ${m.title}`}
            className="group/img block h-full w-full cursor-zoom-in"
          >
            <img src={m.image} alt={m.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover/img:bg-black/35">
              <i className="fas fa-expand text-xl text-white opacity-0 transition-opacity duration-300 group-hover/img:opacity-100" />
            </span>
          </button>
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${tone.gradient}`}>
            <i className={`fas ${m.icon} text-4xl ${tone.icon}`} />
          </div>
        )}
        <span className={`pointer-events-none absolute right-3 top-3 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md ${tone.badge}`}>
          {m.rank}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-gradient-to-br from-accent to-accent2 text-white [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
          <i className={`fas ${m.icon} text-sm`} />
        </span>
        <div className="min-w-0">
          <h3 className={`font-head font-bold leading-snug ${featured ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>{m.title}</h3>
          <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">{m.year}</p>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted md:text-[13px]">{m.desc}</p>
      <p className="mt-3 text-xs font-medium text-muted/80">
        <i className="fas fa-building mr-1.5 text-accent" />
        {m.org}
      </p>
    </motion.article>
  )
}

export function Achievements() {
  const [showAll, setShowAll] = useState(false)
  const [lb, setLb] = useState(null) // index into `gallery`
  const gallery = FEATURED_MILESTONES.filter((m) => m.image)
  const open = (m) => setLb(gallery.indexOf(m))
  const pick = (keys) => keys.map((k) => FEATURED_MILESTONES.find((m) => matchKey(m, k))).filter(Boolean)
  const main = pick(VAULT.main)
  const left = pick(VAULT.left)
  const right = pick(VAULT.right)
  const shown = new Set([...main, ...left, ...right])
  const rest = FEATURED_MILESTONES.filter((m) => !shown.has(m))

  return (
    <section id="achievements" className="deck-section bg-deep/55">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-20">
        <SectionTitle title="Milestones" subtitle="Competitions, internships, and recognition along the way" />

        <div className="flex flex-col items-start gap-5 lg:flex-row">
          <div className="flex w-full min-w-0 flex-col gap-5 lg:flex-[2_1_0]">
            {main.map((m, i) => <MilestoneCard key={m.title} m={m} featured={i === 0} onOpen={open} />)}
          </div>
          <div className="flex w-full min-w-0 flex-col gap-5 sm:flex-row lg:flex-[2_1_0]">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              {left.map((m) => <MilestoneCard key={m.title} m={m} onOpen={open} />)}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              {right.map((m) => <MilestoneCard key={m.title} m={m} onOpen={open} />)}
            </div>
          </div>
        </div>

        {showAll && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((m) => <MilestoneCard key={m.title} m={m} onOpen={open} />)}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="glass glow-border inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-accent transition-transform duration-300 hover:-translate-y-0.5"
          >
            {showAll ? 'Show fewer' : `Show all ${FEATURED_MILESTONES.length} milestones`}
            <i className={`fas fa-chevron-${showAll ? 'up' : 'down'} text-xs`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {lb !== null && (
          <Lightbox items={gallery} index={lb} onClose={() => setLb(null)} onChange={setLb} />
        )}
      </AnimatePresence>
    </section>
  )
}

/* ============ FULL AWARDS WALL (filterable grid) ============ */
const rankTone = {
  champion: 'bg-yellow-400/15 text-yellow-300',
  best: 'bg-pink-400/15 text-pink-300',
  second: 'bg-slate-300/15 text-slate-300',
  third: 'bg-orange-400/15 text-orange-300',
  finalist: 'bg-purple-400/15 text-purple-300',
  participant: 'bg-sky-400/15 text-sky-300',
  work: 'bg-accent/15 text-accent',
  org: 'bg-accent3/15 text-accent3',
}
const chipTone = {
  gold: 'text-yellow-300 border-yellow-400/30',
  silver: 'text-slate-300 border-slate-300/30',
  globe: 'text-sky-300 border-sky-400/30',
  green: 'text-accent3 border-accent3/40',
}

const CATEGORY_LABEL = { competitions: 'Competition', leadership: 'Leadership', workshops: 'Workshop' }
const PAGE_SIZE = 9

function AwardCard({ a }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25 }}
      className="glass glow-border flex gap-4 rounded-2xl p-4"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent">
        <i className={`fas ${a.icon}`} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {a.rank && (
            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${rankTone[a.tone]}`}>
              {a.rank}
            </span>
          )}
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted/80">{CATEGORY_LABEL[a.category]}</span>
        </div>
        <h3 className="mt-1.5 font-head text-sm font-semibold leading-snug">{a.title}</h3>
        <p className="mt-0.5 text-[11px] text-muted">
          <span className="font-medium text-accent2">{a.org}</span> · {a.year}
        </p>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{a.desc}</p>
      </div>
    </motion.div>
  )
}

export function AwardsWall() {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const list = ACHIEVEMENTS.filter((a) => filter === 'all' || a.category === filter)
  const visible = expanded ? list : list.slice(0, PAGE_SIZE)
  const countOf = (v) => (v === 'all' ? ACHIEVEMENTS.length : ACHIEVEMENTS.filter((a) => a.category === v).length)

  return (
    <section id="awards" className="deck-section">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-20">
        <SectionTitle title="Awards & Recognition" subtitle="From podium finishes to professional training — everything in one place" />

        <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {ACHIEVEMENT_STATS.map((s) => {
            const [num, ...rest] = s.label.split(' ')
            return (
              <div key={s.label} className={`glass rounded-2xl border px-4 py-4 text-center ${chipTone[s.tone]}`}>
                <i className={`fas ${s.icon} text-sm`} />
                <div className="mt-1 font-head text-2xl font-bold">{num}</div>
                <div className="text-[11px] font-medium text-muted">{rest.join(' ')}</div>
              </div>
            )
          })}
        </div>

        <div role="tablist" aria-label="Filter awards" className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {ACHIEVEMENT_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => { setFilter(f.value); setExpanded(false) }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 md:text-sm ${
                filter === f.value
                  ? 'bg-accent text-white shadow-[0_0_20px_var(--glow)]'
                  : 'glass text-muted hover:text-main'
              }`}
            >
              {f.label} <span className="ml-1 opacity-70">{countOf(f.value)}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a) => (
            <AwardCard key={a.category + a.title + a.year + (a.rank ?? '')} a={a} />
          ))}
        </div>

        {list.length > PAGE_SIZE && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="glass glow-border inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-accent transition-transform duration-300 hover:-translate-y-0.5"
            >
              {expanded ? 'Show fewer' : `Show all ${list.length}`}
              <i className={`fas fa-chevron-${expanded ? 'up' : 'down'} text-xs`} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
