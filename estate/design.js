import { icon } from '../tour/icons.js'
import { tapButtons } from './tap.js?v=motion2'

// Positions in the compact shared design code are fixed across all flats.
const original = [0, 0, 0, 0, 0]
const collections = [
  ['Original', original, ['#fbf6ee', '#ae835d', '#425269']],
  ['Seaside', [2, 1, 1, 1, 3], ['#a3b19b', '#cba57d', '#e2d0af']],
  ['Terracotta', [1, 2, 2, 2, 2], ['#e4cfb6', '#845039', '#c3744d']],
  ['Indigo', [5, 1, 2, 1, 3], ['#425269', '#cba57d', '#e2d0af']],
  ['Monsoon', [4, 3, 3, 2, 1], ['#9bb2c2', '#393538', '#39776d']],
]
const groups = [
  ['Looks', collections],
  [
    'Paint',
    [
      ['Original', '#faf8f5'],
      ['Limestone', '#e4cfb6'],
      ['Sage', '#a3b19b'],
      ['Clay', '#c8886f'],
      ['Mist', '#9bb2c2'],
      ['Ink', '#425269'],
    ],
  ],
  [
    'Floor',
    [
      ['Original', '#d5d4d2'],
      ['White oak', '#cba57d'],
      ['Calacatta', '#f6f2ea'],
      ['Nero marble', '#393538'],
    ],
  ],
  [
    'Wood',
    [
      ['Original', '#aa7958'],
      ['Blonde oak', '#d8b691'],
      ['Walnut', '#845039'],
      ['Smoked ash', '#4b4645'],
    ],
  ],
  ['Furniture', [['Original'], ['Retreat'], ['Gallery']]],
  [
    'Fabric',
    [
      ['Original', '#537086'],
      ['Lagoon', '#39776d'],
      ['Sienna', '#c3744d'],
      ['Flax', '#e2d0af'],
    ],
  ],
  ['Light', []],
]
const details = [
  'Complete palettes for this home',
  'Walls and feature panels',
  'Living areas and bedrooms',
  'Doors, cabinets and woodwork',
  'Living room seating',
  'Sofas, cushions and chairs',
  'Time of day',
]
const names = ['Home', 'Paint', 'Flooring', 'Joinery', 'Living room', 'Fabric', 'Light']
const code = (d) => d.join('.')
function decode(raw) {
  const bits = String(raw || '').split('.')
  return original.map((_, i) => {
    const v = bits[i] || ''
    if (i === 0 && /^x[0-9a-f]{6}$/i.test(v)) return '#' + v.slice(1)
    return /^\d$/.test(v) && Number(v) < groups[i + 1][1].length ? Number(v) : 0
  })
}
const sofas = [
  'M5 17V9Q5 6 9 6H35Q39 6 39 9V17M6 22v3m32-3v3M16 6v10m12-10v10M7 17h30M7 16a3 3 0 00-6 0v6h42v-6a3 3 0 00-6 0',
  'M6 19V9q0-4 4-4h23q4 0 4 4v8M4 14h28q2 0 2 2v8H2v-8q0-2 2-2Zm31-2h5q2 0 2 2v7h-7M18 5v9M7 19h22M6 24v2m24-2v2',
  'M4 15V9q0-4 5-4h26q5 0 5 4v6M9 15h26M5 12q4 0 4 4v3h26v-3q0-4 4-4t4 4v3q0 4-5 4H6q-5 0-5-4v-3q0-4 4-4ZM8 23v3m28-3v3M22 5v10',
]
export const brush =
  '<svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><rect x="3" y="3" width="15" height="7" rx="2"/><path d="M18 6.5h3v6l-10 2v2"/><rect x="9.5" y="16" width="3" height="6" rx="1"/></svg>'
