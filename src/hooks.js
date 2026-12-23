import { useCallback, useEffect, useState } from 'react'
import { BUGS } from './bugs'
import { readStore, removeStore, writeStore } from './storage'

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Eased count from 0 to target. Progress is clamped, so it can never leave 0..target. */
export function countUpValue(elapsed, duration, target) {
  const p = Math.min(Math.max(elapsed / duration, 0), 1)
  return Math.floor((1 - Math.pow(1 - p, 3)) * target)
}

export function useCountUp(target, { duration = 1600, started = true } = {}) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!started) return
    if (prefersReducedMotion()) { setValue(target); return }
    let raf
    // Take the start time from the first frame, not performance.now(). A frame's
    // timestamp can be older than the moment this effect ran, which used to make
    // the elapsed time negative and show values like "-46+".
    let t0 = null
    const step = (now) => {
      if (t0 === null) t0 = now
      setValue(countUpValue(now - t0, duration, target))
      if (now - t0 < duration) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, started])
  return value
}

/** True once the element has been on screen. */
export function useInView(ref, threshold = 0.4) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true) }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, seen, threshold])
  return seen
}

export function useTheme() {
  const [dark, setDark] = useState(() => readStore('theme') === 'dark')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    writeStore('theme', dark ? 'dark' : 'light')
  }, [dark])
  return [dark, setDark]
}

// Tracks which section is in view, for nav highlighting.
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sectionIds])
  return active
}

const HUNT_KEY = 'bug-hunt'

function loadCaught() {
  try {
    const saved = JSON.parse(readStore(HUNT_KEY))
    return Array.isArray(saved) ? BUGS.map((b) => b.id).filter((id) => saved.includes(id)) : []
  } catch {
    return []
  }
}

/** Bug Hunt progress. Works in memory when localStorage is unavailable. */
export function useBugHunt() {
  const [caught, setCaught] = useState(loadCaught)
  const catchBug = useCallback((id) => {
    setCaught((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      writeStore(HUNT_KEY, JSON.stringify(next))
      return next
    })
  }, [])
  const reset = useCallback(() => { removeStore(HUNT_KEY); setCaught([]) }, [])
  return { caught, total: BUGS.length, catchBug, reset }
}
