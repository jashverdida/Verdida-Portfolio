import { useRef } from 'react'
import { ABOUT_FACTS, ABOUT_LEAD, ABOUT_QUOTE, ABOUT_TEXT, COMPETENCIES, STATS } from '../data'
import { useCountUp, useInView } from '../hooks'
import { SectionTitle } from './Chrome'
import Icon from './Icons'

function StatItem({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const value = useCountUp(stat.target, { started: inView })
  return (
    <div ref={ref} className="min-w-0 border-l-[4px] border-line pl-2 md:pl-5">
      <div className="font-head text-5xl font-extrabold tabular-nums md:text-6xl">{value}{stat.suffix}</div>
      <p className="mt-1 text-sm leading-tight md:text-base">{stat.label}</p>
    </div>
  )
}

export default function About({ onPreviewResume }) {
  return (
    <section id="about" className="section bg-deep">
      <div className="wrap">
        <SectionTitle title="About me" />
        <div className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-14">
          <img src="/images/web/portrait-sm.webp" alt="Portrait of Jashmine Verdida" width="640" height="640" loading="lazy" className="frame w-56 -rotate-1 bg-white lg:w-full" />
          <div className="max-w-2xl">
            <p className="font-head text-2xl font-bold leading-snug md:text-3xl">{ABOUT_LEAD}</p>
            <p className="mt-4 text-lg leading-relaxed">{ABOUT_TEXT}</p>
            <p className="mt-4 text-lg italic">{ABOUT_QUOTE}</p>
            <dl className="mt-5 space-y-1">
              {ABOUT_FACTS.map((f) => (
                <div key={f.label}><dt className="inline font-bold">{f.label}: </dt><dd className="inline">{f.value}</dd></div>
              ))}
            </dl>
            <button type="button" onClick={onPreviewResume} className="btn mt-6"><Icon name="file" /> Preview resume</button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-2 md:gap-8">
          {STATS.map((s) => <StatItem key={s.label} stat={s} />)}
        </div>

        <h3 className="mt-14 font-head text-2xl">How I work</h3>
        <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((c) => (
            <div key={c.title}><dt className="font-bold">{c.title}</dt><dd className="mt-0.5 leading-relaxed">{c.desc}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
