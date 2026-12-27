import { SKILL_GROUPS } from '../data'
import { Bug } from './BugHunt'
import { SectionTitle } from './Chrome'

const PAINT = ['bg-sky', 'bg-gold', 'bg-[#6fb7a2]', 'bg-coral']

export default function Skills({ hunt }) {
  return (
    <section id="skills" className="section">
      <div className="wrap relative">
        <SectionTitle title="Skills" />
        <Bug id="BUG-005" hunt={hunt} className="absolute right-1 top-0 w-14 md:w-16" />
        <div className="space-y-10">
          {SKILL_GROUPS.map((g, i) => (
            <div key={g.title} className="grid gap-x-10 gap-y-4 md:grid-cols-[17rem_1fr]">
              <h3 className={`h-fit w-fit border-[3px] border-line px-3 py-1 font-head text-2xl text-ink ${PAINT[i]} ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>{g.title}</h3>
              <dl className="max-w-2xl space-y-3 text-lg leading-relaxed">
                {g.rows.map(([name, items]) => (
                  <div key={name}>
                    <dt className="text-base text-muted">{name}</dt>
                    <dd className="font-bold">{items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
