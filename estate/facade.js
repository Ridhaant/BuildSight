// The exterior has two levels of detail. At street scale use the calibrated
// skyline. At terrace scale project individual bays from the two 1536px atlases.
// Coordinates in each row reference the centre lines of the stone slabs.
const cuts = [20, 371, 697, 1009]
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))
const smooth = (v) => v * v * (3 - 2 * v)
const accents = { one: 0, view: 5, crest: 10 }
export function facade(ctx, refresh) {
  const maps = ['terraces', 'terraces-cool'].map((file) => {
    const image = new Image()
    image.onload = refresh
    image.src = 'estate/images/' + file + '.webp'
    return image
  })
  const draw = (w, h, tower, level, cx, cy, span, height, exit, moving) => {
    const loaded = maps.filter((img) => img.complete && img.naturalWidth)
    if (!loaded.length) return
    const alpha = smooth(clamp((height - 10) / 25))
    if (!alpha) return
    const focus = clamp((height - 31) / (Math.min(h * 0.18, 196) - 31))
    const rise = height * (0.16 * focus)
    const left = Math.max(0, cx - span / 2),
      right = Math.min(w, cx + span / 2)
    const cut = (n, side) =>
      cy + (level - n + side * 0.5) * height + (n === level ? side : Math.sign(level - n)) * rise
    const top = cut(tower.count, -1),
      bottom = cut(1, 1)
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = !moving && focus > 0.8 ? 'medium' : 'low'
    if (top > 0) {
      const sky = ctx.createLinearGradient(0, 0, 0, top)
      sky.addColorStop(0, '#84a3c6')
      sky.addColorStop(1, '#e5e6e1')
      ctx.fillStyle = sky
      ctx.fillRect(left, 0, right - left, top + 1)
      ctx.fillStyle = '#efe3cc'
      ctx.fillRect(left, top - 9, right - left, 9)
    }
    if (bottom < h) {
      const base = ctx.createLinearGradient(0, bottom, 0, h)
      base.addColorStop(0, '#c1ac93')
      base.addColorStop(0.09, '#514237')
      base.addColorStop(0.1, '#263037')
      base.addColorStop(1, '#151f24')
      ctx.fillStyle = base
      ctx.fillRect(left, bottom - 1, right - left, h - bottom + 2)
      for (let x = cx - Math.ceil(w / height) * height; x < w; x += height) {
        ctx.fillStyle = '#998977'
        ctx.fillRect(x, bottom + 1, height * 0.075, h - bottom)
        ctx.fillStyle = '#d2c1aa'
        ctx.fillRect(x, bottom + 1, height * 0.027, h - bottom)
      }
    }
    ctx.beginPath()
    ctx.rect(left, top, right - left, bottom - top)
    ctx.clip()
    const cells = 5
    const unit = span / cells
    const first = Math.max(-2, Math.floor((left - cx) / unit + 0.5))
    const last = Math.min(2, Math.ceil((right - cx) / unit - 0.5))
    for (
      let n = Math.min(tower.count, level + Math.ceil(cy / height + 1));
      n >= Math.max(1, level - Math.ceil((h - cy) / height + 1));
      n--
    ) {
      const y = cut(n, -1),
        end = cut(n, 1),
        dy = end - y
      if (end < 0 || y > h) continue
      const selected = n === level
      for (let bay = first; bay <= last; bay++) {
        const x = cx + (bay - 0.5) * unit
        const seed = n + accents[tower.id] + 4 * bay + 60
        const row = (seed + Math.floor(seed / 7)) % 3
        const source = loaded[(Math.floor(seed / 3) + Math.abs(bay)) % loaded.length]
        ctx.save()
        const reverse = (Math.floor(seed / 2) + bay) % 2 !== 0
        ctx.translate(x + (reverse ? unit : 0), y)
        if (reverse) ctx.scale(-1, 1)
        ctx.drawImage(source, 9, cuts[row], 1518, cuts[row + 1] - cuts[row], 0, 0, unit + 1, dy + 1)
        const shade = selected ? 0.02 : 0.13 + 0.055 * (seed % 4)
        ctx.fillStyle = 'rgba(8,24,38,' + shade + ')'
        ctx.fillRect(0, 0, unit, dy)
        // Overhang, contact shadow, light along the balcony lip.
        const depth = clamp((n - level) / 6, -1, 1)
        const shadow = ctx.createLinearGradient(0, dy * 0.04, 0, dy * (0.31 + depth * 0.1))
        shadow.addColorStop(0, '#0b0b11a3')
        shadow.addColorStop(1, '#0b0b1100')
        ctx.fillStyle = shadow
        ctx.fillRect(0, dy * 0.05, unit, dy * 0.39)
        ctx.fillStyle = 'rgba(248,244,222,.36)'
        ctx.fillRect(0, dy * 0.94, unit, Math.max(1, dy * 0.008))
        ctx.restore()
      }
    }
    const tint = ctx.createLinearGradient(left, 0, right, 0)
    tint.addColorStop(0, '#21374a66')
    tint.addColorStop(0.37, '#9cb1c104')
    tint.addColorStop(0.68, '#dfd4bf06')
    tint.addColorStop(1, '#05111d43')
    ctx.fillStyle = tint
    ctx.fillRect(left, 0, right - left, h)
    if (!exit) {
      const a = cut(level, -1),
        b = cut(level, 1)
      ctx.fillStyle = '#ffdd93'
      ctx.shadowColor = '#ffc65c'
      ctx.shadowBlur = 8
      for (const y of [a, b]) ctx.fillRect(left, y - 1.25, right - left, 2.5)
      ctx.strokeStyle = '#ffdc9f'
      ctx.lineWidth = 2
      ctx.strokeRect(cx - span / 2, a, span, b - a)
    }
    ctx.restore()
    return { alpha, top: cut(level, -1), bottom: cut(level, 1), left, right, cx, cy, height, rise }
  }
  return { draw }
}
