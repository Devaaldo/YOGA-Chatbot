import { forwardRef, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { SPRING } from './motion.js'

const MAGNET_SPRING = { stiffness: 240, damping: 18, mass: 0.15 }
const TILT_SPRING = { stiffness: 280, damping: 24 }
const SPOTLIGHT_SPRING = { stiffness: 320, damping: 32 }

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

export function TiltCard({
  as = 'div',
  children,
  className = '',
  maxTilt = 7,
  glareColor = 'rgb(255 255 255 / 0.22)',
  style,
  ...props
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const gx = useMotionValue(120)
  const gy = useMotionValue(120)
  const rx = useSpring(py, TILT_SPRING)
  const ry = useSpring(px, TILT_SPRING)
  const glare = useMotionTemplate`radial-gradient(280px circle at ${gx}px ${gy}px, ${glareColor}, transparent 62%)`

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    px.set(nx * 2 * maxTilt)
    py.set(-ny * 2 * maxTilt)
    gx.set(e.clientX - r.left)
    gy.set(e.clientY - r.top)
    if (!hovered) setHovered(true)
  }

  const handleLeave = () => {
    px.set(0)
    py.set(0)
    setHovered(false)
  }

  const Comp = motion[as] || motion.div

  return (
    <Comp
      ref={ref}
      className={`tilt-card${className ? ` ${className}` : ''}`}
      style={reduced ? style : { transformPerspective: 900, rotateX: rx, rotateY: ry, ...style }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...props}
    >
      {!reduced && (
        <span className="tilt-glare-wrap" aria-hidden="true">
          <motion.span
            className="tilt-glare"
            style={{ opacity: hovered ? 1 : 0, backgroundImage: glare }}
          />
        </span>
      )}
      {children}
    </Comp>
  )
}

export const SpotlightSurface = forwardRef(function SpotlightSurface(
  { as = 'div', children, className = '', color = 'rgba(255, 255, 255, 0.08)', size = 540, ...props },
  forwardedRef,
) {
  const localRef = useRef(null)
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPOTLIGHT_SPRING)
  const sy = useSpring(y, SPOTLIGHT_SPRING)
  const glare = useMotionTemplate`radial-gradient(${size}px circle at ${sx}px ${sy}px, ${color}, transparent 68%)`

  const setRef = (node) => {
    localRef.current = node
    if (typeof forwardedRef === 'function') forwardedRef(node)
    else if (forwardedRef) forwardedRef.current = node
  }

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !localRef.current) return
    const r = localRef.current.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
    if (!visible) setVisible(true)
  }

  const handleLeave = () => {
    setVisible(false)
  }

  const Comp = as

  return (
    <Comp
      ref={setRef}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...props}
    >
      {!reduced && (
        <motion.div
          className="spotlight-layer"
          aria-hidden="true"
          style={{ opacity: visible ? 1 : 0, backgroundImage: glare }}
        />
      )}
      {children}
    </Comp>
  )
})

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
