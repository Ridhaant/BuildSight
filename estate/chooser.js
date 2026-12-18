import { icon } from '../tour/icons.js'
import { towers } from './towers.js?v=wt1'
import { examples, makeHome } from './layout.js?v=flats3'
import { drawing } from './plan-art.js?v=flats3'

const pad = (n) => String(n).padStart(2, '0')
const picker = document.getElementById('flatPicker')
const templates = { sand: 'Sand', jade: 'Jade', umber: 'Umber' }
const roomNames = {
  living: 'Living room',
  main: 'Main bedroom',
  kitchen: 'Kitchen',
  balcony: 'Balcony',
  entry: 'Entrance hall',
  dining: 'Dining room',
}
const tab = (key, title, current) =>
  `<button type="button" data-pick="${key}" aria-pressed="${current}">${title}</button>`
export function chooser({ visit, dismiss, update, share }) {
  let tower,
    level,
    wing,
    room,
    filter = 0
  const memory = {}
  const visible = () => picker.open
  function card(plan) {
    const u = makeHome(tower, level, plan.code)
    const current = plan.code === wing
    return `<button class="flatCard ${current ? 'activeFlat' : ''}" type="button" data-pick="visit:${plan.code}" aria-label="Enter flat ${plan.code}, ${plan.beds} BHK, ${templates[u.style]} interior, ${roomNames[room]}">
        <span class="planThumb">${drawing(u)}</span>
        <span class="flatName"><strong>${plan.code}</strong><span>${plan.beds} BHK</span>${icon('arrow', 18)}</span>
        <span class="flatStyle"><i class="palette ${u.style}"></i>${templates[u.style]} interior</span>
    </button>`
  }
  function drawList() {
    const plans = examples(tower, level).filter((p) => !filter || p.beds === filter)
    picker.querySelector('.flatList').innerHTML = plans.map(card).join('')
    picker.querySelector('.pickSummary').textContent = plans.length + ' layouts · Level ' + pad(level)
    picker.querySelector('.flatList').scrollTop = 0
    picker.querySelector('.pickFooter').textContent =
      'Illustrative models. Layouts and views may differ from actual flats.'
    update()
  }
  function controls() {
    picker.querySelector('.pickTowers').innerHTML = towers
      .map((t) => tab('tower:' + t.id, t.name, tower === t))
      .join('')
    picker.querySelector('.pickFloors').innerHTML =
      `<button type="button" aria-label="Lower floor" data-pick="step:-1" ${level === 1 ? 'disabled' : ''}>${icon('minus', 16)}</button>
       <label class="floorField">Level<select aria-label="Choose floor" id="pickLevel">${Array.from({ length: tower.count }, (_, i) => `<option value="${i + 1}" ${level === i + 1 ? 'selected' : ''}>${pad(i + 1)}</option>`).join('')}</select>${icon('down', 13)}</label>
       <button type="button" aria-label="Higher floor" data-pick="step:1" ${level === tower.count ? 'disabled' : ''}>${icon('plus', 16)}</button>`
    picker.querySelector('.pickBedrooms').innerHTML = [0, 3, 4]
      .map((v) => tab('beds:' + v, v ? v + ' BHK' : 'All', filter === v))
      .join('')
    drawList()
  }
  function show(t, n, code, initial = 'living', beds = 0) {
    tower = t
    level = n
    wing = code
    filter = [3, 4].includes(+beds) ? +beds : 0
    room = Object.hasOwn(roomNames, initial) ? initial : 'living'
    memory[t.id] = level
    picker.innerHTML = `<div class="pickHeader">
      <div><div class="cap">The World Towers</div><h2 id="picker-title">Choose a flat</h2></div>
      <button data-pick="share" class="circle" aria-label="Share flat choices">${icon('share', 17)}</button>
      <button data-pick="close" class="circle" aria-label="Close flat choices">${icon('close', 19)}</button>
    </div>
    <div class="pickFilters"><div class="pickTowers" role="group" aria-label="Tower"></div>
    <div class="pickFloors"></div>
    <div class="pickBedrooms" role="group" aria-label="Bedrooms"></div>
      <label class="pickStart"><span>Start in</span><select id="pickRoom" aria-label="Starting room">${Object.entries(
        roomNames,
      )
        .map(([id, name]) => `<option value="${id}" ${room === id ? 'selected' : ''}>${name}</option>`)
        .join('')}</select></label></div>
    <div class="pickSub"><span class="pickSummary" role="status"></span><span>Tap a plan to enter</span></div>
    <div class="flatList"></div><div class="pickFooter"></div>`
    if (!picker.open) picker.showModal()
    controls()
    picker.querySelector('.pickTowers [aria-pressed=true]').focus({ preventScroll: true })
  }
  function close(resume = true) {
    if (!picker.open) return
    picker.close()
    picker.innerHTML = ''
    if (resume) dismiss()
  }
  function hash() {
    const p = new URLSearchParams({ tower: tower.id, level, section: 'flats' })
    if (filter) p.set('beds', filter)
    if (room !== 'living') p.set('room', room)
    if (wing) p.set('wing', wing)
    return '#' + p
  }
  picker.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })
  picker.addEventListener('click', (e) => {
    if (e.target === picker) {
      const r = picker.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
      return
    }
    const control = e.target.closest('[data-pick]')
    if (!control) return
    const [key, val] = control.dataset.pick.split(':')
    if (key === 'close') return close()
    if (key === 'share') return share(hash())
    if (key === 'visit') {
      close(false)
      visit(tower, level, val, room)
      return
    }
    if (key === 'tower') {
      const dest = towers.find((t) => t.id === val)
      if (dest === tower) return
      tower = dest
      level = memory[tower.id] || Math.min(level, tower.count)
      wing = ''
    }
    if (key === 'step') level = Math.max(1, Math.min(level + Number(val), tower.count))
    if (key === 'beds') filter = Number(val)
    memory[tower.id] = level
    controls()
    const next =
      picker.querySelector('[data-pick="' + key + ':' + val + '"]:enabled') ||
      picker.querySelector('#pickLevel')
    next?.focus({ preventScroll: true })
  })
  picker.addEventListener('change', (e) => {
    if (e.target.id === 'pickLevel') {
      level = Number(e.target.value)
      memory[tower.id] = level
      controls()
      picker.querySelector('#pickLevel').focus({ preventScroll: true })
    }
    if (e.target.id === 'pickRoom') {
      room = e.target.value
      drawList()
    }
  })
  return { show, close, visible, hash }
}
