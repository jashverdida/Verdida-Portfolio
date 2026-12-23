export function Toast({ message, show }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 border-[3px] border-line bg-card px-5 py-3 font-bold transition-opacity ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {message}
    </div>
  )
}

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="font-head text-4xl tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-2 text-base text-muted md:text-lg">{subtitle}</p>}
    </div>
  )
}
