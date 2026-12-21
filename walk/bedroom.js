import {
  BufferGeometry,
  Float32BufferAttribute,
  DoubleSide,
  MeshPhongMaterial,
  MeshBasicMaterial,
  Color,
  DataTexture,
  RepeatWrapping,
  LinearFilter,
  LinearMipmapLinearFilter,
  TubeGeometry,
  CatmullRomCurve3,
  Vector3,
} from 'three'

const { PI, sin, cos, abs, hypot, exp, min, max } = Math
const clamp = (x) => min(1, max(0, x))
const bell = (x) => exp(-x * x)
const white = new Color(0xfff9f0)

// Small seamless weave. Keep mipmaps to average the threads at room distance.
function cotton() {
  const n = 256,
    pixels = new Uint8Array(4 * n * n)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4
      const along = sin((2 * PI * x) / 4 + 0.4 * cos((8 * PI * y) / n))
      const across = sin((2 * PI * y) / 4 + 0.4 * cos((6 * PI * x) / n))
      const thread = cos((PI * x) / 4) * cos((PI * y) / 4)
      const grain = 8 * cos((36 * PI * x) / n) + 6 * sin((56 * PI * y) / n)
      const value = 209 + 10 * (along + across) + 14 * thread + grain
      pixels[i] = pixels[i + 1] = pixels[i + 2] = value
      pixels[i + 3] = 255
    }
  const tex = new DataTexture(pixels, n, n)
  tex.wrapS = tex.wrapT = RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = LinearMipmapLinearFilter
  tex.magFilter = LinearFilter
  tex.anisotropy = 4
  tex.needsUpdate = true
  const mat = new MeshPhongMaterial({
    color: 0xfff5e8,
    map: tex,
    vertexColors: true,
    side: DoubleSide,
    specular: 0x100e0c,
    shininess: 7,
  })
  mat.userData = { fabric: 1, pitch: 0.27, sheen: 0.025, customFabric: true }
  return mat
}

// Each fabric assembly is one indexed mesh. Vertex tints describe thread colour,
// shadow inside the seams, and the occlusion between layers of fabric.
function panels() {
  const points = [],
    tints = [],
    indices = []
  return {
    grid(cols, rows, point, reverse = false) {
      const offset = points.length / 3
      for (let j = 0; j <= rows; j++)
        for (let i = 0; i <= cols; i++) {
          const [x, y, z, color = white, light = 1] = point(i / cols, j / rows, i, j)
          points.push(x, y, z)
          tints.push(color.r * light, color.g * light, color.b * light)
          if (!i || !j) continue
          const a = offset + j * (cols + 1) + i,
            b = a - 1,
            c = b - cols,
            d = c - 1
          if (reverse) indices.push(d, c, b, b, c, a)
          else indices.push(d, b, c, c, b, a)
        }
    },
    build() {
      const geo = new BufferGeometry()
      geo.setAttribute('position', new Float32BufferAttribute(points, 3))
      geo.setAttribute('color', new Float32BufferAttribute(tints, 3))
      geo.setIndex(indices)
      geo.computeVertexNormals()
      return geo
    },
  }
}

// Bend an oversized cover around the perimeter of the mattress. Material at
// a corner falls further, folding into a fan instead of intersecting the sides.
function drape(size, phase, x, z, loft) {
  const dx = max(0, x - 2.298),
    dz = max(0, abs(z) - size * 0.5 + 0.057)
  const run = hypot(dx, dz)
  const edgeX = run ? dx / run : 0,
    edgeZ = run ? dz / run : 0
  const corner = 2 * edgeX * edgeZ
  const r = 0.123,
    turn = min(PI * 0.5, run / r),
    skirt = max(0, run - PI * 0.5 * r)
  const sign = z < 0 ? -1 : 1
  const s = phase + 9 * x + sin(6 * z)
  const billow = sin(s + 3 * z) + 0.57 * sin(x * 14 - 8 * z + phase)
  const wrinkle =
    0.008 * billow + 0.004 * cos(s * 2.26 + z * 8) + 0.003 * sin(x * 26 + z * 16 + 0.4 * cos(8 * z))
  const flute = sin(23 * x + 18 * z + phase + 4 * skirt) + 0.33 * cos(48 * x - 35 * z + 6 * skirt)
  const fan = sin(17 * Math.atan2(dx, dz) + phase)
  const wave = wrinkle + skirt * (0.053 * flute + corner * (0.11 * fan + 0.09))
  const reach = (r + loft + wave) * sin(turn) + skirt * 0.084
  const height = 0.735 - r + (r + loft + wave) * cos(turn) - skirt * (0.98 + 0.045 * flute - 0.085 * corner)
  return [x - dx + edgeX * reach, height, z + sign * (edgeZ * reach - dz)]
}

