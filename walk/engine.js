import * as T from 'three'
import { fineDetail } from './detail.js'
import { hdrDisplay } from './hdr-display.js'
import { hdrFile } from './hdr-file.js'
import { cutaway } from './cutaway.js'
import { apartment } from './flat.js'
export { preloadProps } from './props.js'
import { common } from './common.js'
import { navigation, cameraPath } from './path.js'
const clamp = (v, min, max) => Math.max(min, Math.min(v, max))
const distance = (a, b) => Math.hypot(b.x - a.x, b.z - a.z)
const smooth = (t) => t * t * (3 - 2 * t)
function release(scene) {
  scene?.userData.probes?.reset()
  const resources = new Set()
  scene?.traverse((obj) => {
    if (obj.isReflector) resources.add(obj.getRenderTarget())
    if (obj.isInstancedMesh) resources.add(obj)
    if (obj.shadow) resources.add(obj.shadow)
    for (const u of Object.values(obj.material?.uniforms || {}))
      if (u.value?.isTexture) resources.add(u.value)
    for (const item of [
      obj.material,
      obj.material?.map,
      obj.material?.bumpMap,
      obj.material?.normalMap,
      obj.geometry,
      obj.material?.userData?.contactMap,
    ])
      if (item?.dispose) resources.add(item)
  })
  for (const r of resources) r.dispose()
}

function prepareStaticModel(scene, compact) {
  // Most furniture shares materials across the flat. Split only the most
  // expensive batches into room-sized groups, so a view of the kitchen
  // doesn't submit every bed and cushion outside the camera frustum.
  const batches = []
  scene.traverse((obj) => {
    if (obj.isInstancedMesh && !obj.material.transparent) {
      const indices = obj.geometry.index || obj.geometry.attributes.position
      if (indices.count * obj.count >= 30000) batches.push(obj)
    }
    if (compact && obj.isReflector) obj.getRenderTarget().setSize(320, 320)
    if (compact && obj.shadow) obj.shadow.mapSize.min(new T.Vector2(1024, 1024))
  })
  for (const obj of batches) {
    const groups = new Map()
    for (let i = 0; i < obj.count; i++) {
      const matrix = new T.Matrix4()
      obj.getMatrixAt(i, matrix)
      const cell = Math.floor(matrix.elements[12] / 5) + ',' + Math.floor(matrix.elements[14] / 5)
      if (!groups.has(cell)) groups.set(cell, [])
      groups.get(cell).push(matrix)
    }
    if (groups.size < 2) continue
    for (const group of groups.values()) {
      const part = new T.InstancedMesh(obj.geometry, obj.material, group.length)
      group.forEach((matrix, i) => part.setMatrixAt(i, matrix))
      part.castShadow = obj.castShadow
      part.receiveShadow = obj.receiveShadow
      obj.parent.add(part)
    }
    obj.removeFromParent()
    obj.dispose()
  }
  scene.updateMatrixWorld(true)
  scene.matrixWorldAutoUpdate = false
}

