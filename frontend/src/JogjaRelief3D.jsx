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
  PointLight,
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
  if (z > 3.45 && h < 0.06) return c.setHex(0x072b3d)
  if (h < 0.25) return c.setHex(0x0b4b60).lerp(new Color(0x13677d), h / 0.25)
  if (h < 0.85) return c.setHex(0x13677d).lerp(new Color(0x2b8da3), (h - 0.25) / 0.6)
  if (h < 1.45) return c.setHex(0x2b8da3).lerp(new Color(0x7cc3d1), (h - 0.85) / 0.6)
  return c.setHex(0x7cc3d1).lerp(new Color(0xe4f3f7), Math.min(1, (h - 1.45) / 0.75))
}

const AXIS_POINTS = [
  { x: 0.06, z: -2.65 },
  { x: 0.0, z: -0.75 },
  { x: -0.02, z: 0.45 },
  { x: 0.0, z: 1.55 },
  { x: 0.04, z: 3.18 },
]

export default function JogjaRelief3D({ title }) {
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

    const ambient = new AmbientLight(0x9bd3e0, 0.95)
    const sun = new DirectionalLight(0xf6fbff, 1.65)
    sun.position.set(5, 8, 4)
    const rim = new DirectionalLight(0x38b4d2, 0.85)
    rim.position.set(-6, 4, -5)
    scene.add(ambient, sun, rim)

    const pivot = new Group()
    pivot.rotation.y = -0.44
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
      roughness: 0.72,
      metalness: 0.08,
    })
    const reliefMesh = new Mesh(planeGeo, reliefMat)
    pivot.add(reliefMesh)

    const wireMat = new MeshBasicMaterial({
      color: 0x5ed2e8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    })
    const wireMesh = new Mesh(planeGeo, wireMat)
    wireMesh.position.y = 0.006
    pivot.add(wireMesh)

    const axisVectors = AXIS_POINTS.map((p) => new Vector3(p.x, terrainHeight(p.x, p.z) + 0.16, p.z))
    const curve = new CatmullRomCurve3(axisVectors)
    const tubeGeo = new TubeGeometry(curve, 64, 0.036, 8, false)
    const tubeMat = new MeshBasicMaterial({ color: 0x8ef1ff })
    const tubeMesh = new Mesh(tubeGeo, tubeMat)
    pivot.add(tubeMesh)

    const pinGeo = new SphereGeometry(0.085, 12, 12)
    const pinMat = new MeshBasicMaterial({ color: 0xeffbff })
    const stemGeo = new CylinderGeometry(0.015, 0.015, 0.16, 6)
    const stemMat = new MeshBasicMaterial({ color: 0x5ed2e8 })

    axisVectors.forEach((v) => {
      const head = new Mesh(pinGeo, pinMat)
      head.position.copy(v)
      const stem = new Mesh(stemGeo, stemMat)
      stem.position.set(v.x, v.y - 0.08, v.z)
      pivot.add(head, stem)
    })

    const beaconGeo = new SphereGeometry(0.11, 14, 14)
    const beaconMat = new MeshBasicMaterial({ color: 0xffffff })
    const beaconMesh = new Mesh(beaconGeo, beaconMat)
    const beaconLight = new PointLight(0x8ef1ff, 1.4, 3.2)
    beaconMesh.add(beaconLight)
    pivot.add(beaconMesh)

    let targetRotY = -0.44
    let targetRotX = 0.08
    let dragging = false
    let lastX = 0
    let lastY = 0
    let active = true
    let rafId = 0
    let prevTs = performance.now()
    let elapsed = 0

    const resize = () => {
      const w = host.clientWidth || 320
      const h = host.clientHeight || 200
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const io = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? true
        if (active && !rafId) {
          prevTs = performance.now()
          rafId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const onDown = (e) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
    }
    const onMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      targetRotY += dx * 0.0085
      targetRotX = Math.max(-0.22, Math.min(0.45, targetRotX + dy * 0.0055))
    }
    const onUp = () => {
      dragging = false
    }
    const onLost = (e) => e.preventDefault()

    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    canvas.addEventListener('webglcontextlost', onLost)

    const tick = (now) => {
      if (!active) {
        rafId = 0
        return
      }
      const dt = Math.max(0, Math.min(0.05, (now - prevTs) / 1000))
      prevTs = now
      elapsed += dt

      if (!dragging && !reduced) {
        targetRotY += dt * 0.16
      }

      pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.1
      pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.1

      const t = Math.max(0, Math.min(1, reduced ? 0.48 : (elapsed * 0.11) % 1))
      curve.getPointAt(t, beaconMesh.position)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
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
      beaconGeo.dispose()
      beaconMat.dispose()
      renderer.dispose()
    }
  }, [reduced])

  if (!webglOk) {
    return (
      <div className="relief-fallback" aria-label={title}>
        <svg viewBox="0 0 240 120" aria-hidden="true">
          <path d="M12 94 Q68 82 96 42 T146 68 T228 96" fill="none" stroke="rgb(142 241 255 / 0.7)" strokeWidth="2" />
          <line x1="120" y1="22" x2="120" y2="104" stroke="#8ef1ff" strokeWidth="2" strokeDasharray="4 4" />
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
