import { facade } from './facade.js?v=slab1'
import { examples } from './layout.js?v=arc1'
import { framing, pinPosition, levelAim, floorAt, ribbon } from './photograph.js?v=photo1'
const mix = (a, b, t) => a + (b - a) * t
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
export function elevation(scene, towers, select, focusWing) {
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
    angle = 0,
    index = 0,
    hover = null,
    tracking = false,
    phase = 'wide',
    reduced = false
  const wide = () => framing(w, h)
  function aim() {
    if (!tower) return wide()
    const close = phase === 'close',
      entering = phase === 'enter',
      wideView = wide()
    const tight = w / h < 0.91
    const { cx, cy, pitch } = levelAim(tower, level)
    const target = entering
      ? tight
        ? 0.485
        : 0.64
      : close
        ? tight
          ? 0.154
          : 0.225
        : tracking
          ? tight
            ? 0.123
            : 0.174
          : 0.085
    const k = Math.max(wideView.k, (h * target) / pitch)
    const ax = entering ? w * 0.5 : tight ? (w - 62) * 0.5 : w * (w / h > 1.85 ? 0.59 : 0.525)
    const ay = h * (entering ? 0.5 : tight ? (h < 670 ? 0.438 : 0.408) : 0.447)
    return { k, x: ax - cx * k, y: ay - cy * k, angle, tower, level, cy, anchor: ay, lift: close ? 1 : 0 }
  }
  function schedule(ms, following = false) {
    cancelAnimationFrame(raf)
    const a = pose || aim(),
      b = aim(),
      now = performance.now()
    // A few of the low floors share one photographic anchor behind the
    // street canopy. Scroll the model by storeys, independent of that crop.
    const same = b.tower && a.tower === b.tower
    const scroll = same ? clamp((a.scroll || 0) + a.level - b.level, -3, 3) : 0
    scene.dataset.phase = phase
    function tick(t) {
      const p = reduced || !ms ? 1 : clamp((t - now) / ms, 0, 1)
      // Respond immediately to a new wheel/touch event while tracking a floor.
      // Interpolate magnification in log space for a steadier approach.
      const u = following ? 1 - Math.pow(1 - p, 3) : p * p * (3 - 2 * p)
      const k = a.k * Math.pow(b.k / a.k, u)
      const f = Math.abs(b.k - a.k) < 0.0001 ? u : (k - a.k) / (b.k - a.k)
      pose = { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), k, angle: mix(a.angle, b.angle, u) }
      if (b.tower) {
        pose.tower = b.tower
        pose.level = b.level
        pose.anchor = same ? mix(a.anchor, b.anchor, u) : pose.y + b.cy * k
        pose.scroll = scroll * (1 - u)
        // Leave the previous slab extended at the start of a new swipe,
        // then slide it back as the next floor comes into view.
        pose.open = !b.lift && same && a.open ? a.open : b.level
        pose.lift = mix(same ? a.lift : 0, b.lift, u)
      }
      paint(p < 1)
      if (p < 1) raf = requestAnimationFrame(tick)
      else scene.dataset.settled = phase
    }
    scene.dataset.settled = ''
    tick(now)
  }
  let tag, hoverTimer, detail
  const terraces = facade(pen, () => {
    if (pose) paint(!scene.dataset.settled)
  })
  function preview(f) {
    clearTimeout(hoverTimer)
    hover = f
    scene.classList.toggle('previewing', !!hover)
    paint()
    if (f)
      hoverTimer = setTimeout(() => {
        if (!tower && !drag && !document.querySelector('dialog[open]') && hover === f)
          select(f.t, f.n, false, true)
      }, 1000)
  }
  function paint(moving = false) {
    tag = null
    detail = null
    const { x, y, k } = pose
    camera.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + k + ')'
    if (!tower) {
      camera.style.visibility = 'visible'
      terraces.hide()
    }
    pen.clearRect(0, 0, w, h)
    if (!tower) {
      for (const [i, t] of towers.entries()) {
        const pin = pins.children[i]
        const [px, py] = pinPosition(t)
        pin.style.left = x + px * k + 'px'
        pin.style.top = y + py * k + 'px'
      }
    }
    if (tower || hover) {
      const t = tower || hover.t,
        n = level || hover.n
      const { cx, cy, pitch } = levelAim(t, n)
      if (tower) {
        const dh = pitch * k
        detail = terraces.draw(
          w,
          h,
          t,
          n,
          x + cx * k,
          pose.anchor + pose.scroll * dh * 1.1,
          pitch * wide().k,
          dh,
          phase === 'enter',
          moving,
          pose.angle,
          index,
          pose.open,
          pose.lift,
        )
        const covered = detail?.alpha === 1 && detail.left === 0 && detail.right === w
        camera.style.visibility = covered ? 'hidden' : 'visible'
        if (detail?.alpha >= 0.95) {
          if (!moving && phase !== 'enter' && detail.active) {
            const label = document.querySelector('#hud .flatEnter')
            if (label)
              label.style.transform =
                'translate(' + detail.cx + 'px,' + detail.top + 'px) translate(-50%,-50%)'
            const limit = w - (w / h < 0.91 ? 64 : 103)
            for (const node of document.querySelectorAll('#hud .neighbour')) {
              const cell = detail.visible.find(
                (c) => c.plan.code === node.dataset.wing && Math.abs(c.slot - angle) < 1.2,
              )
              if (!cell) {
                node.hidden = true
                continue
              }
              const left = Math.max(0, cell.left),
                right = Math.min(limit, cell.right)
              node.hidden = right - left < 40
              node.style.transform =
                'translate(' + (left + right) / 2 + 'px,' + detail.cy + 'px) translate(-50%,-50%)'
            }
          }
          return
        }
      }
      pen.globalAlpha = 1 - (detail?.alpha || 0)
      const stripe = ribbon(pen, pose, t, n, tower, still)
      if (stripe) {
        const { x: xn, y: yn } = stripe
        if (tower) tag = { x: xn, y: yn - 25 }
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
      pen.globalAlpha = 1
    }
  }
  function at(x, y) {
    if (tag && Math.abs(x - tag.x) <= 55 && Math.abs(y - tag.y) <= 18) return { t: tower, n: level }
    if (detail?.alpha > 0.58) return detail.hit(x, y)
    const px = (x - pose.x) / pose.k,
      py = (y - pose.y) / pose.k
    for (const t of tower ? [tower] : towers) {
      const n = floorAt(t, px, py)
      if (n) return { t, n: level && Math.abs(n - level) < 2 ? level : n }
    }
  }
  function resize() {
    w = scene.clientWidth
    h = scene.clientHeight
    dpr = Math.min(Math.max(devicePixelRatio, 1.25), 3, 4096 / Math.max(w, h), Math.sqrt(8500000 / (w * h)))
    canvas.width = w * dpr
    canvas.height = h * dpr
    pen.setTransform(dpr, 0, 0, dpr, 0, 0)
    terraces.resize()
    schedule(0)
  }
  function set(t, n, instant = false, turn = false) {
    const same = t && tower?.id === t.id
    const returning =
      phase === 'enter' || (instant && !turn && phase === 'close' && scene.dataset.settled === 'close')
    const plans = t ? examples(t, n) : []
    index = Math.max(
      0,
      plans.findIndex((p) => p.code === scene.dataset.wing),
    )
    const prev = pose?.angle || 0
    angle = same ? index + Math.round((prev - index) / plans.length) * plans.length : index
    // A close pose is relative to its own tower's screen origin.
    if (t && tower && !same) pose = wide()
    if (!same && pose) pose.angle = angle
    tracking = same && (phase === 'close' || tracking)
    clearTimeout(hoverTimer)
    tower = t
    level = n
    hover = null
    scene.classList.remove('previewing')
    clearTimeout(delay)
    phase = t ? (instant ? 'close' : 'browse') : 'wide'
    pins.hidden = !!tower
    scene.dataset.tower = t?.id || ''
    scene.dataset.floor = n || ''
    const duration = turn
      ? Math.min(820, 360 + Math.abs(angle - prev) * 130)
      : !pose || (instant && returning)
        ? 0
        : same
          ? 320
          : 770
    schedule(duration, same && phase === 'browse')
    if (t && !instant)
      delay = setTimeout(() => {
        phase = 'close'
        schedule(tracking ? 410 : 740)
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
    const dy = e.clientY - drag.y,
      dx = e.clientX - drag.x
    if (!drag.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 12) {
      drag.moved = true
      drag.axis = tower && Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'
    }
    if (drag.axis === 'x') {
      drag.moved = true
      const stride = Math.max(44, Math.min(150, w * 0.15))
      if (Math.abs(dx) >= stride) {
        const plans = examples(tower, level),
          next = (index - Math.sign(dx) + plans.length) % plans.length
        drag.x = e.clientX
        focusWing(plans[next].code)
      }
      return
    }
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
    if (!drag.moved && hit) {
      if (hit.code && hit.n === level && hit.code !== scene.dataset.wing) focusWing(hit.code)
      else select(hit.t, hit.n, true, false, hit.code)
    }
    drag = null
  })
  scene.addEventListener('pointercancel', () => {
    drag = null
  })
  scene.addEventListener('pointerleave', () => {
    if (hover) preview(null)
  })
  still.addEventListener('load', () => {
    if (pose) paint(!scene.dataset.settled)
  })
  window.addEventListener('resize', resize)
  resize()
  return {
    enter(code) {
      if (tower && code) {
        const plans = examples(tower, level)
        index = Math.max(
          0,
          plans.findIndex((p) => p.code === code),
        )
        angle = index + Math.round((pose.angle - index) / plans.length) * plans.length
      }
      clearTimeout(delay)
      phase = 'enter'
      schedule(650)
    },
    set,
    at,
    reduce(value) {
      reduced = value
      schedule(0)
    },
  }
}
