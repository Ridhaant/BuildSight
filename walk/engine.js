import * as T from 'three'
import { apartment } from './flat.js'
import { common } from './common.js'
import { navigation } from './path.js'
const clamp = (v, min, max) => Math.max(min, Math.min(v, max))
const angle = (t) => Math.atan2(Math.sin(t), Math.cos(t))
const distance = (a, b) => Math.hypot(b.x - a.x, b.z - a.z)
const smooth = (t) => t * t * (3 - 2 * t)
function release(scene) {
  const resources = new Set()
  scene?.traverse((obj) => {
    if (obj.isInstancedMesh) resources.add(obj)
    if (obj.shadow) resources.add(obj.shadow)
    for (const u of Object.values(obj.material?.uniforms || {}))
      if (u.value?.isTexture) resources.add(u.value)
    for (const item of [obj.material, obj.material?.map, obj.geometry]) if (item) resources.add(item)
  })
  for (const r of resources) r.dispose()
}
export function createTour(host) {
  const surface = document.createElement('canvas')
  const context = surface.getContext('webgl2', {
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw Error('WebGL 2 is disabled')
  const renderer = new T.WebGLRenderer({
    canvas: surface,
    context,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  const normalRatio = Math.min(1.6, devicePixelRatio)
  renderer.setPixelRatio(normalRatio)
  const canvas = renderer.domElement
  canvas.className = 'viewport'
  canvas.setAttribute('aria-label', 'Drag to look around. Tap the floor to walk or use W A S D.')
  canvas.tabIndex = 0
  const camera = new T.PerspectiveCamera(64, 1, 0.045, 125)
  const ray = new T.Raycaster(),
    ground = new T.Plane(new T.Vector3(0, 1, 0), 0)
  let ctx,
    scene,
    world,
    nav,
    street,
    area,
    pose,
    identity = '',
    key = '',
    moving = null,
    drag = null,
    marks = [],
    raf = 0,
    last = 0,
    dead = false,
    hold = false
  const keys = new Set(),
    controller = new AbortController(),
    on = (el, key, fn) => el.addEventListener(key, fn, { signal: controller.signal })
  const hint = document.createElement('div')
  hint.className = 'hintWalk'
  host.replaceChildren(canvas, hint)
  const refresh = () => {
    if (!dead && !raf) raf = requestAnimationFrame(frame)
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    camera.aspect = w / h
    camera.fov = street ? (ctx.a.id === 'promenade' ? 68 : 48) : camera.aspect < 0.83 ? 83 : 65
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
    refresh()
  }
  function panorama() {
    const t = new T.TextureLoader().load(ctx.media[ctx.a.media].file, refresh)
    t.colorSpace = T.SRGBColorSpace
    const full = ctx.a.id === 'promenade'
    const plane = full
      ? new T.SphereGeometry(28, 80, 54)
      : new T.CylinderGeometry(28, 28, 35, 72, 1, true, -1.69, 3.38)
    plane.scale(-1, 1, 1)
    const sky = new T.Mesh(plane, new T.MeshBasicMaterial({ map: t, side: T.DoubleSide }))
    sky.rotation.y = full ? -Math.PI / 2 : Math.PI
    sky.position.y = 1.6
    scene.add(sky)
    pose = { x: 0, z: 0, pitch: 0, yaw: full ? 0.56 : 0 }
    if (!ctx.reduced)
      moving = { pan: true, start: performance.now(), from: pose.yaw + 0.28, to: pose.yaw, duration: 2100 }
  }
  function visit(state) {
    ctx = state
    street = ctx.s.mode === 'neighborhood'
    area = ctx.s.mode === 'amenities'
    const next = street
      ? 'street-' + ctx.a.id
      : area
        ? ctx.a.id === 'roof'
          ? 'roof'
          : 'ground'
        : 'flat-' + ctx.u.id
    const destination = area || street ? ctx.a.id : ctx.r.id + (ctx.s.mode === 'view' ? '-view' : '')
    if (identity === next && key === destination && !ctx.revisit) {
      if (ctx.reduced && moving) settle()
      refresh()
      return
    }
    key = destination
    if (identity !== next) {
      moving = drag = null
      keys.clear()
      identity = next
      release(scene)
      scene = new T.Scene()
      scene.background = new T.Color('#e8dcc6')
      if (street) panorama()
      else {
        world = (area ? common : apartment)(scene, ctx, refresh)
        nav = navigation(world)
        const target = world.stops[key] || Object.values(world.stops)[0]
        pose = { ...target, ...nav.snap(target) }
        renderer.shadowMap.needsUpdate = true
      }
      if (!ctx.reduced) canvas.animate([{ opacity: 0.24 }, { opacity: 1 }], { duration: 460 })
    } else if (!street) travel(world.stops[key])
    else pose.yaw = ctx.a.id === 'promenade' ? 0.56 : 0
    hint.textContent = street ? 'Drag to look around' : 'Drag to look · Tap the floor to walk'
    hint.hidden = false
    host.dataset.moving = moving ? 'yes' : 'no'
    host.dataset.location = key
    resize()
    markers()
    refresh()
  }
  function markers() {
    marks.forEach((m) => m.btn.remove())
    marks = []
    if (street) return
    const names = area
      ? [
          ...ctx.p.amenities,
          { id: 'skyline', name: 'Skyline' },
          { id: 'lounge', name: 'Lounge' },
          { id: 'bench', name: 'Garden path' },
        ]
      : ctx.u.rooms
    for (const entry of names) {
      if (!world.stops[entry.id] || entry.id === key) continue
      const btn = document.createElement('button')
      btn.className = 'walkMark'
      btn.textContent = entry.name
      btn.hidden = true
      if (['bench', 'skyline', 'lounge'].includes(entry.id))
        btn.onclick = () => {
          key = entry.id
          travel(world.stops[key])
          markers()
        }
      else btn.dataset.do = (area ? 'spot:' : 'room:') + entry.id
      host.append(btn)
      marks.push({ btn, target: world.stops[entry.id] })
    }
  }
  function pin() {
    const w = host.clientWidth,
      h = host.clientHeight,
      occupied = []
    for (const { btn, target } of marks) {
      btn.hidden = true
      if (moving || drag || occupied.length >= 3) continue
      const v = new T.Vector3(target.x, 0.62, target.z).project(camera)
      if (v.z > 1 || v.z < 0 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue
      const x = (v.x + 1) * w * 0.5,
        y = (1 - v.y) * h * 0.5
      if (
        x < 72 ||
        x > w - 72 ||
        y < h * 0.28 ||
        y > h * 0.68 ||
        occupied.some(([a, b]) => Math.abs(x - a) < 138 && Math.abs(y - b) < 46)
      )
        continue
      if (distance(pose, target) < 1 || !nav.clear(pose, target)) continue
      btn.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`
      btn.hidden = false
      occupied.push([x, y])
    }
  }
  function travel(dest) {
    if (!dest) return
    const path = nav.route(pose, dest)
    if (!path.length) return
    const points = [{ ...pose }, ...path],
      cumulative = [0]
    for (let i = 1; i < points.length; i++)
      cumulative.push(cumulative.at(-1) + distance(points[i - 1], points[i]))
    const length = cumulative.at(-1)
    const along = (d) => {
      let i = 1
      while (i < cumulative.length - 1 && d > cumulative[i]) i++
      const f = clamp((d - cumulative[i - 1]) / (cumulative[i] - cumulative[i - 1] || 1), 0, 1)
      return {
        x: T.MathUtils.lerp(points[i - 1].x, points[i].x, f),
        z: T.MathUtils.lerp(points[i - 1].z, points[i].z, f),
      }
    }
    // Aim along the route before rounding a corner. Build the same smooth
    // turn for every device, including the exact final viewing direction.
    const headings = [pose.yaw],
      steps = 96
    let prev = pose.yaw
    for (let i = 1; i <= steps; i++) {
      const t = i / steps,
        d = length * smooth(t),
        here = along(d),
        ahead = along(Math.min(length, d + 1.25))
      if (distance(here, ahead) > 0.06) prev = Math.atan2(here.x - ahead.x, here.z - ahead.z)
      const dir = headings[i - 1] + angle(prev - headings[i - 1])
      headings.push(dir)
    }
    const final = headings[steps] + angle(dest.yaw - headings[steps])
    const yaw = (t) => {
      if (length < 0.9 || dest.keepHeading) return poseStart + angle(dest.yaw - poseStart) * smooth(t)
      const index = t * steps,
        k = Math.floor(index)
      const dir = T.MathUtils.lerp(headings[k], headings[Math.min(steps, k + 1)], index - k)
      return T.MathUtils.lerp(
        T.MathUtils.lerp(poseStart, dir, smooth(Math.min(1, t / 0.32))),
        final,
        smooth(clamp((t - 0.55) / 0.45, 0, 1)),
      )
    }
    const poseStart = pose.yaw
    const turnTime = Math.abs(angle(headings[1] - poseStart)) + Math.abs(angle(final - headings[steps]))
    moving = {
      along,
      yaw,
      points,
      length,
      dest,
      from: { ...pose },
      start: performance.now(),
      duration: clamp(520 + length * 335 + turnTime * 145, 780, 5900),
    }
    if (ctx.reduced) settle()
    refresh()
  }
  function settle() {
    if (!moving) return
    if (moving.pan) pose.yaw = moving.to
    else Object.assign(pose, moving.dest, moving.points.at(-1))
    moving = null
  }
  function advance(now, dt) {
    if (moving) {
      moving.elapsed = (moving.elapsed || 0) + Math.min(145, Math.max(0, now - moving.start))
      moving.start = now
      const t = clamp(moving.elapsed / moving.duration, 0, 1)
      if (t === 1) {
        settle()
        return
      }
      if (moving.pan) {
        pose.yaw = moving.from + (moving.to - moving.from) * smooth(t)
        return
      }
      const { along, yaw, length, dest, from } = moving
      const p = along(length * smooth(t))
      pose.x = p.x
      pose.z = p.z
      pose.yaw = yaw(t)
      pose.pitch = T.MathUtils.lerp(from.pitch, dest.pitch, smooth(t))
    } else if (keys.size) {
      const down = (k) => Number(keys.has(k))
      pose.yaw += dt * 1.53 * (down('arrowleft') - down('arrowright'))
      pose.pitch += dt * (down('arrowup') - down('arrowdown'))
      if (!street) {
        const axis = down('w') - down('s'),
          strafe = down('d') - down('a')
        const dx = (Math.cos(pose.yaw) * strafe - Math.sin(pose.yaw) * axis) * dt * 2
        const dz = (-Math.sin(pose.yaw) * strafe - Math.cos(pose.yaw) * axis) * dt * 2
        if (nav.valid(pose.x + dx, pose.z)) pose.x += dx
        if (nav.valid(pose.x, pose.z + dz)) pose.z += dz
      }
    }
  }
  function frame(now) {
    raf = 0
    if (dead || !scene) return
    advance(now, Math.min(0.06, (now - last) / 1000))
    last = now
    if (street) {
      const full = ctx.a.id === 'promenade'
      const limit = (full ? 3.09 : 1.68) - Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect)
      pose.yaw = clamp(pose.yaw, -limit, limit)
      pose.pitch = clamp(pose.pitch, full ? -0.45 : -0.084, full ? 0.45 : 0.084)
    } else pose.pitch = clamp(pose.pitch, -1.23, 1.2)
    camera.position.set(pose.x, 1.6, pose.z)
    camera.rotation.set(pose.pitch, pose.yaw, 0, 'YXZ')
    // Bound fragment cost while in motion, then redraw at display quality.
    const active = !street && (moving || drag || keys.size)
    const ratio = active
      ? Math.min(normalRatio, Math.sqrt(530000 / Math.max(1, host.clientWidth * host.clientHeight)))
      : normalRatio
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio)
    renderer.render(scene, camera)
    pin()
    host.dataset.camera = [pose.x, pose.z, pose.yaw, pose.pitch].map((n) => n.toFixed(3)).join(',')
    host.dataset.moving = moving ? 'yes' : 'no'
    if (moving || keys.size) refresh()
  }
  on(canvas, 'pointerdown', (e) => {
    if (!e.isPrimary) return
    drag = { x: e.clientX, y: e.clientY, yaw: pose.yaw, pitch: pose.pitch }
    canvas.setPointerCapture(e.pointerId)
    hint.hidden = true
  })
  on(canvas, 'pointermove', (e) => {
    if (!drag || !e.isPrimary) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (Math.hypot(dx, dy) < 5) return
    moving = null
    pose.yaw = drag.yaw + dx * 0.0043
    pose.pitch = drag.pitch + dy * 0.0037
    refresh()
  })
  on(canvas, 'pointercancel', () => {
    drag = null
    refresh()
  })
  on(canvas, 'pointerup', (e) => {
    if (!drag || !e.isPrimary) return
    const tap = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6
    drag = null
    if (tap && !street) {
      const b = canvas.getBoundingClientRect()
      ray.setFromCamera(
        { x: ((e.clientX - b.left) / b.width) * 2 - 1, y: 1 - ((e.clientY - b.top) / b.height) * 2 },
        camera,
      )
      const v = ray.ray.intersectPlane(ground, new T.Vector3())
      if (v) {
        const d = distance(v, pose),
          q = Math.min(d, 5) / (d || 1)
        travel({
          x: pose.x + (v.x - pose.x) * q,
          z: pose.z + (v.z - pose.z) * q,
          yaw: pose.yaw,
          pitch: pose.pitch,
          keepHeading: true,
        })
      }
    }
    refresh()
  })
  on(window, 'keydown', (e) => {
    const key = e.key.toLowerCase()
    if (
      e.target.closest('input,select,aside,#popover') ||
      e.ctrlKey ||
      e.metaKey ||
      !['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)
    )
      return
    e.preventDefault()
    keys.add(key)
    hint.hidden = true
    moving = null
    refresh()
  })
  on(window, 'keyup', (e) => keys.delete(e.key.toLowerCase()))
  on(window, 'blur', () => {
    keys.clear()
    drag = null
  })
  function destroy() {
    dead = true
    controller.abort()
    cancelAnimationFrame(raf)
    release(scene)
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    hint.remove()
    marks.forEach((m) => m.btn.remove())
  }
  return { visit, destroy, resize }
}
