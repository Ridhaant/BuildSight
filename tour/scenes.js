import { icon } from './icons.js'
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
export const hotspot = (item, active, x, y, i) =>
  `<button aria-label="${item.name}" data-do="spot:${item.id}" class="hot ${active ? 'chosen' : ''}" style="left:${x}%;top:${y}%"><b>${i + 1}</b><span>${item.name}</span></button>`
export function targets(p, cam) {
  const { x, rows } = cam
  return `<svg class="targets" viewBox="0 0 1672 941" aria-label="Choose a visible side and floor">${[
    'west',
    'south',
  ]
    .map((side, k) =>
      rows
        .slice(1)
        .map((b, i) => {
          const f = p.floors.at(-1 - i),
            t = rows[i]
          return `<polygon data-do="hit:${side}:${f.id}" aria-label="${cap(side)} floor ${f.level}" role="button" tabindex="0" points="${x[k]},${t[k]} ${x[k + 1]},${t[k + 1]} ${x[k + 1]},${b[k + 1]} ${x[k]},${b[k]}"><title>${cap(side)} · Floor ${f.level}</title></polygon>`
        })
        .join(''),
    )
    .join('')}</svg>`
}
export function mapScene(p, selected, plan) {
  const lines = (v) =>
    Array.from(
      { length: 12 },
      (_, n) => `<path d="${v ? 'M' + (202 + n * 79) + ' -100v1250' : 'M180 ' + n * 90 + 'h1060'}"/>`,
    ).join('')
  return `<div class="map">
 <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
 ${
   plan
     ? `<image href="${plan}" width="1000" height="1000"/>`
     : p.demo
       ? `<defs><pattern id="blocks" width="79" height="90" x="202" patternUnits="userSpaceOnUse"><rect width="79" height="90" fill="#e2dccf"/><path d="M10 12h32v24H10zM49 12h19v64H49zM10 46h30v31H10z" fill="#d2cbbd"/></pattern></defs>
 <rect width="1000" height="1000" fill="url(#blocks)"/>
 <g fill="none" stroke="#f8f6ef" stroke-width="10">${lines(1)}${lines(0)}</g>
 <path fill="#a5bfba" stroke="#fff7e7" stroke-width="20" d="M-10 -10H62L190 285 211 592 114 1000H-10Z"/>
 <path fill="#a6b79a" d="M687 368h219v255H687z"/><path stroke="#efedde" stroke-width="6" fill="none" d="M688 368l107 186 108 70m-214 0 215-256"/>
 <path fill="none" stroke="#f8f6ef" stroke-width="18" d="M240 0l62 461 424 242 274 53M0 178h1000"/>`
       : ''
 }
 <path fill="none" stroke="#80725f" stroke-width="3" stroke-dasharray="6 5" d="M500 500L${500 + selected.x} ${500 + selected.y}"/>
 </svg>
 <div class="site">${icon('building', 22)}<span>${p.name}</span></div>
 ${p.landmarks.map((a, i) => hotspot(a, selected === a, 50 + a.x / 10, 50 + a.y / 10, i)).join('')}
 <strong class="north">↑ N</strong></div>`
}
export function roomPlan(u, r) {
  return `<div class="roomPlan" style="aspect-ratio:${u.width}/${u.height}">${u.rooms
    .map((a) => {
      const [x, y, w, h] = a.rect
      return `<button class="${a === r ? 'selected' : ''}" data-do="room:${a.id}" aria-label="${a.name}" title="${a.name} · ${w} × ${h} m" style="left:${(100 * x) / u.width}%;top:${(100 * y) / u.height}%;width:${(100 * w) / u.width}%;height:${(100 * h) / u.height}%">${a === r ? '<i></i>' : ''}<span>${a.short}</span></button>`
    })
    .join('')}</div>`
}
export function floorPlan(f, side) {
  const card = (u) =>
    `<button data-do="unit:${u.id}" class="${u.sides.includes(side) ? 'match' : ''}" style="flex:${u.width}" title="${u.width} × ${u.height} m">${u.rooms
      .map((r) => {
        let [x, y, w, h] = r.rect
        return `<i style="left:${(100 * x) / u.width}%;top:${(100 * y) / u.height}%;width:${(100 * w) / u.width}%;height:${(100 * h) / u.height}%"></i>`
      })
      .join('')}<span>${u.id} <small>${u.width} × ${u.height} m</small></span></button>`
  return `<div class="plate"><div>${f.units
    .filter((u) => u.sides.includes('north'))
    .map(card)
    .join('')}</div><p>${f.core || 'Common passage'}</p><div>${f.units
    .filter((u) => !u.sides.includes('north'))
    .map(card)
    .join('')}</div></div>`
}
