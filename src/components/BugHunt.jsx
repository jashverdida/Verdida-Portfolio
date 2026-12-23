import { useState } from 'react'
import { BUGS } from '../bugs'
import Dialog from './Dialog'
import Icon from './Icons'

const LOOKS = {
  'BUG-001': { shape: 'beetle', paint: '#ff7a59' },
  'BUG-002': { shape: 'bee', paint: '#ffc72e' },
  'BUG-003': { shape: 'crawler', paint: '#6fb7a2' },
  'BUG-004': { shape: 'beetle', paint: '#8ccbf0' },
  'BUG-005': { shape: 'bee', paint: '#ff7a59' },
  'BUG-006': { shape: 'crawler', paint: '#ffc72e' },
  'BUG-007': { shape: 'beetle', paint: '#6fb7a2' },
}

const SHAPES = {
  beetle: (paint) => (
    <>
      <path d="M24 38 12 32M22 48l-13 2M26 58 15 67M56 37l13-6M58 48l13 1M54 58l11 8" fill="none" strokeWidth="4" />
      <path d="M34 21C32 14 28 10 22 9M46 21c1-7 6-11 12-12" fill="none" strokeWidth="3.5" />
      <path d="M27 31c0-8 6-12 13-12 8 0 14 5 13 13Z" fill="#14213d" strokeWidth="3" />
      <path d="M23 45c0-11 7-16 17-16s18 6 17 17c0 14-7 24-17 24-11 0-17-11-17-25Z" fill={paint} strokeWidth="4" />
      <path d="M40 30c1 13 0 26 0 39" fill="none" strokeWidth="3" />
      <path d="M31 43c2-1 4 1 3 3s-4 1-3-3ZM48 41c2 0 3 2 2 4s-5 0-2-4ZM32 56c2 0 3 1 2 3s-4 0-2-3ZM47 55c3 0 3 3 1 4s-3-3-1-4Z" fill="#14213d" strokeWidth="2" />
      <path d="M33 22c3-1 5 1 4 4s-5 3-6 0c0-2 0-3 2-4ZM46 22c3 0 4 2 3 4-1 3-5 3-6 0 0-3 1-4 3-4Z" fill="#fff" strokeWidth="2" />
    </>
  ),
  bee: (paint) => (
    <>
      <path d="M36 34C24 14 9 18 11 29c2 10 15 12 25 9M45 34C55 13 71 16 70 28c-1 10-15 13-25 10" fill="#e4f1fa" strokeWidth="4" />
      <path d="M35 21C33 14 30 11 25 10M45 21c2-7 5-10 10-10" fill="none" strokeWidth="3.5" />
      <path d="M40 18c9 0 13 6 12 12 7 6 7 24 0 33-6 9-18 9-24 0-7-10-6-27 0-33-1-7 4-12 12-12Z" fill={paint} strokeWidth="4" />
      <path d="M27 41c9 3 18 3 27 0M24 53c11 3 22 3 32-1M31 65c6 2 13 2 19 0" fill="none" strokeWidth="5" />
      <path d="M34 25c3 0 4 2 3 4s-5 2-5-1 1-3 2-3ZM46 25c3 0 4 2 3 4s-5 2-5-1 1-3 2-3Z" fill="#fff" strokeWidth="2" />
    </>
  ),
  crawler: (paint) => (
    <>
      <path d="M14 58l-3 10M26 60l-2 10M38 60l1 10M50 57l4 10" fill="none" strokeWidth="4" />
      <path d="M55 24c-2-8-1-13 3-17M64 25c3-6 7-9 12-9" fill="none" strokeWidth="3.5" />
      <path d="M5 50c0-8 6-12 12-11 7 1 11 7 9 14s-8 9-13 8-8-5-8-11Z" fill={paint} strokeWidth="4" />
      <path d="M18 47c1-8 7-11 13-10s10 7 8 14-8 10-14 8-8-6-7-12Z" fill={paint} strokeWidth="4" />
      <path d="M31 45c1-8 7-11 13-9 7 1 10 7 8 14s-8 9-14 7-8-6-7-12Z" fill={paint} strokeWidth="4" />
      <path d="M44 35c1-9 8-13 15-12 8 1 13 8 11 16s-9 12-16 10-11-7-10-14Z" fill={paint} strokeWidth="4" />
      <path d="M55 31c3 0 4 2 3 4s-5 2-5-1 1-3 2-3ZM65 32c3 0 4 2 3 4s-5 2-5-1 1-3 2-3Z" fill="#fff" strokeWidth="2" />
      <path d="M56 42c3 2 6 2 8 0" fill="none" strokeWidth="2.5" />
    </>
  ),
}

function BugDrawing({ id, caught }) {
  const { shape, paint } = LOOKS[id]
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full overflow-visible" aria-hidden="true">
      <g className={caught ? '' : 'bug-wiggle'} stroke="#14213d" strokeLinecap="round" strokeLinejoin="round">
        {SHAPES[shape](paint)}
      </g>
      {caught && (
        <g stroke="#14213d" strokeWidth="3.5" strokeLinejoin="round">
          <path d="M7 12C5 32 5 54 8 73c21 3 43 3 64 0 3-20 3-41 1-61Z" fill="#fff" fillOpacity=".38" />
          <path d="M3 3c25-2 50-1 74 0l-1 10C52 15 28 15 4 13Z" fill="#8ccbf0" />
        </g>
      )}
    </svg>
  )
}

