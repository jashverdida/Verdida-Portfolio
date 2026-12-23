import { Fragment } from 'react'
import Icon from './Icons'

const INK = { stroke: '#14213d', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }

const STEPS = [
  {
    text: 'Plane',
    art: (
      <>
        <path d="M17 13c17-2 33-1 47 0 2 18 1 36-1 53-16 2-31 2-46 0-2-18-2-35 0-53Z" fill="#fbf7ee" />
        <path d="M31 8c7-1 13-1 19 0l-1 11c-6 1-12 1-17 0Z" fill="#8ccbf0" />
        <path d="M27 32c9-1 18 0 27-1M27 43c7 0 13 1 20 0M27 54h13" fill="none" />
      </>
    ),
  },
  {
    text: 'Hermes drafts with AI',
    art: (
      <>
        <path d="M14 19c18-2 36-2 53 0 2 13 1 25 0 37-18 2-36 2-53 0-1-12-1-25 0-37Z" fill="#1f3a7a" />
        <path d="M21 26c13-1 26-1 39 0 1 8 0 16 0 23-14 1-27 1-39 0-1-8-1-15 0-23Z" fill="#fbf7ee" strokeWidth="3" />
        <path d="M6 57c23-2 46-2 69 0l3 9c-25 2-50 2-75 0Z" fill="#8ccbf0" />
        <path d="M59 5c1 7 4 10 11 11-7 2-10 5-11 12-2-7-5-10-12-11 7-2 11-5 12-12Z" fill="#ffc72e" strokeWidth="3" />
        <path d="M27 34h11M27 42h17" fill="none" strokeWidth="3" />
      </>
    ),
  },
  {
    text: 'Human review in Discord',
    art: (
      <>
        <path d="M9 16c21-3 42-3 63 0 2 13 2 25-1 37-9 2-19 2-29 2L25 71l1-16c-6 0-11-1-16-2-3-12-3-25-1-37Z" fill="#ffc72e" />
        <path d="M27 36c4 3 7 7 10 11 5-10 11-17 19-22" fill="none" strokeWidth="6" />
      </>
    ),
  },
  {
    text: 'Kiwi TCMS',
    art: (
      <>
        <path d="M23 31V11c12-1 24-1 35 0v20" fill="#fbf7ee" />
        <path d="M31 20c6-1 12 0 19 0" fill="none" strokeWidth="3" />
        <path d="M8 30c22-2 44-2 65 0 1 13 0 26-2 39-20 2-41 2-61 0-2-13-3-26-2-39Z" fill="#6fb7a2" />
        <path d="M29 45c8-1 16-1 24 0l-1 9c-8 1-15 1-22 0Z" fill="#fbf7ee" strokeWidth="3" />
      </>
    ),
  },
]

export default function HermesDiagram() {
  return (
    <div
      role="img"
      aria-label="Workflow in four steps: it starts in Plane, Hermes drafts test cases with AI, a person reviews them in Discord, and approved test cases go to Kiwi TCMS."
      className="frame flex max-w-md flex-col gap-1 bg-[#bfe1f6] p-5 text-ink md:max-w-none md:flex-row md:items-start md:justify-between md:px-8 md:py-7"
    >
      {STEPS.map((s, i) => (
        <Fragment key={s.text}>
          {i > 0 && <Icon name="arrow" className="ml-5 h-8 w-8 flex-shrink-0 rotate-90 md:ml-0 md:mt-8 md:h-10 md:w-10 md:rotate-0" />}
          <div className="flex items-center gap-4 md:w-40 md:flex-col md:gap-3 md:text-center">
            <svg viewBox="0 0 80 76" className="w-[4.5rem] flex-shrink-0 md:w-24" aria-hidden="true"><g {...INK}>{s.art}</g></svg>
            <p className="font-head text-xl font-bold leading-tight">{s.text}</p>
          </div>
        </Fragment>
      ))}
    </div>
  )
}
