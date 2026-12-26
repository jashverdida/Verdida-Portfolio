import { useState } from 'react'
import { CASE_STUDIES } from '../caseStudies'
import { PROJECTS } from '../data'
import { Bug } from './BugHunt'
import { SectionTitle } from './Chrome'
import HermesDiagram from './HermesDiagram'
import Icon from './Icons'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'ai', label: 'AI-powered' },
  { value: 'mobile', label: 'Mobile' },
]
const matches = (filter) => (p) => filter === 'all' || p.kinds.includes(filter)

function Part({ title, children }) {
  return (
    <div>
      <h4 className="font-head text-lg">{title}</h4>
      <div className="mt-1 leading-relaxed">{children}</div>
    </div>
  )
}

function CaseStudy({ p, flip, hunt }) {
  const actions = (
    <>
      <details className="case group mt-6">
        <summary className="btn">
          <span className="group-open:hidden">View case study</span>
          <span className="hidden group-open:inline">Hide case study</span>
          <span className="sr-only">: {p.name}</span>
        </summary>
        <div className={`mt-6 grid gap-6 md:grid-cols-2 ${p.shot ? 'lg:grid-cols-1' : ''}`}>
          {p.parts.map(([title, body]) => (
            <Part key={title} title={title}>
              {Array.isArray(body)
                ? <ul className="list-disc space-y-1 pl-5">{body.map((d) => <li key={d}>{d}</li>)}</ul>
                : body}
            </Part>
          ))}
        </div>
      </details>
      {p.link && (
        <a href={p.link} target="_blank" rel="noreferrer" className="text-link mt-4">
          Open the live site <span className="sr-only">for {p.name}</span><Icon name="arrow" />
        </a>
      )}
    </>
  )

  return (
    <article className="border-t-[3px] border-line py-10 first:border-t-0 first:pt-0">
      <div className={p.shot ? 'grid items-start gap-8 lg:grid-cols-2' : ''}>
        {p.shot && (
          <img src={p.shot} alt={p.shotAlt} width="1280" height={p.shotHeight} loading="lazy" className={`frame h-auto w-full ${flip ? 'lg:order-2' : ''}`} />
        )}
        <div className={p.shot ? '' : 'max-w-3xl'}>
          <p className="font-bold text-accent3">{p.year ? `${p.label}, ${p.year}` : p.label}</p>
          <h3 className="mt-1 font-head text-3xl leading-tight md:text-4xl">{p.name}</h3>
          <p className="mt-3 text-lg leading-relaxed">{p.summary}</p>
          {p.highlight && <p className="mt-2 text-lg font-bold leading-relaxed">{p.highlight}</p>}
          <dl className="mt-4 space-y-2">
            <div><dt className="inline font-bold">My role: </dt><dd className="inline">{p.role}</dd></div>
            {p.result && <div><dt className="inline font-bold">Result: </dt><dd className="inline">{p.result}</dd></div>}
          </dl>
          {p.shot && actions}
        </div>
      </div>

      {p.diagram && (
        <div className="relative mt-8">
          <HermesDiagram />
          <Bug id="BUG-002" hunt={hunt} className="absolute -top-9 right-1 w-14 md:-top-12 md:w-16" />
        </div>
      )}
      {!p.shot && actions}
    </article>
  )
}

export default function Projects({ hunt }) {
  const [filter, setFilter] = useState('all')
  const [showMore, setShowMore] = useState(false)
  const studies = CASE_STUDIES.filter(matches(filter))
  const more = PROJECTS.filter(matches(filter))
  const all = [...CASE_STUDIES, ...PROJECTS]

  return (
    <section id="projects" className="section bg-deep">
      <div className="wrap">
        <SectionTitle title="Projects" subtitle="What I tested, what I built, and how it went." />

        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-x-3 gap-y-4">
          {FILTERS.map((f) => (
            <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)} className={`btn ${filter === f.value ? 'btn-main' : ''}`}>
              {f.label} {all.filter(matches(f.value)).length}
            </button>
          ))}
        </div>

        {studies.map((p, i) => <CaseStudy key={p.id} p={p} flip={i % 2 === 1} hunt={hunt} />)}

        {more.length > 0 && (
          <div className="relative border-t-[3px] border-line pt-10">
            <h3>
              <button type="button" className="btn" aria-expanded={showMore} aria-controls="more-projects" onClick={() => setShowMore(!showMore)}>
                {showMore ? 'Hide' : 'Show'} {more.length} more {more.length === 1 ? 'project' : 'projects'}
              </button>
            </h3>
            <ul id="more-projects" hidden={!showMore} className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-2">
              {more.map((p) => (
                <li key={p.name} className={p.wide ? 'lg:col-span-2' : undefined}>
                  <article className={p.wide ? 'lg:max-w-3xl' : undefined}>
                    <h4 className="font-head text-xl">{p.name}</h4>
                    <p className="font-bold text-accent3">{p.loginRequired ? p.label : [p.label, p.year].filter(Boolean).join(', ')}</p>
                    {p.role && <p className="mt-1"><span className="font-bold">My role:</span> {p.role}</p>}
                    <p className="mt-1 leading-relaxed">{p.desc}</p>
                    {p.tech.length > 0 && <p className="mt-1 text-muted">{p.tech.join(', ')}</p>}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" className="text-link mt-1">
                        {p.loginRequired ? 'Open the login page' : 'Open the live site'} <span className="sr-only">for {p.name}</span><Icon name="arrow" />
                      </a>
                    )}
                  </article>
                </li>
              ))}
            </ul>
            <Bug id="BUG-003" hunt={hunt} className="absolute right-1 top-4 w-14" />
          </div>
        )}
      </div>
    </section>
  )
}
