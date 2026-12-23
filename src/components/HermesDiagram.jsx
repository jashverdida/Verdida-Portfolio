import Icon from './Icons'

const STEPS = [
  { where: 'Plane', what: 'A ticket needs a test case', fill: 'bg-sky' },
  { where: 'AI', what: 'Drafts it with Ollama or OpenRouter', fill: 'bg-[#fbf7ee]' },
  { where: 'Discord', what: 'A person reviews and approves', fill: 'bg-gold' },
  { where: 'Kiwi TCMS', what: 'The approved test case is saved', fill: 'bg-sky' },
]

export default function HermesDiagram() {
  return (
    <figure>
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {STEPS.map((s, i) => (
          <li key={s.where} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
            {i > 0 && <Icon name="arrow" className="h-7 w-7 flex-shrink-0 rotate-90 md:rotate-0" />}
            <div className={`step w-full p-4 text-ink ${s.fill}`}>
              <p className="font-head text-xl font-extrabold">{s.where}</p>
              <p className="mt-1 leading-snug">{s.what}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-muted">Simplified workflow. Nothing is written until a person says yes.</figcaption>
    </figure>
  )
}
