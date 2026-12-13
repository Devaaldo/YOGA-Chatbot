import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  AmbientLight,
  BufferAttribute,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'

// Procedural elevation model capturing Yogyakarta landmarks from Merapi (north) to Parangkusumo (south).
function terrainHeight(x, z) {
  const merapiDx = x - 0.06
  const merapiDz = z + 3.1
  const merapi = 2.08 * Math.exp(-(merapiDx * merapiDx + merapiDz * merapiDz) / 1.15)
  const kaliurang = 0.56 * Math.exp(-((x - 0.04) ** 2 + (z + 2.1) ** 2) / 1.65)

  const menoreh = 0.86 * Math.exp(-(((x + 2.35) ** 2) / 0.88 + ((z - 0.1) ** 2) / 3.9))
  const karst = 0.64 * Math.exp(-(((x - 2.32) ** 2) / 1.95 + ((z - 1.6) ** 2) / 2.25))
  const karstNoise =
    z > 0.4 && x > 0.6 ? 0.08 * Math.sin(x * 2.4) * Math.cos(z * 1.9) : 0

  const valley = 0.09 + 0.04 * Math.sin(x * 0.9) * Math.cos(z * 0.7)
  let h = merapi + kaliurang + menoreh + karst + karstNoise + valley

  // Taper south coast into the Indian Ocean shelf.
  if (z > 3.15) {
    const seaMix = Math.min(1, (z - 3.15) / 0.75)
    h = h * (1 - seaMix) - 0.04 * seaMix
  }
  return Math.max(-0.04, h)
}

function colorForElevation(h, z) {
  const c = new Color()
  // Terraced earth tones (sawah to volcanic ash) matching the sogan palette.
  if (z > 3.45 && h < 0.06) return c.setHex(0x9fb6ca)
  if (h < 0.25) return c.setHex(0xc9b88e).lerp(new Color(0xc9a77c), h / 0.25)
  if (h < 0.85) return c.setHex(0xc9a77c).lerp(new Color(0xa57a4a), (h - 0.25) / 0.6)
  if (h < 1.45) return c.setHex(0xa57a4a).lerp(new Color(0x6b4424), (h - 0.85) / 0.6)
  return c.setHex(0x6b4424).lerp(new Color(0xd8cbb5), Math.min(1, (h - 1.45) / 0.75))
}

const AXIS_POINTS = [
  { x: 0.06, z: -2.65 },
  { x: 0.0, z: -0.75 },
  { x: -0.02, z: 0.45 },
  { x: 0.0, z: 1.55 },
  { x: 0.04, z: 3.18 },
]

