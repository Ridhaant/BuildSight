import { studio } from './studio.js'
import { club } from './club.js'
export function common(scene, settings, refresh) {
  if (settings.estate && ['pool', 'gym', 'spa'].includes(settings.a.id)) {
    return club(scene, settings, refresh)
  }
  const roof = settings.a.id === 'roof'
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
  } = studio(scene, 16, 17, { ...settings, u: null }, refresh)
  const h = 4.7
  environment(
    roof ? ['north', 'east', 'south', 'west'] : ['park', 'east', 'garden', 'park'],
    roof ? 0.09 : -0.055,
    roof ? 0.83 : 1.04,
  )
  box('stone', 8, -0.13, 8.5, 16, 0.26, 17)
  for (let n = 1; n < 17; n++) {
    box('#ae9780', 8, 0.003, n, 16, 0.004, 0.007)
    box('#ae9780', n, 0.003, 8.5, 0.007, 0.004, 17)
  }
  function pergola(x, z) {
    for (let dx of [-3, 3])
      for (let dz of [-2.8, 2.8]) {
        box('wood', x + dx, 1.58, z + dz, 0.2, 3.16, 0.2)
        block(x + dx, z + dz, 0.2, 0.2)
      }
    for (let i = -10; i <= 10; i++) box('wood', x + i * 0.34, 3.25, z, 0.136, 0.25, 6.6)
    for (let j of [-2.8, 2.8]) box('darkwood', x, 3.1, z + j, 6.96, 0.23, 0.22)
    sofa(x, z + 2.05, 3.1)
    sofa(x, z - 2.05, 3.1, -1)
    table(x, z, 1.36)
  }
  if (roof) {
    for (let i = 0; i < 2; i++) {
      const x = i ? 15.95 : 0.05,
        z = i ? 16.95 : 0.05
      box('trim', x, 1.17, 8.5, 0.08, 0.05, 17)
      box('glass', x, 0.57, 8.5, 0.035, 1.13, 17)
      box('trim', 8, 1.17, z, 16, 0.05, 0.08)
      box('glass', 8, 0.57, z, 16, 1.13, 0.035)
      for (let j = 0; j < 17; j += 1.5) {
        box('trim', x, 0.55, j, 0.055, 1.1, 0.052)
        box('trim', j, 0.55, z, 0.055, 1.1, 0.052)
      }
    }
    pergola(5, 7)
    for (let i = 0; i < 12; i++) {
      plant(14.96, i + 2, 1.32 + (i % 3) * 0.35)
      plant(1 + i, 15.92, 1.26 + (i % 4) * 0.19)
    }
    block(14.96, 7.4, 1.1, 13)
    block(6, 15.92, 14, 1.5)
    for (let i = 0; i < 5; i++) {
      const x = 3 + 2 * i
      box('wood', x, 0.24, 1.53, 0.9, 0.29, 2)
      round('cloth', x, 0.47, 1.53, 0.89, 0.18, 1.98)
      round('sage', x, 0.63, 2.14, 0.78, 0.21, 0.57)
      block(x, 1.53, 0.96, 2)
    }
    stop('roof', 10.25, 10.47, 4.2, 6.35, -0.11)
    stop('skyline', 1.11, 5.65, -10, 5.4, -0.1)
    stop('lounge', 3.55, 7.84, 6.2, 6.4, -0.16)
  } else {
    box('white', 8, h + 0.1, 5, 16, 0.2, 10)
    downlights(16, 10, h)
    wall(8, 0, 16, 0.18, h, 'stone')
    wall(16, 5, 0.19, 10, h, 'wood')
    windowWall(0, 0, 10, false, h)
    windowWall(0, 10, 16, true, h, 8)
    block(3.4, 10, 6.8, 0.1)
    block(12.6, 10, 6.8, 0.1)
    for (let x of [1, 5, 11, 15]) wall(x, 9.92, 0.32, 0.39, h, 'stone')
    for (let i = 0; i < 96; i++) box('wood', 1 + i * 0.083, h * 0.5, 0.22, 0.047, h, 0.18)
    art(4.95, 2.5, 0.36, 3.6, 1.72, 'west')
    box('marble', 5.5, 0.64, 2.14, 5.72, 1.19, 1.11)
    box('light', 5.5, 0.14, 2.14, 5.76, 0.09, 1.15)
    box('stone', 5.5, 1.24, 2.14, 5.81, 0.12, 1.19)
    block(5.5, 2.14, 5.8, 1.21)
    plant(3.46, 2.21, 0.7, 1.3)
    for (let j = 0; j < 12; j++)
      fixture(5 + Math.cos(j * 2.4) * 2.1, 3 + Math.sin(j * 2.4) * 0.79, h, 2.77 + (j % 5) * 0.3, 0.29)
    for (let x of [11.03, 14.04]) {
      box('marble', x, 1.52, 0.16, 2.5, 3.04, 0.19)
      for (let j of [-1, 1]) box('brass', x + 0.526 * j, 1.37, 0.29, 1.04, 2.74, 0.1)
      box('trim', x, 3.23, 0.18, 0.57, 0.2, 0.12)
      box('light', x, 3.25, 0.27, 0.23, 0.049, 0.06)
      box('trim', x + 1.36, 1.27, 0.18, 0.16, 0.64, 0.111)
      cyl('light', x + 1.36, 1.27, 0.26, 0.07, 0.02, 0.07, 0, 0, Math.PI / 2)
      light(x, 3.6, 1.33, 13, 6)
    }
    for (let x of [1.01, 9.1, 15.4]) plant(x, 1, 2.07)
    sofa(3.1, 8.44, 3.26)
    table(3.1, 7, 1.3)
    sofa(12.65, 8.44, 3.4)
    table(12.65, 7, 1.3)
    for (let x of [3, 7, 12]) light(x, 3.35, 3.5, 15, 8)
    for (let j = 0; j < 15; j++) {
      plant(0.6 + j, 16.25, 1.05 + (j % 4) * 0.33)
      for (let i of [1, 14.97]) plant(i, 10.9 + j * 0.38, 0.82 + (j % 4) * 0.36)
    }
    block(8, 16.25, 15, 0.96)
    for (let x of [1, 15]) block(x, 13.4, 1.1, 6)
    for (let x of [2.2, 5.95, 10.3, 13.68]) {
      for (let z of [11.54, 15.31]) {
        plant(x, z, 1.62)
        block(x, z, 0.77, 0.77)
      }
    }
    for (let x of [4.25, 11.86]) {
      box('wood', x, 0.46, 15.12, 2.44, 0.14, 0.61)
      block(x, 15.12, 2.53, 0.76)
      for (let j of [-1, 1]) box('stone', x + j * 0.91, 0.24, 15.12, 0.19, 0.48, 0.58)
    }
    stop('lobby', 7.93, 8.48, 5.3, 1.6, 0.01)
    stop('lifts', 10.25, 4.12, 12.7, 0.1, -0.03)
    stop('garden', 7.96, 12.64, 3, 14.1, -0.05)
    stop('bench', 3.35, 13.61, 8, 10.3, -0.025)
  }
  return finish()
}
