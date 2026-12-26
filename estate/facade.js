import { balconies } from './balconies.js?v=slab1'
import { examples } from './layout.js?v=arc1'
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const smooth = (v) => v * v * (3 - 2 * v)
const mod = (x, n) => ((x % n) + n) % n
export function facade(ctx, refresh) {
  const canvas = document.createElement('canvas')
  canvas.id = 'frontage'
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none'
  // Show sky and podium only where the curved crown or base actually end.
  canvas.style.background = 'linear-gradient(#7897b9, #e6dacc 42%, #544837 57%, #101d21)'
  ctx.canvas.before(canvas)
  const maps = ['terraces', 'terraces-cool'].map((file) => {
    const img = new Image()
    img.onload = refresh
    img.src = 'estate/images/' + file + '.webp'
    return img
  })
  let render
  function hide() {
    canvas.style.display = 'none'
  }
  function resize() {
    // Match the high-DPI canvas throughout the approach. Reallocating a
    // low resolution buffer on every swipe makes the glazing swim.
    const pw = ctx.canvas.width,
      ph = ctx.canvas.height
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw
      canvas.height = ph
    }
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    refresh()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    render = undefined
    refresh()
  })
  function draw(w, h, tower, level, x, y, originalPitch, dh, exit, moving, angle, index, open, lift) {
    // On a large display the photographic row may already fill more than
    // eleven pixels before zoom starts. Fade only after the camera moves.
    const start = Math.max(11, originalPitch * 1.09)
    const alpha = smooth(clamp((dh - start) / Math.min(27, h * 0.037)))
    if (!alpha) {
      hide()
      return
    }
    const tight = w / h < 0.91
    const plans = examples(tower, level)
    const count = plans.length
    const height = dh * 1.1
    const enter = clamp((dh / h - 0.21) / 0.22)
    const nominal = Math.max(
      Math.min(w * 0.254, dh * 6.4),
      dh * clamp(((tight ? 0.48 : 0.445) * w) / (h * (tight ? 0.154 : 0.225)), 1.1, 4.6),
    )
    // Leave two accessible neighbouring flats even on narrow screens.
    const width = tight
      ? Math.min(nominal, Math.max(128, 0.84 * (w - 152)) * Math.max(1, dh / (h * 0.154)))
      : nominal
    const radius = Math.max(width * 3.15, w * 1.46),
      focal = Math.max(w * 0.96, h * 1.18)
    const tint = { one: 0, view: 2, crest: 4 }[tower.id]
    // The open level moves toward the eye. The adjacent floors separate
    // enough to show the roof terrace and underside of the projecting slab.
    const advance = 0.16 * lift,
      above = 0.37 * lift,
      below = 0.24 * lift
    const expansion = (n) => (n === open ? advance : 0)
    const offset = (n) => (n > open ? -above : n < open ? below : 0)
    const cam = {
      w,
      h,
      x,
      y,
      width,
      height,
      radius,
      focal,
      angle,
      count,
      index,
      level,
      tower,
      tint,
      reveal: [open, advance, above, below],
      enter: exit ? enter : 0,
    }
    const project = (slot, dy = 0, n = level) => {
      const a = ((slot - angle) * width) / radius
      const depth = 1 - expansion(n)
      const k = focal / (focal * depth + radius * (1 - Math.cos(a)))
      return [x + radius * Math.sin(a) * k, y + ((level - n) * depth + offset(n) + dy) * height * k]
    }
    const center = Math.round(angle)
    const visible = []
    for (let slot = center - 3; slot <= center + 3; slot++) {
      const [left, yt] = project(slot - 0.5, -0.5),
        [right, yb] = project(slot + 0.5, 0.5)
      if (right <= 0 || left >= w || left >= right) continue
      const plan = plans[mod(slot, count)]
      visible.push({ left, right, top: yt, bottom: yb, plan, slot })
    }
    const active = visible.find((c) => c.plan === plans[index] && Math.abs(c.slot - angle) < 1.2)
    // Keep the first broad view responsive to quick swipes while the tower
    // still occupies only a small part of each apartment's full scale.
    const closeEnough = dh >= h * 0.099 || !!render
    if (closeEnough) resize()
    if (render === undefined && closeEnough) {
      try {
        render = balconies(canvas, refresh)
      } catch (e) {
        render = null
        console.warn('Using elevation fallback', e)
      }
    }
    const done = maps[0].complete && maps[0].naturalWidth && render?.(maps, cam)
    if (done) {
      canvas.style.display = 'block'
      canvas.style.opacity = alpha
    } else {
      hide()
      // Share all selection bounds and destinations with the WebGL view.
      const cuts = [20, 371, 697, 1009]
      ctx.save()
      ctx.globalAlpha = alpha
      const bg = ctx.createLinearGradient(0, 0, 0, h)
      bg.addColorStop(0, '#7897b9')
      bg.addColorStop(0.42, '#e6dacc')
      bg.addColorStop(0.57, '#544837')
      bg.addColorStop(1, '#101d21')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)
      const deck = y + (level - open) * height
      if (lift) {
        const slab = ctx.createLinearGradient(
          0,
          deck - (0.54 + above) * height,
          0,
          deck + (0.46 + below) * height,
        )
        slab.addColorStop(0, '#3d3934')
        slab.addColorStop(0.2, '#e4cfae')
        slab.addColorStop(0.92, '#8f7b5c')
        slab.addColorStop(1, '#2a2521')
        ctx.fillStyle = slab
        ctx.fillRect(0, deck - (0.54 + above) * height, w, (1 + above + below) * height)
      }
      for (
        let n = Math.max(1, level - Math.ceil((h - y) / height));
        n <= Math.min(tower.count, level + Math.ceil(y / height));
        n++
      ) {
        for (let slot = center - 3; slot <= center + 3; slot++) {
          const id = mod(slot, count)
          const left = project(slot - 0.5, 0, n)[0]
          const right = project(slot + 0.5, 0, n)[0]
          if (left > w || right < 0 || right <= left) continue
          const top = project(angle, -0.54, n)[1]
          const rowHeight = height / (1 - expansion(n))
          const variation = mod(id + tint + 2 * n + Math.floor(n / 3), 6)
          const source =
            maps[Math.floor(variation / 3)].complete && maps[Math.floor(variation / 3)].naturalWidth
              ? maps[Math.floor(variation / 3)]
              : maps[0]
          const row = mod(variation, 3)
          const size = right - left
          const sw = Math.min(1518, ((cuts[row + 1] - cuts[row]) * size) / rowHeight)
          if (source.complete && source.naturalWidth)
            ctx.drawImage(
              source,
              768 - sw / 2,
              cuts[row],
              sw,
              cuts[row + 1] - cuts[row],
              left,
              top,
              size + 1,
              rowHeight + 1,
            )
          ctx.fillStyle = slot === active?.slot && n === level ? '#ffc47609' : '#111e2c72'
          ctx.fillRect(left, top, size + 1, rowHeight + 1)
        }
      }
      ctx.restore()
    }
    if (active && !exit && alpha > 0.3) {
      // Trace the front edge of the slab. Only the chosen flat is outlined.
      ctx.save()
      ctx.beginPath()
      for (const side of [-1, 1]) {
        for (let i = 0; i <= 18; i++) {
          const point = project(active.slot + side * (0.5 - i / 18), side * 0.5)
          ctx.lineTo(...point)
        }
      }
      ctx.closePath()
      ctx.globalAlpha = alpha
      ctx.lineWidth = 1.5
      ctx.strokeStyle = '#ffdb91'
      if (!moving) {
        ctx.shadowColor = '#ffbb52'
        ctx.shadowBlur = 5
      }
      ctx.stroke()
      ctx.restore()
    }
    function hit(px, py) {
      // Invert the curved projection at the tap. The projected row and
      // the recessed neighbours no longer share horizontal hit bounds.
      const u = (px - x) / focal
      const azimuth = (depth) =>
        Math.asin(clamp((u * (1 + (focal * depth) / radius)) / Math.hypot(1, u), -1, 1)) - Math.atan(u)
      const az = azimuth(1)
      const row = ((py - y) * (1 + (radius * (1 - Math.cos(az))) / focal)) / height
      const relative = row - (level - open)
      const floor =
        relative < -0.54 - above
          ? level - Math.floor(row + above + 0.54)
          : relative >= 0.46 + below
            ? level - Math.floor(row - below + 0.54)
            : open
      if (floor < 1 || floor > tower.count) return null
      const slot = Math.round(angle + (azimuth(1 - expansion(floor)) * radius) / width)
      if (Math.abs(slot - center) > 3) return null
      const options = floor === level ? plans : examples(tower, floor)
      return { t: tower, n: floor, code: options[mod(slot, options.length)].code }
    }
    return {
      alpha,
      top: project(angle, -0.5)[1],
      bottom: project(angle, 0.5)[1],
      left: 0,
      right: w,
      cx: x,
      cy: y,
      height,
      active,
      visible,
      hit,
    }
  }
  return { draw, hide, resize }
}
