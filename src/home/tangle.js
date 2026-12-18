import {
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'

// One black thread. At progress 0 it is a dense tangle; at 1 it is a straight line
// running edge to edge. It unravels from the left, like a thread being pulled.

// Fewer points on phones: the tube is rebuilt every frame while it moves
const POINTS = typeof window !== 'undefined' && window.innerWidth < 700 ? 340 : 520
const TAU = Math.PI * 2

const smooth = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function knot(u, out) {
  const t = u * TAU
  out.set(
    Math.sin(3 * t) * 0.5 + Math.sin(7 * t + 1) * 0.3 + Math.cos(11 * t) * 0.17 + Math.sin(17 * t + 0.7) * 0.08,
    Math.cos(4 * t + 0.5) * 0.5 + Math.sin(9 * t) * 0.3 + Math.sin(13 * t + 2) * 0.15 + Math.cos(19 * t) * 0.07,
    Math.sin(5 * t + 1.3) * 0.55 + Math.cos(8 * t) * 0.28 + Math.sin(15 * t + 1) * 0.1,
  )
  return out
}

export function mountTangle(canvas, { getProgress, reduced }) {
  let knotColor = ''
  let renderer
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch {
    canvas.dataset.failed = 'true'
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 0, 12)

  scene.add(new HemisphereLight(new Color('#ffffff'), new Color('#9a968c'), 1.6))
  const key = new DirectionalLight('#ffffff', 2.4)
  key.position.set(-4, 6, 8)
  scene.add(key)

  const material = new MeshStandardMaterial({ color: '#141414', roughness: 0.42, metalness: 0.05 })
  const mesh = new Mesh(undefined, material)
  scene.add(mesh)

  const points = Array.from({ length: POINTS }, () => new Vector3())
  const k = new Vector3()
  let layout = { halfW: 4, halfH: 2.5, cx: 1.5, cy: 0, scale: 2, lineY: -1, radius: 0.035 }
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let lastKey = ''
  let frame = 0
  let visible = true

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
    const halfW = halfH * camera.aspect
    const wide = camera.aspect > 1.05
    layout = {
      halfW,
      halfH,
      cx: wide ? halfW * 0.38 : 0,
      cy: wide ? -halfH * 0.02 : -halfH * 0.14,
      scale: wide ? Math.min(halfH * 0.78, halfW * 0.4) : Math.min(halfW * 0.78, halfH * 0.36),
      lineY: wide ? -halfH * 0.5 : -halfH * 0.14,
      radius: wide ? 0.034 : 0.04,
    }
    lastKey = ''
  }

  function build(progress, time) {
    const { halfW, cx, cy, scale, lineY, radius } = layout
    const spin = reduced ? 0.6 : time * 0.00012 + pointer.x * 0.5
    const tilt = reduced ? 0.25 : 0.25 + pointer.y * 0.3
    const cs = Math.cos(spin), sn = Math.sin(spin)
    const ct = Math.cos(tilt), st = Math.sin(tilt)
    const p = reduced ? 0 : progress

    for (let i = 0; i < POINTS; i += 1) {
      const u = i / (POINTS - 1)
      knot(u, k)
      // rotate the knot (y then x axis)
      const x1 = k.x * cs + k.z * sn
      const z1 = -k.x * sn + k.z * cs
      const y2 = k.y * ct - z1 * st
      const z2 = k.y * st + z1 * ct
      const envelope = smooth(0, 0.14, u) * smooth(1, 0.86, u)
      const lineX = -halfW * 1.15 + u * halfW * 2.3
      const tx = lineX * (1 - envelope) + (cx + x1 * scale) * envelope
      const ty = lineY * (1 - envelope) + (cy + y2 * scale) * envelope
      const tz = z2 * scale * envelope
      // unravel left to right
      const local = easeInOut(Math.min(Math.max(p * 1.7 - u * 0.7, 0), 1))
      points[i].set(tx + (lineX - tx) * local, ty + (lineY - ty) * local, tz * (1 - local))
    }

    const old = mesh.geometry
    mesh.geometry = new TubeGeometry(new CatmullRomCurve3(points), POINTS * 2, radius, POINTS < 500 ? 8 : 10, false)
    old?.dispose()
  }

  function render(time) {
    frame = 0
    if (!visible) return
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pointer.y += (pointer.ty - pointer.y) * 0.06
    const progress = getProgress()
    const color = getComputedStyle(canvas).getPropertyValue('--knot').trim() || '#141414'
    if (color !== knotColor) { knotColor = color; material.color.set(color); lastKey = '' }
    // Once the thread is straight nothing moves, so stop rebuilding it
    const done = progress >= 0.999
    const key = done ? 'done' : `${progress.toFixed(3)}|${reduced ? 'r' : Math.round(time / 16)}`
    if (key !== lastKey) {
      lastKey = key
      build(progress, time)
      renderer.render(scene, camera)
    }
    if (!reduced && !done) frame = requestAnimationFrame(render)
  }

  const onPointer = (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) frame = requestAnimationFrame(render)
  })
  io.observe(canvas)

  const ro = new ResizeObserver(() => {
    resize()
    if (!frame) frame = requestAnimationFrame(render)
  })
  ro.observe(canvas.parentElement)

  const onScroll = () => { if (!frame) frame = requestAnimationFrame(render) }
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  resize()
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    io.disconnect()
    ro.disconnect()
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('scroll', onScroll)
    mesh.geometry?.dispose()
    material.dispose()
    renderer.dispose()
  }
}