function comforter(size, tint, phase, dense) {
  const fabric = panels(),
    cross = dense ? 84 : 52
  const length = size + 0.805
  const duvet = new Color(0xf6f2eb)
  const fold = new Color(0xfffcf8)
  const piping = new Color(0xc3b7a4)
  // Box-stitched down duvet. The quilt rises between rows of pinched thread.
  fabric.grid(dense ? 64 : 40, cross, (u, v) => {
    const z = (v - 0.5) * length,
      x = 0.822 + 1.928 * u + 0.012 * cos(z * 6 + phase)
    const seamX = abs(sin((x - 0.9 + 0.009 * sin(z * 8)) * 8.85))
    const seamZ = abs(sin((z + 0.008 * cos(x * 8)) * 9.1))
    const swell = Math.pow(seamX * seamZ, 0.58)
    const foldShadow = 0.35 * bell((x - 1.29) / 0.065)
    const throwShadow = 0.32 * bell((x - 1.917 - 0.05 * z) / 0.367)
    const a = drape(size, phase, x, z, 0.026 * swell - 0.028 * bell((x - 0.824) / 0.08))
    return [...a, duvet, 1.08 - 0.17 * (1 - swell) - foldShadow - throwShadow - 0.17 * abs(2 * v - 1) ** 7]
  })
  // The top sheet wraps over the duvet at the head. Extra samples around the
  // rolled edges keep their profiles rounded in a close-up.
  const hem = [
    [0.783, -0.062],
    [0.772, -0.012],
    [0.788, 0.018],
    [0.82, 0.036],
    [0.885, 0.05],
    [0.976, 0.052],
    [1.045, 0.047],
    [1.134, 0.048],
    [1.177, 0.046],
    [1.185, 0.044],
    [1.194, 0.046],
    [1.245, 0.047],
    [1.274, 0.043],
    [1.29, 0.032],
    [1.284, 0.019],
    [1.264, 0.004],
  ]
  fabric.grid(hem.length - 1, cross, (u, v, i) => {
    const z = (v - 0.5) * (length + 0.024),
      [base, dy] = hem[i]
    const x = base + 0.018 * cos(6 * z + phase) + 0.016 * sin(3 * z) + 0.003 * sin(17 * z)
    const crease = (0.007 * cos(17 * z + 4 * u) + 0.003 * sin(36 * z + 5 * u)) * sin(PI * u)
    return [
      ...drape(size, phase, x, z, dy + crease),
      i === 9 ? piping : fold,
      1 - 0.4 * bell((x - 0.815) / 0.147) - 0.32 * bell((x - 1.27) / 0.03) * clamp((i - 12) / 3),
    ]
  })
  const throwColor = new Color(tint),
    stripe = throwColor.clone().lerp(white, 0.35)
  // A heavy crosswise throw has a softer hand and hangs below the quilt.
  const widthSegments = dense ? 40 : 24
  fabric.grid(widthSegments, cross, (u, v, i) => {
    const z = (v - 0.5) * (length + 0.24)
    const x = 1.586 + 0.646 * u + 0.052 * z + 0.032 * sin(4 * z + phase) + 0.016 * sin(8 * z - u * 2)
    const width = min(u, 1 - u)
    const crest = sin(27 * u + z * 3.5 + 0.5 * cos(z * 8)) + 0.48 * cos(45 * u - z * 3.7)
    const crinkle = 0.008 * crest + 0.006 * cos(15 * u + z * 4)
    const lip = 0.014 * bell((width - 0.042) / 0.045)
    const trim = min(v, 1 - v)
    const edge = (trim < 0.075 && (trim < 0.028 || trim > 0.05)) || min(i, widthSegments - i) === 2
    const raise = 0.057 + lip + crinkle - 0.045 * bell(width / 0.027)
    return [
      ...drape(size, phase, x, z, raise),
      edge ? stripe : throwColor,
      1.03 + 0.06 * crest - 0.25 * bell(width / 0.03) - 0.13 * bell((width - 0.084) / 0.028),
    ]
  })
  return fabric.build()
}

