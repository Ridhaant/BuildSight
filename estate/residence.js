import { designStudio, brush, timeLabel } from './design.js?v=design1'
import { blueprint } from './blueprint.js?v=design1'
import { tapButtons } from './tap.js?v=motion2'
import { interior } from './interiors.js?v=motion1'
import { icon } from '../tour/icons.js'
import { makeHome, examples, facilities, planSVG } from './layout.js?v=hdr2'
import { createStillTour } from '../tour/fallback.js'
const root = document.getElementById('residence'),
  host = document.getElementById('walkScene')
const tools = document.getElementById('walkTools')
const heading = document.getElementById('walkHeading'),
  bar = document.getElementById('walkBar')
const drawer = document.getElementById('walkDrawer'),
  notice = document.getElementById('walkNotice')
const btn = (cmd, html, label = '', cls = '') =>
  `<button type="button" data-walk="${cmd}" class="${cls}" ${label ? 'aria-label="' + label + '" title="' + label + '"' : ''}>${html}</button>`
const small = (cmd, key, label) => btn(cmd, icon(key, 18), label, 'wRound')
let resources
export function warmup() {
  if (!resources) {
    resources = Promise.all([
      import('../tour/engine.js?v=design1').then((module) => {
        module.preloadProps?.()?.catch(() => {})
        return module
      }),
      fetch('media/index.json').then((r) => {
        if (!r.ok) throw Error()
        return r.json()
      }),
    ])
    resources.catch(() => {
      resources = null
    })
  }
  return resources
}
export function residence({ leave, change, share, choose }) {
  let suspended = false
  let engine,
    media,
    t,
    level,
    u,
    room,
    area = false,
    view = false,
    reduced = false,
    auto = false,
    ready = false,
    fallback = false
  let timer,
    toastTimer,
    generation = 0,
    menu = '',
    didRest = false,
    remaining = 0
  let overview = false,
    hour = 14,
    lamps = true,
    showingLight = false
  let exporting = false
  const requested = new URLSearchParams(location.search).get('uhd')
  let ultra =
    requested === '1' ||
    (requested !== '0' &&
      (localStorage.getItem('world-uhd') === 'true' ||
        (!localStorage.getItem('world-uhd') &&
          (navigator.deviceMemory || (matchMedia('(pointer: coarse)').matches ? 4 : 6)) >= 6 &&
          Math.max(screen.width, screen.height) * devicePixelRatio >= 2450)))
  const list = () => (area ? facilities : u.rooms)
  const active = () => !root.hidden
  const designer = designStudio(
    root,
    (values) => engine?.decorate?.(values),
    change,
    () => [hour, lamps],
    adjust,
  )
  const linked = () => ({
    ...designer.linked(),
    room: room.id,
    wing: u.plan.code,
    ...(view ? { outlook: '1' } : {}),
    ...(overview ? { plan: '1' } : {}),
    ...(hour !== 14 ? { hour: String(hour) } : {}),
    ...(!lamps ? { lights: '0' } : {}),
  })
  const message = (text) => {
    clearTimeout(toastTimer)
    notice.textContent = text
    toastTimer = setTimeout(() => {
      notice.textContent = ''
    }, 3200)
  }
  function stop() {
    clearTimeout(timer)
    timer = null
    if (auto) {
      auto = false
      paintBar()
    }
  }
  function guide() {
    if (!auto || !ready || !didRest || timer || menu) return
    timer = setTimeout(() => {
      timer = null
      if (!auto || menu) return
      const next = list()[(list().indexOf(room) + 1) % list().length]
      if (remaining-- <= 0) {
        stop()
        message('Tour complete · Walk freely or pick another room')
        return
      }
      navigate(next.id, true)
    }, 2350)
  }
  function updateHeading() {
    heading.innerHTML = `<div class="walkTrail">
    ${btn('exit', icon('back', 17) + '<span>' + t.name + '</span>', 'Back to ' + t.name, 'wPill')}
    ${btn('choose', 'Level ' + level + ' · ' + u.plan.code + '<small>' + u.beds + ' BHK</small><span class="switchLabel">Change flat</span>', 'Change flat, ' + t.name + ' level ' + level + ', ' + u.plan.code + ', ' + u.beds + ' BHK', 'switchFlat')}</div>
    <div class="walkActions">${fallback ? '' : btn('ultra', '4K', ultra ? 'Disable 4K rendering' : 'Enable 4K rendering', 'wRound qualityToggle ' + (ultra ? 'enabled' : ''))}${small('share', 'share', 'Share this room') + small('options', 'settings', 'Tour settings') + small('exit', 'close', 'Exit walkthrough')}</div>`
  }
  function clock() {
    return timeLabel(hour)
  }
  let timeTimer = 0
  function stopSun(write = true) {
    if (!timeTimer) return
    clearInterval(timeTimer)
    timeTimer = 0
    illumination()
    if (write && active()) change()
  }
  function startSun() {
    if (timeTimer) {
      stopSun()
      return
    }
    const advance = () => {
      const next = hour >= 22 ? 6 : hour + 0.25
      adjust(next, next < 7.5 || next >= 18.25, false)
      if (hour >= 22) stopSun()
    }
    timeTimer = setInterval(advance, 220)
    if (hour >= 21.75) adjust(6, true, false)
    else illumination()
  }
  function illumination() {
    if (!tools.childElementCount) return
    const time = tools.querySelector('output')
    time.textContent = clock()
    const play = tools.querySelector('[data-walk=cycle]')
    if (play) {
      play.innerHTML = icon(timeTimer ? 'pause' : 'play', 15)
      play.title = timeTimer ? 'Pause daylight preview' : 'Play daylight preview with automatic lights'
      play.setAttribute('aria-label', play.title)
    }
    const range = tools.querySelector('input')
    range.value = hour
    range.setAttribute('aria-valuetext', clock())
    const button = tools.querySelector('[data-walk=lamps]')
    button.setAttribute('aria-pressed', String(lamps))
    button.querySelector('span').textContent = lamps ? 'Lights on' : 'Lights off'
    tools.querySelector('[data-walk=light] strong').textContent = clock()
  }
  function toolBar() {
    tools.replaceChildren()
    if (area || fallback) return
    const sun =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2"/></svg>'
    const bulb =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="M9 18c0-5-4-4-4-10a7 7 0 0114 0c0 6-4 5-4 10zM10 21h4"/></svg>'
    const miniature = planSVG(u, room)
      .replaceAll('data-walk=', 'data-part=')
      .replace('class="livePlan"', 'aria-hidden="true"')
    tools.innerHTML = `<div class="toolStack">${btn('design', brush + 'Design', 'Design this interior', 'timeButton customize')}${btn('light', sun + '<strong></strong>', 'Adjust daylight and lights', 'timeButton')}${overview ? '' : btn('plan', miniature + '<span>3D plan</span>', 'Open furnished 3D plan', 'modelKey')}</div>
    <div class="lightPanel" ${overview || showingLight ? '' : 'hidden'}>
    <div class="lightRow">${reduced ? '' : btn('cycle', icon('play', 15), 'Play daylight preview', 'dayPlayer')}<label for="sunHour"><output for="sunHour"></output></label>${btn('lamps', bulb + '<span></span>', 'Toggle interior lights', 'lampSwitch')}${overview ? '' : small('light', 'close', 'Close lighting controls')}</div>
    <input type="range" id="sunHour" aria-label="Time of day" min="6" max="22" step=".25">
    <div class="timePresets">${btn('hour:6', 'Dawn')}${btn('hour:8', 'Morning')}${btn('hour:14', 'Day')}${btn('hour:17.75', 'Sunset')}${btn('hour:20', 'Night')}</div></div>`
    illumination()
    const [x, z, yaw] = (host.dataset.camera || '0,0,0').split(',').map(Number)
    camera({ x, z, yaw })
  }
  function adjust(time, on, save = true) {
    hour = Math.max(6, Math.min(22, time))
    lamps = on
    engine?.lighting?.(hour, lamps)
    illumination()
    if (save) change()
  }
  tools.addEventListener('change', (e) => {
    if (e.target.id === 'sunHour') change()
  })
  host.addEventListener('pointerdown', () => {
    if (showingLight) {
      stopSun()
      showingLight = false
      toolBar()
    }
  })
  tools.addEventListener('input', (e) => {
    if (e.target.id === 'sunHour') {
      stopSun(false)
      adjust(Number(e.target.value), lamps, false)
    }
  })
  function paintBar() {
    root.classList.toggle('planView', overview)
    toolBar()
    if (overview) {
      bar.innerHTML = `<div class="planCaption"><div class="walkEyebrow">Furnished model · ${t.name}</div><h2>Flat ${u.plan.code} <span>·</span> ${u.beds} BHK</h2><p>Drag to rotate · Tap a room to enter</p></div>
      <div class="planButtons">${btn('rooms', icon('flats', 16) + 'Rooms', '', 'wPill')}${btn('design', brush + 'Design', 'Design this interior', 'wPill customize')}${btn('inside', 'Walk inside' + icon('arrow', 18), 'Walk inside ' + room.name, 'wMain')}</div>`
      return
    }
    const i = list().indexOf(room)
    bar.innerHTML = `<div class="roomTitle"><div class="walkEyebrow">${fallback ? 'Still preview' : area ? 'Illustrative amenities' : 'Illustrative residence'} · ${i + 1} / ${list().length}</div>
    <h2>${view ? 'Outlook' : room.name}</h2></div>
    <div class="walkDock">
    ${btn('rooms', icon('flats', 17) + (area ? 'Places' : 'Rooms'), '', 'wMain')}
    ${small('prev', 'back', 'Previous stop') + small('next', 'next', 'Next stop')}
    ${!fallback && !reduced ? btn('guide', icon(auto ? 'pause' : 'play', 15) + (auto ? 'Pause' : 'Tour all'), auto ? 'Pause tour' : 'Tour all stops', 'wTour') : ''}
    ${!area && room.view ? small('view', view ? 'replay' : 'eye', view ? 'Back to room' : 'Walk to the ' + room.view.opening) : ''}
    </div>
    <div class="walkQuick">${area ? btn('room:living', icon('building', 16) + 'Residence', '', 'wPill') : btn('places', icon('amenities', 16) + 'Amenities', '', 'wPill')}</div>`
  }
  function closeDrawer() {
    drawer.hidden = true
    drawer.innerHTML = ''
    menu = ''
    if (ready) engine.pause?.(false)
    guide()
  }
  function camera(p) {
    for (const marker of root.querySelectorAll('.avatar'))
      marker.setAttribute('transform', `translate(${p.x} ${p.z}) rotate(${(-p.yaw * 180) / Math.PI})`)
  }
  function show(name) {
    if (!ready) return
    if (menu === name) return closeDrawer()
    menu = name
    clearTimeout(timer)
    timer = null
    engine.pause?.(true)
    const rooms = name === 'rooms' && !area
    const options = name === 'options'
    const ref = !area && interior(t.id, u.plan)
    const links = ref
      ? `<p class="study"><strong>Design reference · ${ref.name}</strong><br>${ref.credit} · ${t.name}, level ${ref.level}. The plan pairing is illustrative.<br><a href="${ref.story}" target="_blank" rel="noreferrer">View photographs ↗</a>${ref.film ? `<a href="${ref.film}" target="_blank" rel="noreferrer">Original film ↗</a>` : ''}</p>`
      : ''
    const stops = rooms ? u.rooms : facilities
    const title = options ? 'Walk settings' : rooms ? 'Your rooms' : 'Amenities'
    const items = stops
      .map((r, i) => btn('room:' + r.id, `<span>${i + 1}</span>${r.name}`, '', room === r ? 'selected' : ''))
      .join('')
    drawer.innerHTML = `<aside><div class="drawerHead"><h3>${title}</h3>${small('dismiss', 'close', 'Close menu')}</div>
    ${
      options
        ? `<p>Drag to look around. Tap the ground, use the walking pad or press W A S D to move. Choose a destination to walk there automatically.</p>
    ${
      !fallback
        ? btn('ultra', icon('full', 16) + '4K while walking · ' + (ultra ? 'On' : 'Off'), '', 'optionRow') +
          (engine.hdrCapable
            ? btn(
                'hdr',
                icon('down', 16) + 'Save 4K HDR · PNG',
                'Save 4K HDR image, Rec. 2100 PQ',
                'optionRow saveHdr',
              )
            : '') +
          btn('save', icon('down', 16) + 'Save 4K · JPEG', '', 'optionRow') +
          '<p class="exportState" role="status">' +
          (host.dataset.resolution ? host.dataset.resolution + ' · ' : '') +
          (engine.hdrCapable
            ? engine.movingHdr && host.dataset.hdr === 'on'
              ? 'HDR while walking.'
              : host.dataset.hdr === 'on' || host.dataset.hdr === 'ready'
                ? 'HDR available for still views.'
                : 'SDR display. HDR is available in saved PNGs.'
            : 'HDR export unavailable on this device.') +
          '</p>' +
          (ultra
            ? '<p>For smoother movement on slower phones, turn off 4K to use adaptive resolution.</p>'
            : '')
        : ''
    }
    <p>The residence and amenities are illustrative 3D models. Room layouts, finishes and window views are approximate. Estate photography is credited in Gallery.</p>${links}
    ${btn('details', icon('info', 16) + 'Level details and plans', '', 'optionRow')}`
        : `${rooms ? blueprint(u, room) : ''}<div class="destinationList">${items}</div>
    ${
      rooms
        ? `<div class="walkEyebrow">Compare layouts · ${t.name}</div><div class="wingList">${examples(
            t,
            level,
          )
            .map((q) =>
              btn('wing:' + q.code, q.code + ' · ' + q.beds + 'BR', '', u.plan === q ? 'selected' : ''),
            )
            .join('')}</div>
    <p>Model layouts are illustrative. Wing codes and bedroom counts follow brochure examples.</p>`
        : btn('room:living', icon('back', 16) + 'Return to residence', '', 'optionRow')
    }`
    }
   </aside>`
    drawer.hidden = false
    const [x, z, yaw] = (host.dataset.camera || '0,0,0').split(',').map(Number)
    camera({ x, z, yaw })
    drawer.querySelector('[data-walk="dismiss"]').focus({ preventScroll: true })
  }
  function visit(arrive = false, land = false) {
    didRest = false
    const settings = {
      p: { amenities: facilities },
      f: { level, ceiling: 3.12 },
      u,
      r: room,
      a: room,
      media,
      s: { mode: area ? 'amenities' : view ? 'view' : 'unit' },
      reduced,
      ultra,
      overview,
      land,
      pick: (id) => navigate(id),
      revisit: true,
      arrive,
      estate: { level, tower: t.id, beds: u.beds, wing: u.plan.code, count: t.count },
      blocked: () => !!menu || suspended,
      frame: camera,
      rest: () => {
        didRest = true
        guide()
      },
      interrupt: stop,
      crossed: (here) => {
        if (!active()) return
        room = here
        view = false
        paintBar()
        change()
      },
    }
    engine.visit(settings)
    engine.lighting?.(hour, lamps)
    if (!area) designer.apply()
    updateHeading()
    paintBar()
    if (fallback) {
      host.dataset.location = room.id
      host.dataset.moving = 'no'
    }
  }
  function navigate(id, continuing = false, outlook = false) {
    if (!continuing) stop()
    clearTimeout(timer)
    timer = null
    const target = [...u.rooms, ...facilities].find((x) => x.id === id)
    if (!target) return
    designer.close()
    stopSun(false)
    const land = overview
    overview = false
    showingLight = false
    area = facilities.includes(target)
    room = target
    view = !!outlook && !!room.view
    didRest = false
    closeDrawer()
    visit(false, land)
    change()
  }
  function close() {
    stopSun(false)
    suspended = false
    designer.close()
    generation++
    stop()
    ready = false
    root.hidden = true
    document.getElementById('estate').inert = false
    closeDrawer()
    engine?.destroy()
    engine = null
    host.replaceChildren()
    for (const k of ['camera', 'resolution', 'moving', 'location']) delete host.dataset[k]
    notice.textContent = ''
    clearTimeout(toastTimer)
    heading.innerHTML = bar.innerHTML = tools.innerHTML = ''
  }
  function suspend(value) {
    if (!ready) return
    suspended = value
    clearTimeout(timer)
    timer = null
    engine.pause?.(value)
    if (!value) guide()
  }
  function switchHome(tower, n, wing, destination) {
    suspend(false)
    stop()
    t = tower
    level = n
    u = makeHome(t, n, wing)
    navigate(destination)
  }
  async function open(tower, n, params, motion, animate) {
    if (active()) close()
    const epoch = ++generation
    t = tower
    level = n
    reduced = motion
    fallback = false
    u = makeHome(t, level, params.wing)
    designer.load(params.decor)
    area = facilities.some((q) => q.id === params.room)
    room = list().find((q) => q.id === params.room) || u.rooms[0]
    view = !!room.view && params.outlook === '1'
    overview = !area && params.plan === '1'
    showingLight = false
    hour = Number(params.hour)
    if (!Number.isFinite(hour) || hour < 6 || hour > 22) hour = 14
    lamps = params.lights !== '0'
    root.className = 'arriving'
    root.hidden = false
    document.getElementById('estate').inert = true
    notice.textContent = 'Entering ' + (area ? room.name : t.name + ' · Level ' + level + ' · ' + u.plan.code)
    updateHeading()
    try {
      const [[module, assets]] = await Promise.all([
        warmup(),
        new Promise((resolve) => setTimeout(resolve, animate && !reduced ? 530 : 0)),
      ])
      if (generation !== epoch) return
      media = { ...assets }
      for (const id of ['pool', 'gym', 'spa']) media[id] = { file: 'estate/images/club-' + id + '.webp' }
      try {
        engine = module.createTour(host, { estate: true })
        visit(animate && !area && !view)
        await engine.appearance()
      } catch (err) {
        console.warn('3D unavailable', err)
        engine?.destroy()
        fallback = true
        overview = false
        engine = createStillTour(host)
        visit()
      }
      if (generation !== epoch) return
      ready = true
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (generation !== epoch) return
          root.className = (reduced ? 'instant' : 'insideHome') + (overview ? ' planView' : '')
          notice.textContent = ''
          if (fallback) message('WebGL unavailable · Browse still previews')
          host.querySelector('canvas,.stillView')?.focus({ preventScroll: true })
          if (params.edit === '1' && !fallback && !area) designer.open()
        }),
      )
    } catch (err) {
      if (generation !== epoch) return
      notice.innerHTML = 'Unable to load the tour. ' + btn('retry', 'Try again')
      console.error(err)
    }
  }
  async function action(value) {
    const [key, arg] = value.split(':')
    if (key !== 'cycle') stopSun()
    if (key === 'exit' || key === 'details') {
      close()
      leave(key === 'details')
      return
    }
    if (key === 'retry') {
      open(t, level, linked(), reduced, false)
      return
    }
    if (designer.shown() && key !== 'room') designer.close()
    if (key === 'share') {
      share()
      return
    }
    if (!ready) return
    switch (key) {
      case 'design':
        stop()
        showingLight = false
        toolBar()
        designer.open()
        break
      case 'plan':
      case 'inside':
        stop()
        overview = key === 'plan'
        showingLight = false
        closeDrawer()
        visit()
        change()
        break
      case 'light':
        showingLight = !showingLight
        toolBar()
        break
      case 'cycle':
        startSun()
        break
      case 'hour':
        adjust(Number(arg), lamps)
        break
      case 'lamps':
        adjust(hour, !lamps)
        break
      case 'choose':
        choose()
        break
      case 'room':
        navigate(arg)
        break
      case 'prev':
      case 'next': {
        const choices = list()
        navigate(
          choices[(choices.indexOf(room) + (key === 'next' ? 1 : -1) + choices.length) % choices.length].id,
        )
        break
      }
      case 'view':
        navigate(room.id, false, !view)
        break
      case 'guide':
        if (auto) {
          stop()
          engine.pause(true)
          message('Paused · Tap the floor or choose a room to walk')
          return
        }
        auto = true
        remaining = list().length - 1
        engine.pause(false)
        paintBar()
        if (didRest) guide()
        else if (host.dataset.moving === 'no') navigate(room.id, true)
        break
      case 'places':
      case 'rooms':
      case 'options':
        show(key)
        break
      case 'dismiss':
        closeDrawer()
        break
      case 'wing':
        u = makeHome(t, level, arg)
        navigate('living')
        break
      case 'ultra':
        ultra = !ultra
        localStorage.setItem('world-uhd', String(ultra))
        {
          const url = new URL(location.href)
          url.searchParams.set('uhd', ultra ? '1' : '0')
          history.replaceState(history.state, '', url)
        }
        closeDrawer()
        visit()
        message(ultra ? '4K while walking' : 'Adaptive resolution')
        break
      case 'hdr':
      case 'save':
        {
          if (exporting) return
          const original = generation
          const state = drawer.querySelector('.exportState')
          const isHdr = key === 'hdr'
          const file = [t.id, level, u.plan.code, room.id].join('-') + (isHdr ? '-4k-hdr.png' : '-4k.jpg')
          exporting = true
          const controls = [...drawer.querySelectorAll('.optionRow')]
          controls.forEach((b) => (b.disabled = true))
          if (state) state.textContent = isHdr ? 'Preparing 4K HDR…' : 'Preparing 4K view…'
          try {
            const blob = await engine.snapshot(isHdr)
            if (original !== generation) return
            const a = document.createElement('a')
            a.href = URL.createObjectURL(blob)
            a.download = file
            a.click()
            if (state)
              state.textContent = isHdr
                ? 'Saved a 16-bit HDR PNG. Use an HDR viewer for the full range.'
                : 'Saved the 4K JPEG.'
            setTimeout(() => URL.revokeObjectURL(a.href), 30000)
          } catch (e) {
            if (state)
              state.textContent =
                'Unable to export this view. Try a smaller browser window or another device.'
            console.warn('4K export failed', e)
          } finally {
            exporting = false
            controls.forEach((b) => (b.disabled = false))
          }
        }
        break
    }
  }
  for (const controls of [heading, bar, tools]) tapButtons(controls, 'button[data-walk]')
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-walk],[data-do]')
    if (b) action(b.dataset.walk || b.dataset.do.replace('spot:', 'room:'))
    else if (e.target === drawer) closeDrawer()
  })
  let wheelTime = 0,
    scrollDistance = 0,
    previousWheel = 0
  host.addEventListener(
    'wheel',
    (e) => {
      if (
        !ready ||
        area ||
        overview ||
        suspended ||
        menu ||
        designer.shown() ||
        e.ctrlKey ||
        Math.abs(e.deltaY) < Math.abs(e.deltaX)
      )
        return
      e.preventDefault()
      const now = performance.now()
      if (now - previousWheel > 220) scrollDistance = 0
      previousWheel = now
      if (now < wheelTime || host.dataset.moving === 'yes') return
      scrollDistance += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)
      if (Math.abs(scrollDistance) < 52) return
      const next = list()[list().indexOf(room) + Math.sign(scrollDistance)]
      scrollDistance = 0
      wheelTime = now + 530
      if (next) navigate(next.id)
    },
    { passive: false },
  )
  window.addEventListener('keydown', (e) => {
    if (!active() || suspended) return
    if (designer.shown()) {
      if (e.key === 'Escape') designer.close()
      return
    }
    if (e.key === 'Escape') action(menu ? 'dismiss' : showingLight ? 'light' : 'exit')
    if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) action('rooms')
  })
  window.addEventListener('resize', () => {
    if (ready) engine.resize()
  })
  return { active, open, close, linked, message, switchHome, suspend }
}
