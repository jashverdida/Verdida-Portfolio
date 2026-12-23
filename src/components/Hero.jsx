import DeskScene from './DeskScene'
import { HuntCounter } from './BugHunt'
import Icon from './Icons'
import { CONTACT, HERO_BLURB, ROLE } from '../data'

export default function Hero({ hunt, onPreviewResume }) {
  return (
    <section id="hero" className="px-5 pb-14 pt-20 md:pt-28">
      {/* Small screens: name, scene, details. Large screens: text left, scene right. */}
      <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.06fr_1fr] lg:gap-x-10">
        <div className="lg:self-end">
          <p className="text-lg">Hello, I'm</p>
          <h1 className="font-head text-[clamp(3rem,13vw,5.5rem)] leading-[0.92] tracking-tight">
            Jashmine<br />Verdida
          </h1>
          <p className="mt-4 inline-block -rotate-1 border-[3px] border-line bg-sky px-3 py-1 font-head text-lg font-bold text-ink sm:text-2xl">
            {ROLE}
          </p>
        </div>

        <div className="mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
          <DeskScene hunt={hunt} />
          <div className="mt-1 lg:mt-3"><HuntCounter hunt={hunt} /></div>
        </div>

        <div className="lg:self-start">
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">{HERO_BLURB}</p>
          <p className="mt-3 font-bold">Cebu City, Philippines. Open to opportunities.</p>

          <div className="mt-7 flex flex-wrap gap-x-3 gap-y-4">
            <a href="#projects" className="btn btn-main">See my projects</a>
            <button type="button" onClick={onPreviewResume} className="btn">
              <Icon name="file" /> Preview resume
            </button>
            <a href="#contact" className="btn"><Icon name="mail" /> Contact me</a>
          </div>

          <ul className="-ml-2 mt-5 flex flex-wrap gap-x-2">
            {CONTACT.socials.map((s) => (
              <li key={s.title}>
                <a href={s.href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1.5 px-2 font-bold underline-offset-4 hover:underline">
                  <Icon name={s.title.toLowerCase()} /> {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
