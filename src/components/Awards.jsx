import { useState } from 'react'
import { EVENTS, HACKATHONS, MORE_AWARDS, OTHER_COMPETITIONS, TOP_WINS } from '../awards'
import { Bug } from './BugHunt'
import { SectionTitle } from './Chrome'
import Dialog from './Dialog'
import Icon from './Icons'

const GALLERY = [...TOP_WINS, ...MORE_AWARDS].filter((a) => a.photo)

function PhotoViewer({ start, onClose }) {
  const [index, setIndex] = useState(start)
  const a = GALLERY[index]
  const go = (d) => setIndex((i) => (i + d + GALLERY.length) % GALLERY.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }
  return (
    <Dialog onClose={onClose} labelledBy="photo-title" className="w-full max-w-4xl">
      <div className="ticket" onKeyDown={onKeyDown}>
        <div className="flex items-start justify-between gap-3 border-b-[3px] border-line py-2 pl-5 pr-2">
          <div className="py-1.5" aria-live="polite">
            <h2 id="photo-title" className="font-head text-lg leading-tight">{a.title}</h2>
            <p className="text-muted">{a.rank}, {a.year}. Photo {index + 1} of {GALLERY.length}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close photo" className="flex h-11 w-11 flex-shrink-0 items-center justify-center"><Icon name="close" /></button>
        </div>
        <img key={a.photo.src} src={a.photo.src} alt={`${a.rank}, ${a.title}`} width={a.photo.w} height={a.photo.h} className="h-[60svh] w-full bg-deep object-contain" />
        <div className="flex justify-between border-t-[3px] border-line p-4">
          <button type="button" className="btn" onClick={() => go(-1)}><Icon name="arrow" className="h-5 w-5 rotate-180" /> Previous</button>
          <button type="button" className="btn" onClick={() => go(1)}>Next <Icon name="arrow" /></button>
        </div>
      </div>
    </Dialog>
  )
}

function TopWin({ a, big, onOpen }) {
  return (
    <li className={big ? 'sm:col-span-2 lg:row-span-2' : ''}>
      <button type="button" onClick={onOpen} aria-label={`View photo: ${a.title}`} className="block w-full">
        <img
          src={big ? a.photo.src : a.photo.small}
          alt=""
          width={a.photo.w}
          height={a.photo.h}
          loading="lazy"
          style={{ objectPosition: a.focus ?? '50% 57%' }}
          className="frame aspect-[4/3] w-full object-cover"
        />
      </button>
      <p className="mt-4 font-bold text-accent3">{a.rank}, {a.year}</p>
      <h3 className={`font-head leading-tight ${big ? 'text-3xl' : 'text-xl'}`}>{a.title}</h3>
      <p className={`mt-1 ${big ? 'text-lg' : ''}`}>{a.desc}</p>
      <p className="text-muted">{a.org}</p>
    </li>
  )
}

export default function Awards({ hunt }) {
  const [viewing, setViewing] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const open = (a) => setViewing(GALLERY.indexOf(a))

  return (
    <section id="awards" className="section bg-deep">
      <div className="wrap relative">
        <SectionTitle title="Awards" subtitle={`4 top awards, 7 podium finishes, 4 international competitions, ${EVENTS.length} events and seminars.`} />
        <Bug id="BUG-006" hunt={hunt} className="absolute right-1 -top-3 w-14 md:top-0 md:w-16" />

        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {TOP_WINS.map((a, i) => <TopWin key={a.title} a={a} big={i === 0} onOpen={() => open(a)} />)}
        </ul>

        <h3 className="mt-14 font-head text-2xl">More recognition</h3>
        <ul className="mt-4 md:columns-2 md:gap-10">
          {MORE_AWARDS.map((a) => (
            <li key={a.title} className="flex min-h-[5.5rem] break-inside-avoid items-center gap-4 border-b-2 border-line py-3">
              {a.photo && (
                <button type="button" onClick={() => open(a)} aria-label={`View photo: ${a.title}`} className="flex-shrink-0">
                  <img src={a.photo.small} alt="" width={a.photo.w} height={a.photo.h} loading="lazy" className="sketch-b h-16 w-20 object-cover" />
                </button>
              )}
              <div className="min-w-0">
                <p className="font-bold leading-snug">{a.rank}: {a.title}</p>
                <p className="text-muted">{a.org}, {a.year}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="font-head text-2xl">{HACKATHONS.length} hackathons</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5">{HACKATHONS.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-head text-2xl">Other competitions I joined</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5">{OTHER_COMPETITIONS.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>

        <button type="button" className="btn mt-10" aria-expanded={showAll} aria-controls="events" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Hide events and seminars' : `Show all ${EVENTS.length} events and seminars`}
        </button>
        <ul id="events" hidden={!showAll} className="mt-6 md:columns-2 md:gap-10">
          {EVENTS.map((e) => (
            <li key={e.title} className="break-inside-avoid border-b-2 border-line py-2.5"><span className="font-bold">{e.title}</span>, <span className="text-muted">{e.year}</span></li>
          ))}
        </ul>
      </div>
      {viewing !== null && <PhotoViewer start={viewing} onClose={() => setViewing(null)} />}
    </section>
  )
}
