import { createElement, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1]
export const SPRING = { type: 'spring', stiffness: 360, damping: 30 }
export const VIEWPORT = { once: true, amount: 0.12 }

export function CountUp({ value, locale = 'id-ID' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setShown(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const dur = 850
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduced])

  const display = inView ? (reduced ? value : shown) : 0
  return createElement('span', { ref }, display.toLocaleString(locale))
}