/** A bug on the page. Stays a button after it is caught so the ticket can be read again. */
export function Bug({ id, hunt, onCatch, onTicketClose, className = '', style }) {
  const [open, setOpen] = useState(null) // null | 'ticket' | 'party'
  const [last, setLast] = useState(false) // this catch finished the hunt
  const bug = BUGS.find((b) => b.id === id)
  const caught = hunt.caught.includes(id)

  const onClick = (e) => {
    e.currentTarget.focus() // Safari does not focus buttons on click, and the card returns focus here
    if (!caught) {
      onCatch?.()
      setLast(hunt.caught.length + 1 === hunt.total)
      hunt.catchBug(id)
    }
    setOpen('ticket')
  }
  const closeTicket = () => {
    setOpen(last ? 'party' : null)
    setLast(false)
    onTicketClose?.()
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={caught ? `Read ticket ${id} again` : `Catch the bug ${id}`}
        onClick={onClick}
        className={`bug ${className}`}
        style={style}
      >
        <BugDrawing id={id} caught={caught} />
      </button>
      {open === 'ticket' && <BugCard bug={bug} hunt={hunt} onClose={closeTicket} />}
      {open === 'party' && <Celebration hunt={hunt} onClose={() => setOpen(null)} />}
    </>
  )
}

function Celebration({ hunt, onClose }) {
  const toContact = () => {
    onClose()
    // Wait for the dialog to hand focus back before moving to the form.
    setTimeout(() => {
      document.getElementById('contact').scrollIntoView()
      document.getElementById('c-name').focus({ preventScroll: true })
    }, 0)
  }
  return (
    <Dialog onClose={onClose} labelledBy="party-title" className="w-full max-w-md">
      <div className="ticket p-6 text-center">
        <svg viewBox="0 0 200 90" className="mx-auto w-52 overflow-visible" aria-hidden="true">
          <g stroke="#14213d" strokeWidth="4" strokeLinejoin="round">
            <path className="confetti" d="M22 30l18-7 6 17-18 6Z" fill="#ffc72e" />
            <path className="confetti" d="M154 18l19 5-5 18-18-5Z" fill="#8ccbf0" />
            <path className="confetti" d="M160 60l16-3 4 15-17 4Z" fill="#ff7a59" />
            <path d="M66 8c22-2 45-2 68 0 1 24-6 43-24 49l1 13c8 1 13 4 15 11-18 2-35 2-52 0 2-7 7-10 15-11l1-13C72 51 65 32 66 8Z" fill="#ffc72e" />
            <path d="M85 30c5 4 8 8 11 13 5-11 11-18 19-24" fill="none" strokeLinecap="round" strokeWidth="6" />
          </g>
        </svg>
        <h2 id="party-title" className="mt-4 font-head text-3xl leading-tight">All {hunt.total} bugs found</h2>
        <p className="mt-3 text-lg">Release approved. You test like a pro, so let's talk.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-4">
          <button type="button" onClick={toContact} className="btn btn-main">Contact Jash</button>
          <button type="button" onClick={onClose} className="btn">Keep looking around</button>
        </div>
      </div>
    </Dialog>
  )
}

function BugCard({ bug, hunt, onClose }) {
  const titleId = `${bug.id}-title`
  return (
    <Dialog onClose={onClose} labelledBy={titleId} className="w-full max-w-md">
      <div className="ticket">
        <div className="flex items-center justify-between gap-3 border-b-[3px] border-line bg-coral py-2 pl-5 pr-2 text-ink">
          <span className="font-head text-lg font-extrabold">{bug.id}</span>
          <button type="button" onClick={onClose} aria-label="Close ticket" className="flex h-11 w-11 items-center justify-center">
            <Icon name="close" />
          </button>
        </div>
        <div className="p-5">
          <h2 id={titleId} className="font-head text-2xl leading-tight">{bug.title}</h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-base">
            <dt className="text-muted">Severity</dt><dd className="font-bold">{bug.severity}</dd>
            <dt className="text-muted">Status</dt><dd className="font-bold">{bug.status}</dd>
          </dl>
          <div className="mt-4 border-t-[3px] border-dashed border-line pt-4">
            <p className="text-sm text-muted">What we found</p>
            <p className="mt-1 text-xl font-bold leading-snug">{bug.fact}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-bold">{hunt.caught.length} of {hunt.total} bugs found</p>
            <button type="button" onClick={onClose} className="btn btn-main">Back to the page</button>
          </div>
        </div>
      </div>
    </Dialog>
  )
}

export function HuntCounter({ hunt }) {
  const n = hunt.caught.length
  return (
    <div className="flex min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-1 text-base">
      <p role="status" className="font-bold">{n} of {hunt.total} bugs found</p>
      {n === 0
        ? <p className="text-muted">There is one near the laptop.</p>
        : (
          <button type="button" onClick={hunt.reset} className="min-h-11 px-2 font-bold text-accent underline underline-offset-4">
            Reset bug hunt
          </button>
        )}
    </div>
  )
}