export function createTour(host, { estate = false } = {}) {
  const surface = document.createElement('canvas')
  const mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 720
  const compact = mobile && (navigator.deviceMemory || 4) < 6
  // The estate renders offscreen. Multisampling the composite fullscreen
  // quad does not smooth edges in the underlying scene.
  const antialias = !estate && !(mobile && devicePixelRatio >= 2)
  const context = surface.getContext('webgl2', {
    antialias,
    alpha: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw Error('WebGL 2 is disabled')
  const renderer = new T.WebGLRenderer({
    canvas: surface,
    context,
    antialias,
    alpha: false,
    powerPreference: 'high-performance',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = estate ? T.PCFShadowMap : T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  const maxSide = Math.min(
    3840,
    context.getParameter(context.MAX_RENDERBUFFER_SIZE),
    context.getParameter(context.MAX_TEXTURE_SIZE),
  )
  const detail = fineDetail(renderer)
  const pixelBudget = 3840 * 2160
  const budgets = [340000, 510000, 760000, 1080000, 1560000, 2250000]
  let tier = mobile ? 2 : 3,
    slow = 0,
    fast = 0,
    inMotion = false
  const canvas = renderer.domElement
  canvas.className = 'viewport'
  canvas.setAttribute('aria-label', 'Drag to look around. Tap the floor to walk or use W A S D.')
  canvas.tabIndex = 0
  const camera = new T.PerspectiveCamera(64, 1, 0.045, 125)
  camera.layers.enable(1)
  const reflections = !!context.getExtension('EXT_color_buffer_float')
  const ray = new T.Raycaster(),
    ground = new T.Plane(new T.Vector3(0, 1, 0), 0)
  let section = null,
    lift = 0,
    reveal = 0,
    overview = false,
    lens = 57,
    hour = 14,
    lamps = true,
    relight = true
  function lighting(time, enabled) {
    hour = time
    lamps = enabled
    relight = true
    refresh()
  }
  let lastDesign = '',
    recapture
  function decorate(values) {
    if (!scene || area || street || !ctx.estate) return
    const tag = values.join('.')
    if (lastDesign === tag) return
    const [paint, floor, wood, sofa, fabric] = values
    const initial = !lastDesign
    lastDesign = tag
    host.dataset.decor = tag
    const meta = scene.userData
    meta.setFinish?.(paint, floor, wood)
    meta.setFurniture?.(sofa)
    meta.setFabric?.(fabric)
    clearTimeout(recapture)
    if (!initial && meta.probes) {
      // Let quick swatch taps finish before the next room capture.
      recapture = setTimeout(() => {
        if (dead || meta !== scene.userData) return
        meta.probes.reset()
        meta.captureRooms = true
        refresh()
      }, 520)
    }
    refresh()
  }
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
  const stick = document.createElement('div')
  stick.className = 'walkPad'
  stick.setAttribute('aria-label', 'Drag to walk in any direction')
  stick.innerHTML = '<span></span><b></b>'
  const thumb = stick.querySelector('b')
  let drive = null,
    padPointer = null,
    padRect,
    manual = false
  host.replaceChildren(canvas, hint, stick)
  const refresh = () => {
    if (!dead && scene?.userData.dirtyShadows) {
      renderer.shadowMap.needsUpdate = true
      scene.userData.dirtyShadows = false
    }
    if (!dead && !raf) raf = requestAnimationFrame(frame)
  }
  const display = detail.floating ? hdrDisplay(host, refresh) : null
  const hdrCapable = detail.floating && maxSide >= 3840 && !!globalThis.CompressionStream
  let epoch = 0,
    settleTimer,
    producing = null,
    capturing = false
  function resetDisplay() {
    clearTimeout(settleTimer)
    ++epoch
    display?.hide()
  }
  function showHdr() {
    // Wait for a still camera before transferring the frame. Drop stale pixels
    // if the user moves or switches flats while the GPU is reading back.
    const id = epoch
    settleTimer = setTimeout(async () => {
      if (capturing || dead || id !== epoch || !display.enabled) return
      if (producing) {
        showHdr()
        return
      }
      try {
        producing = detail.pixels()
        const data = await producing
        if (!dead && id === epoch && display.enabled) display.present(data)
      } catch (e) {
        if (!dead) console.warn('HDR display unavailable', e)
      } finally {
        producing = null
      }
    }, 160)
  }
  on(canvas, 'webglcontextlost', resetDisplay)
  on(canvas, 'webglcontextrestored', () => {
    scene?.userData.probes?.reset()
    if (scene) scene.userData.captureRooms = true
    renderer.shadowMap.needsUpdate = true
    refresh()
  })
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    padRect = null
    camera.aspect = w / h
    camera.fov = street
      ? ctx.a.id === 'promenade'
        ? 68
        : 48
      : camera.aspect < 0.83
        ? ctx.estate
          ? 75
          : 83
        : ctx.estate
          ? 57
          : 65
    lens = camera.fov
    camera.updateProjectionMatrix()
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
    resetDisplay()
    ctx = state
    street = ctx.s.mode === 'neighborhood'
    area = ctx.s.mode === 'amenities'
    const next = street
      ? 'street-' + ctx.a.id
      : area
        ? ['pool', 'gym', 'spa'].includes(ctx.a.id)
          ? 'club'
          : ctx.a.id === 'roof'
            ? 'roof'
            : 'ground'
        : 'flat-' + ctx.u.id
    const before = overview
    overview = !!(ctx.estate && ctx.overview && !street && !area)
    reveal = overview && ctx.arrive && !ctx.reduced ? 1 : 0
    const model = next + (!street && ctx.ultra ? '-uhd' : '')
    const destination = area || street ? ctx.a.id : ctx.r.id + (ctx.s.mode === 'view' ? '-view' : '')
    if (identity === model && key === destination && !ctx.revisit) {
      if (ctx.reduced && moving) settle()
      refresh()
      return
    }
    const carryPose = identity && identity.replace(/-uhd$/, '') === next && key === destination
    key = destination
    manual = false
    drive = null
    thumb.style.transform = ''
    keys.clear()
    if (identity !== model) {
      moving = drag = null
      keys.clear()
      lastDesign = ''
      clearTimeout(recapture)
      delete host.dataset.decor
      identity = model
      release(scene)
      lift = overview ? 1 : 0
      section = null
      relight = true
      scene = new T.Scene()
      scene.background = new T.Color('#e8dcc6')
      if (street) panorama()
      else {
        // Keep UHD output while limiting secondary texture, mirror and
        // shadow allocations on small GPUs.
        const ultra = ctx.ultra && !compact
        const sources = ultra
          ? Object.fromEntries(
              Object.entries(ctx.media).map(([k, m]) => [k, m.ultra ? { ...m, ...m.ultra } : m]),
            )
          : ctx.media
        world = (area ? common : apartment)(scene, { ...ctx, ultra, media: sources, reflections }, refresh)
        if (ctx.estate) {
          prepareStaticModel(scene, mobile && !ultra)
          // Let the first apartment frame arrive furnished. Limit the wait
          // so an individual slow texture can still stream in afterwards.
          const instance = scene
          const assets = instance.userData
          assets.waiting = true
          const ready = Promise.allSettled([assets.propsReady, ...(assets.mapsPending || [])])
          if (assets.probes)
            ready.then(() => {
              if (dead || instance !== scene) return
              assets.captureRooms = true
              refresh()
            })
          assets.appearance = Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 1600))]).then(
            () => {
              assets.waiting = false
              if (!dead && scene === instance) refresh()
            },
          )
        }
        if (scene.userData.propsReady) {
          const instance = scene
          host.dataset.furniture = 'loading'
          scene.userData.propsReady
            .then(() => {
              if (!dead && scene === instance) {
                host.dataset.furniture = 'ready'
                refresh()
              }
            })
            .catch((e) => console.warn('Some furnishings did not load', e))
        } else delete host.dataset.furniture
        nav = navigation(world)
        const target = world.stops[key] || Object.values(world.stops)[0]
        if (!carryPose) pose = { ...target, ...nav.snap(target) }
        if (!overview && ctx.arrive && !ctx.reduced && key === 'living' && world.stops.balcony) {
          const start = world.stops.balcony
          pose = {
            ...nav.snap(start),
            yaw: Math.atan2(start.x - target.x, start.z - target.z),
            pitch: -0.065,
          }
          travel(target)
        }
        renderer.shadowMap.needsUpdate = true
      }
      if (!ctx.reduced && !ctx.arrive) canvas.animate([{ opacity: 0.24 }, { opacity: 1 }], { duration: 460 })
    } else if (overview || before || lift > 0) {
      moving = drag = null
      if (!overview && (ctx.land || !before)) {
        const target = world.stops[key]
        pose = { ...target, ...nav.snap(target) }
      }
      if (ctx.reduced) lift = overview ? 1 : 0
    } else if (!street) travel(world.stops[key])
    else pose.yaw = ctx.a.id === 'promenade' ? 0.56 : 0
    if (overview && !section) section = cutaway(scene, ctx.u, renderer)
    if (section && lift === 0) section.section(0, hour)
    stick.hidden = street || overview || lift > 0
    hint.textContent = street ? 'Drag to look around' : 'Drag to look · Tap the floor to walk'
    hint.hidden = overview || lift > 0
    host.dataset.moving = moving || lift !== Number(overview) ? 'yes' : 'no'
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
      if (!world.stops[entry.id] || (!overview && entry.id === key)) continue
      const btn = document.createElement('button')
      btn.className = 'walkMark'
      btn.textContent = entry.name
      if (overview) {
        btn.className = 'roomPin'
        btn.setAttribute('aria-label', 'Enter ' + entry.name)
        btn.dataset.label = entry.name
        btn.textContent = String(names.indexOf(entry) + 1).padStart(2, '0')
      }
      btn.hidden = true
      if (['bench', 'skyline', 'lounge'].includes(entry.id))
        btn.onclick = () => {
          key = entry.id
          travel(world.stops[key])
          markers()
        }
      else btn.dataset.do = (area ? 'spot:' : 'room:') + entry.id
      host.append(btn)
      marks.push({ btn, target: world.stops[entry.id], rect: entry.rect })
    }
  }
  function pin() {
    const w = host.clientWidth,
      h = host.clientHeight,
      occupied = []
    for (const { btn, target, rect } of marks) {
      if (!btn.hidden) btn.hidden = true
      if (overview && !drag && !reveal && lift === 1 && rect) {
        const [x, z, a, d] = rect
        const pt = new T.Vector3(x + a / 2, 0.58, z + d / 2).project(camera)
        const left = (pt.x + 1) * w * 0.5,
          top = (1 - pt.y) * h * 0.5
        if (occupied.every(([px, py]) => Math.hypot(left - px, top - py) > 28)) {
          btn.style.transform = 'translate(' + left + 'px,' + top + 'px) translate(-50%,-50%)'
          btn.hidden = false
          occupied.push([left, top])
        }
        continue
      }
      if (overview || lift > 0 || moving || drag || occupied.length >= 3) continue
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
    moving = { ...cameraPath({ ...pose }, dest, path), start: performance.now(), elapsed: 0 }
    if (ctx.reduced) settle()
    refresh()
  }
  function settle() {
    if (!moving) return
    if (moving.pan) pose.yaw = moving.to
    else moving.sample(1, pose)
    moving = null
  }
  function advance(now, dt) {
    if (hold) return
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
      moving.sample(t, pose)
    } else if (keys.size || drive) {
      const down = (k) => Number(keys.has(k))
      pose.yaw += dt * 1.53 * (down('arrowleft') - down('arrowright'))
      pose.pitch += dt * (down('arrowup') - down('arrowdown'))
      if (!street) {
        const axis = down('w') - down('s') - (drive?.z || 0),
          strafe = down('d') - down('a') + (drive?.x || 0)
        const pace = (dt * 1.72) / Math.max(1, Math.hypot(axis, strafe))
        const dx = (Math.cos(pose.yaw) * strafe - Math.sin(pose.yaw) * axis) * pace
        const dz = (-Math.sin(pose.yaw) * strafe - Math.cos(pose.yaw) * axis) * pace
        if (nav.clear(pose, { x: pose.x + dx, z: pose.z + dz }) && nav.valid(pose.x + dx, pose.z + dz)) {
          pose.x += dx
          pose.z += dz
        } else {
          // Slide along the free axis at a wall. Check the actual segment
          // to avoid clipping the corner of a cabinet at a low frame rate.
          if (nav.valid(pose.x + dx, pose.z) && nav.clear(pose, { x: pose.x + dx, z: pose.z })) pose.x += dx
          else if (nav.valid(pose.x, pose.z + dz) && nav.clear(pose, { x: pose.x, z: pose.z + dz }))
            pose.z += dz
        }
      }
    }
  }
  function updateRoom() {
    if (!manual || area || street) return
    const here = ctx.u.rooms.find(
      ({ rect: [x, z, w, d] }) => pose.x >= x && pose.x < x + w && pose.z >= z && pose.z < z + d,
    )
    if (!here || here.id === key || here.id + '-view' === key) return
    key = here.id
    host.dataset.location = key
    ctx.crossed?.(here)
    markers()
  }
  function draw(active, elapsed) {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    // A visitor who explicitly selects 4K keeps the same pixel grid throughout
    // a walk, turn, room change or rest. Adapt only in the lighter mode.
    const fixed = ctx.estate && ctx.ultra && !street
    const adapt = active && !fixed
    if (inMotion && adapt && elapsed > 0) {
      // A single shader compilation or texture upload must not oscillate
      // the buffer size. Require sustained pressure, and ample headroom
      // over a longer period before moving back up to a larger surface.
      fast = elapsed < 20 ? fast + 1 : 0
      slow = elapsed > 38 ? slow + (elapsed > 85 ? 2 : 1) : Math.max(0, slow - 1)
      if (slow >= 5 || fast >= 48) {
        tier = clamp(tier + (fast >= 48 ? 1 : -1), 0, budgets.length - 1)
        slow = fast = 0
      }
    } else {
      slow = fast = 0
    }
    inMotion = adapt
    const factor = Math.min(
      maxSide / Math.max(w, h),
      Math.sqrt(pixelBudget / (w * h)),
      ctx.ultra && !street ? Infinity : Math.max(ctx.estate ? 1.2 : 1, devicePixelRatio),
      adapt ? Math.sqrt(budgets[tier] / (w * h)) : Infinity,
    )
    let width = Math.round(w * factor),
      height = Math.round(h * factor)
    if (
      adapt &&
      Math.abs(canvas.width - width) < width * 0.15 &&
      Math.abs(canvas.height - height) < height * 0.15
    ) {
      width = canvas.width
      height = canvas.height
    }
    if (canvas.width !== width || canvas.height !== height) {
      renderer.setSize(width, height, false)
    }
    const actual = context.drawingBufferWidth + '×' + context.drawingBufferHeight
    if (host.dataset.resolution !== actual) host.dataset.resolution = actual
    const quality = fixed ? 'fixed' : 'adaptive'
    if (host.dataset.quality !== quality) host.dataset.quality = quality
    // Keep the HDR overlay attached while streaming. Hiding and showing
    // it on every animation frame can force needless compositing changes.
    if (display?.streaming && ctx.estate && !capturing) {
      clearTimeout(settleTimer)
      ++epoch
    } else resetDisplay()
    if (ctx.estate) {
      const shown = detail.draw(scene, camera, width, height, adapt, capturing ? null : display)
      if (!active && !shown && display?.enabled && !capturing) showHdr()
    } else renderer.render(scene, camera)
  }
  function frame(now) {
    raf = 0
    if (dead || !scene || scene.userData.waiting) return
    const elapsed = now - last
    advance(now, Math.min(0.06, elapsed / 1000))
    last = now
    updateRoom()
    if (street) {
      const full = ctx.a.id === 'promenade'
      const limit = (full ? 3.09 : 1.68) - Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect)
      pose.yaw = clamp(pose.yaw, -limit, limit)
      pose.pitch = clamp(pose.pitch, full ? -0.45 : -0.084, full ? 0.45 : 0.084)
    } else pose.pitch = clamp(pose.pitch, -1.23, 1.2)
    camera.position.set(pose.x, 1.6, pose.z)
    // Shift the lens vertically in the horizontal viewing range. This
    // keeps columns straight at room stops, giving way gradually to
    // the usual free-look projection when looking up or down.
    const tilt = ctx.estate && !street ? pose.pitch * 0.86 * Math.exp(-Math.pow(pose.pitch / 0.43, 4)) : 0
    camera.rotation.set(pose.pitch - tilt, pose.yaw, 0, 'YXZ')
    const projection = camera.projectionMatrix
    const offset = Math.tan(tilt) * projection.elements[5]
    if (projection.elements[9] !== offset) {
      projection.elements[9] = offset
      camera.projectionMatrixInverse.copy(projection).invert()
    }
    if (relight && !area && !street && scene.userData.setLight) {
      relight = false
      scene.userData.setLight(hour, lamps)
      if (scene.userData.dirtyShadows) {
        renderer.shadowMap.needsUpdate = true
        scene.userData.dirtyShadows = false
      }
      host.dataset.hour = String(hour)
      host.dataset.lamps = lamps ? 'on' : 'off'
    }
    const target = overview ? 1 : 0
    const flying = lift !== target
    if (flying && !hold) {
      const step = Math.min(85, elapsed) / 1390
      lift = target ? Math.min(1, lift + step) : Math.max(0, lift - step)
    }
    if (section && (lift > 0 || flying)) {
      if (reveal && !hold) reveal = Math.max(0, reveal - Math.min(75, elapsed) / 930)
      section.compose(camera, pose, smooth(lift), tilt, lens, hour, smooth(reveal))
      stick.hidden = lift > 0
    }
    if (scene.userData.captureRooms && lift === 0) {
      scene.userData.captureRooms = false
      scene.userData.probes?.bake(renderer)
    }
    const state = reveal ? 'revealing' : lift !== target ? 'flight' : overview ? 'plan' : 'inside'
    if (host.dataset.view !== state) host.dataset.view = state
    const active = !!(!hold && (reveal || lift !== target || moving || drag || keys.size || drive))
    const full = !active || (ctx.estate && ctx.ultra)
    for (const obj of scene.children)
      if (obj.isReflector) {
        obj.visible =
          lift > 0
            ? false
            : obj.userData.marble
              ? full
              : obj.userData.glazing
                ? full && Math.abs(pose.x - obj.position.x) < 9
                : distance(pose, obj.position) < 2.85
      }
    if (scene.userData.moveDoors) {
      const opened = String(scene.userData.moveDoors(pose))
      if (host.dataset.openDoors !== opened) host.dataset.openDoors = opened
    } else if (host.dataset.openDoors) delete host.dataset.openDoors
    draw(active, elapsed)
    pin()
    const eye =
      lift > 0
        ? [camera.position.x, camera.position.z, camera.rotation.y, camera.rotation.x]
        : [pose.x, pose.z, pose.yaw, pose.pitch]
    host.dataset.camera = eye.map((n) => n.toFixed(3)).join(',')
    const status = reveal || moving || lift !== target ? 'yes' : 'no'
    if (host.dataset.moving !== status) host.dataset.moving = status
    if (ctx.frame) ctx.frame(pose, key)
    if (!hold && (reveal || lift !== target || moving || keys.size || drive)) refresh()
    else if (!moving && !drag && !drive && !street) ctx.rest?.(key)
  }
  function pause(value) {
    hold = value
    if (moving) moving.start = performance.now()
    refresh()
  }
  function takeControl() {
    ctx.interrupt?.()
    hold = false
    manual = true
    moving = null
    hint.hidden = true
  }
  function steer(e) {
    if (stick.hidden || padPointer !== e.pointerId) return
    const rect = (padRect ||= stick.getBoundingClientRect())
    const x = e.clientX - rect.x - rect.width * 0.5,
      z = e.clientY - rect.y - rect.height * 0.5
    const span = rect.width * 0.32,
      div = Math.max(span, Math.hypot(x, z))
    drive = { x: x / div, z: z / div }
    thumb.style.setProperty('transform', 'translate(' + drive.x * span + 'px,' + drive.z * span + 'px)')
    refresh()
  }
  function releaseStick(e) {
    if (e && e.pointerId !== padPointer) return
    padRect = padPointer = null
    drive = null
    thumb.style.transform = ''
    refresh()
  }
  on(stick, 'pointerdown', (e) => {
    if (padPointer != null) return
    e.preventDefault()
    padPointer = e.pointerId
    stick.setPointerCapture(e.pointerId)
    takeControl()
    steer(e)
  })
  on(stick, 'pointermove', steer)
  on(stick, 'lostpointercapture', releaseStick)
  on(stick, 'pointerup', releaseStick)
  on(stick, 'pointercancel', releaseStick)
  on(canvas, 'pointerdown', (e) => {
    if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return
    if (lift !== Number(overview)) return
    takeControl()
    if (overview) manual = false
    drag = { pointer: e.pointerId, x: e.clientX, y: e.clientY, yaw: pose.yaw, pitch: pose.pitch }
    canvas.setPointerCapture(e.pointerId)
    hint.hidden = true
  })
  on(canvas, 'pointermove', (e) => {
    if (drag?.pointer !== e.pointerId) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.rotated && Math.hypot(dx, dy) < 5) return
    if (overview) {
      section.swing(dx, dy)
      drag.x = e.clientX
      drag.y = e.clientY
      drag.rotated = true
      refresh()
      return
    }
    moving = null
    pose.yaw = drag.yaw + dx * 0.0043
    pose.pitch = drag.pitch + dy * 0.0037
    refresh()
  })
  on(canvas, 'pointercancel', (e) => {
    if (drag?.pointer !== e.pointerId) return
    drag = null
    refresh()
  })
  on(canvas, 'pointerup', (e) => {
    if (drag?.pointer !== e.pointerId) return
    const tap = !drag.rotated && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6
    drag = null
    if (tap && !street && padPointer == null) {
      const b = canvas.getBoundingClientRect()
      ray.setFromCamera(
        { x: ((e.clientX - b.left) / b.width) * 2 - 1, y: 1 - ((e.clientY - b.top) / b.height) * 2 },
        camera,
      )
      const v = ray.ray.intersectPlane(ground, new T.Vector3())
      if (overview) {
        const p = ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -0.55), new T.Vector3())
        const room =
          p &&
          ctx.u.rooms.find(({ rect: [x, z, w, h] }) => p.x >= x && p.x <= x + w && p.z >= z && p.z <= z + h)
        if (room) ctx.pick?.(room.id)
        // Include the unpartitioned circulation strip behind the sofa.
        else if (p && p.x >= 0 && p.x <= ctx.u.width && p.z >= 0 && p.z <= ctx.u.height) ctx.pick?.('living')
        refresh()
        return
      }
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
      e.target.closest('input,select,aside,#popover,#designStudio') ||
      ctx?.blocked?.() ||
      e.ctrlKey ||
      e.metaKey ||
      !['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)
    )
      return
    e.preventDefault()
    if (overview || lift > 0) {
      if (overview)
        section.swing(
          key === 'arrowleft' ? -12 : key === 'arrowright' ? 12 : 0,
          key === 'arrowup' ? 12 : key === 'arrowdown' ? -12 : 0,
        )
      refresh()
      return
    }
    takeControl()
    keys.add(key)
    hint.hidden = true
    moving = null
    refresh()
  })
  on(window, 'keyup', (e) => {
    keys.delete(e.key.toLowerCase())
    refresh()
  })
  on(window, 'blur', () => {
    keys.clear()
    drag = null
    releaseStick()
  })
  async function snapshot(hdr = false) {
    if (!scene || street || maxSide < 3840) throw Error('4K is unavailable on this device')
    const source = scene
    await Promise.all([source.userData.propsReady, ...(source.userData.mapsPending || [])])
    if (dead || scene !== source) throw Error('View changed before capture')
    if (capturing) throw Error('An image is already being saved')
    const portrait = camera.aspect < 1
    const width = portrait ? 2160 : 3840,
      height = portrait ? 3840 : 2160
    const shot = camera.clone()
    shot.aspect = width / height
    shot.updateProjectionMatrix()
    shot.projectionMatrix.elements[9] = camera.projectionMatrix.elements[9]
    shot.projectionMatrixInverse.copy(shot.projectionMatrix).invert()
    if (hdr) {
      if (!ctx.estate || !hdrCapable) throw Error('HDR export unavailable')
      capturing = true
      resetDisplay()
      try {
        if (producing) await producing
        if (dead || source !== scene) throw Error('View changed before capture')
        detail.draw(source, shot, width, height)
        return await hdrFile(await detail.pixels())
      } finally {
        capturing = false
        if (!dead) refresh()
      }
    }
    return new Promise((resolve, reject) => {
      try {
        renderer.setSize(width, height, false)
        if (ctx.estate) detail.draw(scene, shot, width, height)
        else renderer.render(scene, shot)
        if (context.drawingBufferWidth !== width || context.drawingBufferHeight !== height)
          throw Error('4K is unavailable on this device')
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(Error('Cannot save this frame'))),
          'image/jpeg',
          0.97,
        )
      } finally {
        refresh()
      }
    })
  }
  function destroy() {
    dead = true
    clearTimeout(recapture)
    delete host.dataset.decor
    resetDisplay()
    display?.destroy()
    for (const name of ['furniture', 'quality', 'hdr', 'openDoors', 'view', 'hour', 'lamps'])
      delete host.dataset[name]
    controller.abort()
    cancelAnimationFrame(raf)
    release(scene)
    detail.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    hint.remove()
    stick.remove()
    marks.forEach((m) => m.btn.remove())
  }
  return {
    visit,
    decorate,
    lighting,
    destroy,
    resize,
    pause,
    snapshot,
    hdrCapable,
    get movingHdr() {
      return !!display?.streaming
    },
    appearance: () => scene?.userData.appearance,
  }
}
