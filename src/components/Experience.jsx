import { TIMELINE } from '../data'
import { Bug } from './BugHunt'
import { SectionTitle } from './Chrome'

export default function Experience({ hunt }) {
  return (
    <section id="experience" className="section bg-deep">
      <div className="wrap relative">
        <SectionTitle title="Experience and education" />
        <Bug id="BUG-004" hunt={hunt} className="absolute right-1 top-14 w-14 md:top-0 md:w-16" />
        <ol className="space-y-12">
          {TIMELINE.map((t) => (
            <li key={t.title} className="grid gap-x-10 gap-y-3 md:grid-cols-[17rem_1fr]">
              <div>
                <p className="font-head text-2xl font-extrabold leading-tight">{t.org}</p>
                <p className="mt-1 font-bold text-accent3">{t.period}</p>
              </div>
              <div className="border-l-[4px] border-line pl-5 md:pl-7">
                <h3 className="font-head text-xl">{t.title}</h3>
                <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed">
                  {t.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {t.photo && (
                  <img src={t.photo} alt={t.photoAlt} width="640" height="480" loading="lazy" className="frame mt-5 aspect-[4/3] w-full max-w-sm object-cover object-[50%_65%]" />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