export function timeLabel(hour) {
  const m = Math.round(hour * 60)
  return (Math.floor(m / 60) % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (m >= 720 ? ' PM' : ' AM')
}
export function designStudio(root, apply, change, light, setLight) {
  const panel = document.getElementById('designStudio')
  let draft = [...original],
    previous = [],
    category = 0,
    compare = false,
    custom = '#b59784'
  const shown = () => !panel.hidden
  const linked = () => (draft.some(Boolean) ? { decor: code(draft).replace('#', 'x') } : {})
  function present(commit = true) {
    apply(compare ? original : draft)
    if (commit) change()
  }
  function load(raw) {
    draft = decode(raw)
    previous = []
    category = 0
    compare = false
    if (typeof draft[0] === 'string') custom = draft[0]
  }
  const activeIndex = () =>
    category === 0 ? collections.findIndex(([, values]) => code(values) === code(draft)) : draft[category - 1]
  function choice([name, c, colors], i) {
    let sample
    if (category === 0)
      sample =
        '<i class="strips">' + colors.map((h) => '<b style="background:' + h + '"></b>').join('') + '</i>'
    else if (category === 4)
      sample =
        '<svg width="46" height="32" viewBox="0 0 44 30" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.45"><path d="' +
        sofas[i] +
        '"/></svg>'
    else sample = '<i style="background-color:' + c + '" class="swatch s' + category + '"></i>'
    return (
      '<button type="button" data-style="pick:' +
      i +
      '" aria-pressed="' +
      (i === activeIndex()) +
      '">' +
      sample +
      '<span>' +
      name +
      '</span></button>'
    )
  }
  function status() {
    const changed = draft.some(Boolean)
    panel.querySelector('[data-style="undo"]').disabled = !previous.length
    panel.querySelector('[data-style="clear"]').disabled = !changed
    const toggle = panel.querySelector('[data-style="compare"]')
    toggle.disabled = !changed
    toggle.textContent = compare ? 'Show mine' : 'Compare'
    toggle.setAttribute('aria-pressed', String(compare))
    panel.querySelector('.styleHelp').textContent = compare
      ? 'Viewing the original interior'
      : details[category]
    for (const b of panel.querySelectorAll('[data-style^="pick:"]'))
      b.setAttribute('aria-pressed', String(Number(b.dataset.style.split(':')[1]) === activeIndex()))
    const chip = panel.querySelector('.customTint')
    if (chip) {
      chip.classList.toggle('picked', typeof draft[0] === 'string')
      chip.style.setProperty('--picked', custom)
    }
    const out = panel.querySelector('output')
    if (out) {
      const [hour, on] = light()
      out.textContent = timeLabel(hour)
      panel.querySelector('input[type=range]').value = hour
      panel.querySelector('input[type=range]').setAttribute('aria-valuetext', timeLabel(hour))
      const lamp = panel.querySelector('[data-style="lamps"]')
      lamp.textContent = on ? 'Lights on' : 'Lights off'
      lamp.setAttribute('aria-pressed', String(on))
    }
  }
  function showCategory() {
    panel
      .querySelectorAll('.styleTabs button')
      .forEach((b, i) => b.setAttribute('aria-pressed', String(i === category)))
    const row = panel.querySelector('.styleOptions')
    row.dataset.kind = names[category]
    if (category === 6)
      row.innerHTML =
        '<div class="studioClock"><div><output></output><button data-style="lamps"></button></div><input aria-label="Design time of day" type="range" min="6" max="22" step=".25"></div>'
    else
      row.innerHTML =
        groups[category][1].map(choice).join('') +
        (category === 1
          ? '<label class="customTint"><i></i><input type="color" aria-label="Custom wall colour" value="' +
            custom +
            '"><span>Custom</span></label>'
          : '')
    row.scrollLeft = 0
    status()
  }
  function open() {
    compare = false
    panel.innerHTML = `<div class="styleHeader"><h3>${brush} Design</h3>
    <button data-style="undo" aria-label="Undo design change">${icon('replay', 16)}</button>
    <button data-style="clear">Reset</button><button data-style="compare"></button>
    <button data-style="done">Done</button></div>
    <div class="styleTabs">${groups.map(([name], i) => '<button data-style="tab:' + i + '">' + name + '</button>').join('')}</div>
    <div class="styleOptions"></div><div class="styleHelp" role="status"></div>`
    panel.hidden = false
    root.classList.add('designing')
    showCategory()
    panel
      .querySelector('[data-style="tab:' + category + '"]')
      .scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  function close() {
    if (!shown()) return
    compare = false
    if (typeof draft[0] === 'string') custom = draft[0]
    apply(draft)
    panel.hidden = true
    root.classList.remove('designing')
  }
  function select(d) {
    compare = false
    if (code(draft) !== code(d)) {
      previous.push(draft)
      if (previous.length > 40) previous.shift()
    }
    draft = d
    if (typeof draft[0] === 'string') custom = draft[0]
    present()
    status()
  }
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-style]')
    if (!b || b.disabled) return
    const [cmd, arg] = b.dataset.style.split(':')
    const i = Number(arg)
    if (cmd === 'tab') {
      category = i
      b.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      showCategory()
    } else if (cmd === 'pick') {
      const next = [...draft]
      if (category) next[category - 1] = i
      select(category ? next : [...collections[i][1]])
    } else if (cmd === 'compare') {
      compare = !compare
      present(false)
      status()
    } else if (cmd === 'done') {
      close()
      root
        .querySelector(
          root.classList.contains('planView')
            ? '#walkBar [data-walk=design]'
            : '#walkTools [data-walk=design]',
        )
        ?.focus({ preventScroll: true })
    } else if (cmd === 'undo' && previous.length) {
      draft = previous.pop()
      if (typeof draft[0] === 'string') custom = draft[0]
      compare = false
      present()
      showCategory()
    } else if (cmd === 'clear') select([...original])
    else if (cmd === 'lamps') {
      const [h, on] = light()
      setLight(h, !on)
      status()
    }
  })
  panel.addEventListener('input', (e) => {
    if (e.target.type === 'color') {
      compare = false
      custom = e.target.value
      apply([custom, ...draft.slice(1)])
    } else if (e.target.type === 'range') {
      setLight(Number(e.target.value), light()[1], false)
      status()
    }
  })
  panel.addEventListener('change', (e) => {
    if (e.target.type === 'color') select([e.target.value, ...draft.slice(1)])
    else if (e.target.type === 'range') change()
  })
  tapButtons(panel, 'button[data-style]')
  return { open, close, shown, linked, load, apply: () => apply(draft) }
}
