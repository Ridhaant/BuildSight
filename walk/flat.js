import { studio } from './studio.js'
export function apartment(scene, settings, refresh) {
  const { u, f } = settings,
    w = u.width,
    h = f.ceiling
  const {
    box,
    round,
    mesh,
    orb,
    cyl,
    art,
    sofa,
    table,
    plant,
    fixture,
    stop,
    wall,
    block,
    windowWall,
    shade,
    environment,
    light,
    downlights,
    finish,
  } = studio(scene, w, 10, settings, refresh)
  const local = (r) => {
    const [x, z, a, b] = r.rect
    return [u.sides[0] === 'west' ? x : w - x - a, u.sides[1] === 'north' ? z : 10 - z - b, a, b]
  }
  const dims = (key) => local(u.rooms.find((q) => q.id === key))
  const d = dims('dining')[0],
    living = d - 1.5
  const opposite = { west: 'east', east: 'west', north: 'south', south: 'north' }
  environment([u.sides[1], opposite[u.sides[0]], opposite[u.sides[1]], u.sides[0]], (f.level - 5) * 0.024)
  box('stone', w / 2, -0.09, 5, w, 0.18, 10)
  for (let x = 0.5; x < w; x += 1.18) box('#b5a18d', x, 0.001, 5, 0.006, 0.002, 10)
  for (let z = 0; z < 10; z += 1.18) box('#b5a18d', w / 2, 0.001, z, w, 0.002, 0.006)
  box('white', w / 2, h + 0.06, 5, w, 0.12, 10)
  wall(w, 5, 0.14, 10, h)
  wall(w / 2, 10, w, 0.14, h)
  downlights(w, 10, h)
  // Living terrace
  for (let i = 0; i < 12; i++) box('wood', 0.0625 + i * 0.125, 0.013, 7, 0.12, 0.024, 6)
  box('glass', 0.05, 0.57, 7, 0.025, 1.14, 6)
  box('trim', 0.05, 1.14, 7, 0.05, 0.048, 6)
  for (let z = 4; z <= 10; z += 1.5) box('trim', 0.05, 0.57, z, 0.035, 1.14, 0.035)
  plant(0.55, 4.56, 1.42)
  plant(0.51, 9.44, 1.18)
  windowWall(1.5, 4, 6, false, h, 2.45)
  wall(1.5, 4.7, 0.11, 1.4, h)
  wall(1.5, 8.7, 0.11, 2.6, h)
  for (let z of [5.4, 7.4]) box('trim', 1.5, h / 2, z, 0.1, h, 0.076)
  for (let z of [4.12, 7.66, 9.83])
    for (let i = 0; i < 9; i++)
      cyl(
        'cloth',
        1.63 + Math.sin(i * 1.5) * 0.054,
        h / 2,
        z + (z > 9 ? -1 : 1) * i * 0.075,
        0.122,
        h - 0.06,
        0.135,
      )
  stop('balcony', 0.86, 6.9, -3, 5.08, -0.12)
  stop('balcony-view', 0.56, 6.35, -6, 6.35, -0.09)
  stop('living-view', 1.94, 6.4, -4, 6.4, -0.08)
  // Walnut media wall, soft upholstery and pendant cluster.
  const mid = 1.5 + living / 2
  box('cloth', mid, 0.008, 8, living - 0.25, 0.014, 3.42)
  sofa(mid, 9.23, Math.min(living - 0.26, 2.92))
  table(mid, 7.96, Math.min(0.98, living * 0.32))
  for (let i = 0; i < 3; i++)
    fixture(mid - 0.18 + 0.29 * i, 8 + Math.sin(i * 3.8) * 0.31, h, 2.44 - i * 0.13, 0.26 + i * 0.055)
  const sofaWallW = living - 0.25
  for (let i = 0; i < Math.floor(sofaWallW / 0.062); i++)
    box('wood', 1.68 + i * 0.062, h / 2, 9.9, 0.043, h, 0.09)
  art(mid, 1.73, 9.78, Math.min(living * 0.59, 1.92), 0.97, 'south', Math.PI)
  if (living > 3) plant(1.92, 9.24, 1.26)
  stop('living', d - 0.25, 5.07, mid - 0.86, 8.55, -0.18)
  light(mid, 2.27, 7.8, 5.4)
  // Clear circulation strip on both sides of dining table
  const [dx, , dw] = dims('dining'),
    cx = dx + dw * 0.5
  const tr = Math.min(1.2, dw * 0.54)
  cyl('wood', cx, 0.38, 6, tr * 0.4, 0.76, tr * 0.4)
  cyl('stone', cx, 0.773, 6, tr, 0.07, tr)
  shade(cx, 6, tr * 2.2, tr * 2.2)
  block(cx, 6, tr, tr, 0.16)
  for (let i = 0; i < (dw < 2 ? 2 : 4); i++) {
    let t = (i * Math.PI) / (dw < 2 ? 1 : 2),
      x = cx + Math.sin(t) * (tr * 0.5 + 0.2),
      z = 6 + Math.cos(t) * (tr * 0.5 + 0.2)
    round('sage', x, 0.47, z, 0.44, 0.1, 0.46, t)
    round('sage', x + Math.sin(t) * 0.2, 0.695, z + Math.cos(t) * 0.2, 0.44, 0.49, 0.1, t)
    for (const j of [-1, 1])
      for (const k of [-1, 1]) cyl('darkwood', x + j * 0.15, 0.21, z + k * 0.15, 0.04, 0.46, 0.04)
    block(x, z, 0.39, 0.39, 0.1)
  }
  fixture(cx, 6, h, 1.87, 0.46)
  light(cx, 2.08, 6, 4.5, 4)
  mesh('pot', 'stone', cx, 0.94, 6, 0.15, 0.3, 0.15)
  stop('dining', cx, 4.84, cx, 6.2, -0.35)
  // Kitchen wall units
  const [kx, , kw] = dims('kitchen')
  box('stone', w - 0.09, 1.33, 5.89, 0.04, 0.95, 3.13)
  for (let i = 0; i < 5; i++) {
    let z = 4.6 + i * 0.616
    for (const [y, height, thick] of [
      [0.49, 0.83, 0.6],
      [2.28, 1.1, 0.4],
    ]) {
      box('wood', w - 0.08 - thick / 2, y, z, thick, height, 0.609)
      box('brass', w - 0.09 - thick, y, z - 0.2, 0.03, 0.21, 0.018)
    }
  }
  block(w - 0.4, 5.86, 0.67, 3.18)
  box('light', w - 0.45, 1.725, 5.84, 0.04, 0.027, 3.05)
  box('marble', w - 0.404, 0.93, 5.84, 0.7, 0.07, 3.16)
  box('trim', w - 0.4, 0.98, 5.19, 0.46, 0.02, 0.62)
  box('brass', w - 0.29, 1.16, 5.19, 0.036, 0.38, 0.038)
  box('brass', w - 0.403, 1.34, 5.19, 0.25, 0.04, 0.04)
  for (let z of [6.24, 6.56]) cyl('trim', w - 0.44, 0.986, z, 0.254, 0.022, 0.254)
  stop('kitchen', kx + 0.49, 6.85, w - 0.38, 5.53, -0.24)
  light(w - 1.23, 2.12, 5.4, 4.9)
  // Entry, passage, and bathroom doors.
  const [ex, , ew] = dims('entry')
  box('wood', ex + ew * 0.5, 1.18, 9.91, 1.08, 2.36, 0.1)
  box('brass', ex + ew * 0.5 - 0.33, 1.08, 9.82, 0.23, 0.038, 0.056)
  box('wood', w - 0.28, 0.54, 8.79, 0.39, 1.05, 1.51)
  block(w - 0.28, 8.79, 0.39, 1.51)
  art(w - 0.095, 1.79, 8.78, 1.04, 0.84, 'east', -Math.PI / 2)
  stop('entry', ex + ew * 0.47, 9.19, d * 0.7, 4.68, -0.13)
  light(ex + ew * 0.56, 2.28, 8.51, 7, 4.3)
  function opening(x, z, len) {
    const doorway = x + len - 0.84
    const end = doorway - 0.56
    wall((x + end) / 2, z, end - x, 0.13, h)
    wall(x + len - 0.135, z, 0.27, 0.13, h)
    box('white', doorway, h - 0.266, z, 1.18, 0.532, 0.14)
    for (const v of [-1, 1]) box('wood', doorway + v * 0.55, 1.2, z, 0.065, 2.4, 0.186)
    box('wood', doorway, 2.36, z, 1.18, 0.11, 0.184)
    return doorway
  }
  for (const rm of u.rooms.filter((q) => q.media === 'bath')) {
    const [x, z, b] = local(rm),
      door = opening(x, z, b)
    wall(x, z + 1.25, 0.12, 2.5, h, 'stone')
    wall(x + b, z + 1.25, 0.12, 2.5, h, 'stone')
    box('stone', x + b / 2, h / 2, 9.91, b, h, 0.06)
    box('marble', x + b / 2, 0.012, 8.75, b - 0.1, 0.023, 2.4)
    box('wood', x + b * 0.5, 0.53, 9.62, b - 0.35, 0.58, 0.46)
    box('stone', x + b * 0.5, 0.87, 9.62, b - 0.24, 0.085, 0.54)
    orb('white', x + b * 0.5, 0.96, 9.6, 0.64, 0.18, 0.4)
    cyl('brass', x + b * 0.5, 1.08, 9.79, 0.035, 0.34, 0.035)
    box('brass', x + b * 0.5, 1.235, 9.71, 0.032, 0.032, 0.19)
    box('light', x + b * 0.5, 1.66, 9.85, b - 0.42, 1.08, 0.056)
    box('#a6a49c', x + b * 0.5, 1.66, 9.79, b - 0.51, 1, 0.075)
    block(x + b * 0.5, 9.61, b - 0.33, 0.57)
    box('glass', x + 0.73, 1.05, 8.55, 0.035, 2.1, 0.79)
    block(x + 0.4, 8.55, 0.66, 0.72)
    cyl('brass', x + 0.38, 2.16, 8.15, 0.25, 0.037, 0.25)
    stop(rm.id, door, 8.05, x + b * 0.43, 9.7, -0.26)
    light(door, 2.24, 8.85, 8.5, 4)
  }
  // Bedroom row
  for (const rm of u.rooms.filter((q) => ['main', 'second', 'third'].includes(q.id))) {
    const [x, , b] = local(rm),
      door = opening(x, 4, b)
    wall(x, 2, 0.12, 4, h)
    windowWall(x, 0, b, true, h)
    box('wood', x + b * 0.5, 0.28, 0.05, b, 0.56, 0.12)
    box('wood', x + b * 0.5, 0.007, 2, b - 0.1, 0.013, 3.95)
    for (let i = 1; i < b / 0.22; i++) box('darkwood', x + i * 0.22, 0.014, 2, 0.004, 0.002, 3.95)
    box('cloth', x + 1.98, 0.016, 2, 2.5, 0.005, 3.12)
    for (let i = 0; i < 9; i++)
      cyl('cloth', x + b - 0.11 - i * 0.071, h / 2, 0.17 + 0.05 * Math.sin(i * 1.8), 0.148, h - 0.05, 0.115)
    const head = x + 0.15
    box('wood', head, 1.025, 2, 0.16, 2.05, 3.3)
    box('light', head + 0.02, 2.07, 2, 0.18, 0.026, 3.28)
    for (let j = 0; j < 8; j++) round('cloth', head + 0.1, 1, 1.01 + 0.282 * j, 0.13, 1.01, 0.278)
    for (let j = 0; j < 14; j++) box('wood', head + 0.099, 1.73, 0.45 + j * 0.24, 0.055, 0.49, 0.025)
    for (const j of rm.id === 'third' ? [1.28, 2.68] : [2]) {
      const size = rm.id === 'third' ? 1 : 1.93
      shade(x + 1.4, j, 3.44, size * 1.72)
      box('darkwood', x + 1.28, 0.235, j, 2.15, 0.4, size)
      round('white', x + 1.33, 0.49, j, 2.09, 0.25, size)
      round('cloth', x + 1.645, 0.636, j, 1.58, 0.2, size + 0.095)
      round('sage', x + 1.98, 0.745, j, 0.55, 0.077, size + 0.118)
      for (const sign of [-1, 1]) {
        round('cloth', x + 1.645, 0.51, j + sign * (size * 0.5 + 0.028), 1.61, 0.39, 0.125)
        round('sage', x + 1.98, 0.554, j + sign * (size * 0.5 + 0.067), 0.55, 0.44, 0.1)
        round('rust', x + 0.76, 0.85, j + sign * size * 0.196, 0.24, 0.4, size * 0.36, 0, -0.21)
      }
      for (const k of size > 1 ? [-0.45, 0.45] : [0])
        round('white', x + 0.602, 0.739, j + k, 0.53, 0.23, 0.79, 0, -0.12)
      block(x + 1.34, j, 2.25, size + 0.14)
    }
    if (rm.id !== 'third')
      for (let z of [0.72, 3.31]) {
        cyl('wood', x + 0.59, 0.31, z, 0.49, 0.62, 0.49)
        fixture(x + 0.58, z, h, 1.45, 0.24)
      }
    box('wood', x + b - 0.32, h / 2, 2, 0.47, h, 1.56)
    block(x + b - 0.32, 2, 0.48, 1.57)
    for (let j = 0; j < 3; j++) box('brass', x + b - 0.571, 1.38, 1.55 + j * 0.46, 0.02, 1.98, 0.016)
    if (b > 5) {
      plant(x + b - 1.41, 0.52, 1.21)
      art(x + b * 0.55, 1.58, 3.9, 1.74, 1.1, 'south', Math.PI)
    }
    stop(rm.id, door - 0.17, 3.45, x + 1.16, 1.74, -0.19)
    stop(rm.id + '-view', x + b * 0.68, 0.69, x + b * 0.68, -5, -0.09)
    light(x + 1.55, 2.46, 2.43, 4)
  }
  return finish()
}
