// Approximate room geometry for the two interactive models, in metres.
// Keep geometry, the mini plan, the walkable bounds and room names together.
export const facilities = [
  ['lobby', 'Arrival lobby'],
  ['lifts', 'Lift lobby'],
  ['garden', 'Podium garden'],
  ['pool', 'Swimming pool'],
  ['gym', 'Fitness studio'],
  ['spa', 'Spa'],
  ['roof', 'Sky terrace'],
].map(([id, name]) => ({ id, name, media: id }))

export function examples(t, level) {
  return t.plans.filter((p, i) => t.id !== 'crest' || !(level >= 19 ? [0, 2] : [1, 3]).includes(i))
}
// Design studies for the virtual tour. The brochure describes the wing and
// bedroom count. Finish palettes and room geometry belong to these models.
const finishes = {
  one: { W1: 'sand', W2: 'jade', N1: 'umber', N2: 'sand', E1: 'umber', E2: 'jade' },
  view: { A1: 'sand', A2: 'umber', B1: 'jade', B2: 'sand', C1: 'umber', C2: 'jade' },
  crest: { E1: 'jade', E2: 'umber', E3: 'sand', W1: 'sand', W2: 'jade' },
}
export function makeHome(t, level, code) {
  const plans = examples(t, level)
  const plan =
    plans.find((p) => p.code === code) ||
    plans.find((p) => p.beds === (t.id === 'view' || t.id === 'crest' || level >= 44 ? 4 : 3)) ||
    plans[0]
  const big = plan.beds === 4,
    w = big ? 19.5 : 15
  const style = finishes[t.id][plan.code]
  const dining = (big ? 8.5 : 5.5) + { sand: 0, umber: 0.4, jade: -0.3 }[style]
  const mirrorX = /^[EA]/.test(plan.code),
    mirrorZ = plan.code.endsWith('2')
  const sides = [mirrorX ? 'east' : 'west', mirrorZ ? 'south' : 'north']
  const rooms = []
  const add = (id, name, rect, media = id, opening = '') => {
    const [x, z, a, b] = rect
    rooms.push({
      id,
      name,
      media,
      rect: [mirrorX ? w - x - a : x, mirrorZ ? 10 - z - b : z, a, b],
      view: opening ? { opening, media: sides[opening === 'window' && id !== 'living' ? 1 : 0] } : null,
    })
  }
  add('living', 'Living room', [1.5, 4, dining - 1.5, 6], 'living', 'window')
  add('dining', 'Dining room', [dining, 4, w - 4.5 - dining, 3.5])
  add('kitchen', 'Kitchen', [w - 4.5, 4, 4.5, 3.5])
  add('entry', 'Entrance hall', [w - 3, 7.5, 3, 2.5])
  add('shower', 'Shower room', [big ? 13 : 8.5, 7.5, 3.5, 2.5], 'bath')
  add('bath', 'Bathroom', [big ? 10 : 5.5, 7.5, 3, 2.5], 'bath')
  if (big) add('fourth', 'Guest bedroom', [15, 0, 4.5, 4], 'second', 'window')
  add('third', 'Twin bedroom', [10.5, 0, 4.5, 4], 'third', 'window')
  add('second', 'Second bedroom', [6, 0, 4.5, 4], 'second', 'window')
  add('main', 'Main bedroom', [0, 0, 6, 4], 'main', 'window')
  add('balcony', 'Balcony', [0, 4, 1.5, 6], 'balcony', 'balcony')
  return {
    id: [t.id, level, plan.code, plan.beds].join('-'),
    width: w,
    height: 10,
    beds: plan.beds,
    style,
    sides,
    rooms,
    plan,
  }
}
export function planSVG(unit, room) {
  return `<svg viewBox="-0.25 -0.25 ${unit.width + 0.5} 10.5" class="livePlan" aria-label="Room map">
 <rect x="0" y="0" width="${unit.width}" height="10" fill="#c9c3b6"/>
 ${unit.rooms
   .map((r, i) => {
     const [x, y, w, d] = r.rect
     return `<g data-walk="room:${r.id}" class="${r === room ? 'here' : ''}"><title>${r.name}</title>
 <rect x="${x}" y="${y}" width="${w}" height="${d}"/>
 <text x="${x + w / 2}" y="${y + d / 2}">${i + 1}</text></g>`
   })
   .join('')}
 <g class="avatar" pointer-events="none"><path d="M0 0L-.55 -1.28L.55 -1.28Z" fill="#d28b27"/><circle r=".3" fill="#c27b14" stroke="white" stroke-width=".12"/></g>
 </svg>`
}
