import { CAM_Z, FOV, fillThread, layoutFor } from './thread'

// Touch screens: the same thread drawn with a plain 2D canvas.
// No WebGL and no animation loop of its own: the hero calls draw() from its timer,
// so it cannot stall the way WebGL does on some phone browsers.

const POINTS = 420

export function mountTangle2D(canvas) {
  const ctx = canvas.getContext('2d')
  const pts = new Float32Array(POINTS * 3)
  const tanHalf = Math.tan((FOV * Math.PI) / 360)
  let w = 0, h = 0, dpr = 1, layout = layoutFor(1)
  let last = { progress: 0, time: 0 }

  function resize() {
    const box = canvas.parentElement
    w = box.clientWidth
    h = box.clientHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    layout = layoutFor(w / h)
  }

  function draw(progress, time = 0) {
    last = { progress, time }
    if (!w || !h) return
    fillThread(pts, progress, time * 0.00012, 0.25, layout)

    const aspect = w / h
    const color = getComputedStyle(canvas).getPropertyValue('--knot').trim() || '#111827'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = color

    // Short runs of the thread, slightly thicker when nearer, so crossings read as depth
    const base = ((layout.radius * 2) / (layout.halfH * 2)) * h
    const RUN = 12
    for (let start = 0; start < POINTS - 1; start += RUN) {
      const end = Math.min(start + RUN, POINTS - 1)
      ctx.beginPath()
      let zSum = 0
      for (let i = start; i <= end; i += 1) {
        const x = pts[i * 3], y = pts[i * 3 + 1], z = pts[i * 3 + 2]
        const d = CAM_Z - z
        const sx = ((x / (d * tanHalf * aspect)) + 1) * 0.5 * w
        const sy = (1 - y / (d * tanHalf)) * 0.5 * h
        if (i === start) ctx.moveTo(sx, sy)
        else ctx.lineTo(sx, sy)
        zSum += z
      }
      const z = zSum / (end - start + 1)
      ctx.lineWidth = base * (CAM_Z / (CAM_Z - z))
      ctx.stroke()
    }
  }

  const ro = new ResizeObserver(() => {
    resize()
    draw(last.progress, last.time)
  })
  ro.observe(canvas.parentElement)
  resize()

  return { draw, stop: () => ro.disconnect() }
}
