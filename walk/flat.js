import { pocketDoors } from './doors.js'
import { interior } from '../estate/interiors.js'
import { coffeeTables, sofaThrow } from './salon.js'
import { upholstery } from './upholstery.js'
import { kitchenDetail } from './kitchen.js'
import { studio } from './studio.js'
import { slidingDoors } from './windows.js'
import { furnishingSet } from './props.js'
import { furniture } from './furniture.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { softFurnishings } from './bedroom.js'
import {
  CircleGeometry,
  CanvasTexture,
  SRGBColorSpace,
  DoubleSide,
  LatheGeometry,
  Mesh,
  MeshPhongMaterial,
  NoColorSpace,
  RepeatWrapping,
  PlaneGeometry,
  TorusGeometry,
  Vector2,
} from 'three'

export function apartment(scene, settings, refresh) {
  const { u, f, estate } = settings,
    w = u.width,
    h = f.ceiling
  const study = estate && interior(estate.tower, u.plan)
  const titan = study?.style === 'titan',
    crest = study?.style === 'rawat',
    contours = study?.style === 'contours'
  const {
    root,
    material,
    texture,
    point,
    box,
    round,
    mesh,
    registerShape,
    orb,
    cyl,
    art,
    sofa,
    table,
    plant: makePlant,
    occlude,
    adaptModel,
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
  } = studio(scene, w, 10, { ...settings, study }, refresh)
  const local = (r) => {
    const [x, z, a, b] = r.rect
    return [u.sides[0] === 'west' ? x : w - x - a, u.sides[1] === 'north' ? z : 10 - z - b, a, b]
  }
  const dims = (key) => local(u.rooms.find((q) => q.id === key))
  const d = dims('dining')[0],
    living = d - 1.5,
    wide = estate && living > 5.5
  const jade = estate && u.style === 'jade'
  const umber = estate && u.style === 'umber'
  // Use the same finishes throughout the flat and batch the small fittings.
  const steel = new MeshPhongMaterial({ color: 0x938d84, specular: 0xfaf4de, shininess: 42 })
  const decor = estate && typeof window !== 'undefined' && furniture(scene, u.style, refresh, mesh)
  const props = decor
    ? furnishingSet({
        decor,
        scene,
        root,
        refresh,
        adaptModel,
        lifetime: steel,
        style: study?.style || u.style,
        shade,
      })
    : null
  if (estate) {
    registerShape('handle', new TorusGeometry(0.4, 0.086, 9, 28))
    registerShape('relief', new TorusGeometry(0.49, 0.009, 10, 64))
  }
  function plant(x, z, s = 1, y = 0) {
    if (!props) return makePlant(x, z, s, y)
    const large = s > 1.2,
      small = s < 0.48
    const name = large ? 'tree' : small ? 'aloe' : 'plant'
    const height = s * (large ? 1.22 : small ? 1.02 : 1.08)
    const width = height * (large ? 0.46 : small ? 0.61 : 0.78)
    props.place(name, x, y, z, width, height, width, x * 1.3 - z * 0.81)
    const base = s * (large ? 0.39 : small ? 0.55 : 0.53),
      potHeight = height * (small ? 0.48 : 0.36)
    occlude(x, y + potHeight * 0.5, z, base * 0.82, potHeight, base * 0.82)
    shade(x, z, base * 1.83, base * 1.83, y + 0.006)
  }
  const porcelain = new MeshPhongMaterial({
    color: 0xf6f4ee,
    specular: 0xdedfd9,
    shininess: 96,
    side: DoubleSide,
  })
  const silver = new MeshPhongMaterial({ color: 0x8c999c, specular: 0x4a5255, shininess: 12 })
  const enamel = new MeshPhongMaterial({ color: 0x25272a, specular: 0x8b887a, shininess: 42 })
  steel.userData = { metal: 0.89, sheen: 0.61 }
  silver.userData = { metal: 0.94, sheen: 0.54 }
  enamel.userData = { sheen: 0.48 }
  porcelain.userData = { sheen: 0.36 }
  const turned = new Map()
  function ceramic(profile, x, y, z, width, height, depth) {
    let geo = turned.get(profile)
    if (!geo) {
      geo = new LatheGeometry(
        profile.map(([r, h]) => new Vector2(r, h)),
        36,
      )
      turned.set(profile, geo)
    }
    const item = new Mesh(geo, porcelain)
    item.position.set(x, y, z)
    item.scale.set(width, height, depth)
    item.castShadow = item.receiveShadow = true
    root.add(item)
  }
  const bowl = [
    [0, 0],
    [0.32, 0],
    [0.38, 0.06],
    [0.44, 0.24],
    [0.49, 0.68],
    [0.5, 0.96],
    [0.49, 1],
    [0.468, 1],
    [0.455, 0.94],
    [0.436, 0.65],
    [0.4, 0.37],
    [0.33, 0.22],
    [0.22, 0.15],
    [0, 0.14],
  ]
  const plate = [
    [0, 0],
    [0.36, 0],
    [0.5, 0.85],
    [0.495, 1],
    [0.36, 0.35],
    [0, 0.35],
  ]
  // Separate boards, paper blocks and spines keep the edges visible at
  // bedside height. The jackets are original typographic canvas textures.
  const jackets = []
  function books(x, y, z, rotate = 0, n = 3) {
    const wrapped = estate && typeof window !== 'undefined'
    if (wrapped && !jackets.length) {
      for (const [name, caption, ink] of [
        ['Bombay', 'ARCHITECTURE', '#20302f'],
        ['FORM', 'STUDIES IN STONE', '#783d27'],
        ['Garden', 'BOTANICAL PLATES', '#364940'],
      ]) {
        const page = document.createElement('canvas')
        page.width = 384
        page.height = 512
        const ctx = page.getContext('2d')
        ctx.fillStyle = ink
        ctx.fillRect(0, 0, 384, 512)
        ctx.strokeStyle = '#d9be92'
        ctx.fillStyle = '#efe0c6'
        ctx.textAlign = 'center'
        ctx.lineWidth = 2
        ctx.strokeRect(28, 23, 336, 466)
        ctx.font = '60px Georgia, serif'
        ctx.fillText(name, 196, 132)
        ctx.font = '14px sans-serif'
        ctx.fillText(caption, 196, 175)
        for (let k = 0; k < 16; k++) {
          ctx.beginPath()
          ctx.ellipse(196, 320, 72, 93, (k * Math.PI) / 16, 0, Math.PI * 2)
          ctx.stroke()
        }
        const map = new CanvasTexture(page)
        map.colorSpace = SRGBColorSpace
        map.anisotropy = 4
        if (root.scale.x * root.scale.z < 0) {
          map.repeat.x = -1
          map.offset.x = 1
        }
        jackets.push(new MeshPhongMaterial({ name: 'print', map, shininess: 17, specular: 0x171514 }))
      }
    }
    shade(x, z, 0.444, 0.43, y + 0.0018)
    for (let i = 0; i < n; i++) {
      const a = rotate + [0, -0.092, 0.083][i],
        w = 0.216 - i * 0.009,
        d = 0.289 - i * 0.015,
        cy = y + 0.03 * i
      const cover = ['trim', 'rust', 'sage'][i]
      box(cover, x, cy + 0.0015, z, w, 0.003, d, a)
      box('#e0d4bc', x, cy + 0.015, z, w - 0.009, 0.024, d - 0.008, a)
      box(
        cover,
        x - (w / 2 - 0.002) * Math.cos(a),
        cy + 0.015,
        z + (w / 2 - 0.002) * Math.sin(a),
        0.005,
        0.026,
        d,
        a,
      )
      box(wrapped ? jackets[i] : cover, x, cy + 0.0285, z, w, 0.003, d, a)
    }
  }
  function bottle(x, y, z, material, height = 0.19) {
    cyl(material, x, y + 0.4 * height, z, 0.07, height * 0.8, 0.07)
    cyl('brass', x, y + height * 0.9, z, 0.035, height * 0.2, 0.035)
    cyl('cloth', x, y + height * 0.43, z, 0.071, height * 0.33, 0.071)
  }
  function framedMirror(x, z, y, width, height, yaw = 0, circular = false) {
    for (const [offset, finish, inset] of [
      [0, 'brass', 0],
      [0.022, 'light', 0.036],
      [0.04, silver, 0.061],
    ]) {
      if (circular) {
        cyl(
          finish,
          x + Math.sin(yaw) * offset,
          y,
          z + Math.cos(yaw) * offset,
          width - inset,
          0.036,
          width - inset,
          yaw,
          0,
          Math.PI / 2,
        )
        continue
      }
      box(
        finish,
        x + Math.sin(yaw) * offset,
        y,
        z + Math.cos(yaw) * offset,
        width - inset,
        height - inset,
        0.036,
        yaw,
      )
    }
    // Reflection cameras see layer 0 only, so one mirror cannot render another.
    // The silver backing remains visible when far away or on lower-end devices.
    if (settings.reflections) {
      const size = settings.ultra ? 1024 : 512
      const panel = new Reflector(
        circular
          ? new CircleGeometry((width - 0.068) / 2, 80)
          : new PlaneGeometry(width - 0.068, height - 0.068),
        {
          clipBias: 0.002,
          textureWidth: size,
          textureHeight: size,
          multisample: 0,
          color: 0x767877,
        },
      )
      const [X, Z] = point(x + Math.sin(yaw) * 0.061, z + Math.cos(yaw) * 0.061)
      panel.position.set(X, y, Z)
      panel.rotation.y = Math.atan2(Math.sin(yaw) * root.scale.x, Math.cos(yaw) * root.scale.z)
      panel.layers.set(1)
      panel.visible = false
      scene.add(panel)
    }
  }
  const suite = softFurnishings({ registerShape, mesh, cyl, box, steel, ultra: settings.ultra })
  const opposite = { west: 'east', east: 'west', north: 'south', south: 'north' }
  environment([u.sides[1], opposite[u.sides[0]], opposite[u.sides[1]], u.sides[0]], (f.level - 5) * 0.024)
  box('stone', w / 2, -0.09, 5, w, 0.18, 10)
  if (estate && settings.reflections) {
    // A low-resolution secondary camera looks back from beneath the marble.
    // Sample a rough reflection lobe that widens across the receding floor.
    // The reflected camera uses layer zero, excluding this pass and mirrors.
    const size = settings.ultra ? 768 : 448
    const floor = new Reflector(new PlaneGeometry(w - 1.54, 5.94), {
      textureWidth: size,
      textureHeight: size,
      multisample: 0,
      shader: {
        name: 'Honed marble',
        uniforms: Reflector.ReflectorShader.uniforms,
        vertexShader: `
          uniform mat4 textureMatrix;
          varying vec4 coord;
          varying vec3 eye;
          void main() {
            coord = textureMatrix * vec4(position, 1.);
            eye = cameraPosition - (modelMatrix * vec4(position, 1.)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }`,
        fragmentShader: `
          uniform sampler2D tDiffuse;
          varying vec4 coord;
          varying vec3 eye;
          void main() {
            vec2 uv = coord.xy / coord.w;
            float grazing = 1.-clamp(normalize(eye).y,0.,1.);
            float strength = .04+.58*pow(grazing,5.);
            vec2 radius = vec2(.004,.008)*(1.+grazing);
            vec3 light = texture2D(tDiffuse,uv).rgb*2.;
            vec2 axis = vec2(.99,.14);
            for (int i=0; i<12; ++i){
              vec2 p = uv + axis*radius*sqrt((float(i)+.5)/12.);
              light += texture2D(tDiffuse,p).rgb;
              axis = mat2(-.73739,.67549,-.67549,-.73739)*axis;
            }
            gl_FragColor = vec4(light / 14.,strength);
            #include <colorspace_fragment>
          }`,
      },
    })
    const [x, z] = point((w + 1.54) / 2, 7)
    floor.position.set(x, 0.001, z)
    floor.rotation.x = -Math.PI / 2
    floor.layers.set(1)
    floor.material.transparent = true
    floor.material.depthWrite = false
    floor.userData.marble = true
    floor.renderOrder = -1
    scene.add(floor)
  }
  if (!estate) {
    for (let x = 0.5; x < w; x += 1.18) box('#b5a18d', x, 0.001, 5, 0.006, 0.002, 10)
    for (let z = 0; z < 10; z += 1.18) box('#b5a18d', w / 2, 0.001, z, w, 0.002, 0.006)
  }
  box('white', w / 2, h + 0.06, 5, w, 0.12, 10)
  wall(w, 5, 0.14, 10, h)
  wall(w / 2, 10, w, 0.14, h)
  downlights(w, 10, h)
  // Living terrace
  for (let i = 0; i < 12; i++) box('wood', 0.0625 + i * 0.125, 0.013, 7, 0.12, 0.024, 6)
  if (estate) {
    // The outer edge of the deck bows out. Keep the rectangular safe path
    // inside the curve, with continuous boards beneath the glazing.
    const edge = (z) => -0.52 * (1 - ((z - 7) / 3) ** 2)
    const sections = 24
    for (let i = 0; i < sections; i++) {
      const a = 4 + (i * 6) / sections,
        b = 4 + ((i + 1) * 6) / sections
      const x = (edge(a) + edge(b)) / 2,
        z = (a + b) / 2
      const length = Math.hypot(edge(b) - edge(a), b - a),
        yaw = Math.atan2(edge(b) - edge(a), b - a)
      box('glass', x + 0.045, 0.585, z, 0.017, 1.079, length, yaw)
      box('trim', x + 0.045, 1.14, z, 0.047, 0.039, length + 0.002, yaw)
      box('trim', x + 0.045, 0.061, z, 0.071, 0.087, length + 0.003, yaw)
      box('stone', x - 0.016, -0.081, z, 0.079, 0.177, length + 0.006, yaw)
      if (i % 4 === 0) box('trim', edge(a) + 0.045, 0.588, a, 0.03, 1.106, 0.032)
    }
    box('trim', 0.045, 0.588, 10, 0.03, 1.106, 0.032)
    for (let i = 0; i < 96; i++) {
      const z = 4 + (i + 0.5) / 16,
        x = edge(z)
      box('wood', x / 2, 0.013, z, -x + 0.006, 0.024, 0.0624)
      box('stone', x / 2, -0.09, z, -x, 0.18, 0.0625)
    }
  } else {
    box('glass', 0.05, 0.57, 7, 0.025, 1.14, 6)
    box('trim', 0.05, 1.14, 7, 0.05, 0.048, 6)
    for (let z = 4; z <= 10; z += 1.5) box('trim', 0.05, 0.57, z, 0.035, 1.14, 0.035)
  }
  plant(0.55, 4.56, 1.42, 0.026)
  plant(0.51, 9.44, 1.18, 0.026)
  block(0.55, 4.56, 0.58, 0.58, 0.12)
  block(0.51, 9.44, 0.48, 0.48, 0.12)
  // A lounge chair and matching outdoor drinks table.
  if (props) {
    props.place('chair', 0.81, 0.026, 8.4, 0.71, 0.885, 0.796, Math.PI + 0.096)
    occlude(0.81, 0.39, 8.4, 0.54, 0.142, 0.65)
    occlude(0.81, 0.62, 8.69, 0.53, 0.39, 0.125)
  } else {
    for (let i = 0; i < 9; i++) box('wood', 0.81, 0.31, 8.4 + (i - 4) * 0.073, 0.74, 0.06, 0.062)
    for (const side of [-1, 1]) {
      for (const end of [-1, 1])
        box('darkwood', 0.81 + side * 0.325, 0.31, 8.4 + end * 0.27, 0.045, 0.57, 0.045)
      box('wood', 0.81 + side * 0.325, 0.59, 8.4, 0.073, 0.062, 0.73)
    }
    round('cloth', 0.81, 0.414, 8.37, 0.61, 0.157, 0.62)
    round('sage', 0.81, 0.66, 8.7, 0.62, 0.52, 0.124, 0, 0, 0.15)
  }
  shade(0.81, 8.4, 1.2, 1.25, 0.027)
  block(0.81, 8.4, 0.73, 0.74, 0.11)
  cyl('brass', 0.59, 0.25, 7.69, 0.045, 0.46, 0.045)
  cyl('brass', 0.59, 0.04, 7.69, 0.24, 0.026, 0.24)
  cyl('stone', 0.59, 0.47, 7.69, 0.435, 0.036, 0.435)
  cyl(porcelain, 0.59, 0.545, 7.69, 0.099, 0.112, 0.099)
  cyl('darkwood', 0.59, 0.602, 7.69, 0.084, 0.005, 0.084)
  block(0.59, 7.69, 0.4, 0.4, 0.08)
  windowWall(1.5, 4, 6, false, h, 2.45)
  let windowFabric
  if (estate) {
    windowFabric = slidingDoors(scene, { root, point, registerShape, mesh, box, cyl, texture }, h, settings)
    // Pane collision bounds leave only the open pair of sliding doors passable.
    block(1.5, 4.7, 0.11, 1.4)
    block(1.5, 8.7, 0.11, 2.6)
    for (const z of [4.13, 9.87]) box('stone', 1.5, h / 2, z, 0.24, h, 0.26)
    for (const x of [1.46, 1.54]) box('brass', x, 0.028, 7, 0.012, 0.019, 6)
    box('white', 1.72, h - 0.074, 7, 0.51, 0.146, 6)
    box('darkwood', 1.95, h - 0.155, 7, 0.04, 0.025, 6)
    // Slot diffusers tucked into the window pelmet.
    for (const center of [5.57, 8.43]) {
      box('trim', 1.979, h - 0.069, center, 0.016, 0.068, 2.23)
      for (const y of [0.049, 0.067, 0.085]) box('white', 1.989, h - y, center, 0.016, 0.006, 2.208)
      for (let j = -2; j <= 2; j++) box('trim', 1.998, h - 0.066, center + j * 0.427, 0.009, 0.061, 0.009)
    }
    mesh('drape', 'cloth', 1.72, (h - 0.14) / 2, 4.61, 0.27, h - 0.17, 1.03)
    mesh('drape', 'cloth', 1.72, (h - 0.14) / 2, 9.33, 0.27, h - 0.17, 1.21)
  } else {
    wall(1.5, 4.7, 0.11, 1.4, h)
    wall(1.5, 8.7, 0.11, 2.6, h)
  }
  for (let z of [5.4, 7.4]) box('trim', 1.5, h / 2, z, 0.1, h, 0.076)
  if (!estate)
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
  const rugWidth = wide ? living - 0.86 : living - 0.38
  if (estate && !jade) {
    // An actual woven repeat from the Met, laid along the room. Subtle
    // variations in the pile catch the sun at grazing angles.
    const length = wide ? 3.04 : 2.74
    box('cloth', mid, 0.008, 8.14, rugWidth, 0.014, length)
    const face = new PlaneGeometry(1, 1, 90, 46)
    const coords = face.getAttribute('uv'),
      vertices = face.getAttribute('position')
    for (let i = 0; i < coords.count; i++) {
      const a = coords.getX(i),
        b = coords.getY(i)
      vertices.setZ(i, (0.00091 * Math.sin(43 * a + 7 * b) + 0.00066 * Math.cos(57 * b - 21 * a)) / 0.012)
      coords.setXY(i, 0.033 + 0.934 * b, 0.014 + 0.972 * a)
    }
    face.computeVertexNormals()
    const fibers = texture('carpet-fiber', 'media/light/weave.webp')
    fibers.wrapS = fibers.wrapT = RepeatWrapping
    fibers.repeat.set(6, 11)
    fibers.colorSpace = NoColorSpace
    const wool = new MeshPhongMaterial({
      name: 'print',
      map: texture('rug', 'media/light/carpet446999.webp'),
      color: umber ? 0xb7c6be : 0xeadccf,
      normalMap: fibers,
      normalScale: new Vector2(0.26, 0.26),
      specular: 0x171411,
      shininess: 9,
    })
    wool.userData.fabric = 1
    wool.userData.slate = titan
    registerShape('rug', face)
    mesh('rug', wool, mid, 0.017, 8.14, rugWidth, length, 0.012, 0, 0, -Math.PI / 2)
    for (const side of [-1, 1]) {
      const x = mid + side * (rugWidth / 2 + 0.019)
      for (let i = 0; i < 125; i++) {
        const z = 8.14 + (0.5 - i / 124) * (length - 0.02)
        box(
          'cloth',
          x,
          0.011,
          z,
          0.051 + 0.016 * Math.sin(i * 3.17),
          0.005,
          0.011,
          0.086 * Math.cos(i * 0.72),
        )
      }
    }
  } else {
    box('cloth', mid, 0.008, 8, living - 0.25, 0.014, 3.42)
    for (const edge of [-1, 1])
      for (const inset of [0.12, 0.155, 0.24]) {
        box('sage', mid + edge * ((living - 0.25) / 2 - inset), 0.016, 8, 0.016, 0.001, 3.42 - 2 * inset)
        box('sage', mid, 0.016, 8 + edge * (1.71 - inset), living - 0.25 - inset * 2, 0.001, 0.016)
      }
  }
  // Entertainment console along the bedroom partition opposite the sofa.
  const mediaX = estate ? 3.03 : mid,
    mediaWidth = estate ? 2.84 : living - 0.38
  box('wood', mediaX, 0.378, 4.238, mediaWidth, 0.316, 0.34)
  box('marble', mediaX, 0.55, 4.238, mediaWidth + 0.03, 0.036, 0.356)
  for (let i = 1; i < 4; i++)
    box('trim', mediaX + ((i - 2) * mediaWidth) / 4, 0.378, 4.41, 0.008, 0.32, 0.006)
  box('trim', mediaX, 1.267, 4.105, 1.527, 0.875, 0.083)
  box(enamel, mediaX, 1.267, 4.151, 1.49, 0.837, 0.018)
  round('trim', mediaX, 0.603, 4.307, 0.9, 0.072, 0.102)
  books(mediaX - (mediaWidth - 0.57) * 0.42, 0.57, 4.24, 0.15)
  plant(mediaX + (mediaWidth - 0.57) * 0.42, 4.245, 0.41, 0.568)
  block(mediaX, 4.237, mediaWidth + 0.03, 0.36, 0.16)
  const seatingWidth = Math.min(living - 0.26, 2.92)
  const softSeating =
    props &&
    upholstery({
      mesh,
      registerShape,
      cyl,
      texture,
      material,
      decor,
      ultra: settings.ultra,
      titan,
      umber,
      jade,
    })
  if (props) {
    const width = Math.min(seatingWidth, umber ? 2.8 : jade ? 2.64 : 2.59)
    block(mid, 9.23, seatingWidth, 0.94, 0.13)
    for (const form of decor.looks) {
      const [span, height] = { sand: [2.59, 1.106], umber: [2.8, 1.116], jade: [2.64, 0.97] }[form]
      props.place(
        form,
        mid,
        0.015,
        9.23,
        Math.min(seatingWidth, span),
        height,
        0.962,
        Math.PI,
        0,
        (active) => active === form,
      )
    }
    shade(mid, 9.23, width * 1.46, 1.74)
    for (const edge of [-1, 1]) shade(mid + edge * width * 0.344, 9.23, width * 0.79, 1.32)
    shade(mid, 9.29, width * 1.27, 1.17, 0.021)
    occlude(mid, 0.336, 9.23, width * 0.94, 0.253, 0.82)
    occlude(mid, 0.693, 9.588, width * 0.86, 0.48, 0.131)
    softSeating.pillows(mid, Math.min(width, 2.64))
  } else sofa(mid, 9.23, seatingWidth)
  if (wide && !jade)
    coffeeTables({ mid, registerShape, mesh, block, cyl, shade, ceramic, plate, porcelain, steel, titan })
  else table(mid, 7.96, Math.min(0.98, living * 0.32))
  if (estate && (decor || u.style === 'sand'))
    sofaThrow({ mid, mesh, registerShape, texture, titan, shade, decor })
  if (estate) {
    books(mid, 0.455, 7.96, 0.53, 2)
    // Small bellied vase and fresh stems on the marble table.
    const vx = mid + 0.292
    shade(vx, 7.95, 0.255, 0.25, 0.457)
    orb('stone', vx, 0.543, 7.95, 0.145, 0.191, 0.145)
    cyl('brass', vx, 0.639, 7.95, 0.052, 0.065, 0.052)
    // Thin bending stems with opposite pairs of leaves.
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4,
        len = 0.27 + 0.106 * Math.sin(i * 1.74) + 0.064 * Math.cos(i * 0.78),
        dx = Math.cos(a) * (0.11 + 0.006 * i),
        dz = Math.sin(a) * (0.11 + 0.006 * i)
      const tip = (t) => [vx + dx * t * t, 0.652 + len * t, 7.95 + dz * t * t]
      let prev = tip(0)
      for (let j = 1; j <= 6; j++) {
        const t = j / 6,
          pt = tip(t)
        const x = pt[0] - prev[0],
          z = pt[2] - prev[2],
          y = pt[1] - prev[1]
        cyl(
          '#575738',
          pt[0] - x / 2,
          pt[1] - y / 2,
          pt[2] - z / 2,
          0.0037,
          Math.hypot(x, z, y) + 0.002,
          0.0037,
          -a,
          -Math.atan2(Math.hypot(x, z), y),
        )
        if (j > 1) {
          const theta = a + (j % 2 ? 1.24 : -1.24),
            scale = 1 - 0.52 * t
          mesh(
            'leaf',
            ['#4d6245', '#748467', '#536d4e'][(i + j) % 3],
            pt[0] + Math.cos(theta) * 0.032 * scale,
            pt[1] + 0.012,
            pt[2] + Math.sin(theta) * 0.032 * scale,
            0.046 * scale,
            0.082 * scale,
            0.013,
            -theta,
            -1.18,
            0.17,
          )
        }
        prev = pt
      }
      if (i % 3 !== 1)
        for (let j = 0; j < 9; j++) {
          const angle = j * 2.4,
            radius = 0.006 + 0.018 * (j / 8)
          orb(
            j % 2 ? '#f1e6ba' : '#fff1db',
            prev[0] + radius * Math.cos(angle),
            prev[1] + 0.018 * Math.sin(j * 3.62),
            prev[2] + radius * Math.sin(angle),
            0.034,
            0.012,
            0.021,
            -angle,
            0.44 * Math.sin(j + 1),
            0.6 * Math.sin(angle),
          )
        }
    }
  }
  if (estate) {
    // Stagger the pendant heights and leave a clear sightline to the artwork.
    const cx = mid - 0.24
    cyl('brass', cx, h - 0.025, 7.94, 0.83, 0.046, 0.83)
    cyl('darkwood', cx, h - 0.052, 7.94, 0.79, 0.012, 0.79)
    for (const [x, z, y, r] of [
      [-0.3, -0.09, 2.38, 0.235],
      [0.13, 0.24, 2.56, 0.211],
      [0.21, -0.19, 2.247, 0.323],
    ]) {
      fixture(cx + x, 7.94 + z, h - 0.055, y, r)
    }
  } else
    for (let i = 0; i < 3; i++)
      fixture(mid - 0.18 + 0.29 * i, 8 + Math.sin(i * 3.8) * 0.31, h, 2.44 - i * 0.13, 0.26 + i * 0.055)
  const sofaWallW = living - 0.25
  if (estate) {
    // Overlapping plaster soffit and recessed strip hide the curtain return.
    box('darkwood', mid, h / 2, 9.9, sofaWallW, h, 0.06)
    box('white', mid, h - 0.055, 9.647, sofaWallW, 0.11, 0.575)
    box('brass', mid, h - 0.114, 9.365, sofaWallW, 0.016, 0.032)
    box('light', mid, h - 0.115, 9.47, sofaWallW, 0.018, 0.053)
    const inset = Math.min(sofaWallW * 0.73, 3.3)
    box(jade ? 'marble' : umber ? 'wood' : 'stone', mid, h / 2, 9.826, inset, h, 0.088)
    for (const sign of [-1, 1]) {
      for (let a = inset / 2 + 0.055; a < sofaWallW / 2 - 0.018; a += 0.063)
        box('wood', mid + sign * a, h / 2, 9.82, 0.041, h, 0.085)
      box('brass', mid + sign * (inset / 2 + 0.009), h / 2, 9.826, 0.018, h, 0.105)
      if (wide && sign < 0) {
        const x = mid + sign * 1.98
        box('brass', x, 1.696, 9.728, 0.097, 0.94, 0.083)
        cyl('opal', x, 1.697, 9.666, 0.076, 0.671, 0.076)
      }
    }
    if (titan) {
      // Floating ledge, celadon vessels and small carved objects above the sofa.
      box('stone', mid, 2.012, 9.657, 2.76, 0.114, 0.286)
      box('light', mid, 1.952, 9.705, 2.68, 0.009, 0.018)
      const y = 2.069
      books(mid - 0.49, y, 9.64, -0.045, 3)
      for (const [i, offset] of [-1, -0.79, 0.819, 1.013].entries()) {
        const height = [0.326, 0.187, 0.159, 0.258][i],
          x = mid + offset
        const tone = ['#326367', 'stone', '#bc9772', 'marble'][i]
        orb(tone, x, y + height * 0.434, 9.633, height * 0.632, height * 0.873, height * 0.577)
        cyl(tone, x, y + height * 0.864, 9.633, height * 0.25, height * 0.27, height * 0.25)
        cyl('brass', x, y + height, 9.633, height * 0.268, 0.006, height * 0.268)
        shade(x, 9.633, height * 0.74, height * 0.68, y + 0.001)
      }
      const center = mid + 0.418
      mesh('handle', 'brass', center, y + 0.187, 9.64, 0.396, 0.396, 0.305, 0.12)
      box('darkwood', center, y + 0.017, 9.64, 0.248, 0.034, 0.122)
      light(mid, 1.899, 9.54, 0.49, 1.18, true)
    } else if (jade) {
      for (const sign of [-1, 1])
        art(mid + sign * 0.516, 1.77, 9.745, 0.827, 0.921, sign < 0 ? 'west' : 'north', Math.PI)
    } else if (!umber) {
      const work = texture('field', 'media/light/met436535.webp')
      work.offset.set(0.034, 0.036)
      work.repeat.set(0.928, 0.925)
      if (root.scale.x < 0) {
        work.offset.x = 0.962
        work.repeat.x = -0.928
      }
      art(mid, 1.77, 9.745, 1.446, 1.188, 'field', Math.PI)
      box('brass', mid, 2.496, 9.592, 0.845, 0.032, 0.066)
      box('brass', mid, 2.499, 9.706, 0.024, 0.026, 0.228)
      box('light', mid, 2.479, 9.59, 0.785, 0.009, 0.044)
      light(mid, 2.398, 9.47, 0.71, 1.25, true)
    } else art(mid, 1.76, 9.745, Math.min(living * 0.53, 2.17), 1.035, 'west', Math.PI)
  } else {
    for (let i = 0; i < Math.floor(sofaWallW / 0.062); i++)
      box('wood', 1.68 + i * 0.062, h / 2, 9.9, 0.043, h, 0.09)
    art(mid, 1.73, 9.78, Math.min(living * 0.59, 1.92), 0.97, 'south', Math.PI)
  }
  if (wide) {
    plant(2.41, 9.15, 1.57, 0.017)
    shade(2.41, 9.15, 0.79, 0.79, 0.023)
    block(2.41, 9.15, 0.63, 0.63, 0.11)
    // A separate reading corner leaves the route to the terrace and dining room open.
    const chairX = mid + 2.214,
      chairZ = 8.039
    block(chairX, chairZ, 0.938, 0.922, 0.12)
    if (props) {
      softSeating.chair(chairX, chairZ)
      props.place(
        'chair',
        chairX,
        0.017,
        chairZ,
        0.8,
        0.945,
        0.858,
        -Math.PI / 2,
        0,
        (_, index) => index === 1,
      )
      occlude(chairX, 0.404, chairZ, 0.5, 0.174, 0.674)
      occlude(chairX + 0.291, 0.598, chairZ + 0.186, 0.141, 0.346, 0.491, -0.569)
    }
    const lampX = mid + 2.41,
      lampZ = 9.146
    block(lampX, lampZ, 0.447, 0.447, 0.1)
    shade(lampX, lampZ, 0.938, 0.938, 0.026)
    cyl('stone', lampX, 0.062, lampZ, 0.438, 0.095, 0.438)
    cyl('brass', lampX, 0.12, lampZ, 0.379, 0.023, 0.379)
    cyl('brass', lampX, 0.861, lampZ, 0.037, 1.537, 0.037)
    cyl('darkwood', lampX, 0.413, lampZ, 0.083, 0.595, 0.083)
    const silk = new LatheGeometry([new Vector2(0.252, -0.158), new Vector2(0.195, 0.158)], 144)
    const folds = silk.attributes.position
    for (let j = 0; j < folds.count; j++) {
      const k = Math.floor(j / 2) % 2 === 0 ? 1.023 : 0.974
      folds.setXYZ(j, folds.getX(j) * k, folds.getY(j), folds.getZ(j) * k)
    }
    silk.scale(1 / 0.516, 1 / 0.316, 1 / 0.516)
    silk.computeVertexNormals()
    registerShape('silk', silk)
    const paper = new MeshPhongMaterial({
      color: 0xe0c999,
      emissive: 0xffbc69,
      emissiveIntensity: 0.73,
      side: DoubleSide,
      shininess: 4,
    })
    mesh('silk', paper, lampX, 1.49, lampZ, 0.516, 0.316, 0.516)
    for (const [height, radius] of [
      [1.332, 0.254],
      [1.648, 0.197],
    ]) {
      mesh('handle', 'brass', lampX, height, lampZ, radius * 2.18, radius * 2.18, 0.047, 0, 0, Math.PI / 2)
    }
    orb('opal', lampX, 1.468, lampZ, 0.125, 0.155, 0.125)
    light(lampX, 1.331, lampZ, 1.971, 2.098, true)
  } else if (living > 3 && !estate) plant(1.875, 9.24, 1.03)
  stop('living', d - 0.25, 5.07, mid - 0.86, 8.55, -0.18)
  light(mid, 2.27, 7.8, 5.4)
  // Clear circulation strip on both sides of dining table
  const [dx, , dw] = dims('dining'),
    cx = dx + dw * 0.5
  const tr = Math.min(1.2, dw * 0.54)
  if (estate) {
    // Slim wall reliefs on the solid sections between bedroom doors.
    for (const start of wide ? [6, 10.5, 15] : [6, 10.5]) {
      const ax = start + 1.452
      box('wood', ax, 1.64, 4.092, 1.73, 1.291, 0.053)
      box('cloth', ax, 1.64, 4.125, 1.647, 1.207, 0.021)
      cyl(jade ? 'sage' : 'rust', ax - 0.28, 1.782, 4.143, 0.667, 0.013, 0.667, 0, 0, Math.PI / 2)
      for (let i = 0; i < 7; i++)
        mesh('relief', 'brass', ax + 0.136, 1.603, 4.166, 0.927 - i * 0.076, 0.927 - i * 0.076, 0.785)
      box('brass', ax, 2.392, 4.169, 0.764, 0.03, 0.16)
      box('light', ax, 2.377, 4.221, 0.741, 0.009, 0.038)
      light(ax, 2.266, 4.457, 1.1, 1.44, true)
    }
  }
  cyl('wood', cx, 0.38, 6, tr * 0.4, 0.76, tr * 0.4)
  cyl('brass', cx, 0.05, 6, tr * 0.48, 0.027, tr * 0.48)
  cyl('brass', cx, 0.729, 6, tr * 0.986, 0.018, tr * 0.986)
  cyl(titan || crest ? 'marble' : 'wood', cx, 0.773, 6, tr, 0.07, tr)
  shade(cx, 6, tr * 2.2, tr * 2.2)
  block(cx, 6, tr, tr, 0.16)
  for (let i = 0; i < (dw < 2 ? 2 : 4); i++) {
    let t = (i * Math.PI) / (dw < 2 ? 1 : 2),
      x = cx + Math.sin(t) * (tr * 0.5 + 0.2),
      z = 6 + Math.cos(t) * (tr * 0.5 + 0.2)
    if (props) {
      props.place('dining', x, 0.002, z, 0.455, 0.986, 0.536, t + Math.PI)
      occlude(x, 0.427, z, 0.4, 0.083, 0.443, t)
      occlude(x + Math.sin(t) * 0.2, 0.685, z + Math.cos(t) * 0.2, 0.39, 0.415, 0.066, t)
      shade(x, z, 0.743, 0.785)
    } else {
      round('sage', x, 0.47, z, 0.44, 0.1, 0.46, t)
      round('sage', x + Math.sin(t) * 0.2, 0.695, z + Math.cos(t) * 0.2, 0.44, 0.49, 0.1, t)
      for (const j of [-1, 1])
        for (const k of [-1, 1]) cyl('darkwood', x + j * 0.15, 0.21, z + k * 0.15, 0.04, 0.46, 0.04)
    }
    const px = cx + Math.sin(t) * (tr / 2 - 0.169),
      pz = 6 + Math.cos(t) * (tr / 2 - 0.169)
    cyl('cloth', px, 0.812, pz, 0.306, 0.007, 0.306)
    ceramic(plate, px, 0.816, pz, 0.247, 0.023, 0.247)
    round('sage', px, 0.843, pz, 0.081, 0.023, 0.164, t + 0.05)
    for (const side of [-1, 1])
      box(
        steel,
        px + side * Math.cos(t) * 0.135,
        0.823,
        pz - side * Math.sin(t) * 0.135,
        0.013,
        0.013,
        0.164,
        t,
      )
    const gx = px - 0.16 * Math.sin(t) + 0.125 * Math.cos(t),
      gz = pz - 0.16 * Math.cos(t) - 0.125 * Math.sin(t)
    cyl('glass', gx, 0.869, gz, 0.076, 0.12, 0.076)
    if (estate) cyl('glass', gx, 0.844, gz, 0.07, 0.066, 0.07)
    else cyl(steel, gx, 0.929, gz, 0.076, 0.002, 0.076)
    block(x, z, 0.39, 0.39, 0.1)
  }
  fixture(cx, 6, h, 2.13, 0.39)
  light(cx, 2.08, 6, 4.5, 4)
  if (titan) {
    // Pedestal fruit dish on the round marble top.
    cyl('wood', cx, 0.84, 6, 0.099, 0.064, 0.099)
    ceramic(bowl, cx, 0.865, 6, 0.263, 0.068, 0.263)
    for (let j = 0; j < 42; j++) {
      const a = j * 2.39996,
        r = Math.sqrt(j / 42) * 0.102
      orb(
        j % 4 ? '#5b2534' : '#803439',
        cx + Math.sin(a) * r,
        0.968 - 0.053 * (r / 0.102) ** 2 + Math.sin(a * 2.37) * 0.011,
        6 + Math.cos(a) * r,
        0.031,
        0.034,
        0.03,
      )
    }
  } else {
    orb('stone', cx, 0.915, 6, 0.18, 0.228, 0.18)
    cyl('stone', cx, 1.039, 6, 0.081, 0.093, 0.081)
    for (let i = 0; i < 7; i++) {
      const angle = i * 2.4,
        slope = 0.14 + i * 0.032,
        length = 0.27 + 0.071 * Math.sin(angle)
      const vx = Math.sin(slope) * Math.cos(angle) * length,
        vz = Math.sin(slope) * Math.sin(angle) * length
      cyl('#465234', cx + vx / 2, 1.05 + length / 2, 6 + vz / 2, 0.004, length + 0.02, 0.004, -angle, -slope)
      mesh('leaf', '#45612e', cx + vx, 1.05 + length * 0.8, 6 + vz, 0.055, 0.11, 0.013, -angle, -0.89)
      for (let j = 0; j < 4; j++)
        mesh(
          'leaf',
          i % 3 ? 'white' : 'rust',
          cx + vx + 0.017 * Math.cos(1.57 * j),
          1.05 + length,
          6 + vz + 0.017 * Math.sin(1.57 * j),
          0.04,
          0.058,
          0.04,
          0,
          0.3 * Math.cos(j),
        )
    }
  }
  const sx = wide ? dx + 0.27 : estate ? dx + dw - 1 : dw < 2 ? dx + 0.56 : dw > 4 ? dx + 4 : dx + 0.833,
    sz = wide ? 9.71 : dw < 2 ? 4.25 : 7.24,
    sw = dw < 2 ? 1 : 1.32
  box('wood', sx, 0.47, sz, sw, 0.72, 0.33)
  box('stone', sx, 0.84, sz, sw + 0.035, 0.04, 0.37)
  for (let i = 0; i < 3; i++)
    box('brass', sx + ((i - 1) * sw) / 3, 0.675, sz + (dw < 2 ? 0.17 : -0.17), 0.164, 0.022, 0.032)
  books(sx - sw * 0.28, 0.86, sz, 0.02)
  plant(sx + sw * 0.3, sz, 0.585, 0.86)
  block(sx, sz, sw, 0.34, 0.1)
  stop('dining', dx + dw - 0.155, 4.72, cx - 0.135, 6.03, -0.29)
  // Kitchen wall units
  const [kx, , kw] = dims('kitchen')
  // Keep the bedroom doorway at the north end of the counter unobstructed.
  const k = w - 0.423
  block(k, 5.969, 0.72, 3.13, 0.155)
  box('stone', w - 0.1, 1.32, 5.575, 0.05, 0.855, 2.34)
  box('trim', w - 0.352, 0.064, 5.575, 0.521, 0.126, 2.34)
  if (!estate) box('stone', k, 0.919, 5.575, 0.699, 0.056, 2.34)
  box('light', w - 0.398, 1.689, 5.575, 0.067, 0.023, 2.34)
  if (estate) {
    box('wood', w - 0.27, (h + 2.888) / 2, 5.575, 0.383, h - 2.888, 2.34)
    box('darkwood', w - 0.37, 2.886, 5.575, 0.188, 0.013, 2.34)
    box('brass', k - 0.334, 0.905, 5.575, 0.018, 0.019, 2.34)
  }
  for (let i = 0; i < 4; i++) {
    const z = 4.7 + i * 0.584
    box(
      crest ? '#eae3d6' : titan ? '#d5d9dc' : jade ? 'sage' : 'wood',
      w - 0.269,
      2.137,
      z,
      0.389,
      0.875,
      0.576,
    )
    box('wood', w - 0.269, 2.736, z, 0.389, 0.303, 0.576)
    box('brass', w - 0.479, 1.885, z - 0.181, 0.029, 0.263, 0.016)
    if (i === 3 || (estate && i === 1)) continue
    const drawers = i === 0 || i === 2 ? 3 : 1
    for (let row = 0; row < drawers; row++) {
      box(
        crest ? '#e8dfd1' : titan ? '#657787' : 'wood',
        w - 0.395,
        0.116 + ((row + 0.5) * 0.775) / drawers,
        z,
        0.628,
        0.775 / drawers - 0.008,
        0.576,
      )
      box('brass', w - 0.735, 0.058 + ((row + 1) * 0.775) / drawers, z, 0.054, 0.014, 0.3)
    }
  }
  // Full-height pantry with a fitted two-compartment refrigerator.
  box('wood', k, h / 2, 7.123, 0.685, h, 0.747)
  box(enamel, k - 0.29, 1.09, 7.123, 0.147, 2.082, 0.7)
  for (const [y, height] of [
    [0.404, 0.641],
    [1.422, 1.371],
  ]) {
    round(steel, k - 0.345, y, 7.123, 0.105, height, 0.677)
    box(enamel, k - 0.406, y, 7.123, 0.018, height - 0.03, 0.648)
    box(steel, k - 0.445, y, 6.866, 0.058, height * 0.62, 0.023)
  }
  box('brass', k - 0.369, 2.311, 7.127, 0.051, 0.019, 0.335)
  box(steel, k - 0.423, 1.655, 7.243, 0.02, 0.192, 0.174)
  box(enamel, k - 0.438, 1.656, 7.243, 0.013, 0.179, 0.159)
  if (!estate) {
    for (let j = 0; j < 3; j++)
      box('light', k - 0.449, 1.607 + 0.039 * j, 7.255, 0.004, 0.008, 0.074 - j * 0.016)
    // Sink with steel rim, single-lever mixer and dispenser.
    round(steel, k, 0.95, 5.219, 0.465, 0.019, 0.562)
    round(enamel, k, 0.96, 5.219, 0.412, 0.008, 0.511)
    cyl('brass', k + 0.256, 1.121, 5.219, 0.039, 0.35, 0.039)
    cyl('brass', k + 0.148, 1.284, 5.219, 0.032, 0.218, 0.032, 0, Math.PI / 2)
    cyl('brass', k + 0.043, 1.256, 5.219, 0.036, 0.086, 0.036)
    bottle(k + 0.245, 0.95, 4.855, 'trim', 0.168)
    // Built-in oven, hob and extractor.
    const hob = 6.447
    box(enamel, k, 0.509, hob, 0.636, 0.776, 0.576)
    box(steel, k - 0.322, 0.49, hob, 0.028, 0.62, 0.555)
    box(enamel, k - 0.341, 0.472, hob, 0.029, 0.453, 0.506)
    box(steel, k - 0.383, 0.672, hob, 0.061, 0.031, 0.491)
    box('trim', k - 0.347, 0.826, hob, 0.038, 0.104, 0.524)
    for (const offset of [-0.173, 0.173])
      cyl(steel, k - 0.385, 0.828, hob + offset, 0.052, 0.041, 0.052, 0, Math.PI / 2)
    box('light', k - 0.371, 0.83, hob, 0.01, 0.013, 0.078)
    box(enamel, k, 0.966, hob, 0.529, 0.038, 0.564)
    for (const m of [-1, 1])
      for (const n of [-1, 1]) {
        const x = k + m * 0.116,
          z = hob + n * 0.131
        cyl(steel, x, 0.99, z, 0.148, 0.018, 0.148)
        cyl('trim', x, 1.005, z, 0.115, 0.024, 0.115)
        for (let j = 0; j < 2; j++) box(enamel, x, 1.017, z, 0.201, 0.029, 0.013, (j * Math.PI) / 2)
      }
    cyl(steel, k - 0.107, 1.11, hob + 0.117, 0.211, 0.157, 0.211)
    cyl(enamel, k - 0.107, 1.198, hob + 0.117, 0.219, 0.022, 0.219)
    cyl(steel, k - 0.107, 1.226, hob + 0.117, 0.055, 0.041, 0.055)
    if (estate)
      for (const side of [-1, 1])
        mesh('handle', steel, k - 0.107, 1.132, hob + 0.117 + side * 0.108, 0.072, 0.089, 0.075, Math.PI / 2)
    box(steel, w - 0.371, 1.716, hob, 0.565, 0.101, 0.588)
    box(enamel, w - 0.655, 1.723, hob, 0.009, 0.067, 0.556)
    box('light', w - 0.514, 1.663, hob, 0.063, 0.014, 0.465)
    round('wood', k + 0.141, 1.135, 5.8, 0.041, 0.428, 0.339, 0, 0.144)
    for (let i = 0; i < 3; i++) {
      cyl(i % 2 ? 'stone' : 'white', k - 0.071, 1.047, 5.665 + i * 0.141, 0.117, 0.196, 0.117)
      cyl('wood', k - 0.071, 1.154, 5.665 + i * 0.141, 0.119, 0.026, 0.119)
    }
  }
  if (kw > 3) {
    const island = w - 2.452
    box('wood', island, 0.451, 5.961, 0.71, 0.894, 1.363)
    box('stone', island, 0.927, 5.961, 0.839, 0.067, 1.504)
    for (let i = 0; i < 2; i++) box('stone', island, 0.46, 5.24 + i * 1.436, 0.838, 0.916, 0.068)
    block(island, 5.961, 0.83, 1.5, 0.14)
    ceramic(bowl, island, 0.963, 5.928, 0.346, 0.122, 0.346)
    if (estate) {
      for (let i = 0; i < 23; i++)
        box(umber ? 'darkwood' : 'wood', island - 0.368, 0.45, 5.315 + 0.0585 * i, 0.035, 0.855, 0.039)
      box('brass', island - 0.368, 0.054, 5.96, 0.046, 0.028, 1.345)
      plant(island + 0.085, 5.439, 0.314, 0.961)
      box('darkwood', island, 0.974, 6.39, 0.362, 0.026, 0.27, 0.13)
    }
    if (props) {
      shade(island, 5.928, 0.54, 0.54, 0.962)
      function fruit(x, y, z, lemon, t, tilt) {
        const width = lemon ? 0.074 : 0.095
        props.place(
          lemon ? 'lemon' : 'apple',
          island + x,
          y,
          5.928 + z,
          width,
          lemon ? 0.105 : 0.086,
          width,
          t,
          tilt,
        )
      }
      fruit(0, 0.979, 0, false, 0.78, -0.02)
      for (let i = 0; i < 6; i++) {
        const t = (i * Math.PI) / 3
        fruit(0.096 * Math.cos(t), 0.993, 0.096 * Math.sin(t), i % 2 === 1, -t, 0.12 * ((i % 3) - 1))
      }
      for (let i = 0; i < 3; i++) {
        const t = ((i * 2 + 0.5) * Math.PI) / 3
        fruit(0.056 * Math.cos(t), 1.054, 0.056 * Math.sin(t), i === 1, -t, -0.22)
      }
    } else
      for (let i = 0; i < 6; i++)
        orb(
          estate ? (i % 2 ? '#da7e17' : '#86a12f') : i % 2 ? 'rust' : 'sage',
          island + 0.089 * Math.cos(1.26 * i),
          1.083 + (i === 5 ? 0.103 : 0),
          5.928 + 0.082 * Math.sin(1.26 * i),
          0.104,
          0.119,
          0.105,
        )
    fixture(island, 5.96, h, 2.173, 0.308)
  }
  if (estate)
    kitchenDetail({
      w,
      k,
      kw,
      box,
      round,
      cyl,
      orb,
      mesh,
      registerShape,
      shade,
      steel,
      enamel,
      porcelain,
      ceramic,
      bowl,
      plate,
      plant,
      study,
      mirrorX: root.scale.x,
      mirrorZ: root.scale.z,
    })
  stop('kitchen', kx + 0.1, kw > 3 ? 6.992 : 6.753, w - 0.48, 5.84, kw > 3 ? -0.145 : -0.242)
  light(w - 1.23, 2.12, 5.4, 4.9)
  // Entry, passage, and bathroom doors.
  const [ex, , ew] = dims('entry')
  const front = ex + ew * 0.465
  box('darkwood', front, 1.228, 9.886, 1.196, 2.455, 0.138)
  box('wood', front, 1.186, 9.799, 1.031, 2.361, 0.053)
  for (let i = 0; i < 6; i++) box('darkwood', front + 0.47 - i * 0.044, 1.186, 9.765, 0.017, 2.36, 0.026)
  box('brass', front - 0.393, 1.085, 9.748, 0.061, 0.296, 0.053)
  box('brass', front - 0.303, 1.097, 9.706, 0.206, 0.031, 0.039)
  cyl('brass', front, 1.537, 9.766, 0.038, 0.021, 0.038, 0, 0, Math.PI / 2)
  box('stone', front, 0.008, 9.69, 1.178, 0.016, 0.176)
  box('cloth', front, 0.007, 8.84, 1.022, 0.014, 1.258)
  for (let m of [-1, 1]) box('sage', front, 0.015, 8.84 + m * 0.552, 0.965, 0.003, 0.071)
  framedMirror(ex + 0.092, 8.597, 1.214, 1.227, 2.201, Math.PI / 2)
  box('wood', w - 0.28, 0.51, 8.79, 0.39, 0.815, 1.51)
  block(w - 0.28, 8.79, 0.39, 1.51)
  box('darkwood', w - 0.277, 0.051, 8.79, 0.32, 0.102, 1.454)
  box('stone', w - 0.29, 0.94, 8.79, 0.42, 0.055, 1.55)
  for (let i = 0; i < 3; i++) {
    box('wood', w - 0.48, 0.508, 8.298 + i * 0.492, 0.034, 0.805, 0.485)
    box('brass', w - 0.516, 0.824, 8.298 + i * 0.492, 0.041, 0.017, 0.214)
  }
  books(w - 0.309, 0.969, 8.411, 0.13)
  ceramic(bowl, w - 0.318, 0.969, 8.801, 0.235, 0.069, 0.235)
  plant(w - 0.293, 9.273, 0.539, 0.969)
  fixture(front, 8.649, h, 2.414, 0.311)
  if (estate) {
    // Only the artwork is mirrored back into its published orientation.
    const flowers = texture('flowers', 'media/light/met436121.webp')
    const wave = texture('wave', 'media/light/met45434.webp')
    if (root.scale.x * root.scale.z < 0) {
      for (const print of [flowers, wave]) {
        print.repeat.x = -1
        print.offset.x = 1
      }
    }
    art(w - 0.095, 1.79, 8.78, 1.04, 0.875, 'flowers', -Math.PI / 2)
  } else art(w - 0.095, 1.79, 8.78, 1.04, 0.84, 'east', -Math.PI / 2)
  stop('entry', ex + ew * 0.305, 7.653, front + 0.154, 9.691, -0.149)
  light(ex + ew * 0.56, 2.28, 8.51, 7, 4.3, true)
  const installDoor = estate && pocketDoors(scene, root, material, point)
  function opening(x, z, len) {
    const doorway = x + len - 0.84
    const end = doorway - 0.56
    wall((x + end) / 2, z, end - x, 0.13, h)
    wall(x + len - 0.135, z, 0.27, 0.13, h)
    box('white', doorway, (h + 2.39) / 2, z, 1.18, h - 2.39, 0.14)
    for (const v of [-1, 1]) box('wood', doorway + v * 0.55, 1.2, z, 0.065, 2.4, 0.186)
    box('wood', doorway, 2.36, z, 1.18, 0.11, 0.184)
    box('white', doorway - 0.767, 1.143, z + (z === 4 ? 0.073 : -0.073), 0.144, 0.104, 0.021)
    box('brass', doorway - 0.767, 1.143, z + (z === 4 ? 0.088 : -0.088), 0.057, 0.058, 0.016)
    if (installDoor) {
      installDoor(doorway, z)
      for (const face of [-1, 1]) {
        box('trim', doorway, 2.303, z + face * 0.04, 1.04, 0.016, 0.025)
        box('brass', doorway, 0.026, z + face * 0.049, 1.051, 0.005, 0.007)
        for (const side of [-1, 1])
          box('brass', doorway + side * 0.524, 1.175, z + face * 0.094, 0.008, 2.285, 0.006)
      }
    }
    return doorway
  }
  for (const rm of u.rooms.filter((q) => q.media === 'bath')) {
    const [x, z, b] = local(rm),
      door = opening(x, z, b)
    wall(x, z + 1.25, 0.12, 2.5, h, 'stone')
    wall(x + b, z + 1.25, 0.12, 2.5, h, 'stone')
    box('stone', x + b / 2, h / 2, 9.91, b, h, 0.06)
    box('marble', x + b / 2, 0.012, 8.75, b - 0.1, 0.023, 2.4)
    const compact = b < 2.5,
      second = rm.id === 'shower'
    const centre = x + (compact ? 1.395 : b / 2 + 0.036),
      span = compact ? 1.021 : b - 1.936
    const wood = second ? 'darkwood' : 'wood'
    for (let i = 1; i < 5; i++) box('#b5a18d', x + b * 0.5, i * 0.612, 9.873, b - 0.145, 0.005, 0.014)
    for (const side of [-1, 1]) {
      const wallX = side < 0 ? x + 0.061 : x + b - 0.061
      for (let i = 1; i < 5; i++) box('#b5a18d', wallX, i * 0.612, 8.741, 0.004, 0.003, 2.26)
      for (let i = 1; i < 4; i++) box('#b5a18d', wallX, h * 0.5, 7.5 + i * 0.612, 0.004, h, 0.003)
    }
    box(wood, centre, 0.486, 9.618, span, 0.494, 0.449)
    box('trim', centre, 0.486, 9.394, span - 0.01, 0.489, 0.013)
    for (const y of [0.365, 0.617]) {
      box(wood, centre, y, 9.376, span, 0.236, 0.048)
      for (const dx of [-0.124, 0.124])
        cyl('brass', centre + dx, y + 0.027, 9.335, 0.016, 0.042, 0.016, 0, 0, Math.PI / 2)
      cyl('brass', centre, y + 0.027, 9.314, 0.016, 0.314, 0.016, 0, Math.PI / 2)
    }
    box(second ? 'marble' : 'stone', centre, 0.781, 9.616, span + 0.038, 0.093, 0.536)
    shade(centre, 9.591, span * 1.8, 0.998, 0.026)
    block(centre, 9.61, span, 0.536)
    if (study && !second) framedMirror(centre, 9.853, 1.761, 0.98, 0.98, Math.PI, true)
    else framedMirror(centre, 9.853, 1.761, span - 0.047, 1.161, Math.PI)
    bottle(centre - 0.346, 0.83, 9.671, 'trim')
    bottle(centre - 0.423, 0.83, 9.553, porcelain, 0.148)
    for (let i = 0; i < 3; i++) {
      const towelX = centre + 0.373 + (i === 1 ? 0.006 : 0)
      const towelY = 0.861 + 0.056 * i
      const fabric = i === 1 ? 'sage' : 'cloth'
      round(fabric, towelX, towelY, 9.572, 0.172, 0.061, 0.288)
      for (const sign of [-1, 1]) round(fabric, towelX, towelY + 0.013 * sign, 9.434, 0.169, 0.025, 0.024)
    }
    for (const side of [-1, 1]) {
      const ax = centre + side * 0.5 * span
      cyl('brass', ax, 1.721, 9.756, 0.044, 0.781, 0.044)
      cyl('light', ax, 1.735, 9.756, 0.048, 0.682, 0.048)
      for (const dy of [-0.301, 0.301])
        cyl('brass', ax, 1.735 + dy, 9.829, 0.022, 0.135, 0.022, 0, 0, Math.PI / 2)
      if (estate) light(ax, 1.603, 9.634, 1.19, 1.28, true)
    }
    // Wall-hung WC and concealed cistern. The compact flat reverses the
    // layout so the shower remains accessible alongside the vanity.
    const wc = x + (compact ? 0.463 : b - 0.462)
    box('stone', wc, 0.542, 9.786, 0.684, 1.085, 0.188)
    box('marble', wc, 1.104, 9.775, 0.695, 0.046, 0.216)
    box(steel, wc, 0.896, 9.677, 0.247, 0.154, 0.03)
    for (const sign of [-1, 1])
      cyl(
        'brass',
        wc + 0.05 * sign,
        0.894,
        9.655,
        0.076 + 0.013 * sign,
        0.017,
        0.076 + 0.013 * sign,
        0,
        0,
        Math.PI / 2,
      )
    round(porcelain, wc, 0.294, 9.567, 0.335, 0.255, 0.292)
    ceramic(bowl, wc, 0.154, 9.422, 0.393, 0.278, 0.546)
    orb(porcelain, wc, 0.445, 9.422, 0.392, 0.05, 0.539)
    block(wc, 9.505, 0.382, 0.687, 0.139)
    shade(wc, 9.431, 0.719, 0.913, 0.028)
    // The glazed partition, metal frame and shower controls all follow
    // the same tray dimensions in the three different bathroom widths.
    const tray = compact ? 0.793 : 0.904,
      depth = compact ? 1.331 : 1.54,
      back = compact ? 9.022 : 9.852
    const ax = x + 0.079 + tray / 2,
      az = back - depth / 2
    box('marble', ax, 0.051, az, tray, 0.052, depth)
    box(steel, ax, 0.078, back - 0.174, 0.433, 0.005, 0.031)
    box('glass', x + 0.08 + tray, 1.129, az + 0.207, 0.019, 2.111, depth - 0.414)
    for (const v of [back, back - depth + 0.414]) box('brass', x + 0.08 + tray, 1.129, v, 0.023, 2.127, 0.024)
    box('brass', x + 0.08 + tray, 2.188, az + 0.207, 0.028, 0.028, depth - 0.407)
    box('brass', x + 0.08 + tray, 1.039, back - depth + 0.485, 0.046, 0.275, 0.026)
    block(ax, az, tray, depth, 0.093)
    const showerZ = back - 0.557
    cyl('brass', x + 0.156, 1.632, showerZ, 0.028, 1.272, 0.028)
    cyl('brass', x + 0.336, 2.249, showerZ, 0.03, 0.394, 0.03, 0, Math.PI / 2)
    cyl('brass', ax, 2.216, showerZ, 0.332, 0.049, 0.332)
    cyl(steel, ax, 2.188, showerZ, 0.309, 0.013, 0.309)
    cyl('brass', x + 0.17, 1.039, showerZ, 0.061, 0.312, 0.061, 0, 0, Math.PI / 2)
    box('marble', x + 0.168, 1.414, showerZ - 0.392, 0.206, 0.034, 0.364)
    for (let j = 0; j < 3; j++)
      bottle(x + 0.171, 1.432, showerZ - 0.5 + j * 0.101, j === 1 ? 'white' : 'trim', 0.177 + j * 0.032)
    suite.bath(x, centre, x + b - 0.139, showerZ, back, ax)
    box('cloth', centre, 0.031, 8.906, span - 0.038, 0.012, 0.593)
    stop(
      rm.id,
      door + (compact ? 0.209 : 0.135),
      7.82,
      second ? ax + 0.186 : centre - 0.143,
      second ? showerZ : 9.423,
      -0.287,
    )
    light(door, 2.38, 8.77, compact ? 5.3 : 6.5, 4, true)
  }
  // Bedroom row
  for (const rm of u.rooms.filter((q) => ['main', 'second', 'third', 'fourth'].includes(q.id))) {
    const [x, , b] = local(rm),
      door = opening(x, 4, b)
    wall(x, 2, 0.12, 4, h)
    windowWall(x, 0, b, true, h)
    box('wood', x + b * 0.5, 0.28, 0.05, b, 0.56, 0.12)
    box('floorboards', x + b * 0.5, 0.007, 2, b - 0.1, 0.013, 3.95)
    box('cloth', x + 1.98, 0.016, 2, 2.5, 0.005, 3.12)
    for (const side of [-1, 1])
      for (const edge of [0.043, 0.098]) {
        box('sage', x + 1.98 + side * (1.25 - edge), 0.019, 2, 0.016, 0.001, 3.12 - 2 * edge)
        box('sage', x + 1.98, 0.019, 2 + side * (1.56 - edge), 2.5 - 2 * edge, 0.001, 0.016)
      }
    if (estate) {
      box('white', x + b / 2, h - 0.05, 0.225, b, 0.1, 0.44)
      box('trim', x + b / 2, h - 0.108, 0.186, b - 0.17, 0.018, 0.027)
      box('marble', x + b / 2, 0.554, 0.083, b - 0.14, 0.028, 0.161)
      // Sheer inner layer on a separate recessed track by the bed.
      for (const side of [-1, 1]) {
        const extent = side < 0 ? 0.92 : 0.738
        const center = side < 0 ? x + 0.456 + extent / 2 : x + b - 0.463 - extent / 2
        mesh('voile', windowFabric, center, (h + 0.482) * 0.5, 0.134, extent, h - 0.688, 0.082)
        box('trim', x + b * 0.5 + side * (b * 0.5 - 0.54), h - 0.111, 0.151, 0.84, 0.016, 0.044)
      }
      mesh('drape', 'cloth', x + b - 0.415, (h - 0.076) / 2, 0.186, 0.197, h - 0.164, 0.68, -Math.PI / 2)
      mesh('drape', 'cloth', x + 0.417, (h - 0.076) / 2, 0.212, 0.174, h - 0.164, 0.712, -Math.PI / 2)
    } else
      for (let i = 0; i < 9; i++)
        cyl('cloth', x + b - 0.11 - i * 0.071, h / 2, 0.17 + 0.05 * Math.sin(i * 1.8), 0.148, h - 0.05, 0.115)
    const mint = titan && rm.id === 'fourth'
    if (mint) {
      framedMirror(x + 1.719, 3.907, 1.625, 1.124, 1.124, Math.PI, true)
      box('wood', x + 1.719, 0.892, 3.831, 1.578, 0.121, 0.206)
      box('brass', x + 1.719, 0.954, 3.831, 1.578, 0.007, 0.206)
      bottle(x + 1.285, 0.958, 3.816, porcelain, 0.136)
      bottle(x + 1.413, 0.958, 3.831, 'brass', 0.092)
      plant(x + 2.299, 3.824, 0.324, 0.958)
      block(x + 1.719, 3.831, 1.578, 0.206, 0.085)
    }
    const head = x + 0.15
    box(mint ? '#a0c3b4' : rm.id === 'third' ? 'darkwood' : 'wood', head, 1.025, 2, 0.16, 2.05, 3.3)
    box('light', head + 0.02, 2.07, 2, 0.18, 0.026, 3.28)
    for (let side of [-1, 1]) box('brass', head + 0.091, 1.03, 2 + side * 1.578, 0.019, 2.037, 0.021)
    const padding = mint
      ? '#bfddca'
      : rm.id === 'second'
        ? 'sage'
        : estate && rm.id === 'main'
          ? 'velvet'
          : 'cloth'
    if (crest && rm.id === 'main') {
      for (let j = 0; j < 11; j++)
        for (let k = 0; k < 5; k++) {
          const z = 0.75 + j * 0.25,
            y = 0.519 + k * 0.231
          round('velvet', head + 0.105, y, z, 0.15, 0.231, 0.25)
          if (j < 10 && k < 4) orb('brass', head + 0.153, y + 0.115, z + 0.125, 0.018, 0.019, 0.019)
        }
    } else {
      for (let j = 0; j < 10; j++) {
        const crown = contours ? 0.357 * Math.sqrt(1 - ((j - 4.5) / 5) ** 2) : 0
        round(padding, head + 0.1, 0.945 + crown / 2, 0.785 + 0.27 * j, 0.13, 1.096 + crown, 0.264)
      }
    }
    for (let j = 0; j < 40; j++) {
      const height = contours ? 0.146 : 0.51
      box(mint ? '#accfc0' : 'wood', head + 0.095, 2.025 - height / 2, 0.438 + j * 0.08, 0.042, height, 0.036)
    }
    for (const j of rm.id === 'third' ? [1.28, 2.68] : [2]) {
      const size = rm.id === 'third' ? 1 : rm.id === 'main' ? 1.93 : 1.62
      shade(x + 1.4, j, 3.44, size * 1.72, 0.022)
      box('darkwood', x + 1.28, 0.089, j, 1.93, 0.146, size - 0.207)
      box('wood', x + 1.28, 0.273, j, 2.15, 0.326, size)
      for (const k of size > 1 ? [-0.25, 0.25] : [0]) {
        box(
          'darkwood',
          x + 2.369,
          0.267,
          j + size * k,
          0.032,
          0.23,
          size > 1 ? size / 2 - 0.062 : size - 0.069,
        )
        box('brass', x + 2.394, 0.334, j + size * k, 0.028, 0.018, 0.233)
      }
      round('white', x + 1.33, 0.49, j, 2.09, 0.25, size)
      const tint = titan
        ? { main: 0x526b8a, second: 0xab9182, third: 0x435d7b, fourth: 0x679284 }[rm.id]
        : crest && rm.id === 'fourth'
          ? 0x86abc0
          : rm.id === 'third'
            ? 0x667b89
            : rm.id === 'main'
              ? jade
                ? 0x2e6152
                : umber
                  ? 0x944527
                  : 0x8c725d
              : 0xb87856
      suite.bed(x, j, size, tint)
      block(x + 1.34, j, 2.25, size + 0.14)
    }
    if (rm.id !== 'third') {
      for (let z of [0.72, 3.31]) {
        cyl('darkwood', x + 0.59, 0.329, z, 0.417, 0.53, 0.417)
        for (let i = 0; i < 42; i++) {
          const angle = (i * Math.PI) / 21
          box(
            'wood',
            x + 0.59 + 0.212 * Math.sin(angle),
            0.331,
            z + 0.212 * Math.cos(angle),
            0.023,
            0.505,
            0.023,
            angle,
          )
        }
        cyl('brass', x + 0.59, 0.068, z, 0.401, 0.062, 0.401)
        cyl('brass', x + 0.59, 0.593, z, 0.467, 0.031, 0.467)
        cyl('marble', x + 0.59, 0.624, z, 0.493, 0.038, 0.493)
        block(x + 0.59, z, 0.464, 0.464, 0.083)
        suite.pendant(x + 0.58, z, h, 1.525)
        if (estate) light(x + 0.731, 1.31, z, 1.69, 1.72, true)
      }
      books(x + 0.59, 0.644, 3.31, 0.131)
      plant(x + 0.59, 0.72, 0.334, 0.644)
    } else {
      suite.pendant(x + 0.609, 1.98, h, 1.626)
      if (estate) light(x + 0.78, 1.397, 1.98, 2.17, 1.76, true)
      cyl('wood', x + 0.623, 0.311, 1.98, 0.273, 0.598, 0.273)
      cyl('brass', x + 0.623, 0.62, 1.98, 0.284, 0.03, 0.284)
    }
    box(mint ? '#89aa99' : 'wood', x + b - 0.32, h / 2, 2, 0.47, h, 1.56)
    block(x + b - 0.32, 2, 0.48, 1.57)
    for (let j = 0; j < 3; j++) {
      box(
        mint ? '#a9cdbf' : titan && rm.id === 'main' ? 'wood' : 'darkwood',
        x + b - 0.568,
        h * 0.505,
        1.485 + j * 0.515,
        0.035,
        h * 0.974,
        0.504,
      )
      if (mint) {
        const px = x + b - 0.592,
          z0 = 1.485 + j * 0.515
        for (const side of [-1, 1]) box('#d7e8dc', px, 1.32, z0 + side * 0.19, 0.018, 2.32, 0.012)
        box('#d7e8dc', px, 0.16, z0, 0.018, 0.012, 0.39)
        for (let i = 0; i < 18; i++) {
          const theta = ((i + 0.5) * Math.PI) / 18
          box(
            '#d7e8dc',
            px,
            2.48 + 0.19 * Math.sin(theta),
            z0 + 0.19 * Math.cos(theta),
            0.018,
            0.034,
            0.012,
            0,
            0,
            -theta,
          )
        }
      }
      box('brass', x + b - 0.619, 1.288, 1.613 + j * 0.515, 0.059, 0.72, 0.019)
    }
    if (rm.id === 'second') {
      const desk = x + b - 0.353
      box('wood', desk, 0.744, 0.693, 0.563, 0.064, 0.991)
      for (const j of [0.257, 1.139]) box('wood', desk, 0.378, j, 0.56, 0.72, 0.041)
      block(desk, 0.693, 0.55, 0.991, 0.105)
      box(steel, desk - 0.053, 0.79, 0.587, 0.225, 0.017, 0.323)
      box(enamel, desk + 0.079, 0.896, 0.587, 0.021, 0.198, 0.321, 0, -0.2)
      books(desk, 0.779, 0.995)
      cyl('darkwood', desk - 0.537, 0.239, 0.723, 0.084, 0.426, 0.084)
      cyl('brass', desk - 0.537, 0.034, 0.723, 0.34, 0.04, 0.34)
      round('sage', desk - 0.537, 0.49, 0.723, 0.392, 0.123, 0.382)
      block(desk - 0.537, 0.723, 0.373, 0.373, 0.113)
      fixture(desk, 0.863, h, 1.54, 0.19)
    }
    if (b > 5) {
      plant(x + b - 0.664, 0.52, 1.21)
      block(x + b - 0.664, 0.52, 0.524, 0.524, 0.106)
      const bench = x + 2.932
      for (const leg of [-1, 1]) {
        for (const side of [-1, 1]) {
          cyl('darkwood', bench + 0.182 * side, 0.226, 2 + 0.628 * leg, 0.048, 0.327, 0.048)
          cyl('brass', bench + 0.182 * side, 0.054, 2 + 0.628 * leg, 0.048, 0.066, 0.048)
        }
        cyl('brass', bench, 0.118, 2 + 0.628 * leg, 0.016, 0.361, 0.016, 0, Math.PI / 2)
      }
      round('darkwood', bench, 0.369, 2, 0.47, 0.048, 1.414)
      round('brass', bench, 0.392, 2, 0.472, 0.009, 1.416)
      for (let i = -4; i <= 4; i++) round('cloth', bench, 0.458, 2 + i * 0.159, 0.506, 0.131, 0.158)
      block(bench, 2, 0.51, 1.443, 0.144)
      books(bench, 0.524, 2.372, 0.118)
      art(x + b * 0.55, 1.58, 3.9, 1.61, 1.12, estate ? 'wave' : 'south', Math.PI)
      if (estate) {
        box('brass', x + b * 0.55, 2.319, 3.813, 0.057, 0.042, 0.217)
        box('brass', x + b * 0.55, 2.319, 3.692, 0.795, 0.032, 0.064)
        box('light', x + b * 0.55, 2.302, 3.692, 0.751, 0.007, 0.039)
        light(x + b * 0.55, 2.228, 3.702, 0.54, 1.43, true)
      }
    }
    stop(rm.id, Math.min(door - 0.105, x + 5.26), 3.42, x + 1.37, 1.764, b > 5 ? -0.175 : -0.211)
    const windowX = x + b * (rm.id === 'second' ? 0.625 : 0.68)
    stop(rm.id + '-view', windowX, 0.636, windowX, -5, -0.09)
    light(x + 1.55, 2.46, 2.43, 4, 6, true)
  }
  const world = finish()
  if (decor) decor.finish()
  props?.fill()
  return world
}
