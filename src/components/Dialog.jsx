import { useEffect, useRef } from 'react'

/**
 * Native modal dialog: the browser handles Escape and keeps focus inside.
 * On close, focus goes back to whatever opened it.
 */
export default function Dialog({ onClose, labelledBy, className = '', children }) {
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.documentElement.style.overflow = ''
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => { e.preventDefault(); closeRef.current() }}
      onClick={(e) => { if (e.target === ref.current) closeRef.current() }}
      className={`m-auto bg-transparent p-3 text-main ${className}`}
    >
      {children}
    </dialog>
  )
}