// Two panels converge into a welt. Draw in the centre of each edge while
// leaving the four corners unstuffed and vary the direction of the creases.
function pillow(tint, phase, dense) {
  const g = panels(),
    tone = new Color(tint),
    thread = tone.clone().lerp(white, 0.31)
  const n = dense ? 28 : 20
  for (const side of [-1, 1])
    g.grid(
      n,
      n,
      (u, v) => {
        const a = 2 * u - 1,
          b = 2 * v - 1
        const t = 1 - a * a,
          s = 1 - b * b,
          rim = min(t, s)
        const fullness = Math.pow(t * s, 0.4)
        const pull =
          (sin(a * 17 + 3 * b + phase) + 0.44 * sin(a * 28 - b * 6)) * t * (1 - s) ** 3 +
          (cos(b * 16 - 5 * a + phase) + 0.38 * sin(24 * b + 3 * a)) * s * (1 - t) ** 3
        const face = fullness * (0.489 + 0.057 * pull + 0.019 * sin(a * 4 + phase) * cos(b * 7))
        const x = face * side + 0.033 * b * b + 0.021 * sin(4 * a + phase) * b
        const y = b * (0.5 - 0.039 * t) + 0.014 * sin(a * 3 + phase) + 0.012 * pull
        const z = a * (0.5 - 0.035 * s) + 0.005 * pull
        return [
          x,
          y,
          z,
          rim === 0 ? thread : tone,
          (1 - 0.21 * bell(rim / 0.137)) * (1 + 0.12 * pull - 0.2 * bell(v / 0.18)),
        ]
      },
      side === -1,
    )
  return g.build()
}

// Fold a hand towel over its rail. The uneven folds open up near the hem.
function handTowel() {
  const g = panels(),
    stripe = new Color(0x968471)
  g.grid(36, 32, (u, v) => {
    const a = PI * clamp((v - 0.38) / 0.17)
    const fall = max(0, 0.38 - v, v - 0.55) * 1.28
    const wave = sin(23 * u + sin(6 * fall)) + 0.29 * cos(43 * u + fall)
    const x = cos(a) * (0.026 + 0.007 * wave) - fall * (0.023 * wave + 0.022)
    const y = sin(a) * 0.029 - fall - 0.01 * wave * fall
    const z = (u - 0.5) * (0.411 + 0.086 * fall) + 0.006 * sin(fall * 9)
    return [x, y, z, v === 0.875 || v === 0.9375 ? stripe : white, 0.96 + 0.07 * wave]
  })
  return g.build()
}

function lampshade() {
  const g = panels()
  const warm = new Color(0xffedcd)
  g.grid(104, 8, (u, v, i) => {
    const a = 2 * PI * u
    const r = 0.167 - 0.052 * v - 0.008 * (i % 2)
    return [r * cos(a), 0.189 * (v - 0.5), r * sin(a), warm, 0.91 - 0.18 * (i % 2) + 0.16 * sin(v * PI)]
  })
  return g.build()
}

