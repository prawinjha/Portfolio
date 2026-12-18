// The thread's shape, shared by the 3D (desktop) and 2D (touch screens) renderers.
// At progress 0 it is a dense tangle; at 1 it is a straight line running edge to edge.
// It unravels from the left, like a thread being pulled.

export const FOV = 30
export const CAM_Z = 12
const TAU = Math.PI * 2

const smooth = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function knot(t) {
  return [
    Math.sin(3 * t) * 0.5 + Math.sin(7 * t + 1) * 0.3 + Math.cos(11 * t) * 0.17 + Math.sin(17 * t + 0.7) * 0.08,
    Math.cos(4 * t + 0.5) * 0.5 + Math.sin(9 * t) * 0.3 + Math.sin(13 * t + 2) * 0.15 + Math.cos(19 * t) * 0.07,
    Math.sin(5 * t + 1.3) * 0.55 + Math.cos(8 * t) * 0.28 + Math.sin(15 * t + 1) * 0.1,
  ]
}

// Where the knot sits and how big it is, in world units, for a screen of this aspect ratio
export function layoutFor(aspect) {
  const halfH = Math.tan((FOV * Math.PI) / 360) * CAM_Z
  const halfW = halfH * aspect
  const wide = aspect > 1.05
  return {
    halfW,
    halfH,
    cx: wide ? halfW * 0.38 : 0,
    cy: wide ? -halfH * 0.02 : -halfH * 0.14,
    scale: wide ? Math.min(halfH * 0.78, halfW * 0.4) : Math.min(halfW * 0.78, halfH * 0.36),
    lineY: wide ? -halfH * 0.5 : -halfH * 0.14,
    radius: wide ? 0.034 : 0.04,
  }
}

// Fills out (length = count * 3) with x, y, z for each point along the thread
export function fillThread(out, progress, spin, tilt, layout) {
  const { halfW, cx, cy, scale, lineY } = layout
  const count = out.length / 3
  const cs = Math.cos(spin), sn = Math.sin(spin)
  const ct = Math.cos(tilt), st = Math.sin(tilt)

  for (let i = 0; i < count; i += 1) {
    const u = i / (count - 1)
    const [kx, ky, kz] = knot(u * TAU)
    // rotate the knot (y then x axis)
    const x1 = kx * cs + kz * sn
    const z1 = -kx * sn + kz * cs
    const y2 = ky * ct - z1 * st
    const z2 = ky * st + z1 * ct
    const envelope = smooth(0, 0.14, u) * smooth(1, 0.86, u)
    const lineX = -halfW * 1.15 + u * halfW * 2.3
    const tx = lineX * (1 - envelope) + (cx + x1 * scale) * envelope
    const ty = lineY * (1 - envelope) + (cy + y2 * scale) * envelope
    const tz = z2 * scale * envelope
    // unravel left to right
    const local = easeInOut(Math.min(Math.max(progress * 1.7 - u * 0.7, 0), 1))
    out[i * 3] = tx + (lineX - tx) * local
    out[i * 3 + 1] = ty + (lineY - ty) * local
    out[i * 3 + 2] = tz * (1 - local)
  }
  return out
}