export default function JogjaRelief3D({ title, scrollProgress }) {
  const hostRef = useRef(null)
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()
  const [webglOk, setWebglOk] = useState(true)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return undefined

    let renderer
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglOk(false)
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    const scene = new Scene()
    const camera = new PerspectiveCamera(36, 1.55, 0.1, 60)
    camera.position.set(0, 5.2, 8.8)
    camera.lookAt(0, 0.35, 0)

    const ambient = new AmbientLight(0xfff1dc, 0.9)
    const sun = new DirectionalLight(0xfffcf5, 1.5)
    sun.position.set(5, 8, 4)
    const rim = new DirectionalLight(0x9a7046, 0.55)
    rim.position.set(-6, 4, -5)
    scene.add(ambient, sun, rim)

    const initialScroll = scrollProgress?.get?.() ?? 0.45
    const pivot = new Group()
    pivot.rotation.y = -0.58 + initialScroll * 0.65
    pivot.rotation.x = 0.08
    scene.add(pivot)

    const planeGeo = new PlaneGeometry(7.6, 9.2, 56, 68)
    planeGeo.rotateX(-Math.PI / 2)
    const pos = planeGeo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i += 1) {
      const vx = pos.getX(i)
      const vz = pos.getZ(i)
      const vy = terrainHeight(vx, vz)
      pos.setY(i, vy)
      const col = colorForElevation(vy, vz)
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }
    planeGeo.setAttribute('color', new BufferAttribute(colors, 3))
    planeGeo.computeVertexNormals()

    const reliefMat = new MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.78,
      metalness: 0.04,
    })
    const reliefMesh = new Mesh(planeGeo, reliefMat)
    pivot.add(reliefMesh)

    const wireMat = new MeshBasicMaterial({
      color: 0x5a3214,
      wireframe: true,
      transparent: true,
      opacity: 0.07,
    })
    const wireMesh = new Mesh(planeGeo, wireMat)
    wireMesh.position.y = 0.006
    pivot.add(wireMesh)

    const axisVectors = AXIS_POINTS.map((p) => new Vector3(p.x, terrainHeight(p.x, p.z) + 0.16, p.z))
    const curve = new CatmullRomCurve3(axisVectors)
    const tubeGeo = new TubeGeometry(curve, 64, 0.028, 8, false)
    const tubeMat = new MeshBasicMaterial({ color: 0x26336e })
    const tubeMesh = new Mesh(tubeGeo, tubeMat)
    pivot.add(tubeMesh)

    const pinGeo = new SphereGeometry(0.08, 12, 12)
    const pinMat = new MeshBasicMaterial({ color: 0xd9961a })
    const stemGeo = new CylinderGeometry(0.014, 0.014, 0.16, 6)
    const stemMat = new MeshBasicMaterial({ color: 0x5a3214 })

    axisVectors.forEach((v) => {
      const head = new Mesh(pinGeo, pinMat)
      head.position.copy(v)
      const stem = new Mesh(stemGeo, stemMat)
      stem.position.set(v.x, v.y - 0.08, v.z)
      pivot.add(head, stem)
    })

    let dragYaw = 0
    let dragPitch = 0
    let scrollVal = initialScroll
    let dragging = false
    let lastX = 0
    let lastY = 0
    let active = true
    let needsRender = true
    let rafId = 0

    const tick = () => {
      if (!active) {
        rafId = 0
        return
      }
      const targetYaw = -0.58 + (reduced ? 0.45 : scrollVal) * 0.65 + dragYaw
      const targetPitch = 0.08 + dragPitch
      const dy = targetYaw - pivot.rotation.y
      const dx = targetPitch - pivot.rotation.x

      if (reduced) {
        pivot.rotation.y = targetYaw
        pivot.rotation.x = targetPitch
        renderer.render(scene, camera)
        rafId = 0
        return
      }

      if (Math.abs(dy) > 0.0004 || Math.abs(dx) > 0.0004 || needsRender || dragging) {
        pivot.rotation.y += dy * 0.14
        pivot.rotation.x += dx * 0.14
        renderer.render(scene, camera)
        needsRender = false
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const wake = () => {
      needsRender = true
      if (active && !rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const w = host.clientWidth || 320
      const h = host.clientHeight || 200
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      wake()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const io = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? true
        if (active) wake()
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const unsubScroll = scrollProgress?.on?.('change', (v) => {
      scrollVal = v
      wake()
    })

    const onDown = (e) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      wake()
    }
    const onMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      dragYaw += dx * 0.0085
      dragPitch = Math.max(-0.28, Math.min(0.42, dragPitch + dy * 0.0055))
      wake()
    }
    const onUp = () => {
      dragging = false
    }
    const onLost = (e) => e.preventDefault()

    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    canvas.addEventListener('webglcontextlost', onLost)

    wake()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      if (typeof unsubScroll === 'function') unsubScroll()
      canvas.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('webglcontextlost', onLost)
      planeGeo.dispose()
      reliefMat.dispose()
      wireMat.dispose()
      tubeGeo.dispose()
      tubeMat.dispose()
      pinGeo.dispose()
      pinMat.dispose()
      stemGeo.dispose()
      stemMat.dispose()
      renderer.dispose()
    }
  }, [reduced, scrollProgress])

  if (!webglOk) {
    return (
      <div className="relief-fallback" aria-label={title}>
        <svg viewBox="0 0 240 120" aria-hidden="true">
          <path d="M12 94 Q68 82 96 42 T146 68 T228 96" fill="none" stroke="#9a7046" strokeWidth="2" />
          <line x1="120" y1="22" x2="120" y2="104" stroke="#26336e" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </div>
    )
  }

  return (
    <div ref={hostRef} className="relief-stage">
      <canvas ref={canvasRef} className="relief-canvas" aria-label={title} />
    </div>
  )
}
