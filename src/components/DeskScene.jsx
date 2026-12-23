import { useEffect, useRef, useState } from 'react'
import { Bug } from './BugHunt'
import Character from './Character'

// Her outline is 5.5 units at this scale, so the scene is drawn with 4 (5.5 x 0.72).
const CHARACTER_SCALE = 0.72

export default function DeskScene({ hunt }) {
  // Brows go up when a bug is caught and stay up until just after the ticket closes.
  const [surprised, setSurprised] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const onCatch = () => { clearTimeout(timer.current); setSurprised(true) }
  const onTicketClose = () => { timer.current = setTimeout(() => setSurprised(false), 1800) }

  return (
    <div className="relative mx-auto w-full max-w-[38rem]">
      <svg
        viewBox="0 0 600 510"
        className="block h-auto w-full"
        role="img"
        aria-label="Cartoon of Jash with a short wolf cut and round glasses, holding a magnifying glass at a desk with a laptop, a mug, a plant and a pin board."
      >
        <g stroke="#14213d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {/* wall */}
          <path className="scene-wall" d="M22 47C112 22 210 31 302 24c93-7 189-6 274 17 15 102 20 236 8 369-187 14-378 12-566 2C5 289 6 166 22 47Z" />
          <path className="scene-floor" d="M18 412c188 11 379 12 566-2l-4 58c-185 21-372 20-556 3Z" />

          {/* pin board */}
          <path d="M333 58c70-5 139-4 206 1 3 38 3 75-1 111-68 5-137 4-205-1-4-37-4-74 0-111Z" fill="#e9b872" />
          <path d="M351 77l53-3 3 52-54 3Z" fill="#fbf7ee" strokeWidth="3.2" />
          <path d="M361 91l31-2M362 102l33-1M363 114l19-1" fill="none" strokeWidth="2.9" />
          <path d="M423 80l45 4-4 47-46-3Z" fill="#ffc72e" strokeWidth="3.2" />
          <path d="M431 104c4 4 6 7 9 11 4-9 9-15 16-20" fill="none" />
          <path d="M484 76l41-1 2 65-42 2Z" fill="#fbf7ee" strokeWidth="3.2" />
          <path d="M492 92l5 5 7-9M492 109l5 5 7-9M492 126l5 5 7-9M511 93h8M511 110l8-1M511 127h7" fill="none" strokeWidth="2.6" />

          {/* plant on a wall shelf (line widths are divided by the scale to match) */}
          <g transform="translate(236 -106) scale(.7)" strokeWidth="5.7">
            <path d="M62 304c-22-19-30-41-22-62 18 10 27 27 26 51M65 303c-4-31 4-55 25-70 9 24 3 47-17 68M58 311c-15-10-27-12-38-7 7 14 19 20 37 18" fill="#4f9d86" strokeWidth="4.6" />
            <path d="M37 311c19-3 38-3 57 0-2 19-5 37-10 54-13 2-26 2-38 0-5-17-8-35-9-54Z" fill="#ff7a59" />
          </g>
          <path d="M245 151c25-2 50-2 75 0l-1 10c-24 2-49 2-73 0Z" fill="#e9b872" />

          {/* The desk edge below covers only the flat bottom line of the drawing. */}
          <Character surprised={surprised} transform={`translate(-5.7 25.9) scale(${CHARACTER_SCALE})`} />

          {/* laptop */}
          <g transform="translate(66 54) scale(.85)" strokeWidth="4.7">
            <path d="M283 209c67-5 135-5 203 0 5 43 6 87 3 132-70 5-139 5-209 0-3-45-2-89 3-132Z" fill="#1f3a7a" />
            <path d="M297 223c58-3 117-3 176 0 3 34 4 68 2 103-60 3-120 3-180 0-2-35-2-69 2-103Z" fill="#fbf7ee" strokeWidth="3.8" />
            <path d="M296 243c59-2 119-2 178 0M308 233h.1M319 233h.1M330 233h.1" fill="none" strokeWidth="3.8" />
            <g fill="none" strokeWidth="3.8">
              <path d="M310 262l5 6 9-12M310 284l5 6 9-12M310 306l5 6 9-12" stroke="#2f7d68" />
              <path d="M336 263c22-2 43 1 65-1M336 285c14 1 27-1 41 0M389 285l33-1M336 307c17-1 33 1 49 0" />
              <path className="cursor-blink" d="M398 300v14" stroke="#ff7a59" strokeWidth="6" />
            </g>
            <path d="M256 344c86-6 173-6 259 1l17 21c-98 5-196 5-294-1Z" fill="#8ccbf0" />
          </g>

          {/* mug */}
          <path d="M568 330c15-2 19 5 17 14-2 8-9 12-19 11" fill="none" />
          <path d="M534 318c12-2 24-2 36 0 1 16 0 32-3 47-10 2-20 2-30 0-3-15-4-31-3-47Z" fill="#fbf7ee" />
          <path d="M538 336c10 1 19 1 29 0" fill="none" stroke="#f3b01f" />

          {/* desk */}
          <path d="M58 392l-9 101 24 1 13-99M519 394l11 100 25-2-10-101" fill="#b9793f" />
          <path d="M9 365c194-2 388-2 582 0 3 11 3 21 0 32-194 6-388 6-582 0-3-11-3-21 0-32Z" fill="#e9b872" />
          <path d="M44 379c40 2 77-1 114 1M322 385c52-2 97 1 146-1" fill="none" strokeWidth="3" />
          <path d="M233 398c45 2 89 2 134 0 1 17 0 33-2 49-44 3-87 3-130 0-3-16-3-33-2-49Z" fill="#d79d56" />
          <path d="M287 421c9 3 18 3 27 0" fill="none" />
        </g>
      </svg>
      <Bug
        id="BUG-001"
        hunt={hunt}
        onCatch={onCatch}
        onTicketClose={onTicketClose}
        className="absolute w-[14%]"
        style={{ left: '74.5%', top: '35%' }}
      />
    </div>
  )
}
