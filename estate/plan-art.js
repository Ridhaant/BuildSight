// Metres, viewed from above. Draw in the same local coordinate system as
// walk/flat.js, then mirror the whole drawing once for the chosen wing.
let serial = 0
const finishes = {
  sand: ['#dcb995', '#af825d', '#be8752', '#6f8378', '#e6d5b9'],
  jade: ['#ccb593', '#926e53', '#4e7c74', '#8faba3', '#c4d1c5'],
  umber: ['#c7a182', '#865d45', '#984f3e', '#667582', '#dbbeaa'],
}
const ink = '#343e3c',
  line = '#746a5e',
  paper = '#fffcf2',
  shadow = '#46392c38',
  glass = '#bfdedf'
const box = (x, y, w, h, fill, r = 0, stroke = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}"/>`
const disc = (x, y, r, fill, stroke = 'none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`
const pen = (d, stroke = ink, width = 0.06) =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none"/>`
const group = (x, y, contents) => `<g transform="translate(${x} ${y})">${contents}</g>`

export function drawing(u) {
  const id = 'flat-plan-' + ++serial + '-'
  const use = (name, x = 0, y = 0, angle = 0, scale = 1) =>
    `<use href="#${id}${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`
  const ref = (name) => `url(#${id}${name})`
  const [oak, wood, accent, cloth, rug] = finishes[u.style] || finishes.sand
  const sx = u.sides[0] === 'east' ? -1 : 1,
    sy = u.sides[1] === 'south' ? -1 : 1
  const w = u.width,
    h = u.height
  const local = ({ rect: [x, z, a, b] }) => [sx < 0 ? w - x - a : x, sy < 0 ? h - z - b : z, a, b]
  const dims = Object.fromEntries(u.rooms.map((room) => [room.id, local(room)]))
  const [d, , dw] = dims.dining
  const [lx, , lw] = dims.living
  const [ex, , ew] = dims.entry
  const mid = lx + lw / 2,
    front = ex + 0.465 * ew

  function symbol(name, content) {
    return `<g id="${id}${name}">${content}</g>`
  }
  function gradient(name, light, dark) {
    return `<linearGradient id="${id}${name}" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`
  }
  function pattern(name, a, b, content) {
    return `<pattern id="${id}${name}" width="${a}" height="${b}" patternUnits="userSpaceOnUse">${content}</pattern>`
  }
  function rugAt(x, y, a, b) {
    return box(x, y, a, b, rug, 0.035, line) + box(x + 0.11, y + 0.11, a - 0.22, b - 0.22, 'none', 0, paper)
  }
  function bed(b, band) {
    const pillows = b > 1 ? [-b * 0.24, b * 0.24] : [0]
    return (
      box(0.29, -b / 2 + 0.1, 2.26, b, shadow, 0.11) +
      box(0.24, -b / 2, 2.2, b, ref('linen'), 0.08, line) +
      box(0.88, -b / 2, 1.55, b, ref('linen'), 0.05, '#b9afa1') +
      box(1.69, -b / 2, 0.59, b, band, 0.025) +
      pen('M1.81 ' + -b / 2 + 'v' + b, '#ffffff7a', 0.04) +
      pillows
        .map(
          (y) =>
            box(0.35, y - 0.31, 0.46, 0.62, paper, 0.085, '#a3988b') +
            box(0.66, y - 0.21, 0.2, 0.42, cloth, 0.04),
        )
        .join('')
    )
  }
  const defs = [
    gradient('linen', '#fffef8', '#ddd2c1'),
    gradient('stone', '#f9f3e7', '#e8dfd2'),
    gradient('counter', '#fefcf5', '#c1b4a0'),
    pattern(
      'planks',
      2.6,
      0.66,
      box(0, 0, 2.6, 0.66, oak) +
        box(0, 0, 2.6, 0.33, '#ffffff17') +
        pen('M0 .01H2.6M0 .33H2.6M.62 0V.33M1.95 .33V.66', '#78523245', 0.028),
    ),
    pattern('tile', 1.18, 1.18, box(0, 0, 1.18, 1.18, ref('stone'), 0, '#9c91863d')),
    pattern('slats', 0.16, 1, box(0, 0, 0.16, 1, wood) + pen('M0 0V1', '#fbe5c4', 0.035)),
    symbol(
      'plant',
      disc(0.05, 0.07, 0.38, shadow) +
        disc(0, 0, 0.27, '#435540') +
        [0, 72, 144, 216, 288]
          .map(
            (a, i) =>
              `<ellipse cy="-.2" rx=".128" ry=".25" transform="rotate(${a})" fill="${i % 2 ? '#788e52' : '#527247'}"/>`,
          )
          .join('') +
        disc(0, 0, 0.108, '#a3b171'),
    ),
    symbol('main', bed(1.93, accent)),
    symbol('double', bed(1.62, cloth)),
    symbol('single', bed(1, accent)),
    symbol(
      'cabinet',
      box(-0.58, 1.23, 0.5, 1.55, wood, 0, line) + pen('M-.58 1.74h.5M-.58 2.26h.5', '#ecd8bd'),
    ),
    symbol(
      'chair',
      box(-0.26, -0.23, 0.52, 0.49, cloth, 0.11, line) + pen('M-.23 .13q.23 .18 .46 0', ink, 0.074),
    ),
    symbol('place', use('chair', 0, 0.81) + disc(0, 0.4, 0.126, paper)),
    symbol(
      'dining',
      disc(0.08, 0.09, 0.79, shadow) +
        disc(0, 0, 0.63, wood, line) +
        [0, 90, 180, 270].map((a) => use('place', 0, 0, a)).join('') +
        use('plant', 0, 0, 0, 0.42),
    ),
    symbol(
      'sofa',
      box(-1.42, -0.41, 2.99, 1, shadow, 0.14) +
        box(-1.46, -0.47, 2.92, 0.94, ref('linen'), 0.13, line) +
        box(-1.27, -0.44, 2.54, 0.72, paper, 0.09, '#a6957e') +
        pen('M0 -.44V.28', '#a6957e') +
        box(-1.19, -0.095, 0.47, 0.39, accent, 0.09) +
        box(0.73, -0.095, 0.47, 0.39, cloth, 0.09),
    ),
    symbol(
      'shower',
      box(0.095, 0.77, 0.87, 1.56, glass, 0.01, '#659297') +
        pen('M.53 1.78H.11M.97 2.34V1.2', '#476461', 0.06) +
        disc(0.51, 1.78, 0.16, paper, line),
    ),
  ].join('')

  function opening(width, z, direction) {
    // A thin arc indicates the clear passage left open in the 3D model.
    const start = width - 1.4,
      end = width - 0.28
    return (
      pen(`M0 ${z}H${start}M${end} ${z}H${width}`, ink, 0.155) +
      pen(`M${end} ${z}v${direction * 1.12}`, wood, 0.082) +
      pen(`M${start} ${z}a1.12 1.12 0 0 ${direction < 0 ? 1 : 0} 1.12 ${direction * 1.12}`, '#897962', 0.044)
    )
  }
  function bedroom(key) {
    const [x, y, b] = dims[key]
    const twin = key === 'third'
    return group(
      x,
      y,
      box(0, 0, b, 4, ref('planks')) +
        rugAt(0.73, 0.44, 2.5, 3.12) +
        box(0.08, 0.35, 0.22, 3.3, wood) +
        (twin
          ? use('single', 0, 1.28) + use('single', 0, 2.68) + disc(0.54, 1.98, 0.14, wood)
          : use(key === 'main' ? 'main' : 'double', 0, 2) +
            disc(0.57, 0.72, 0.235, paper, line) +
            disc(0.57, 3.29, 0.235, paper, line)) +
        use('cabinet', b) +
        (key === 'main'
          ? box(2.71, 1.27, 0.5, 1.46, ref('linen'), 0.07, line) + use('plant', b - 0.65, 0.6)
          : '') +
        (key === 'second'
          ? box(b - 0.63, 0.18, 0.56, 0.99, wood, 0, line) + use('chair', b - 0.91, 0.72, 90, 0.8)
          : '') +
        pen('M0 0V4', ink, 0.16) +
        opening(b, 4, -1) +
        box(0.08, -0.08, b - 0.16, 0.16, glass, 0, ink) +
        pen(`M${b * 0.33} -.08v.16M${b * 0.66} -.08v.16`, ink, 0.1),
    )
  }
  function bath(key) {
    const [x, z, b, depth] = dims[key]
    return group(
      x,
      z,
      box(0, 0, b, depth, '#d0cfbf') +
        use('shower') +
        box(0.99, 1.84, b - 1.92, 0.54, ref('counter'), 0, line) +
        disc(b / 2, 2.11, 0.18, paper, line) +
        box(b - 0.735, 1.59, 0.48, 0.73, paper, 0.18, line) +
        pen(`M0 2.5V0M${b} 0v2.5`, ink, 0.15) +
        opening(b, 0, 1),
    )
  }
  function terrace() {
    return (
      box(0, 4, 1.5, 6, ref('slats')) +
      use('plant', 0.55, 4.6) +
      use('plant', 0.51, 9.4) +
      use('chair', 0.81, 8.4, 0, 1.36) +
      disc(0.59, 7.69, 0.22, paper, line) +
      pen('M.02 4V10', ink, 0.08) +
      pen('M1.5 4V5.4M1.5 7.4V10', ink, 0.16) +
      pen('M1.45 5.4v1.05M1.55 6.35v1.05', '#678f96', 0.075)
    )
  }
  function living() {
    const mediaX = 3.03,
      width = 2.84
    const cabinetX = lw > 5.5 ? d + 0.27 : 9.5,
      cabinetZ = lw > 5.5 ? 9.71 : 7.24
    return (
      rugAt(lx + 0.16, 6.29, lw - 0.32, 3.42) +
      box(mediaX - width / 2, 4.1, width, 0.34, wood, 0.018, line) +
      pen(`M${mediaX - 0.76} 4.14h1.52`, ink, 0.12) +
      use('sofa', mid, 9.23) +
      disc(mid + 0.07, 8.04, 0.52, shadow) +
      disc(mid, 7.96, 0.49, ref('counter'), line) +
      box(mid - 0.16, 7.83, 0.27, 0.22, wood) +
      use('plant', 1.88, 9.24, 0, 0.76) +
      (lw > 5.5 ? use('plant', 2.41, 9.15, 0, 0.95) : '') +
      use('dining', d + dw / 2, 6) +
      box(cabinetX - 0.66, cabinetZ - 0.165, 1.32, 0.33, wood, 0, line) +
      use('plant', cabinetX + 0.39, cabinetZ, 0, 0.49)
    )
  }
  function services() {
    return (
      group(
        w - 4.5,
        4,
        box(3.72, 0.41, 0.7, 3.05, ref('counter'), 0, line) +
          box(3.87, 0.96, 0.41, 0.52, '#8b999b', 0.04, line) +
          box(3.83, 2.16, 0.48, 0.56, ink, 0.04) +
          box(3.72, 2.78, 0.7, 0.65, wood, 0, line) +
          box(1.75, 1.27, 0.84, 1.52, shadow, 0.05) +
          box(1.64, 1.18, 0.84, 1.52, ref('counter'), 0.04, line) +
          disc(2.06, 1.93, 0.18, accent),
      ) +
      box(w - 0.5, 8.06, 0.39, 1.46, wood) +
      use('plant', w - 0.32, 9.18, 0, 0.48) +
      rugAt(front - 0.51, 8.21, 1.02, 1.26)
    )
  }
  const content =
    box(0, 0, w, h, ref('tile')) +
    terrace() +
    living() +
    services() +
    ['main', 'second', 'third', 'fourth']
      .filter((key) => dims[key])
      .map(bedroom)
      .join('') +
    bath('bath') +
    bath('shower') +
    pen(`M0 0v4M${w} 0V10H${front + 0.59}M${front - 0.59} 10H0`, ink, 0.19) +
    pen(`M${front - 0.59} 10h1.18`, wood, 0.14)
  return `<svg xmlns="http://www.w3.org/2000/svg" class="flatDrawing" aria-hidden="true" width="100%" viewBox="-.16 -.16 ${w + 0.32} ${h + 0.32}" preserveAspectRatio="xMidYMid meet" stroke-width=".048" stroke-linejoin="round">
 <defs>${defs}</defs>
 <g transform="translate(${sx < 0 ? w : 0} ${sy < 0 ? h : 0}) scale(${sx} ${sy})">${content}</g>
 </svg>`
}
