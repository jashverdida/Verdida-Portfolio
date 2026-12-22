import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { SectionTitle } from './Chrome'
import { useTypewriter, useCountUp } from '../hooks'
import {
  TYPING_TEXTS, HERO_BLURB, ABOUT_QUOTE, ABOUT_LEAD, ABOUT_TEXT, COMPETENCIES,
  STATS, TIMELINE, TECH_GROUPS, PROJECTS, CONTACT, ABOUT_FACTS,
} from '../data'

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
}

/* ================= HERO ================= */
export function Hero({ onNavigate, onPreviewResume }) {
  const typed = useTypewriter(TYPING_TEXTS)
  return (
    <section id="hero" className="deck-section overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-10 px-5 pt-16 md:flex-row md:justify-between md:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-xl text-center md:text-left"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Hello, I'm</p>
          <h1 className="mt-2 font-head text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Jashmine
            <br />
            Verdida
          </h1>
          <h2 className="mt-4 h-8 font-head text-xl font-semibold text-accent md:text-2xl">
            {typed}
            <span className="typing-cursor">|</span>
          </h2>
          <div className="glass mt-4 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-accent3" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent3" />
            </span>
            Open to Opportunities
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">{HERO_BLURB}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_32px_var(--glow)]"
            >
              View My Work
            </button>
            <button
              type="button"
              onClick={onPreviewResume}
              className="glass glow-border rounded-full px-7 py-3 text-sm font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fas fa-eye mr-2" />
              Preview Resume
            </button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
            <span className="text-xs font-medium text-muted">Find me on</span>
            {CONTACT.socials.map((soc) => (
              <a
                key={soc.title}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.title}
                title={soc.title}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-main/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <i className={soc.icon} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="relative"
        >
          <div className="absolute -inset-3 rounded-full border border-accent/30" />
          <div className="absolute -inset-7 rounded-full border border-accent/10" />
          <img
            src="/images/portfolio.JPG"
            alt="Portrait of Jashmine Verdida"
            className="relative h-56 w-56 rounded-full border-4 border-accent/60 object-cover shadow-[0_0_60px_var(--glow)] md:h-80 md:w-80"
          />
        </motion.div>
      </div>

      <button
        type="button"
        aria-label="Scroll to next section"
        onClick={() => onNavigate('about')}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-muted/60 pt-1.5">
          <div className="scroll-wheel-dot h-2 w-1 rounded-full bg-accent" />
        </div>
      </button>
    </section>
  )
}

/* ================= ABOUT + STATS ================= */
function StatItem({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const value = useCountUp(stat.target, { started: inView })
  return (
    <div ref={ref} className="px-3 py-6 text-center">
      <div className="font-head text-3xl font-extrabold md:text-4xl">
        {value}
        <span className="text-accent">{stat.suffix}</span>
      </div>
      <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
    </div>
  )
}

export function About({ onNavigate, onPreviewResume }) {
  return (
    <section id="about" className="deck-section bg-deep/55">
      <div className="mx-auto w-full max-w-5xl px-5 pb-12 pt-20">
        <SectionTitle title="About Me" />

        <div className="grid gap-6 md:grid-cols-[1.25fr_1fr] md:gap-8">
          <motion.div {...fadeUp} className="space-y-5">
            <p className="font-head text-xl font-bold leading-snug md:text-2xl">{ABOUT_LEAD}</p>
            <p className="text-sm leading-relaxed text-muted md:text-base">{ABOUT_TEXT}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_28px_var(--glow)]"
              >
                Get in touch
              </button>
              <button
                type="button"
                onClick={onPreviewResume}
                className="glass glow-border rounded-full px-6 py-2.5 text-sm font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5"
              >
                <i className="fas fa-eye mr-2" />
                Preview Resume
              </button>
            </div>
            <blockquote className="border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-main/80 md:text-base">
              {ABOUT_QUOTE}
            </blockquote>
          </motion.div>

          <motion.ul {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} className="glass glow-border divide-y divide-main/10 rounded-3xl px-5">
            {ABOUT_FACTS.map((f) => (
              <li key={f.label} className="flex items-start gap-3 py-3.5">
                <i className={`fas ${f.icon} mt-1 w-4 text-center text-sm text-accent`} />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{f.label}</p>
                  <p className="text-sm font-medium leading-snug">{f.value}</p>
                </div>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-12">
          <h3 className="mb-5 text-center font-head text-lg font-semibold md:text-xl">Core Competencies</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map((c, i) => (
              <motion.div
                key={c.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, duration: 0.35, delay: (i % 3) * 0.06 }}
                className="glass glow-border group relative overflow-hidden rounded-2xl p-5"
              >
                <span className="absolute right-4 top-3 font-head text-4xl font-extrabold text-main/[0.06] transition-colors duration-300 group-hover:text-accent/20">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <i className={`fas ${c.icon}`} />
                </span>
                <h4 className="mt-4 font-head text-sm font-bold md:text-base">{c.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted md:text-[13px]">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass mt-10 grid grid-cols-2 divide-main/10 rounded-3xl md:grid-cols-4 md:divide-x">
          {STATS.map((s) => <StatItem key={s.label} stat={s} />)}
        </div>
      </div>
    </section>
  )
}

/* ================= EXPERIENCE ================= */
const markerTone = {
  work: 'bg-accent text-white',
  edu: 'bg-accent2 text-white',
  org: 'bg-accent3 text-white',
}
const typeTone = {
  work: 'bg-accent/15 text-accent',
  edu: 'bg-accent2/15 text-accent2',
  org: 'bg-accent3/15 text-accent3',
}

export function Experience({ onNavigate, onPreviewResume }) {
  const [sel, setSel] = useState(0)
  const n = TIMELINE.length
  const item = TIMELINE[sel]
  const onCta = () => (item.cta.target === 'resume' ? onPreviewResume() : onNavigate(item.cta.target))
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setSel((v) => Math.min(v + 1, n - 1)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setSel((v) => Math.max(v - 1, 0)) }
  }

  return (
    <section id="experience" className="deck-section">
      <div className="mx-auto w-full max-w-5xl px-5 pb-12 pt-20">
        <SectionTitle title="Experience & Education" subtitle="My professional journey and academic background" />

        {/* Horizontal timeline */}
        <div role="tablist" aria-label="Experience and education" onKeyDown={onKey} className="relative mb-6 flex">
          <div className="absolute top-5 h-px bg-main/15" style={{ left: `${50 / n}%`, right: `${50 / n}%` }} />
          <div
            className="absolute top-5 h-px bg-gradient-to-r from-accent to-accent2 transition-[width] duration-500"
            style={{ left: `${50 / n}%`, width: `${(sel / (n - 1)) * (100 - 100 / n)}%` }}
          />
          {TIMELINE.map((t, i) => (
            <button
              key={t.title}
              type="button"
              role="tab"
              aria-selected={i === sel}
              tabIndex={i === sel ? 0 : -1}
              onClick={() => setSel(i)}
              className="group relative z-10 flex flex-1 flex-col items-center gap-2 px-1 text-center"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  i === sel
                    ? 'scale-110 border-accent bg-accent text-white shadow-[0_0_20px_var(--glow)]'
                    : i < sel
                      ? 'border-accent/60 bg-page text-accent'
                      : 'border-main/20 bg-page text-muted group-hover:border-accent/50 group-hover:text-accent'
                }`}
              >
                <i className={`fas ${t.icon} text-sm`} />
              </span>
              <span className={`hidden text-xs font-semibold leading-tight transition-colors md:block ${i === sel ? 'text-main' : 'text-muted'}`}>
                {t.title}
              </span>
              <span className={`hidden text-[11px] md:block ${i === sel ? 'text-accent' : 'text-muted/70'}`}>{t.period}</span>
            </button>
          ))}
        </div>

        {/* Detail card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="glass glow-border rounded-3xl p-6 md:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl shadow-[0_0_16px_var(--glow)] ${markerTone[item.type]}`}>
                  <i className={`fas ${item.icon}`} />
                </span>
                <div>
                  <span className={`inline-block rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${typeTone[item.type]}`}>
                    {item.typeLabel}
                  </span>
                  <h3 className="mt-1 font-head text-lg font-bold md:text-xl">{item.title}</h3>
                  <p className="text-sm text-muted">
                    <i className={`fas ${item.orgIcon} mr-1.5 text-accent`} />
                    {item.org}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{item.period}</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
              {item.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <i className="fas fa-check mt-1.5 text-[10px] text-accent" />
                  {pt}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-main/10 pt-5">
              <button
                type="button"
                onClick={onCta}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_28px_var(--glow)]"
              >
                {item.cta.label} <i className="fas fa-arrow-right text-xs" />
              </button>
              <div className="flex items-center gap-2 text-xs text-muted">
                <button
                  type="button"
                  aria-label="Previous"
                  disabled={sel === 0}
                  onClick={() => setSel(sel - 1)}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full transition-opacity disabled:opacity-30"
                >
                  <i className="fas fa-chevron-left" />
                </button>
                <span className="tabular-nums">{sel + 1} / {n}</span>
                <button
                  type="button"
                  aria-label="Next"
                  disabled={sel === n - 1}
                  onClick={() => setSel(sel + 1)}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full transition-opacity disabled:opacity-30"
                >
                  <i className="fas fa-chevron-right" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ================= TECH STACK (horizontal rail of groups) ================= */
const toneColor = {
  lang: 'text-accent',
  framework: 'text-accent2',
  db: 'text-accent3',
  tool: 'text-accent',
}

export function TechStack() {
  return (
    <section id="skills" className="deck-section bg-deep/55">
      <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-20">
        <SectionTitle title="My Tech Stack" subtitle="Technologies and tools I work with" />
        <div className="grid gap-5 md:grid-cols-2">
          {TECH_GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, duration: 0.4, delay: (gi % 2) * 0.08 }}
              className="glass glow-border rounded-3xl p-5 md:p-6"
            >
              <h3 className="mb-4 flex items-center gap-3 font-head text-base font-semibold md:text-lg">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/12 text-accent">
                  <i className={`fas ${group.icon} text-sm`} />
                </span>
                {group.title}
                <span className="ml-auto text-xs font-medium text-muted">{group.items.length}</span>
              </h3>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5">
                {group.items.map((t) => (
                  <div
                    key={t.name}
                    className="glass flex flex-col items-center gap-1.5 rounded-xl px-1 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_8px_24px_var(--glow)]"
                  >
                    <i className={`${t.icon} text-xl ${toneColor[group.tone] ?? 'text-accent2'}`} />
                    <span className="text-center text-[11px] font-medium leading-tight text-muted">{t.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= PROJECTS (horizontal gallery) ================= */
const PROJECTS_PREVIEW = 6

function ProjectCard({ p }) {
  const live = p.link.startsWith('http')
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3 }}
      className="glass glow-border group flex flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative flex h-32 items-center justify-center overflow-hidden" style={{ background: p.gradient }}>
        <i className={`fas ${p.icon} absolute -bottom-4 -right-3 text-[7rem] text-white/15 transition-transform duration-500 group-hover:scale-110`} />
        <i className={`fas ${p.icon} relative text-4xl text-white drop-shadow transition-transform duration-500 group-hover:scale-110`} />
        <span className="absolute left-3 top-3 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{p.year}</span>
        {live && (
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent3" /> Live
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-head text-lg font-bold">{p.name}</h3>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-muted md:text-[13px]">{p.desc}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span key={t} className="rounded-full bg-accent/12 px-2.5 py-0.5 text-[11px] font-semibold text-accent">{t}</span>
          ))}
        </div>
        <div className="mt-4 border-t border-main/10 pt-3">
          {live ? (
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all duration-300 hover:gap-3"
            >
              View Live Project <i className="fas fa-arrow-up-right-from-square text-xs" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <i className="fas fa-lock text-[10px]" /> No public link yet
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

const AI_TECH = /\b(AI|GPT|NLP|CNN|Gemma)\b/i
const PROJECT_FILTERS = [
  { value: 'all', label: 'All', test: () => true },
  { value: 'live', label: 'Live', test: (p) => p.link.startsWith('http') },
  { value: 'ai', label: 'AI-powered', test: (p) => p.tech.some((t) => AI_TECH.test(t)) },
  { value: 'mobile', label: 'Mobile', test: (p) => p.tech.some((t) => /React Native/i.test(t)) },
]

export function Projects() {
  const [filter, setFilter] = useState('all')
  const [showAll, setShowAll] = useState(false)
  const active = PROJECT_FILTERS.find((f) => f.value === filter)
  const list = PROJECTS.filter(active.test)
  const visible = showAll ? list : list.slice(0, PROJECTS_PREVIEW)

  return (
    <section id="projects" className="deck-section">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-20">
        <SectionTitle title="Featured Projects" subtitle="A selection of projects I've designed and built" />

        <div role="tablist" aria-label="Filter projects" className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => { setFilter(f.value); setShowAll(false) }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 md:text-sm ${
                filter === f.value
                  ? 'bg-accent text-white shadow-[0_0_20px_var(--glow)]'
                  : 'glass text-muted hover:text-main'
              }`}
            >
              {f.label} <span className="ml-1 opacity-70">{PROJECTS.filter(f.test).length}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => <ProjectCard key={p.name} p={p} />)}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-xs text-muted">Showing {visible.length} of {list.length}</p>
          {list.length > PROJECTS_PREVIEW && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="glass glow-border inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-accent transition-transform duration-300 hover:-translate-y-0.5"
            >
              {showAll ? 'Show fewer' : `Show all ${list.length} projects`}
              <i className={`fas fa-chevron-${showAll ? 'up' : 'down'} text-xs`} />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
