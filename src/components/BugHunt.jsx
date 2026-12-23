import { useState } from 'react'
import { BUGS } from '../bugs'
import Dialog from './Dialog'
import Icon from './Icons'

function BugDrawing({ caught }) {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full overflow-visible" aria-hidden="true">
      <g className={caught ? '' : 'bug-wiggle'} stroke="#14213d" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 38 12 32M22 48l-13 2M26 58 15 67M56 37l13-6M58 48l13 1M54 58l11 8" fill="none" strokeWidth="4" />
        <path d="M34 21C32 14 28 10 22 9M46 21c1-7 6-11 12-12" fill="none" strokeWidth="3.5" />
        <path d="M27 31c0-8 6-12 13-12 8 0 14 5 13 13Z" fill="#14213d" strokeWidth="3" />
        <path d="M23 45c0-11 7-16 17-16s18 6 17 17c0 14-7 24-17 24-11 0-17-11-17-25Z" fill="#ff7a59" strokeWidth="4" />
        <path d="M40 30c1 13 0 26 0 39" fill="none" strokeWidth="3" />
        <path d="M31 43c2-1 4 1 3 3s-4 1-3-3ZM48 41c2 0 3 2 2 4s-5 0-2-4ZM32 56c2 0 3 1 2 3s-4 0-2-3ZM47 55c3 0 3 3 1 4s-3-3-1-4Z" fill="#14213d" strokeWidth="2" />
        <path d="M33 22c3-1 5 1 4 4s-5 3-6 0c0-2 0-3 2-4ZM46 22c3 0 4 2 3 4-1 3-5 3-6 0 0-3 1-4 3-4Z" fill="#fff" strokeWidth="2" />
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
  const [open, setOpen] = useState(false)
  const bug = BUGS.find((b) => b.id === id)
  const caught = hunt.caught.includes(id)
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={caught ? `Read ticket ${id} again` : `Catch the bug ${id}`}
        // Safari does not focus buttons on click, and the card returns focus here.
        onClick={(e) => { e.currentTarget.focus(); if (!caught) onCatch?.(); hunt.catchBug(id); setOpen(true) }}
        className={`bug ${className}`}
        style={style}
      >
        <BugDrawing caught={caught} />
      </button>
      {open && <BugCard bug={bug} hunt={hunt} onClose={() => { setOpen(false); onTicketClose?.() }} />}
    </>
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
