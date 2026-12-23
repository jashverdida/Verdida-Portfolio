import { useRef } from 'react'
import { SectionTitle } from './Chrome'
import { useCountUp, useInView } from '../hooks'
import {
  ABOUT_QUOTE, ABOUT_LEAD, ABOUT_TEXT, COMPETENCIES,
  STATS, ABOUT_FACTS,
} from '../data'

/* ================= ABOUT + STATS ================= */
function StatItem({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref)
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
          <div className="space-y-5">
            <div className="flex items-center gap-5">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Jashmine Verdida"
                width="800"
                height="800"
                loading="lazy"
                className="sketch-b h-28 w-28 flex-shrink-0 bg-white object-cover md:h-36 md:w-36"
              />
              <p className="font-head text-xl font-bold leading-snug md:text-2xl">{ABOUT_LEAD}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted md:text-base">{ABOUT_TEXT}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-on-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover "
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
          </div>

          <ul className="glass glow-border divide-y divide-main/10 rounded-3xl px-5">
            {ABOUT_FACTS.map((f) => (
              <li key={f.label} className="flex items-start gap-3 py-3.5">
                <i className={`fas ${f.icon} mt-1 w-4 text-center text-sm text-accent`} />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{f.label}</p>
                  <p className="text-sm font-medium leading-snug">{f.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h3 className="mb-5 text-center font-head text-lg font-semibold md:text-xl">Core Competencies</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map((c, i) => (
              <div
                key={c.title}
                className="glass glow-border group relative overflow-hidden rounded-2xl p-5"
              >
                <span className="absolute right-4 top-3 font-head text-4xl font-extrabold text-main/[0.06] transition-colors duration-300 group-hover:text-accent/20">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                  <i className={`fas ${c.icon}`} />
                </span>
                <h4 className="mt-4 font-head text-sm font-bold md:text-base">{c.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted md:text-[13px]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass mt-10 grid grid-cols-3 divide-x divide-main/10 rounded-3xl">
          {STATS.map((s) => <StatItem key={s.label} stat={s} />)}
        </div>
      </div>
    </section>
  )
}

