import { byId, validate } from './data.mjs'
import { icon } from './icons.js'
import { targets, elevation, roomPlan, floorPlan, mapScene, cap, hotspot } from './scenes.js'
const $ = (s) => document.querySelector(s)
const app = $('#app'),
  scene = $('#scene'),
  content = $('#content'),
  stage = $('#stage'),
  tools = $('#tools'),
  pop = $('#popover')
const btn = (act, html, cls = '', title = '') =>
  `<button data-do="${act}" class="${cls}" ${title ? `title="${title}" aria-label="${title}"` : ''}>${html}</button>`
const circle = (a, i, t) => btn(a, icon(i), 'round glass', t)
const params = new URLSearchParams(location.search)
const property = params.get('property') || 'aravalli'
const small =
  navigator.connection?.saveData ||
  /2g|3g/.test(navigator.connection?.effectiveType || '') ||
  innerWidth < 640
const get = async (url) => {
  const r = await fetch(url)
  if (!r.ok) throw Error('Unavailable: ' + url)
  return r.json()
}
let p,
  media,
  s,
  f,
  u,
  r,
  a,
  zoom = 1,
  flight,
  modelKey = '',
  audio,
  muted = true
let reduced =
  (localStorage.getItem('bs-motion') ?? String(matchMedia('(prefers-reduced-motion: reduce)').matches)) ===
  'true'
