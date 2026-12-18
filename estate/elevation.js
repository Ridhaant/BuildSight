// Reference coordinates in the original 1672 × 941 illustration. Each
// knot gives x and its visible roof and podium heights, in pixels. The
// storey index interpolates the curves and is independent of lift numbering.
const columns = {
  one: [
    [790, 130, 806],
    [795, 124, 811],
    [810, 119, 814],
    [823, 115, 816],
    [833, 103, 823],
    [841, 88, 835],
    [845, 72, 840],
    [858, 61, 844],
    [879, 56, 846],
    [897, 59, 844],
    [910, 67, 839],
    [917, 80, 831],
    [925, 100, 820],
    [942, 111, 813],
    [965, 116, 811],
    [979, 127, 803],
  ],
  view: [
    [1050, 165, 803],
    [1059, 156, 812],
    [1077, 147, 817],
    [1100, 140, 820],
    [1137, 132, 824],
    [1176, 129, 826],
    [1200, 130, 825],
    [1217, 134, 822],
    [1225, 140, 811],
  ],
  crest: [
    [1278, 282, 809],
    [1291, 272, 817],
    [1312, 264, 824],
    [1338, 258, 830],
    [1360, 254, 833],
    [1390, 250, 839],
    [1423, 248, 842],
    [1443, 251, 840],
    [1451, 257, 835],
  ],
}
const mix = (a, b, t) => a + (b - a) * t
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
const edges = (key, x) => {
  const pts = columns[key]
  const i = Math.max(
    1,
    pts.findIndex((p) => p[0] >= x),
  )
  const [a, b, c] = pts[i - 1],
    [d, e, f] = pts[i]
  return [mix(b, e, (x - a) / (d - a)), mix(c, f, (x - a) / (d - a))]
}
const centre = (t) => (columns[t.id][0][0] + columns[t.id].at(-1)[0]) / 2
export function elevation(scene, towers, select) {
  const still = scene.querySelector('img'),
    camera = scene.querySelector('#camera'),
    canvas = scene.querySelector('canvas')
  const pen = canvas.getContext('2d'),
    pins = scene.querySelector('#markers')
  let w = 0,
    h = 0,
    dpr = 1,
    raf = 0,
    delay = 0,
    pose,
    level = 0,
    tower = null,
    hover = null,
    quiet = false,
    phase = 'wide',
    reduced = false
  const wide = () => {
    const narrow = w / h < 0.91
    const k = narrow ? Math.min(w / 754, (h * 0.6) / 846) : Math.min((h * 0.93) / 941, w / 1330)
    const left = narrow
      ? w / 2 - 1106 * k
      : w > 1672 * k
        ? w * 0.69 - 1114 * k
        : clamp(w * 0.665 - 1114 * k, w - 1672 * k, 0)
    return { x: left, y: narrow ? Math.max(96, h * 0.153) : h * 0.088, k }
  }
  function aim() {
    if (!tower) return wide()
    const close = phase === 'close',
      wideView = wide()
    const tight = w / h < 0.91
    const cx = centre(tower),
      points = columns[tower.id],
      span = points.at(-1)[0] - points[0][0]
    const [top, bottom] = edges(tower.id, cx)
    const cy = mix(bottom, top, (level - 0.5) / tower.count)
    const k = Math.max(
      wideView.k,
      Math.min((w * (tight ? (close ? 0.83 : 0.55) : close ? 0.53 : 0.305)) / span, h / (close ? 118 : 248)),
    )
    return { k, x: w * (tight ? 0.46 : 0.59) - cx * k, y: h * (tight ? 0.405 : 0.476) - cy * k }
  }
  function schedule(ms) {
    cancelAnimationFrame(raf)
    const a = pose || aim(),
      b = aim(),
      now = performance.now()
    scene.dataset.phase = phase
    function tick(t) {
      const p = reduced || !ms ? 1 : clamp((t - now) / ms, 0, 1)
      const u = 1 - Math.pow(1 - p, 4)
      pose = { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), k: mix(a.k, b.k, u) }
      paint()
      if (p < 1) raf = requestAnimationFrame(tick)
      else scene.dataset.settled = phase
    }
    scene.dataset.settled = ''
    tick(now)
  }
  let tag, hoverTimer
  function preview(f) {
    clearTimeout(hoverTimer)
    hover = f
    paint()
    if (f)
      hoverTimer = setTimeout(() => {
        if (!tower && !drag && !document.querySelector('dialog[open]') && hover === f)
          select(f.t, f.n, false, true)
      }, 1000)
  }
  function paint() {
    tag = null
    const { x, y, k } = pose
    camera.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + k + ')'
    pen.clearRect(0, 0, w, h)
    if (!tower) {
      for (const [i, t] of towers.entries()) {
        const pin = pins.children[i]
        pin.style.left = x + centre(t) * k + 'px'
        pin.style.top = y + [283, 386, 476][i] * k + 'px'
      }
    }
    if (tower || hover) {
      const t = tower || hover.t,
        n = level || hover.n
      const coords = columns[t.id],
        mid = centre(t)
      const stretch = phase === 'close' ? clamp((k / wide().k - 1) * 0.25, 0, 1) : 0
      const drawPoint = (v, ratio) => {
        const [top, bottom] = edges(t.id, v)
        return [
          x + (mid + (v - mid) * (1.027 + stretch * 0.04)) * k,
          y + mix(bottom, top, (n - 0.5 + ratio * (1.42 + stretch * 0.65)) / t.count) * k,
        ]
      }
      const left = coords[0][0],
        right = coords.at(-1)[0]
      // Lift the illuminated façade ribbon out from the adjacent storeys.
      const path = new Path2D()
      const rail = (curve, offset, reverse = false) => {
        for (let i = 0; i <= 90; i++) {
          let v = mix(left, right, (reverse ? 90 - i : i) / 90)
          const point = drawPoint(v, offset)
          if (i === 0 && !reverse) curve.moveTo(...point)
          else curve.lineTo(...point)
        }
      }
      rail(path, 0.5)
      rail(path, -0.5, true)
      path.closePath()
      pen.save()
      pen.shadowColor = '#160d059c'
      pen.shadowBlur = 9
      pen.shadowOffsetY = tower ? 7 : 2
      pen.fillStyle = '#d9a560'
      pen.fill(path)
      pen.shadowColor = 'transparent'
      pen.clip(path)
      if (still.naturalWidth) {
        const sx = still.naturalWidth / 1672,
          sy = still.naturalHeight / 941
        for (let i = 0; i < 100; i++) {
          const v = mix(left, right, i / 100),
            [a, b] = edges(t.id, v),
            [l, top] = drawPoint(v, 0.5),
            [r] = drawPoint(v + (right - left) / 100, 0.5)
          const [, bt] = drawPoint(v, -0.5)
          pen.drawImage(
            still,
            v * sx,
            mix(b, a, n / t.count) * sy,
            ((right - left) / 100 + 0.12) * sx,
            ((b - a) / t.count) * sy,
            l,
            top - 1,
            r - l + 1,
            bt - top + 2,
          )
        }
      }
      const glaze = pen.createLinearGradient(x + left * k, 0, x + right * k, 0)
      glaze.addColorStop(0, '#ffd091bd')
      glaze.addColorStop(0.47, '#f8ad4670')
      glaze.addColorStop(0.81, '#ffe9b1a6')
      glaze.addColorStop(1, '#f6b45694')
      pen.fillStyle = glaze
      pen.fill(path)
      if (stretch > 0.08) {
        const glass = new Path2D()
        rail(glass, -0.035)
        rail(glass, -0.4, true)
        glass.closePath()
        pen.fillStyle = 'rgba(13,40,56,.28)'
        pen.fill(glass)
        for (let i = 0; i <= 68; i++) {
          const u = mix(left, right, i / 68)
          pen.beginPath()
          pen.moveTo(...drawPoint(u, -0.42))
          pen.lineTo(...drawPoint(u, i % 4 ? -0.035 : 0.48))
          pen.lineWidth = i % 4 ? 0.7 : 2
          pen.strokeStyle = i % 4 ? '#ffeac590' : '#f8f2d9d9'
          pen.stroke()
        }
        pen.beginPath()
        rail(pen, -0.035)
        pen.lineWidth = 1.4
        pen.strokeStyle = '#ffedca'
        pen.stroke()
      }
      pen.restore()
      pen.strokeStyle = '#fff1c0'
      pen.lineWidth = tower ? 2 : 1.5
      pen.stroke(path)
      if (tower) {
        const [xn, yn] = drawPoint(mid, 0.5)
        tag = { x: xn, y: yn - 25 }
        pen.fillStyle = '#191f24ec'
        pen.beginPath()
        pen.roundRect(xn - 32, yn - 39, 64, 28, 15)
        pen.fill()
        pen.beginPath()
        pen.moveTo(xn - 4, yn - 12)
        pen.lineTo(xn + 4, yn - 12)
        pen.lineTo(xn, yn - 6)
        pen.fill()
        pen.font = '600 12px DM, sans-serif'
        pen.textAlign = 'center'
        pen.fillStyle = '#fff8e6'
        pen.fillText('L ' + String(n).padStart(2, '0'), xn, yn - 20)
      }
    }
  }
  function at(x, y) {
    if (tag && Math.abs(x - tag.x) <= 34 && Math.abs(y - tag.y) <= 18) return { t: tower, n: level }
    const px = (x - pose.x) / pose.k,
      py = (y - pose.y) / pose.k
    for (const t of tower ? [tower] : towers) {
      const pts = columns[t.id],
        lo = pts[0][0],
        hi = pts.at(-1)[0]
      if (px < lo - 8 || px > hi + 8) continue
      const [top, bottom] = edges(t.id, clamp(px, lo, hi))
      if (py < top - 10 || py > bottom + 8) continue
      const n = clamp(Math.ceil(((bottom - py) / (bottom - top)) * t.count), 1, t.count)
      return {
        t,
        n:
          level &&
          Math.abs(n - level) < 2 &&
          Math.abs(((bottom - py) / (bottom - top)) * t.count - level + 0.5) < 1.12
            ? level
            : n,
      }
    }
  }
  function resize() {
    w = scene.clientWidth
    h = scene.clientHeight
    dpr = Math.min(devicePixelRatio, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    pen.setTransform(dpr, 0, 0, dpr, 0, 0)
    schedule(0)
  }
  function set(t, n, instant = false) {
    const same = t && tower?.id === t.id
    clearTimeout(hoverTimer)
    tower = t
    level = n
    hover = null
    clearTimeout(delay)
    phase = t ? (instant ? 'close' : 'browse') : 'wide'
    pins.hidden = !!tower
    scene.dataset.tower = t?.id || ''
    scene.dataset.floor = n || ''
    schedule(!pose ? 0 : same ? 430 : 790)
    if (t && !instant)
      delay = setTimeout(() => {
        phase = 'close'
        schedule(825)
      }, 1000)
  }
  function point(e) {
    return at(e.clientX, e.clientY)
  }
  let drag
  scene.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || !e.isPrimary) return
    clearTimeout(hoverTimer)
    drag = { x: e.clientX, y: e.clientY, moved: false }
    scene.setPointerCapture(e.pointerId)
  })
  scene.addEventListener('pointermove', (e) => {
    if (!drag) {
      if (e.pointerType === 'touch') return
      const f = e.target.closest('button') ? null : point(e)
      scene.style.cursor = f ? 'pointer' : 'default'
      if (!tower && (f?.n !== hover?.n || f?.t !== hover?.t)) preview(f)
      return
    }
    if (!e.isPrimary) return
    const dy = e.clientY - drag.y
    const stride = e.pointerType === 'mouse' ? 21 : 30
    if (Math.abs(dy) >= stride) {
      const amount = Math.trunc(dy / stride)
      drag.moved = true
      drag.y += amount * stride
      const hit = tower ? null : at(drag.x, drag.y)
      const target = tower || hit?.t || towers[0]
      select(target, clamp((level || hit?.n || 1) - amount, 1, target.count))
    }
  })
  scene.addEventListener('pointerup', (e) => {
    if (!drag || !e.isPrimary) return
    const hit = point(e)
    if (!drag.moved && hit) select(hit.t, hit.n, true)
    drag = null
  })
  scene.addEventListener('pointercancel', () => {
    drag = null
  })
  scene.addEventListener('pointerleave', () => {
    if (hover) preview(null)
  })
  still.addEventListener('load', () => {
    if (pose) paint()
  })
  window.addEventListener('resize', resize)
  resize()
  return {
    set,
    at,
    reduce(value) {
      reduced = value
      schedule(0)
    },
  }
}
