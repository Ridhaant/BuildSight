import { balconies } from './balconies.js?v=arc1'
import { examples } from './layout.js?v=arc1'
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const smooth = (v) => v * v * (3 - 2 * v)
const mod = (x, n) => ((x % n) + n) % n
export function facade(ctx, refresh) {
  const canvas = document.createElement('canvas')
  canvas.id = 'frontage'
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none'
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
  function resize(moving = false) {
    const scale = moving ? Math.min(1, Math.sqrt(790000 / (ctx.canvas.width * ctx.canvas.height))) : 1
    const pw = Math.round(ctx.canvas.width * scale),
      ph = Math.round(ctx.canvas.height * scale)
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
  function draw(w, h, tower, level, x, y, originalPitch, dh, exit, moving, angle, index) {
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
    const width = Math.max(
      Math.min(w * 0.254, dh * 6.4),
      dh * clamp(((tight ? 0.48 : 0.445) * w) / (h * (tight ? 0.154 : 0.225)), 1.1, 4.6),
    )
    const radius = Math.max(width * 3.15, w * 1.46),
      focal = Math.max(w * 0.96, h * 1.18)
    const tint = { one: 0, view: 2, crest: 4 }[tower.id]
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
      enter: exit ? enter : 0,
    }
    const project = (slot, dy = 0) => {
      const a = ((slot - angle) * width) / radius
      const k = focal / (focal + radius * (1 - Math.cos(a)))
      return [x + radius * Math.sin(a) * k, y + dy * height * k]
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
    if (closeEnough) resize(moving)
    if (render === undefined && closeEnough) {
      try {
        render = balconies(canvas, refresh)
      } catch (e) {
        render = null
        console.warn('Using elevation fallback', e)
      }
    }
    const done = maps[0].naturalWidth && render?.(maps, cam)
    if (done) {
      canvas.style.display = 'block'
      canvas.style.opacity = alpha
    } else {
      hide()
      // Share all selection bounds and destinations with the WebGL view.
      const cuts = [20, 371, 697, 1009]
      ctx.save()
      ctx.globalAlpha = alpha
      for (const cell of visible) {
        const id = mod(cell.slot, count)

        for (
          let n = Math.max(1, level - Math.ceil((h - y) / height));
          n <= Math.min(tower.count, level + Math.ceil(y / height));
          n++
        ) {
          const top = y + (level - n - 0.5) * height
          const variation = mod(id + tint + 2 * n + Math.floor(n / 3), 6)
          const source = maps[Math.floor(variation / 3)].naturalWidth
            ? maps[Math.floor(variation / 3)]
            : maps[0]
          const row = mod(variation, 3)
          const size = cell.right - cell.left
          const sw = Math.min(1518, ((cuts[row + 1] - cuts[row]) * size) / height)
          if (source.naturalWidth)
            ctx.drawImage(
              source,
              768 - sw / 2,
              cuts[row],
              sw,
              cuts[row + 1] - cuts[row],
              cell.left,
              top,
              size + 1,
              height + 1,
            )
          ctx.fillStyle = cell === active && n === level ? '#ffc47609' : '#111e2c72'
          ctx.fillRect(cell.left, top, size + 1, height + 1)
        }
      }
      ctx.restore()
    }
    const top = y - (tower.count - level + 0.5) * height
    const base = y + (level - 0.5) * height
    if (top > 0 || base < h) {
      const sky = top > 0,
        edge = sky ? top : base
      const g = ctx.createLinearGradient(0, edge, 0, sky ? 0 : h)
      g.addColorStop(0, sky ? '#ecdfcd' : '#514236')
      g.addColorStop(1, sky ? '#6f92b8' : '#101d21')
      ctx.fillStyle = g
      ctx.fillRect(0, sky ? 0 : edge, w, sky ? edge : h - edge)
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
      ctx.lineWidth = 2
      ctx.strokeStyle = '#ffdb91'
      if (!moving) {
        ctx.shadowColor = '#ffbb52'
        ctx.shadowBlur = 9
      }
      ctx.stroke()
      ctx.restore()
    }
    function hit(px, py) {
      const cell = visible.find((c) => c.left <= px && px <= c.right)
      if (!cell) return null
      const ratio = (px - cell.left) / (cell.right - cell.left)
      const pitch = 2 * (y - cell.top + (cell.top + cell.bottom - 2 * y) * ratio)
      const floor = level - Math.round((py - y) / Math.max(1, pitch))
      return floor > 0 && floor <= tower.count ? { t: tower, n: floor, code: cell.plan.code } : null
    }
    return {
      alpha,
      top: y - height / 2,
      bottom: y + height / 2,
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
