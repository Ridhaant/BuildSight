// Coordinates match the walker's x,z in metres, including mirrored stacks.
// The rectangles describe model zones, not measured carpet areas. In
// particular, the open plan can include circulation space between zones.
const decimal = (n) => +n.toFixed(2)
const size = ({ rect: [, , w, h] }) => `${decimal(w)} × ${decimal(h)} m · ${decimal(w * h)} m²`

function dimensions(w, h) {
  const line = (d, gap) => `
    <path d="M0 -.25V-1.16 M${d} -.25V-1.16 M-.15 -.83H${d / 2 - gap}M${d / 2 + gap} -.83H${d + 0.15}
      M-.17 -.66l.34 -.34M${d - 0.17} -.66l.34 -.34"/>
    <text x="${d / 2}" y="-.8">${d} m</text>`
  return `<g class="bpDims">${line(w, 1.67)}
    <g transform="translate(0 ${h}) rotate(-90)">${line(h, 1.28)}</g></g>`
}

function partitions(u) {
  // Draw the pocket door openings on the corridor side, in the same
  // positions as walk/flat.js. Dashed lines separate open living areas.
  const east = u.sides[0] === 'east',
    south = u.sides[1] === 'south'
  const walls = [],
    glass = [],
    zones = []
  for (const r of u.rooms) {
    const [x, z, w, h] = r.rect
    const lx = east ? u.width - x - w : x
    const bath = r.media === 'bath'
    if (bath || (r.view && r.id !== 'living' && r.id !== 'balcony')) {
      const y = bath ? (south ? z + h : z) : south ? z : z + h
      const door = east ? x + 0.84 : x + w - 0.84
      walls.push(
        `M${x} ${z}v${h} M${x + w} ${z}v${h} M${x} ${y}H${door - 0.56} M${door + 0.56} ${y}H${x + w}`,
      )
      glass.push(`M${door - 0.56} ${y - 0.11}v.22 M${door + 0.56} ${y - 0.11}v.22`)
      if (!bath) {
        const edge = south ? u.height - 0.16 : 0.16
        glass.push(`M${x + 0.26} ${edge}h${w - 0.52} M${x + w / 2} ${edge - 0.14}v.28`)
      }
    } else if (r.id === 'balcony') {
      const pane = east ? x : x + w
      const sign = south ? -1 : 1
      glass.push(`M${pane} ${z + (south ? h : 0)}v${1.4 * sign}m0 ${2 * sign}v${2.6 * sign}`)
      glass.push(`M${east ? x + w - 0.18 : x + 0.18} ${z}v${h}`)
    } else if (r.id === 'dining' || r.id === 'kitchen') {
      const edge = east ? u.width - lx : lx
      zones.push(`M${edge} ${z}v${h}`)
      if (r.id === 'kitchen') zones.push(`M${east ? 0 : u.width} ${south ? z : z + h}h${east ? 3 : -3}`)
    }
  }
  return `<g class="bpWalls" pointer-events="none">
    <rect width="${u.width}" height="${u.height}"/>
    <path d="${walls.join(' ')}"/>
    <path class="bpGlazing" d="${glass.join(' ')}"/>
    <path class="bpZones" d="${zones.join(' ')}"/>
  </g>`
}

export function blueprint(u, room) {
  const { width: w, height: h } = u
  const active = u.rooms.find((r) => r.id === room?.id) || u.rooms[0]
  const tiles = u.rooms
    .map((r, i) => {
      const [x, z, a, b] = r.rect
      const cy = z + (r.id === 'balcony' ? (u.sides[1] === 'south' ? 0.24 : 0.76) : 0.5) * b
      return `<g data-walk="room:${r.id}" class="bpRoom${r === active ? ' here' : ''}">
      <title>${r.name} · Approx. ${size(r)}</title>
      <rect x="${x}" y="${z}" width="${a}" height="${b}"/>
      <g transform="translate(${x + a / 2} ${cy})" pointer-events="none">
        <circle r=".6"/><text y=".02">${i + 1}</text>
      </g>
    </g>`
    })
    .join('')
  // The numbered buttons immediately below the figure also provide native
  // keyboard controls and room names for the same destinations.
  return `<figure class="roomBlueprint">
    <svg viewBox="-1.75 -1.65 ${w + 2.35} ${h + 2.25}" role="img" aria-label="Flat ${u.plan.code} room map, approximately ${w} by ${h} metres. Select a room by number below.">
      ${dimensions(w, h)}${tiles}${partitions(u)}
      <g class="avatar" pointer-events="none" transform="translate(${active.rect[0] + 0.55} ${active.rect[1] + 0.55})">
        <path d="M0 0L-.78 -1.16Q0 -1.62 .78 -1.16Z" fill="#ffce78" fill-opacity=".55"/>
        <circle r=".36" fill="#ffd288" stroke="#092033" stroke-width=".13"/>
      </g>
    </svg>
    <figcaption>
      <div><strong>${active.name}</strong><span>${size(active)}</span></div>
      <small>Approx. model dimensions · ${decimal(w * h)} m² incl. balcony</small>
    </figcaption>
  </figure>`
}