function basin() {
  const g = panels()
  const ring = [
    [0.002, 0],
    [0.52, 0.001],
    [0.66, 0.013],
    [0.75, 0.035],
    [0.84, 0.12],
    [0.95, 0.36],
    [0.989, 0.66],
    [1, 0.95],
    [0.994, 0.993],
    [0.982, 1],
    [0.967, 0.988],
    [0.955, 0.949],
    [0.949, 0.725],
    [0.924, 0.54],
    [0.882, 0.365],
    [0.773, 0.26],
    [0.626, 0.201],
    [0.414, 0.163],
    [0.091, 0.124],
    [0.066, 0.04],
  ]
  // A soft rectangular vessel, including the underside, glazed lip and a sloped drain.
  g.grid(64, ring.length - 1, (u, v, i, j) => {
    const [r, y] = ring[j]
    const a = 2 * PI * u
    const t = 1 / Math.pow(abs(cos(a)) ** 3 + abs(sin(a)) ** 3, 1 / 3)
    const light = j <= 5 ? 0.77 + 0.23 * y : j > 12 ? 1 - 0.32 * (1 - y) : 1
    return [r * t * cos(a) * 0.5, y - 0.5, r * t * sin(a) * 0.5, white, light]
  })
  return g.build()
}

// All forms are made once per apartment and instanced. The same transforms also
// supply conservative bounds to the lighting volume and the camera frustum.
export function softFurnishings({ registerShape, mesh, cyl, box, steel, ultra }) {
  const cloth = cotton()
  const lamp = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })
  const china = new MeshPhongMaterial({
    color: 0xfffdfb,
    vertexColors: true,
    side: DoubleSide,
    shininess: 92,
    specular: 0xc7cac6,
  })
  china.userData.sheen = 0.35
  const shapes = new Map()
  function form(name, create, id, x, y, z, w = 1, h = 1, d = 1, yaw = 0, rz = 0, rx = 0) {
    if (!shapes.has(name)) {
      const g = create()
      g.computeBoundingBox()
      const size = g.boundingBox.getSize(new Vector3())
      const centre = g.boundingBox.getCenter(new Vector3())
      g.translate(-centre.x, -centre.y, -centre.z)
      g.scale(1 / size.x, 1 / size.y, 1 / size.z)
      registerShape(name, g)
      shapes.set(name, { size, centre })
    }
    const { size, centre } = shapes.get(name)
    mesh(
      name,
      id,
      x + centre.x * w,
      y + centre.y * h,
      z + centre.z * d,
      size.x * w,
      size.y * h,
      size.z * d,
      yaw,
      rz,
      rx,
    )
  }
  function bend(name, nodes, r, id, x, y, z) {
    form(
      name,
      () => new TubeGeometry(new CatmullRomCurve3(nodes.map(([x, y, z]) => new Vector3(x, y, z))), 28, r, 10),
      id,
      x,
      y,
      z,
    )
  }
  function pendant(x, z, h, centre) {
    cyl('brass', x, h - 0.021, z, 0.135, 0.042, 0.135)
    cyl('trim', x, (centre + h) * 0.5, z, 0.009, h - centre, 0.009)
    cyl('brass', x, centre + 0.096, z, 0.047, 0.116, 0.047)
    cyl('brass', x, centre + 0.095, z, 0.231, 0.007, 0.231)
    cyl('brass', x, centre - 0.095, z, 0.333, 0.007, 0.333)
    cyl('light', x, centre - 0.099, z, 0.319, 0.003, 0.319)
    form('pleats', lampshade, lamp, x, centre, z)
  }
  function bed(x, z, size, tint) {
    const twins = size === 1
    const phase = twins ? 1.24 : size === 1.93 ? 2.13 : 4.2
    form('quilt' + size, () => comforter(size, tint, phase, ultra), cloth, x, 0, z)
    const cushionWidth = twins ? 0.72 : size * 0.47
    for (const s of twins ? [0] : [-1, 1]) {
      const offset = s * size * 0.243
      form(
        'down',
        () => pillow(0xfffaf5, 0, ultra),
        cloth,
        x + 0.51,
        0.874,
        z + offset,
        0.286,
        0.623,
        cushionWidth,
        0.036 * s,
        -0.225,
        0.04 * s,
      )
      form(
        'square' + tint,
        () => pillow(tint, 1.1, ultra),
        cloth,
        x + 0.752,
        0.851,
        z + offset * 0.86,
        0.242,
        0.502,
        cushionWidth * 0.77,
        -0.074 * s,
        -0.31,
        -0.073 * s,
      )
    }
    if (!twins)
      form(
        'lumbar',
        () => pillow(0xc2a583, 2.72, ultra),
        cloth,
        x + 1.01,
        0.88,
        z - 0.027,
        0.206,
        0.284,
        0.677,
        -0.09,
        -0.27,
        0.054,
      )
  }
  function bath(x, centre, wallX, showerZ, back, ax) {
    form('glazed', basin, china, centre, 0.899, 9.565, 0.524, 0.144, 0.351)
    cyl(steel, centre, 0.85, 9.565, 0.047, 0.014, 0.047)
    cyl('brass', centre, 0.834, 9.795, 0.065, 0.012, 0.065)
    cyl('brass', centre - 0.087, 0.892, 9.794, 0.043, 0.128, 0.043)
    cyl('brass', centre - 0.087, 0.963, 9.786, 0.014, 0.069, 0.014, 0, 0, PI / 2)
    bend(
      'tap',
      [
        [0, 0, 0],
        [0, 0.25, 0],
        [0, 0.297, -0.015],
        [0, 0.33, -0.055],
        [0, 0.333, -0.14],
        [0, 0.31, -0.184],
        [0, 0.256, -0.197],
      ],
      0.016,
      'brass',
      centre,
      0.835,
      9.795,
    )
    cyl('brass', centre, 1.09, 9.598, 0.037, 0.03, 0.037)
    cyl(steel, centre, 1.075, 9.598, 0.029, 0.005, 0.029)
    // Brass brackets on the right wall, plus the textile wrapped over the rail.
    for (const s of [-1, 1]) {
      cyl('brass', wallX + 0.041, 1.365, 8.648 + s * 0.25, 0.024, 0.106, 0.024, 0, PI / 2)
      cyl('brass', wallX + 0.071, 1.365, 8.648 + s * 0.25, 0.059, 0.018, 0.059, 0, PI / 2)
    }
    cyl('brass', wallX, 1.365, 8.648, 0.022, 0.565, 0.022, 0, 0, PI / 2)
    form('railTowel', handTowel, cloth, wallX, 1.365, 8.648)
    bend(
      'handshower',
      [
        [0.182, 0.994, 0.109],
        [0.253, 0.639, 0.162],
        [0.276, 0.473, 0.07],
        [0.235, 0.651, -0.141],
        [0.205, 1.074, -0.208],
        [0.226, 1.418, -0.21],
      ],
      0.009,
      steel,
      x,
      0,
      showerZ,
    )
    cyl('brass', x + 0.223, 1.53, showerZ - 0.21, 0.032, 0.242, 0.032)
    cyl('brass', x + 0.228, 1.672, showerZ - 0.21, 0.108, 0.034, 0.108, 0, PI / 2)
    cyl(steel, x + 0.247, 1.672, showerZ - 0.21, 0.097, 0.008, 0.097, 0, PI / 2)
    cyl('brass', x + 0.139, 1.552, showerZ - 0.21, 0.038, 0.175, 0.038, 0, PI / 2)
    for (const i of [-1, 1])
      cyl('brass', x + 0.119, 1.039, showerZ + 0.079 * i, 0.048, 0.093, 0.048, 0, PI / 2)
    for (let i = -8; i <= 8; i++) box('trim', ax + i * 0.024, 0.081, back - 0.174, 0.014, 0.003, 0.014)
    for (let i = -3; i <= 3; i++)
      for (let j = -3; j <= 3; j++)
        if (i * i + j * j <= 10) box('brass', ax + i * 0.04, 2.179, showerZ + j * 0.04, 0.008, 0.009, 0.008)
  }
  return { bed, bath, pendant }
}
