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

import { CAM_Z, FOV, fillThread, layoutFor } from './thread'

// Desktop: the thread as a lit 3D tube (shape in thread.js).
const POINTS = 520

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
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100)
  camera.position.set(0, 0, CAM_Z)

  scene.add(new HemisphereLight(new Color('#ffffff'), new Color('#9a968c'), 1.6))
  const key = new DirectionalLight('#ffffff', 2.4)
  key.position.set(-4, 6, 8)
  scene.add(key)

  const material = new MeshStandardMaterial({ color: '#141414', roughness: 0.42, metalness: 0.05 })
  const mesh = new Mesh(undefined, material)
  scene.add(mesh)

  const points = Array.from({ length: POINTS }, () => new Vector3())
  const flat = new Float32Array(POINTS * 3)
  let layout = layoutFor(1)
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let lastKey = ''
  let frame = 0
  let visible = true

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    layout = layoutFor(w / h)
    lastKey = ''
  }

  function build(progress, time) {
    const spin = reduced ? 0.6 : time * 0.00012 + pointer.x * 0.5
    const tilt = reduced ? 0.25 : 0.25 + pointer.y * 0.3
    fillThread(flat, reduced ? 0 : progress, spin, tilt, layout)
    for (let i = 0; i < POINTS; i += 1) points[i].set(flat[i * 3], flat[i * 3 + 1], flat[i * 3 + 2])

    const old = mesh.geometry
    mesh.geometry = new TubeGeometry(new CatmullRomCurve3(points), POINTS * 2, layout.radius, 10, false)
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