let playing = false
const src = (id) => (small && media[id]?.small?.file) || media[id]?.file
const label = (id) => media[id]?.kind || 'Media unavailable'
const sections = ['building', 'flats', 'amenities', 'neighborhood']
const modes = [...sections, 'floor', 'unit', 'view']
const fields = ['mode', 'side', 'floor', 'flat', 'room', 'spot', 'beds', 'level', 'orient', 'from', 'detail']
const all = () => p.floors.flatMap((f) => f.units)
const pad = (n) => String(n).padStart(2, '0')
const phone = () => matchMedia('(max-width: 760px)').matches
const inside = () => ['unit', 'view'].includes(s.mode)
const spots = () => (s.mode === 'neighborhood' ? p.landmarks : p.amenities)
function normalize(raw) {
  s = Object.fromEntries(fields.map((k) => [k, raw[k] || '']))
  if (!modes.includes(s.mode)) s.mode = 'building'
  if (!['floor', 'unit', 'view'].includes(s.mode) || s.detail !== '1') s.detail = ''
  if (!byId(p.sides, s.side)) s.side = 'west'
  if (!byId(p.sides, s.orient)) s.orient = ''
  if (!byId(p.floors, s.level)) s.level = ''
  if (!all().some((x) => String(x.beds) === s.beds)) s.beds = ''
  u = all().find((x) => x.id === s.flat)
  f =
    (inside() && u ? p.floors.find((q) => q.units.includes(u)) : byId(p.floors, s.floor)) ||
    p.floors[Math.floor(p.floors.length / 2)]
  s.floor = f.id
  if (!u || !f.units.includes(u) || (s.mode === 'floor' && !u.sides.includes(s.side)))
    u = f.units.find((x) => x.sides.includes(s.side)) || f.units[0]
  s.flat = u.id
  if (inside() && !u.sides.includes(s.side)) s.side = u.sides[0]
  r = byId(u.rooms, s.room) || u.rooms[0]
  s.room = r.id
  if (s.mode === 'view' && !r.view) s.mode = 'unit'
  a = byId(spots(), s.spot) || spots()[0]
  s.spot = ['amenities', 'neighborhood'].includes(s.mode) ? a?.id : ''
  if (!['flats', 'floor', 'building'].includes(s.from)) s.from = 'floor'
}
function url() {
  const hash = new URLSearchParams()
  for (const k of fields) if (s[k]) hash.set(k, s[k])
  return '#' + hash
}
function go(change, replace = false) {
  finish()
  if (change.floor && change.floor !== s.floor) change.detail = ''
  normalize({ ...s, ...change })
  if (location.hash !== url()) history[replace ? 'replaceState' : 'pushState'](null, '', url())
  render()
}
function load() {
  finish()
  normalize(Object.fromEntries(new URLSearchParams(location.hash.slice(1))))
  render()
}
function controls() {
  $('.actions').innerHTML =
    circle('sound', muted ? 'mute' : 'sound', muted ? 'Play ambience' : 'Mute ambience') +
    circle('fullscreen', 'full', document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen') +
    circle('settings', 'settings', 'Tour settings')
}
function finish() {
  clearTimeout(flight)
  const video = scene.querySelector('video')
  if (video) {
    video.pause()
    video.remove()
  }
  playing = false
  app.classList.remove('flying')
  if ($('#intro')) $('#intro').innerHTML = icon('replay') + 'Replay intro'
}
function play() {
  if (reduced) return
  finish()
  zoom = 1
  position()
  playing = true
  const clip = media[p.cameras.aerial.media]?.clip
  if (clip && !small) {
    const v = document.createElement('video')
    v.muted = true
    v.playsInline = true
    v.src = clip.file
    v.setAttribute('aria-hidden', 'true')
    v.onplaying = () => v.classList.add('ready')
    v.onerror = () => v.remove()
    $('.photo').insertBefore(v, $('.targets'))
    v.play().catch(() => v.remove())
  }
  void app.offsetWidth
  app.classList.add('flying')
  $('#intro').innerHTML = icon('skip') + 'Skip intro'
  flight = setTimeout(finish, 10500)
}
function hero() {
  const unit = sample()
  const room = byId(unit.rooms, 'living') || unit.rooms.find((q) => q.media)
  const opening =
    unit.rooms.find((q) => q.view?.opening === 'balcony' && q.view.media) ||
    unit.rooms.find((q) => q.view?.media)
  const tiles = [
    [p.cameras.aerial.media, 'Exterior', 'home'],
    [room?.media, 'Interiors', 'sample:' + room?.id],
    [opening?.view?.media, 'Views', 'sample:' + opening?.id + ':view'],
  ].filter(([id]) => src(id))
  return `<section class="intro">
 <div class="kicker">${icon('pin', 17)}${p.city}</div>
 <h1>${p.name}</h1>
 <div class="stats"><span>${icon('layers')}${p.floors.length} Floors</span><em></em><span>${icon('flats', 17)}${all().length} Flats</span><em></em><span>${icon('bed', 21)}${Math.min(...all().map((q) => q.beds))}–${Math.max(...all().map((q) => q.beds))} Bedrooms</span></div>
 <div class="ctas">${btn('explore', 'Explore floors' + icon('arrow', 21), 'primary')}<button id="intro" data-do="intro" ${reduced ? 'hidden' : ''}>${icon('replay')}Replay intro</button></div>
 </section>
 <div class="gallery">${tiles.map(([id, name, action], i) => btn(action, `<img alt="" src="${src(id)}"><span>${name}</span>`, i ? '' : 'current', i ? 'Preview flat ' + sample().id + ' · ' + name : 'Exterior overview')).join('')}</div>`
}
function sample() {
  return f.units.find((q) => q.sides.includes('west')) || f.units[0]
}
function compass() {
  const angle = { west: -90, south: 0, east: 90, north: 180 }[s.side]
  return `<button class="compass" data-do="compass" aria-label="Choose façade" title="Choose façade">
 <svg width="66" height="66" viewBox="0 0 70 70"><g transform="rotate(${s.mode === 'building' ? -38 : angle} 35 35)"><circle cx="35" cy="35" r="29" stroke="currentColor" stroke-dasharray="1 4.06" stroke-width="3" fill="none"/><path d="M35 15 42 39 35 35 28 39Z" fill="#fff"/><path d="M35 55 42 39 35 35 28 39Z" fill="#fff" opacity=".48"/></g></svg><strong style="transform:rotate(${s.mode === 'building' ? -38 : angle}deg) translateY(-27px) rotate(${s.mode === 'building' ? 38 : -angle}deg)">N</strong></button>`
}
const sideButtons = () =>
  `<div class="sides">${['north', 'east', 'south', 'west'].map((k) => btn('side:' + k, cap(k), k === s.side ? 'active' : '', cap(k) + ' · ' + byId(p.sides, k).outlook)).join('')}</div>`
const unitLine = (q) =>
  btn(
    'unit:' + q.id,
    `<span><b>Flat ${q.id}</b><small>${q.sides.map(cap).join(' · ')}</small></span><span>${q.beds} bed · ${q.area ?? '–'} m²</span>${icon('next', 16)}`,
    'row',
  )
const panel = (heading, body, back = 'home', sub = '') =>
  `<aside><div class="title"><div>${sub ? `<div class="eyebrow">${sub}</div>` : ''}<h2>${heading}</h2></div>${btn(back, icon('close'), 'close', 'Close panel')}</div>${body}</aside>`
function floorPanel() {
  const side = byId(p.sides, s.side),
    units = f.units.filter((q) => q.sides.includes(s.side))
  return panel(
    'Floor ' + pad(f.level),
    sideButtons() +
      btn(
        'inspect',
        icon(s.detail ? 'back' : 'full', 16) +
          (s.detail ? 'Show all floors' : 'Zoom into floor ' + pad(f.level)),
        'inspect',
      ) +
      `<div class="planLabel">Floor plan <span>↑ N</span></div>${floorPlan(f, s.side)}
 <div class="outlook">${side.media ? `<img src="${src(side.media)}" alt="">` : ''}<span>${cap(side.id)} · ${side.outlook || 'Unavailable'}</span></div>
 <div class="planLabel">${units.length} matching flats</div>${units.map(unitLine).join('')}
 ${btn('list', 'View all flats' + icon('arrow', 17), 'link')}`,
    'home',
    cap(s.side) + ' façade',
  )
}
function select(key, name, opts) {
  return `<select aria-label="${name}" data-key="${key}"><option value="">${name}</option>${opts.map(([id, label]) => `<option value="${id}" ${id === s[key] ? 'selected' : ''}>${label}</option>`).join('')}</select>`
}
function flats() {
  const result = p.floors
    .filter((q) => !s.level || s.level === q.id)
    .flatMap((q) => q.units)
    .filter((q) => (!s.beds || q.beds == s.beds) && (!s.orient || q.sides.includes(s.orient)))
  return panel(
    'Flats',
    `<div class="filters">${select(
      'level',
      'All floors',
      p.floors.map((q) => [q.id, 'Floor ' + q.level]),
    )}${select(
      'orient',
      'All sides',
      p.sides.map((q) => [q.id, cap(q.id)]),
    )}${select(
      'beds',
      'All beds',
      [...new Set(all().map((q) => q.beds))].sort().map((n) => [String(n), n + ' bed']),
    )}</div>
 <div class="planLabel">${result.length} of ${all().length} flats ${btn('list', 'Reset')}</div><div class="results">${result.map(unitLine).join('') || 'No flats match these filters.'}</div>`,
  )
}
function detail() {
  const i = u.rooms.indexOf(r),
    v = s.mode === 'view',
    view = r.view
  return panel(
    'Flat ' + u.id,
    `<div class="spec">${u.beds} bed · ${u.area ?? '–'} m² · ${u.sides.map(cap).join(' / ')}</div>
 <div class="planLabel">Select a room <span>↑ N</span></div>
 ${roomPlan(u, r)}
 <div class="paging">${btn('move:-1', icon('back'), 'close', 'Previous room')}<h3>${r.name}</h3>${btn('move:1', icon('next'), 'close', 'Next room')}</div>
 ${v ? `<p>${cap(view.direction)} · ${byId(p.sides, view.direction).outlook || 'Outlook unavailable'} · ${view.eyeHeight == null ? '–' : Number(view.eyeHeight.toFixed(2))} m eye level above grade.</p>${p.demo ? '<p>Illustrative outlook shared across floors. Sightlines and obstructions are unverified.</p>' : ''}` : `<b class="dims">${r.rect[2]} × ${r.rect[3]} m · ${f.ceiling ?? '–'} m ceiling</b><p>${r.info || 'Details unavailable'}</p>`}
 ${v ? btn('return', icon('back') + 'Back to ' + r.name, 'dark') : view?.media ? btn('view', icon('eye') + 'View from this ' + view.opening, 'dark') : '<small>No documented view</small>'}
 <details><summary>Area & access</summary><p>${p.areaDefinition || 'Area definition unavailable'}. ${p.access || 'Access details unavailable'}</p></details>
 ${btn('back', icon('back', 16) + 'Back to ' + (s.from === 'flats' ? 'flats' : 'floor ' + f.level), 'link')}`,
    'back',
    'Floor ' + pad(f.level) + ' · Room ' + (i + 1) + ' / ' + u.rooms.length,
  )
}
function places() {
  const map = s.mode === 'neighborhood'
  if (!a) return panel(cap(s.mode), '<p>No details available.</p>')
  return panel(
    cap(s.mode),
    `<div class="place">${!map && a.media ? `<img src="${src(a.media)}" alt="${a.name}">` : ''}<h3>${a.name}</h3>
 <b class="dims">${map ? `${a.kind} · ${Math.round(Math.hypot(a.x, a.y))} m` : a.level}</b>
 <p>${a.info}</p>${map ? '<small>Straight line from the building on the site plan.</small>' : `<p>${a.access || 'Access unavailable'}</p>`}</div>
 ${spots()
   .map((q, i) =>
     btn(
       'spot:' + q.id,
       `<b>${i + 1}</b>${q.name}${icon('next', 15)}`,
       'placeRow ' + (q === a ? 'active' : ''),
     ),
   )
   .join('')}`,
  )
}
function position() {
  const w = stage.clientWidth,
    h = stage.clientHeight,
    mobile = phone()
  if (s.mode === 'neighborhood' || inside()) return
  if (s.mode === 'floor') {
    const model = $('.model')
    if (!model) return
    const focus = !!s.detail
    const current = p.floors.length - 1 - p.floors.indexOf(f)
    const room = mobile ? w - 56 : Math.max(w * 0.6, w - 214)
    const normal = Math.min(room * 0.64, (h * 0.84 * 8) / p.floors.length) * zoom
    const width = focus ? (mobile ? w - 14 : w - 38) : Math.min(room * 1.02, normal * 1.62)
    const activeHeight = focus ? Math.min(h * 0.51, width * 0.34) : Math.max(mobile ? 46 : 68, width / 7.8)
    const row = normal / 8
    const separation = (activeHeight - row) / 2 + (focus ? 32 : mobile ? 5 : 10)
    const start = mobile ? h * 0.47 : h * 0.53
    model.style.left = focus ? '50%' : mobile ? '55%' : '49%'
    model.style.top = start + 'px'
    model.style.setProperty('--active-height', activeHeight + 'px')
    model.style.setProperty('--active-width', width + 'px')
    model.querySelectorAll('.slab').forEach((el, i) => {
      const d = i - current
      const y = d * row + Math.sign(d) * separation
      el.style.width = (d ? normal : width) + 'px'
      el.style.height = (d ? row + 0.5 : activeHeight) + 'px'
      el.style.transform = `translate(-50%,calc(-50% + ${y}px))`
      el.style.zIndex = d ? 1 : 3
      el.tabIndex = d && focus ? -1 : 0
    })
    return
  }
  const isHome = ['building', 'flats'].includes(s.mode)
  const scale =
    (isHome ? Math.max(w / 1672, h / 941) * (mobile ? 1.05 : 1.085) : Math.min(w / 880, h / 955)) * zoom
  const x = isHome
    ? Math.max(w - 1672 * scale, Math.min(0, w * (mobile ? 0.56 : 0.66) - 1100 * scale))
    : Math.max(w - 1672 * scale, w * 0.5 - 1230 * scale)
  const y = isHome
    ? Math.min(0, Math.max(h - 941 * scale, h * (mobile ? 0.38 : 0.5) - 470 * scale))
    : h * 0.53 - 455 * scale
  scene.style.transform = `translate(${x}px,${y}px) scale(${scale})`
}
function render() {
  const focus = document.activeElement?.dataset?.do,
    key = document.activeElement?.dataset?.key
  const mode = s.mode,
    home = mode === 'building',
    floor = mode === 'floor',
    map = mode === 'neighborhood'
  const nextKey = mode + (floor ? s.side : inside() ? u.id + '/' + r.id : map ? a?.id : '')
  const changed = nextKey !== modelKey
  if (changed) {
    zoom = 1
    modelKey = nextKey
  }
  pop.hidden = true
  app.dataset.mode = mode
  app.classList.toggle('inspecting', floor && !!s.detail)
  app.classList.toggle('reduced', reduced)
  const tab = inside() ? 'flats' : floor ? 'building' : mode
  $('nav').innerHTML = sections
    .map((k) => btn('nav:' + k, icon(k, 17) + cap(k), k === tab ? 'active' : ''))
    .join('')
  controls()
  const cam = home || mode === 'flats' ? p.cameras.aerial : p.cameras.close
  const id = inside() ? (mode === 'view' ? r.view.media : r.media) : cam.media
  const source = src(id)
  const heroAsset = media[p.cameras.aerial.media]
  app.style.setProperty(
    '--backdrop',
    heroAsset
      ? 'url("' + new URL(heroAsset.small?.file || heroAsset.file, document.baseURI).href + '")'
      : 'none',
  )
  if (home && !small && src(p.cameras.close.media)) {
    const preload = new Image()
    preload.fetchPriority = 'low'
    preload.src = src(p.cameras.close.media)
  }
  if (changed) {
    scene.style.transition = 'none'
    scene.style.transform = ''
    scene.innerHTML = ''
    if (floor) {
      const face = byId(p.sides, s.side)
      scene.append(elevation(p, s.side, source, src(face.elevation), media[face.elevation]?.bounds))
    } else if (map) scene.innerHTML = a ? mapScene(p, a, src(p.mapMedia)) : ''
    else {
      scene.innerHTML = `<div class="photo">${source ? `<img class="mainPhoto" fetchpriority="high" alt="${inside() ? r.name : p.name}" src="${source}">` : '<div class="missing">Media unavailable</div>'}${home ? targets(p, cam) : ''}${
        mode === 'amenities'
          ? spots()
              .map((q, i) => hotspot(q, q === a, q.x / 16.72, q.y / 9.41, i))
              .join('')
          : ''
      }</div>`
      if (home && media[id]?.small && media[id].small.file !== source)
        $('.photo').style.backgroundImage = `url("${media[id].small.file}")`
    }
  }
  if (mode === 'amenities')
    scene
      .querySelectorAll('.hot')
      .forEach((el) => el.classList.toggle('chosen', el.dataset.do === 'spot:' + a?.id))
  if (floor) {
    const model = scene.querySelector('.model')
    model.querySelectorAll('.slab').forEach((el, i) => {
      const level = p.floors.at(-1 - i)
      const active = f === level
      el.classList.toggle('chosen', active)
      el.setAttribute('aria-expanded', String(active && !!s.detail))
      el.setAttribute(
        'aria-label',
        active
          ? s.detail
            ? 'Show all floors'
            : 'Zoom into floor ' + level.level
          : 'Select floor ' + level.level,
      )
      el.title = el.getAttribute('aria-label')
    })
    const visible = f.units.filter((q) => q.sides.includes(s.side))
    if (['north', 'east'].includes(s.side)) visible.reverse()
    model.querySelector('.doors').innerHTML = s.detail
      ? visible.map((q) => btn('unit:' + q.id, 'Flat ' + q.id + icon('next', 15), 'door')).join('')
      : ''
    model.querySelector('.floor-action').innerHTML = btn(
      'inspect',
      s.detail
        ? icon('back', 16) + 'All floors'
        : icon('full', 15) + 'Floor ' + pad(f.level) + ' · Tap to zoom',
      'glass',
    )
  }
  content.innerHTML = home
    ? hero()
    : floor
      ? floorPanel()
      : inside()
        ? detail()
        : mode === 'flats'
          ? flats()
          : places()
  const rail = floor
    ? `<div class="rail glass">${btn('step:1', icon('up'), '', 'Higher floor')}${p.floors
        .slice()
        .reverse()
        .map((q) => btn('floor:' + q.id, pad(q.level), q === f ? 'on' : '', 'Floor ' + q.level))
        .join('')}${btn('step:-1', icon('down'), '', 'Lower floor')}</div>`
    : ''
  tools.innerHTML =
    rail +
    (home || floor
      ? `<div class="zoom">${compass()}<div class="glass">${btn('zoom:1', icon('plus'), '', 'Zoom in')}${btn('zoom:-1', icon('minus'), '', 'Zoom out')}</div>${zoom !== 1 ? circle('zoom:0', 'reset', 'Reset zoom') : ''}</div>`
      : '')
  $('#caption').innerHTML = btn(
    'settings',
    icon('info', 14) +
      (p.demo ? 'Fictional demo <i></i> ' : '') +
      (map ? 'Illustrative map' : floor ? 'Model elevation' : label(id)),
    'credit',
  )
  position()
  if (changed) {
    void scene.offsetWidth
    scene.style.transition = ''
  }
  const pane = $('aside')
  if (pane) {
    pane.scrollTop = 0
    if (mode === 'flats' && s.from === 'flats' && document.activeElement?.tagName !== 'SELECT' && !key) {
      pane.querySelector('[data-do="unit:' + u.id + '"]')?.scrollIntoView({ block: 'nearest' })
    }
  }
  const prev = key
    ? $('[data-key="' + key + '"]')
    : [...document.querySelectorAll('[data-do]')].find(
        (e) => e.dataset.do === focus && e.getBoundingClientRect().width,
      )
  if (prev) {
    prev.focus({ preventScroll: true })
    if (pane?.contains(prev)) prev.scrollIntoView({ block: 'nearest' })
  } else if (pane) {
    pane.tabIndex = -1
    pane.focus({ preventScroll: true })
  }
  $('#status').textContent = inside()
    ? `Flat ${u.id}, ${r.name} ${mode}`
    : floor
      ? `${s.side} floor ${f.level}`
      : mode
  document.title =
    p.name +
    ' · ' +
    (inside() ? 'Flat ' + u.id + ' · ' + r.name : floor ? 'Floor ' + f.level : cap(mode)) +
    ' | BuildSight'
}

function step(d) {
  const i = p.floors.indexOf(f)
  const next = p.floors[i + d]
  if (s.mode === 'building') {
    go({ mode: 'floor', floor: f.id, detail: '' })
    return
  }
  if (next) go({ floor: next.id })
  else go({ mode: 'building' })
}
function sound() {
  if (!audio) {
    audio = new AudioContext()
    const len = audio.sampleRate * 6,
      buf = audio.createBuffer(1, len, audio.sampleRate)
    const samples = buf.getChannelData(0)
    let v = 0
    for (let i = 0; i < len; i++) {
      v = (v + (Math.random() - 0.5) * 0.05) * 0.984
      samples[i] = v * (0.34 - 0.18 * Math.cos((i * 2 * Math.PI) / len))
    }
    const sea = audio.createBufferSource()
    sea.buffer = buf
    sea.loop = true
    sea.connect(audio.destination)
    sea.start()
    for (const [i, hz] of [146.83, 220, 293.66, 369.99].entries()) {
      const wave = audio.createOscillator(),
        gain = audio.createGain(),
        slow = audio.createOscillator(),
        amount = audio.createGain()
      slow.frequency.value = 0.032 + i * 0.013
      amount.gain.value = 0.007
      gain.gain.value = 0.008
      slow.connect(amount).connect(gain.gain)
      slow.start()
      wave.frequency.value = hz
      wave.connect(gain).connect(audio.destination)
      wave.start()
    }
  }
  muted = !muted
  muted ? audio.suspend() : audio.resume()
  controls()
}
function settings(which) {
  if (!pop.hidden && pop.dataset.which === which) {
    pop.hidden = true
    return
  }
  pop.dataset.which = which
  pop.innerHTML =
    `<div class="title"><h3>${which === 'settings' ? 'Tour settings' : 'Choose façade'}</h3>${btn('dismiss', icon('close'), 'close', 'Dismiss')}</div>` +
    (which === 'settings'
      ? `<label><input type="checkbox" id="motion" ${reduced ? 'checked' : ''}> Reduce motion</label>
 ${btn('share', icon('share', 16) + 'Copy view link', 'link')}
 <p>${p.demo ? 'Fictional property. Images and views are AI illustrations. Opposite façades share textures.' : 'Check media labels for provenance.'}</p>
 <small>Use ↑ ↓ for floors, ← → for façades or rooms, and Esc to go back.</small>`
      : sideButtons())
  pop.hidden = false
  pop.querySelector('button').focus()
}
function back() {
  if (!pop.hidden) {
    pop.hidden = true
    return
  }
  if (s.mode === 'view') go({ mode: 'unit' })
  else if (inside()) go({ mode: s.from === 'flats' ? 'flats' : 'floor' })
  else if (s.detail) go({ detail: '' })
  else go({ mode: 'building' })
}
function choose(act) {
  const [op, b, c] = act.split(':')
  if (!['settings', 'compass', 'share', 'back'].includes(op)) pop.hidden = true
  switch (op) {
    case 'home':
      zoom = 1
      go({ mode: 'building' })
      break
    case 'nav':
      go({ mode: b, spot: '', level: '', orient: '', beds: '' })
      break
    case 'list':
      go({ mode: 'flats', level: '', orient: '', beds: '' })
      break
    case 'explore':
      go({ mode: 'floor' })
      break
    case 'hit':
      go({ mode: 'floor', side: b, floor: c })
      break
    case 'side':
      go({ mode: 'floor', side: b })
      break
    case 'inspect':
      go({ detail: s.detail ? '' : '1' })
      break
    case 'floor':
      go(b === f.id ? { detail: s.detail ? '' : '1' } : { floor: b })
      break
    case 'step':
      step(+b)
      break
    case 'unit':
      go({
        mode: 'unit',
        flat: b,
        room: 'entry',
        from: s.mode,
        side: (s.mode === 'flats' && s.orient) || s.side,
      })
      break
    case 'sample':
      go({ mode: c === 'view' ? 'view' : 'unit', flat: sample().id, room: b, from: 'building', side: 'west' })
      break
    case 'room':
      go({ mode: 'unit', room: b })
      break
    case 'move':
      go({ mode: 'unit', room: u.rooms.at((u.rooms.indexOf(r) + Number(b)) % u.rooms.length).id })
      break
    case 'view':
      go({ mode: 'view' })
      break
    case 'return':
      go({ mode: 'unit' })
      break
    case 'back':
      go({ mode: s.from === 'flats' ? 'flats' : 'floor' })
      break
    case 'spot':
      go({ spot: b })
      break
    case 'intro':
      playing ? finish() : play()
      break
    case 'zoom':
      if (s.mode === 'floor') {
        if (+b > 0) go({ detail: '1' })
        else {
          zoom = +b === 0 ? 1 : Math.max(0.75, zoom - 0.125)
          render()
        }
        break
      }
      finish()
      zoom = +b ? Math.max(1, Math.min(2, zoom + 0.25 * b)) : 1
      render()
      break
    case 'settings':
    case 'compass':
      settings(op)
      break
    case 'share':
      try {
        navigator.clipboard
          .writeText(location.href)
          .then(() => {
            $('[data-do=share]').textContent = 'View link copied'
          })
          .catch(() => prompt('View link', location.href))
      } catch {
        prompt('View link', location.href)
      }
      break
    case 'sound':
      sound()
      break
    case 'fullscreen':
      if (document.fullscreenElement) document.exitFullscreen()
      else app.requestFullscreen?.()
      break
  }
}
function flip(d) {
  if (inside()) choose('move:' + d)
  else if (s.mode === 'floor' || s.mode === 'building') {
    const dirs = ['north', 'east', 'south', 'west']
    choose('side:' + dirs[(dirs.indexOf(s.side) + d + 4) % 4])
  }
}
function events() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-do]')
    if (el) choose(el.dataset.do)
    else if (!pop.contains(e.target)) pop.hidden = true
  })
  document.addEventListener('change', (e) => {
    if (e.target.dataset.key) go({ [e.target.dataset.key]: e.target.value })
    if (e.target.id === 'motion') {
      reduced = e.target.checked
      localStorage.setItem('bs-motion', reduced)
      finish()
      render()
    }
  })
  document.addEventListener('fullscreenchange', controls)
  addEventListener('resize', position)
  addEventListener('popstate', load)
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT') return
    if (e.key === 'Escape') {
      back()
      return
    }
    if (!pop.hidden) return
    if (e.target.tagName === 'polygon' && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      choose(e.target.dataset.do)
      return
    }
    if (e.key === 'Enter' && s.mode === 'floor' && !e.target.closest('button,select,summary')) {
      e.preventDefault()
      choose('inspect')
      return
    }
    if (['ArrowUp', 'ArrowDown'].includes(e.key) && ['building', 'floor'].includes(s.mode)) {
      e.preventDefault()
      step(e.key === 'ArrowUp' ? 1 : -1)
    }
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) flip(e.key === 'ArrowRight' ? 1 : -1)
  })
  let last = 0,
    dir = 0,
    sum = 0,
    locked = false
  app.addEventListener(
    'wheel',
    (e) => {
      if (
        !['floor', 'building'].includes(s.mode) ||
        e.target.closest('aside,#popover') ||
        e.ctrlKey ||
        !e.deltaY
      )
        return
      e.preventDefault()
      const now = performance.now(),
        next = -Math.sign(e.deltaY)
      if (
        now - last > 155 ||
        dir !== next ||
        e.deltaMode === 1 ||
        (Math.abs(e.deltaY) === 100 && now - last > 80)
      ) {
        sum = 0
        locked = false
      }
      dir = next
      last = now
      sum += Math.abs(e.deltaY) * (e.deltaMode ? 24 : 1)
      if (!locked && sum >= 32) {
        locked = true
        step(dir)
      }
    },
    { passive: false },
  )
  let start
  stage.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) {
        start = null
        return
      }
      const t = e.touches[0]
      start = [t.clientX, t.clientY]
    },
    { passive: true },
  )
  stage.addEventListener(
    'touchend',
    (e) => {
      if (!start) return
      let dx = e.changedTouches[0].clientX - start[0],
        dy = e.changedTouches[0].clientY - start[1]
      start = null
      const action = e.target.closest('[data-do]')
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) {
        if (e.cancelable) e.preventDefault()
        flip(-Math.sign(dx))
      } else if (Math.abs(dy) > 32 && ['building', 'floor'].includes(s.mode)) {
        if (e.cancelable) e.preventDefault()
        step(-Math.sign(dy))
      } else if (s.mode === 'floor' && action && Math.hypot(dx, dy) < 16 && e.cancelable) {
        e.preventDefault()
        choose(action.dataset.do)
      }
    },
    { passive: false },
  )
  document.addEventListener(
    'error',
    (e) => {
      if (e.target.matches?.('img')) {
        const im = e.target
        if (im.classList.contains('mainPhoto')) {
          if (im.parentElement.style.backgroundImage) im.hidden = true
          else im.outerHTML = '<div class="missing">Media unavailable</div>'
        } else im.style.visibility = 'hidden'
      }
    },
    true,
  )
}
try {
  if (!/^[a-z0-9-]+$/i.test(property)) throw Error('Invalid property')
  const [data, assets] = await Promise.all([get('data/' + property + '.json'), get('media/index.json')])
  media = assets
  p = validate(data, assets)
  if (p.id !== property) throw Error('Property file ID does not match the requested building')
  events()
  load()
  if (!location.hash && s.mode === 'building') play()
} catch (err) {
  console.error(err)
  content.textContent = 'Could not open this tour. ' + err.message
  content.className = 'missing'
}
