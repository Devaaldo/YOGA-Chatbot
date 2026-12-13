import { useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { SPRING } from './motion.js'

const MAGNET_SPRING = { stiffness: 240, damping: 18, mass: 0.15 }

export function Magnetic({ children, className = '', strength = 0.24 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, MAGNET_SPRING)
  const sy = useSpring(y, MAGNET_SPRING)

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap${className ? ` ${className}` : ''}`}
      style={reduced ? undefined : { x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  )
}

export function HoverPreview({ image, label, x, y, visible }) {
  const reduced = useReducedMotion()
  if (reduced) return null

  return (
    <AnimatePresence>
      {visible && image && (
        <motion.div
          key={label}
          className="hover-preview"
          aria-hidden="true"
          style={{ x, y }}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={SPRING}
        >
          <img src={image} alt="" className="hover-preview-img" />
          <span className="hover-preview-label">{label}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
