import { useEffect, useRef, useState } from 'react'
import Dialog from './Dialog'
import Icon from './Icons'

const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174'
let pdfPromise = null // parsed document, shared between opens

// pdf.js is only downloaded the first time someone opens the resume.
function loadScript() {
  if (window.pdfjsLib) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `${PDFJS}/pdf.min.js`
    script.onload = resolve
    script.onerror = () => { script.remove(); reject(new Error('pdf.js not available')) }
    document.head.appendChild(script)
  })
}

function loadPdf() {
  pdfPromise ??= loadScript()
    .then(() => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${PDFJS}/pdf.worker.min.js`
      return window.pdfjsLib.getDocument('/resume.pdf').promise
    })
    .catch((err) => { pdfPromise = null; throw err })
  return pdfPromise
}

export default function ResumeModal({ onClose }) {
  const containerRef = useRef(null)
  const [status, setStatus] = useState('loading') // loading | ready | error

  useEffect(() => {
    let cancelled = false
    const container = containerRef.current
    const render = async () => {
      try {
        const pdf = await loadPdf()
        for (let i = 1; i <= pdf.numPages && !cancelled; i++) {
          const page = await pdf.getPage(i)
          if (cancelled) return
          const viewport = page.getViewport({ scale: 2 })
          const canvas = document.createElement('canvas')
          canvas.width = viewport.width
          canvas.height = viewport.height
          canvas.className = 'mb-4 h-auto w-full border-2 border-line'
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', `Resume page ${i} of ${pdf.numPages}`)
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
          if (cancelled) return
          container.appendChild(canvas)
          setStatus('ready')
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    render()
    return () => { cancelled = true; container.replaceChildren() }
  }, [])

  return (
    <Dialog onClose={onClose} labelledBy="resume-title" className="w-full max-w-3xl">
      <div className="ticket flex max-h-[88svh] flex-col">
        <div className="flex items-center justify-between border-b-[3px] border-line py-2 pl-5 pr-2">
          <h2 id="resume-title" className="font-head text-xl">Resume preview</h2>
          <button type="button" onClick={onClose} aria-label="Close resume preview" className="flex h-11 w-11 items-center justify-center">
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto bg-deep p-4" tabIndex={0} role="region" aria-label="Resume pages">
          {status === 'loading' && <p role="status" className="py-10 text-center">Loading resume...</p>}
          {status === 'error' && (
            <p role="alert" className="py-10 text-center">The preview could not load. You can still export the resume below.</p>
          )}
          <div ref={containerRef} />
        </div>
        <div className="border-t-[3px] border-line px-5 py-4 text-right">
          <a href="/resume.pdf" download="Jashmine_Verdida_Resume.pdf" className="btn btn-main">
            <Icon name="file" /> Export resume
          </a>
        </div>
      </div>
    </Dialog>
  )
}
