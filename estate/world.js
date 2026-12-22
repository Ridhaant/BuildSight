import { icon } from '../tour/icons.js?v=homes1'
import { towers } from './towers.js?v=wt1'
import { amenities, places, films as media } from './places.js?v=wt1'
import { photos } from './photos.js?v=photo1'
import { drawings } from './drawings.js?v=wt1'
import { elevation } from './elevation.js?v=photo1'
import { residence, warmup } from './residence.js?v=motion1'
import { chooser } from './chooser.js?v=hdr2'
import { examples, makeHome } from './layout.js?v=hdr2'
import { planKey } from './plans.js?v=wt1'
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)]
const shell = $('#estate'),
  scene = $('#scene'),
  intro = $('#intro'),
  hud = $('#hud'),
  panel = $('#panel'),
  foot = $('#foot')
const pad = (n) => String(n).padStart(2, '0'),
  clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const button = (a, text, cls = '', label = '') =>
  `<button type="button" data-action="${a}" class="${cls}" ${label ? 'aria-label="' + label + '" title="' + label + '"' : ''}>${text}</button>`
const external = (url, text, cls = 'lineLink') =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}<span aria-hidden="true">↗</span></a>`
const film = (name, youtube, tower, level, info) => ({ name, youtube, tower, level, info, credit: 'Lodha' })
const films = [
  film(
    'House of Contours',
    'IdTJl1jaCjY',
    'one',
    51,
    'A look inside the home on the 51st floor of World One designed by Shimona Bhansali.',
  ),
  film(
    'Titan Hideaway',
    'iGA30b4hh9M',
    'view',
    42,
    'Inside LMC Architects’ home on the 42nd floor of World View.',
  ),
  ...media,
  {
    ...film(
      'Lodha Ciel villa',
      '-SbPAbbfdfY',
      'one',
      76,
      'An independent tour of a villa on floor 76 of World One.',
    ),
    credit: 'Banashree Gala',
  },
]
const featured = { one: [51, 70, 76], view: [42], crest: [30] }
const towerById = (id) => towers.find((t) => t.id === id) || towers[0]
const nav = [
  ['home', 'Towers'],
  ['plans', 'Floor plans'],
  ['amenities', 'Amenities'],
  ['nearby', 'Neighbourhood'],
]
function toFilm(t, number) {
  const exact = films.findIndex((v) => v.tower === t.id && v.level === number)
  return exact >= 0 ? exact : films.findIndex((v) => v.tower === t.id)
}
const filmLabel = (v) =>
  v.level
    ? towerById(v.tower).name + ' · Floor ' + v.level
    : v.tower === 'estate'
      ? 'The estate'
      : towerById(v.tower).name
let t = towers[0],
  n = 0,
  tab = '',
  idx = 0,
  backStack = [],
  feedbackTimer,
  crestBand
let reduced =
  localStorage.getItem('wt-motion') === 'true' ||
  (localStorage.getItem('wt-motion') === null && matchMedia('(prefers-reduced-motion: reduce)').matches)
const remembered = {}
const selectedWings = {}
function currentFlat() {
  return makeHome(t, n || useNumber(t), selectedWings[t.id]).plan
}
const useNumber = (tower, level) =>
  clamp(Math.round(Number(level) || remembered[tower.id] || featured[tower.id][0]), 1, tower.count)
const towerButtons = (linked = false) =>
  `<div class="switcher" aria-label="Choose tower">${towers.map((q) => button((linked ? 'switch:' : 'tower:') + q.id, q.name, q === t ? 'current' : '')).join('')}</div>`
const note =
  'The level index uses Lodha’s storey counts. City drawings, project brochures and lifts can use different numbering.'
$('#markers').innerHTML = towers
  .map((q, i) =>
    button(
      'tower:' + q.id,
      '<span class="markerName">' + q.name + '</span><i></i>',
      'marker',
      'Explore ' + q.name,
    ),
  )
  .join('')
const lens = elevation(scene, towers, select, focusWing)
const inside = residence({
  share,
  choose: () => showFlats(inside.linked().room),
  change: () => {
    if (inside.active()) selectedWings[t.id] = inside.linked().wing
    urlState()
  },
  leave(details) {
    shell.classList.remove('approaching')
    exterior(true)
    urlState()
    if (details) openPanel('floor')
  },
})
const picker = chooser({
  visit(target, floor, wing, room) {
    const walking = inside.active()
    t = target
    n = floor
    remembered[t.id] = n
    selectedWings[t.id] = wing
    if (walking) {
      inside.switchHome(t, n, wing, room)
      urlState()
    } else {
      exterior(true)
      enter({ wing, room }, false, true)
    }
  },
  update() {
    if (!inside.active()) history.replaceState(null, '', picker.hash())
  },
  dismiss() {
    if (inside.active()) inside.suspend(false)
    urlState()
  },
  share: (hash) => share(location.href.split('#')[0] + hash),
})
function showFlats(room = 'living', restore = false, beds = 0) {
  if (panel.open) closePanel(false)
  warmup()
  if (inside.active()) inside.suspend(true)
  else if (!restore) history.pushState(null, '', '#section=flats')
  picker.show(t, n || useNumber(t), selectedWings[t.id], room, beds)
}
function enter(params = {}, restore = false, fromPicker = false) {
  if (panel.open) closePanel(false)
  if (!n) select(t)
  params = { ...params, wing: makeHome(t, n, params.wing || selectedWings[t.id]).plan.code }
  selectedWings[t.id] = params.wing
  const animate =
    !restore && !reduced && !['pool', 'gym', 'spa', 'garden', 'roof', 'lifts', 'lobby'].includes(params.room)
  if (animate) {
    shell.classList.add('approaching')
    scene.dataset.wing = params.wing
    lens.enter?.(params.wing)
  }
  inside.open(t, n, params, reduced, animate)
  urlState(restore || fromPicker)
}
lens.reduce(reduced)
intro.innerHTML = `<div class="eyebrow">${icon('pin', 16)} Worli, Mumbai</div>
<h1>The World<br> Towers</h1>
<div class="byline">Lodha <i></i> 17 acres <i></i> 3 towers</div>
<div class="cta">${button('choose', 'Choose a flat ' + icon('arrow', 20), 'primary')}${button('explore', icon('building', 18) + 'Explore floors', 'soft')}</div>`
$('nav').innerHTML = nav.map(([a, name]) => button(a, name)).join('')
$('.utilities').innerHTML =
  button('gallery', icon('layers', 17) + '<span>Gallery</span>', 'soft', 'Gallery') +
  button('share', icon('share', 17), 'round', 'Copy link') +
  button('menu', icon('settings', 18), 'round', 'Settings and sources')
function announce(msg) {
  const el = $('#status')
  el.textContent = msg
  el.classList.add('show')
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => el.classList.remove('show'), 2400)
}
function urlState(replace = true) {
  const args = new URLSearchParams()
  if (n || tab) {
    args.set('tower', t.id)
    if (n) args.set('level', n)
    if (n && selectedWings[t.id]) args.set('wing', currentFlat().code)
  }
  if (inside.active()) {
    args.set('section', 'walk')
    for (const [key, val] of Object.entries(inside.linked())) args.set(key, val)
  } else if (tab) {
    args.set('section', tab)
    if (idx) args.set('item', idx)
    if (tab === 'watch' && startAt) args.set('start', startAt)
  }
  if (tab === 'plans' && t.id === 'crest' && idx >= 4 && crestBand != null)
    args.set('tier', crestBand ? 'high' : 'low')
  const hash = args.toString()
  const href = location.pathname + location.search + (hash ? '#' + hash : '')
  if (location.pathname + location.search + location.hash !== href)
    history[replace ? 'replaceState' : 'pushState'](null, '', href)
}
function refreshNav() {
  for (const b of $$('nav button'))
    b.classList.toggle(
      'active',
      b.dataset.action === (['plans', 'nearby', 'amenities'].includes(tab) ? tab : 'home'),
    )
  document.title = (n ? t.name + ' · Level ' + pad(n) + ' · ' : '') + 'The World Towers, Mumbai · BuildSight'
}
function focusWing(code) {
  if (!n || inside.active()) return
  const plan = examples(t, n).find((p) => p.code === code)
  if (!plan || plan === currentFlat()) return
  selectedWings[t.id] = code
  exterior(true, true)
  urlState()
}
let prepareRooms
function exterior(instant = false, turn = false) {
  clearTimeout(prepareRooms)
  shell.classList.toggle('inside', !!n)
  intro.hidden = !!n
  hud.hidden = !n
  foot.innerHTML =
    button(
      'menu',
      icon('info', 14) + (n ? 'Illustrative 3D layout' : 'Street photograph · Creater903a'),
      'credit',
    ) +
    (n
      ? button('home', icon('back', 16) + 'All towers', 'return')
      : button('gallery', 'View real photos ' + icon('next', 14), 'credit'))
  if (n) {
    prepareRooms = setTimeout(warmup, 1100)
    const first = clamp(n - 3, 1, t.count - 6)
    const unit = currentFlat(),
      atTop = Math.round((100 * n) / t.count)
    selectedWings[t.id] = unit.code
    const focus = document.activeElement?.dataset.action
    hud.innerHTML = `<div class="browse">${towerButtons()}
 <div class="balconyLabels" role="group" aria-label="Apartments on level ${n}">
 ${button('floor', 'Enter ' + unit.code + ' <i></i> ' + unit.beds + ' BHK ' + icon('next', 14), 'flatEnter', 'Enter flat ' + unit.code + ', level ' + n)}
 ${examples(t, n)
   .filter((p) => p !== unit)
   .map(
     (p) =>
       `<button type="button" class="neighbour" data-wing="${p.code}" data-action="focus:${p.code}" aria-label="Focus flat ${p.code}, ${p.beds} BHK" hidden>${p.code}</button>`,
   )
   .join('')}
 </div>
 <div class="levelBox">
 <div class="eyebrow">${t.name} <i></i> Illustrative layout</div>
 <div class="floorTitle"><h1>Level ${pad(n)}</h1><span aria-live="polite">Flat ${unit.code}</span></div>
 <p>Swipe across to browse · Tap a code below to enter</p>
 <div class="quickFlats" role="group" aria-label="Choose a flat on this level">${examples(t, n)
   .map((p) =>
     button(
       'direct:' + p.code,
       '<b>' + p.code + '</b><small>' + p.beds + ' BHK</small>',
       unit === p ? 'current' : '',
       'Enter flat ' + p.code + ', ' + p.beds + ' BHK',
     ),
   )
   .join('')}</div>
 <div class="cta">${button('choose', 'Compare flats ' + icon('flats', 17), 'primary')}${button('levels', icon('layers', 16) + 'All levels', 'soft')}${button('info', icon('info', 18), 'soft moreInfo', 'Level details and plans')}</div>
 </div></div>
  <div class="ruler">
 <div class="railGlass">${button('step:1', icon('up', 17), '', 'Higher floor')}
 ${Array.from({ length: 7 }, (_, j) => first + 6 - j)
   .map((num) =>
     button(
       'level:' + num,
       pad(num),
       n === num ? 'chosen' : featured[t.id].includes(num) ? 'hasStory' : '',
       'Level ' + num,
     ),
   )
   .join('')}
 ${button('step:-1', icon('down', 17), '', 'Lower floor')}</div>
 <input type="range" aria-label="Jump to level" min="1" max="${t.count}" value="${n}" style="--progress:${atTop}%">
 </div>`
    if (turn && focus?.startsWith('focus:'))
      hud.querySelector('.quickFlats .current')?.focus({ preventScroll: true })
    if (focus && /^(?:step|level|tower):/.test(focus))
      hud.querySelector('[data-action="' + focus + '"]')?.focus({ preventScroll: true })
  } else hud.innerHTML = ''
  scene.dataset.wing = n ? currentFlat().code : ''
  refreshNav()
  lens.set(n ? t : null, n, instant, turn)
}
function select(q, level, inspect = false, instant = false, wing) {
  if (wing) selectedWings[q.id] = wing
  if (panel.open) closePanel(false)
  const v = useNumber(q, level)
  if (n === v && t.id === q.id && inspect) {
    enter()
    return
  }
  const entering = !n || t !== q
  t = q
  n = v
  remembered[t.id] = n
  crestBand = undefined
  exterior(instant)
  urlState(!entering)
}
function home() {
  if (panel.open) closePanel(false)
  n = 0
  tab = ''
  idx = 0
  backStack = []
  exterior()
  urlState()
}
function step(delta) {
  const target = n ? t : towers[0]
  const level = n ? n + delta : featured[target.id][0]
  const next = clamp(level, 1, target.count)
  if (next !== n) select(target, next)
}
function switchTower(id) {
  const next = towerById(id)
  if (n) {
    const remember = remembered[next.id] || useNumber(next, 0)
    t = next
    n = remember
    remembered[t.id] = n
    exterior()
  } else t = next
  idx = tab === 'plans' && t.id === 'crest' && n >= 19 ? 1 : 0
  backStack = []
  crestBand = undefined
  paintPanel()
  urlState()
}
function readState() {
  if (picker.visible()) picker.close(false)
  if (inside.active()) inside.close()
  shell.classList.remove('approaching')
  const h = new URLSearchParams(location.hash.slice(1))
  if (panel.open) {
    panel.close()
    panel.innerHTML = ''
  }
  tab = ''
  idx = 0
  backStack = []
  t = towerById(h.get('tower'))
  n = h.has('level') ? useNumber(t, h.get('level')) : 0
  if (h.has('wing')) selectedWings[t.id] = makeHome(t, n, h.get('wing')).plan.code
  if (n) remembered[t.id] = n
  const section = h.get('section')
  exterior(section === 'walk' || section === 'flats')
  if (section === 'flats') {
    showFlats(h.get('room') || 'living', true, h.get('beds'))
    return
  }
  if (section === 'walk' && n) {
    enter(Object.fromEntries(h), true)
    return
  }
  crestBand = h.has('tier') ? h.get('tier') === 'high' : undefined
  if (Object.hasOwn(sections, section) && (!['floor', 'levels'].includes(section) || n))
    openPanel(section, Number(h.get('item')) || 0, false, clamp(parseInt(h.get('start')) || 0, 0, 3600))
}
const jumpRow = (q, number) => {
  const r = q.ranges.find((p) => p.from === number && p.to === number)
  return button(
    'visit:' + q.id + ':' + number,
    `<b>${pad(number)}</b><span>${r?.title || q.name}</span>${icon('arrow', 17)}`,
    'jump',
  )
}
const details = (facts) => facts.map((f) => `<article><h3>${f.title}</h3><p>${f.text}</p></article>`).join('')
const linked = (url, title) => external(url, title, 'source')
const headerPhoto = (i) =>
  `<button class="cover" data-action="gallery:${i}"><img src="estate/images/${photos[i].preview}" alt="${photos[i].title}"><span>${icon('eye', 16)} View photograph</span></button>`
function levelPage() {
  const range = t.ranges.find((q) => n >= q.from && n <= q.to)
  const references = drawings.filter((q) => q.tower === t.id && q.levels.includes(n))
  const match = films.findIndex((v) => v.tower === t.id && v.level === n)
  const related = match >= 0 ? match : toFilm(t, featured[t.id][0])
  const title =
    match >= 0
      ? 'See inside · Floor ' + n
      : films[related].level
        ? 'Reference home · Floor ' + films[related].level
        : 'Reference home · ' + t.name
  return `<div class="panelSteps">${button('other:-1', icon('back', 16), 'circle', 'Previous level')}<span>${pad(n)} of ${t.count} · ${t.type}</span>${button('other:1', icon('next', 16), 'circle', 'Next level')}</div>
 ${button('floor', icon('point') + 'Walk inside in 3D ' + icon('arrow'), 'solid')}
 <div class="row">${button('plans', 'Floor plans ' + icon('layers', 17), 'solid')}${button('gallery:1', icon('eye', 16) + 'Façade photo', 'outline')}</div>
 <div class="box"><div class="cap">${range ? 'Published reference' : 'Storey index'}</div>
 <h3>${range?.title || 'Level ' + pad(n)}</h3>
 <p>${range?.text || 'The developer counts this many storeys, but the available records do not identify a corresponding residential floor at this number.'}</p>
 ${range ? linked(range.url, 'See original source') : ''}</div>
 <p class="fine">Interactive layouts and views are illustrative. ${note}</p>
 ${references.length ? '<h3>Drawing references</h3>' + references.map((ref) => `<article>${external(ref.url, ref.title)}<p>${ref.info}</p></article>`).join('') : ''}
 <h3>Inside ${t.name}</h3>${featured[t.id].map((i) => jumpRow(t, i)).join('')}
 ${headerPhoto(0)}
 ${details(t.facts)}${linked(t.url, 'Developer · Lodha')}
 <div class="row">${button('watch:' + related, icon('play', 15) + 'Reference film · ' + title, 'outline')}</div>`
}
function levelGrid() {
  return (
    towerButtons(true) +
    `<div class="metric"><span>${t.height} m</span> <i></i> ${t.count} ${t.type}</div><p>${t.summary}</p>
 <div class="cap">Featured homes</div>${featured[t.id].map((i) => jumpRow(t, i)).join('')}
 <div class="cap">Choose a level</div>
 <div class="numbers">${Array.from({ length: t.count }, (_, i) => t.count - i)
   .map((v) =>
     button(
       'level:' + v,
       pad(v),
       v === n ? 'current' : featured[t.id].includes(v) ? 'special' : '',
       'Level ' + v,
     ),
   )
   .join('')}</div>
 <p class="fine">${note}</p>${linked(t.url, 'Developer · Lodha')}`
  )
}
function plansPage() {
  idx = clamp(Math.floor(idx), 0, t.plans.length - 1)
  return (
    towerButtons(true) +
    `<div class="row">${button('enterWing', icon('point', 16) + 'Walk inside in 3D', 'solid')}${button('tower:' + t.id, 'Browse levels ' + icon('arrow', 15), 'outline')}</div>
 ${planKey(t, n, idx, crestBand)}
 <details><summary>All published examples · ${t.plans.length}</summary>
 ${t.plans.map((p, i) => `<a href="${p.url}" class="plan" target="_blank" rel="noopener noreferrer"><span class="number">${pad(i + 1)}</span><div><b>${p.name} · p. ${p.page}</b><p>${p.info}</p></div><span aria-hidden="true">↗</span></a>`).join('')}
 </details>
 <div class="cap">Featured homes</div>${featured[t.id].map((i) => jumpRow(t, i)).join('')}
 ${details(t.facts)}
 <article><h3>About the 3D residences</h3><p>Choose a wing to walk through a furnished model with that bedroom count. Geometry, fittings and window views are illustrative.</p></article>`
  )
}
function facilities() {
  const f = films.findIndex((v) => v.youtube === 'fEgkfLG5oOw')
  return `<p>Across the estate, five levels of Club W bring together sport, wellness and entertainment.</p>
 <div class="clubPreview">${['Pool', 'Gym', 'Spa'].map((label) => button('amenity:' + label.toLowerCase(), '<img src="estate/images/club-' + label.toLowerCase() + '.webp" alt=""><span>' + icon('point', 15) + 'Walk into ' + label.toLowerCase() + '</span>', 'cover')).join('')}</div>
 <div class="walkChoices">${['Lobby', 'Garden', 'Roof'].map((label) => button('amenity:' + label.toLowerCase(), label + ' ' + icon('arrow', 15), 'solid')).join('')}</div>
 <p class="fine">Choose a space to walk through its illustrative 3D model.</p>
 <div class="row">${linked('https://doc.squareyards.com/ProjectKnowledge/Brochure_527996ee6f824460b0892adc41d1f450.pdf#page=58', 'Estate plan · PDF p. 58')}</div>
 ${amenities
   .map(
     (
       a,
       i,
     ) => `<details ${i === 0 ? 'open' : ''}><summary><span class="number">${pad(i + 1)}</span>${a.name}</summary><p>${a.summary}</p>
 <ul>${a.items.map((name) => '<li>' + name + '</li>').join('')}</ul>${linked(a.url, 'Source · Lodha')}</details>`,
   )
   .join('')}
 ${button('amenityFilm:' + f, icon('play', 16) + 'Reference film · Amenities', 'outline')}`
}
function nearby() {
  return `${headerPhoto(5)}<h3>Lodha Place, Worli</h3><p>Shankar Rao Naram Path, Mumbai 400013.</p>
 ${linked('https://www.google.com/maps/search/?api=1&query=Lodha+World+Towers+Worli+Mumbai', 'Open in Maps')}
 <div class="cap">From the estate</div><p class="fine">Lodha’s estimated drive times in normal traffic. Allow extra time at busy hours.</p>
 ${places
   .map(
     (
       p,
       i,
     ) => `<article><div class="spread"><b>${p.name}</b><span>${p.minutes} min</span></div><p>${p.kind} · ${p.info}</p>
 ${[0, 1, 4].includes(i) ? button('gallery:' + (i === 4 ? 5 : 4), icon('eye', 15) + 'Photograph', 'source') : ''}
 ${linked('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ', Mumbai'), 'Map')}</article>`,
   )
   .join('')}
 ${headerPhoto(6)}${linked(places[0].url, 'Developer · Lodha')}`
}
let startAt = 0
function watch() {
  idx = clamp(Math.floor(idx), 0, films.length - 1)
  const v = films[idx]
  const src = 'https://www.youtube-nocookie.com/embed/' + v.youtube + '?playsinline=1&rel=0&start=' + startAt
  return `<div class="cinema"><div class="screen">
 <iframe title="${v.name}" src="${src}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
 <div class="cap">${filmLabel(v)} · ${v.credit}</div>
 <h3>${v.name}</h3><p>${v.info}</p>
 ${external('https://www.youtube.com/watch?v=' + v.youtube + '&t=' + startAt, 'Open on YouTube', 'source')}
 </div><div class="reel">${films.map((v, i) => button('watch:' + i, icon('play', 14) + '<span><b>' + v.name + '</b><small>' + filmLabel(v) + ' · ' + v.credit + '</small></span>', i === idx ? 'current' : '')).join('')}</div>`
}
function gallery() {
  idx = clamp(Math.floor(idx), 0, photos.length - 1)
  const p = photos[idx]
  return `<div class="lightbox"><figure><div class="zoomArea" data-action="zoomPhoto" role="button" tabindex="0" aria-label="Zoom photograph" aria-pressed="false"><img class="full" src="estate/images/${p.file}" alt="${p.caption}"></div><span class="zoomBadge">Tap to zoom</span>${button('prevPhoto', icon('back'), 'circle photoPrev', 'Previous photo')}${button('nextPhoto', icon('next'), 'circle', 'Next photo')}</figure>
 <div class="caption"><h3>${p.title} <small>${pad(idx + 1)} / ${pad(photos.length)}</small></h3><p>${p.caption}</p>
 <small>${external(p.url, p.author, 'attribution')} ${p.date ? ' · ' + p.date : ''} · ${external(p.licenseUrl, p.license, 'attribution')} · Scaled WebP</small></div>
 <div class="thumbs">${photos.map((p, i) => button('gallery:' + i, '<img src="estate/images/' + p.preview + '" alt="' + p.title + '">', idx === i ? 'active' : '')).join('')}</div></div>
 <div class="row">${button('watch:6', icon('play', 16) + 'Films', 'solid')}${button('plans', 'Explore residences', 'outline')}</div>`
}
function sources() {
  return `<div class="box"><h3>Independent property guide</h3><p>BuildSight is independent of Lodha. The opening photograph is by Creater903a (CC0). Gold floor bands and balcony close-ups use an illustrative model and AI-generated surfaces. Floor positions are approximate. ${note}</p><p>Plans and films belong to their publishers. No live apartment inventory or surveyed window views were provided.</p></div>
 <label class="lineLink"><span>Reduce motion</span><input type="checkbox" id="motion" ${reduced ? 'checked' : ''}></label>
 ${button('share', icon('share', 15) + 'Copy this view', 'outline')}
 <div class="cap">Navigation</div><p>Choose a flat to compare furnished plans, or select a tower and swipe or scroll through levels. Pause for a second to zoom in. Tap a flat code to enter. Use Change flat to switch homes from inside the tour. These homes, shared spaces and outlooks are independent reconstructions.</p>
 <p>Use arrow keys to change levels or towers. Home and End jump to the first and last level. Enter opens the level. Escape goes back.</p>
 ${linked('demo.html?tour=1#mode=unit&flat=602&room=living', 'Original fictional 3D walkthrough')}
 <div class="cap">Photography</div>${button('gallery', 'Photographs and credits ' + icon('arrow', 16), 'outline')}
 <p class="fine">The exterior uses Creater903a’s CC0 photograph. The detailed balcony model is illustrative. The gallery credits each photographer and links the original licence. Scaled copies retain the same licence.</p>
 ${towers.map((q) => `<h3>${q.name}</h3>${q.sources.map((link) => external(link.url, link.title)).join('')}`).join('')}`
}
const sections = {
  floor: levelPage,
  levels: levelGrid,
  plans: plansPage,
  amenities: facilities,
  nearby,
  watch,
  gallery,
  menu: sources,
}
const labels = {
  levels: 'All levels',
  plans: 'Residences',
  amenities: 'Amenities',
  nearby: 'Neighbourhood',
  watch: 'Films',
  gallery: 'Photography',
  menu: 'About & settings',
}
function paintPanel() {
  const fp = tab === 'floor'
  panel.dataset.section = tab
  panel.className = ['gallery', 'watch'].includes(tab) ? 'light' : 'sheet'
  panel.innerHTML = `<div class="panelHead">${backStack.length ? button('previous', icon('back'), 'circle', 'Previous panel') : ''}
 <div><div class="cap">${fp ? t.name : 'The World Towers'}</div><h2 id="panel-title">${fp ? 'Level ' + pad(n) : labels[tab]}</h2></div>
 ${tab !== 'menu' ? button('share', icon('share', 16), 'circle copyLink', 'Share this view') : ''}
 ${button('close', icon('close'), 'circle', 'Close')}</div>
 <div class="body">${sections[tab]()}</div>`
  if (fp) {
    panel.querySelector('[data-action="other:-1"]').disabled = n === 1
    panel.querySelector('[data-action="other:1"]').disabled = n === t.count
  }
  refreshNav()
}
function openPanel(name, i = 0, write = true, offset = 0) {
  const entering = !panel.open
  if (name === 'plans' && write) {
    crestBand = undefined
    if (t.id === 'crest' && n >= 19 && i === 0) i = 1
  }
  if (panel.open && tab !== name) backStack.push([tab, idx, startAt, crestBand])
  tab = name
  idx = i
  startAt = offset
  paintPanel()
  if (!panel.open) panel.showModal()
  panel.querySelector('[data-action="close"]').focus({ preventScroll: true })
  if (tab === 'gallery') {
    const thumbs = panel.querySelector('.thumbs')
    const active = thumbs.querySelector('.active')
    thumbs.scrollLeft = active.offsetLeft - (thumbs.clientWidth - active.clientWidth) / 2
  }
  if (write) urlState(!entering)
}
function closePanel(write = true) {
  tab = ''
  idx = 0
  backStack = []
  panel.close()
  panel.innerHTML = ''
  refreshNav()
  if (write) urlState()
}
async function share(override) {
  const link =
    override ||
    (tab === 'menu'
      ? location.href.split('#')[0] + (n ? '#tower=' + t.id + '&level=' + n : '')
      : location.href)
  try {
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      await navigator.share({ title: document.title, url: link })
      return
    }
    await navigator.clipboard.writeText(link)
    if (picker.visible()) {
      document.querySelector('.pickFooter').textContent = 'Link copied'
      return
    }
    if (inside.active()) {
      inside.message('Room link copied')
      return
    }
    announce('Link copied')
    const b = panel.querySelector('[data-action=share]')
    if (b && b.classList.contains('copyLink')) {
      b.classList.add('copied')
      b.setAttribute('aria-label', 'Link copied')
      b.textContent = '✓'
      setTimeout(() => {
        b.classList.remove('copied')
        b.innerHTML = icon('share', 16)
        b.setAttribute('aria-label', 'Share this view')
      }, 1800)
    } else if (b) b.textContent = 'Link copied'
  } catch (err) {
    if (err.name !== 'AbortError') prompt('Copy view link', link)
  }
}
function act(value) {
  const [key, arg, num] = value.split(':')
  switch (key) {
    case 'choose':
      showFlats()
      return
    case 'focus':
      focusWing(arg)
      return
    case 'direct':
      enter({ wing: arg })
      return
    case 'floor':
      enter()
      return
    case 'info':
      openPanel('floor')
      return
    case 'amenity':
      enter({ room: arg })
      return
    case 'enterWing': {
      const p = t.plans[idx]
      if (t.id === 'crest' && idx < 4 && (!n || n >= 19 !== (idx % 2 === 1))) select(t, idx % 2 ? 30 : 12)
      enter({ wing: p.code })
      return
    }
    case 'explore':
      select(t)
      return
    case 'home':
      home()
      return
    case 'switch':
      switchTower(arg)
      return
    case 'plan': {
      const scroller = panel.querySelector('.body')
      const y = scroller.scrollTop
      idx = Number(arg)
      if (t.id === 'crest' && idx < 4) crestBand = idx === 1 || idx === 3
      const keyboard = document.activeElement === panel.querySelector('[data-action="plan:' + idx + '"]')
      scroller.innerHTML = plansPage()
      scroller.scrollTop = y
      if (keyboard) scroller.querySelector('.lot.on')?.focus({ preventScroll: true })
      urlState()
      return
    }
    case 'tower':
      select(towerById(arg))
      return
    case 'visit':
      select(towerById(arg), +num)
      return
    case 'other': {
      n = clamp(n + Number(arg), 1, t.count)
      remembered[t.id] = n
      exterior()
      paintPanel()
      urlState()
      return
    }
    case 'level':
      select(t, +arg, !panel.open)
      return
    case 'step':
      step(Number(arg))
      return
    case 'amenityFilm':
      openPanel('watch', Number(arg), true, 28)
      return
    case 'close':
      closePanel()
      return
    case 'previous': {
      const old = backStack.pop()
      if (!old) return closePanel()
      ;[tab, idx, startAt, crestBand] = old
      paintPanel()
      urlState()
      return
    }
    case 'zoomPhoto': {
      const area = panel.querySelector('.zoomArea')
      const zoom = area.classList.toggle('enlarged')
      area.setAttribute('aria-pressed', String(zoom))
      panel.querySelector('.zoomBadge').textContent = zoom ? 'Tap to fit' : 'Tap to zoom'
      area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
      area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
      return
    }
    case 'prevPhoto':
    case 'nextPhoto':
      openPanel('gallery', (idx + (key === 'nextPhoto' ? 1 : -1) + photos.length) % photos.length)
      return
    case 'share':
      share()
      return
    default:
      if (Object.hasOwn(sections, key)) openPanel(key, Number(arg) || 0)
  }
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-action]')
  if (a) act(a.dataset.action)
})
document.addEventListener(
  'error',
  (e) => {
    const img = e.target
    if (img.tagName !== 'IMG') return
    if (img.classList.contains('full') && !img.dataset.fallback) {
      img.dataset.fallback = 'true'
      img.src = 'estate/images/' + photos[idx].preview
      panel.querySelector('.zoomBadge').textContent = 'Preview only'
    }
    if (img.id === 'sky' && !img.dataset.fallback) {
      img.dataset.fallback = 'true'
      img.src = 'estate/images/world-sm.webp'
    }
  },
  true,
)
// On touch screens the browser can suppress the first click after a swipe.
// Consume only a short, single-finger tap ending on the same floor control.
let floorTap
hud.addEventListener(
  'touchstart',
  (e) => {
    const button = e.target.closest('button[data-action]')
    const { clientX, clientY } = e.touches[0]
    floorTap = button && e.touches.length === 1 ? { button, clientX, clientY } : null
  },
  { passive: true },
)
hud.addEventListener('touchcancel', () => {
  floorTap = null
})
hud.addEventListener(
  'touchend',
  (e) => {
    const tap = floorTap
    floorTap = null
    if (!tap || !e.cancelable || e.touches.length) return
    const { clientX, clientY } = e.changedTouches[0]
    if (
      Math.hypot(tap.clientX - clientX, tap.clientY - clientY) > 9 ||
      !tap.button.contains(document.elementFromPoint(clientX, clientY))
    )
      return
    e.preventDefault()
    tap.button.click()
  },
  { passive: false },
)
let photoTouch
panel.addEventListener(
  'touchstart',
  (e) => {
    photoTouch =
      tab === 'gallery' && e.touches.length === 1 && e.target.closest('[data-action]') ? e.touches[0] : null
  },
  { passive: true },
)
panel.addEventListener(
  'touchend',
  (e) => {
    if (!photoTouch || tab !== 'gallery') return
    const dx = e.changedTouches[0].clientX - photoTouch.clientX
    const dy = e.changedTouches[0].clientY - photoTouch.clientY
    photoTouch = null
    const control = e.target.closest('[data-action]')
    if (!control) return
    // Chromium can suppress the click on the first tap following a fast swipe.
    // Consume a stationary tap once, leaving native pan and pinch gestures alone.
    if (
      e.cancelable &&
      Math.hypot(dx, dy) < 8 &&
      control.contains(document.elementFromPoint(e.changedTouches[0].clientX, e.changedTouches[0].clientY))
    ) {
      e.preventDefault()
      act(control.dataset.action)
    } else if (
      control.matches('.zoomArea:not(.enlarged)') &&
      Math.abs(dx) > 45 &&
      Math.abs(dx) > 1.5 * Math.abs(dy)
    ) {
      if (e.cancelable) e.preventDefault()
      act(dx < 0 ? 'nextPhoto' : 'prevPhoto')
    }
  },
  { passive: false },
)
panel.addEventListener('click', (e) => {
  if (e.target !== panel) return
  const r = panel.getBoundingClientRect()
  if (e.clientX < r.x || e.clientX > r.right || e.clientY < r.y || e.clientY > r.bottom) closePanel()
})
panel.addEventListener('cancel', (e) => {
  e.preventDefault()
  closePanel()
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'motion') {
    reduced = e.target.checked
    localStorage.setItem('wt-motion', reduced)
    lens.reduce(reduced)
    shell.classList.toggle('reduced', reduced)
  }
})
// Preserve the native slider during a drag. Re-rendering it on the input
// event would drop pointer capture and jump to the old value.
hud.addEventListener('input', (e) => {
  if (e.target.type !== 'range') return
  const v = Number(e.target.value)
  n = v
  remembered[t.id] = n
  scene.dataset.wing = currentFlat().code
  lens.set(t, n)
  hud.querySelector('h1').textContent = 'Level ' + pad(n)
  hud.querySelector('.floorTitle span').textContent = 'Flat ' + currentFlat().code
  hud.querySelector('.levelBox p').textContent = pad(n) + ' of ' + t.count
  hud.querySelector('.railGlass').style.visibility = 'hidden'
  urlState()
})
hud.addEventListener('change', (e) => {
  if (e.target.type !== 'range') return
  const focused = e.target === document.activeElement
  exterior()
  if (focused) hud.querySelector('input').focus({ preventScroll: true })
})
let last = 0,
  amount = 0,
  direction = 0,
  lastStep = -Infinity
shell.addEventListener(
  'wheel',
  (e) => {
    if (panel.open || picker.visible() || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY))
      return
    e.preventDefault()
    const now = performance.now(),
      next = -Math.sign(e.deltaY),
      gap = now - last
    const delta = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? 120 : 1)
    const initial = gap > 155 || direction !== next || e.deltaMode === 1 || (delta >= 90 && gap > 70)
    if (initial) {
      amount = 0
      lastStep = -Infinity
    }
    direction = next
    last = now
    // Follow sustained movement but ignore the low-speed tail of a trackpad flick.
    if (Number.isFinite(lastStep) && delta < 3) return
    amount += delta
    if (now - lastStep >= 90 && amount >= (Number.isFinite(lastStep) ? 88 : 30)) {
      lastStep = now
      amount = 0
      if (n) step(next)
      else {
        const hit = lens.at(e.clientX, e.clientY)
        select(hit?.t || t, hit?.n)
      }
    }
  },
  { passive: false },
)
window.addEventListener('keydown', (e) => {
  if (inside.active() || picker.visible()) return
  if (panel.open) {
    if (e.target.closest('.zoomArea') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      act('zoomPhoto')
      return
    }
    if (e.target.closest('.lot') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      act(e.target.closest('.lot').dataset.action)
      return
    }
    if (tab === 'gallery' && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      act(e.key === 'ArrowRight' ? 'nextPhoto' : 'prevPhoto')
    }
    return
  }
  if (e.target.matches('input')) return
  if (e.key === 'Escape' && n) home()
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(e.key)) {
    e.preventDefault()
    step((e.key.endsWith('Up') ? 1 : -1) * (e.key.startsWith('Page') ? 10 : 1))
  }
  if (n && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.shiftKey) {
    e.preventDefault()
    const plans = examples(t, n)
    focusWing(
      plans[(plans.indexOf(currentFlat()) + (e.key === 'ArrowRight' ? 1 : -1) + plans.length) % plans.length]
        .code,
    )
    return
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft')
    select(towers[(towers.indexOf(t) + (e.key === 'ArrowRight' ? 1 : 2)) % 3])
  if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault()
    select(t, e.key === 'Home' ? 1 : t.count)
  }
  if (n && e.key === 'Enter' && !e.target.closest('button,a')) enter()
})
if (document.fullscreenEnabled) {
  $('.utilities').insertAdjacentHTML(
    'beforeend',
    button('full', icon('full', 17), 'round fullscreen', 'Full screen'),
  )
  $('.fullscreen').onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else document.documentElement.requestFullscreen().catch(() => announce('Full screen unavailable'))
  }
}
shell.classList.toggle('reduced', reduced)
window.addEventListener('popstate', readState)
readState()
