import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, MeshPhongMaterial } from 'three'

const { abs, cos, exp, PI, sin, min, max, sign } = Math
const bump = (x) => exp(-x * x)
const rounded = (x, power) => sign(x) * abs(x) ** power

// Multiple panels share the upholstery material and vertex buffers. UVs run
// around the fabric instead of switching projection at a bend in the shell.
function tailoring() {
  const xyz = [],
    rgb = [],
    uv = [],
    triangles = []
  function panel(cols, rows, sample, flip = false) {
    const start = xyz.length / 3
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const [x, y, z, color, value, s, t] = sample(i / cols, j / rows, i, j)
        xyz.push(x, y, z)
        rgb.push(color.r * value, color.g * value, color.b * value)
        uv.push(s, t)
        if (!i || !j) continue
        const d = start + j * (cols + 1) + i,
          b = d - cols - 1,
          a = b - 1,
          c = d - 1
        if (flip) triangles.push(a, c, b, b, c, d)
        else triangles.push(a, b, c, b, d, c)
      }
  }
  function finish() {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(xyz, 3))
    geo.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    geo.setIndex(triangles)
    geo.computeVertexNormals()
    return geo
  }
  return { panel, finish }
}

function lounge(tone, dense) {
  const g = tailoring()
  // The upholstered back rolls down to form the arms. Each end tucks
  // inward over the same length as the thickness of the padding.
  const count = dense ? 104 : 72
  const sections = dense ? 40 : 28
  g.panel(count, sections, (u, v, i, j) => {
    const a = 4.62 * (u - 0.5)
    const roundEnd = min(1, min(u, 1 - u) * 16)
    const cap = Math.sqrt(1 - (1 - roundEnd) ** 2)
    const p = v * PI * 2
    const cross = -rounded(cos(p), 0.64)
    const rise = rounded(sin(p), 0.46)
    const top = 0.644 + 0.182 * bump(a / 1.15)
    const base = 0.125 + 0.021 * cross * cap
    const h = (base + top) * 0.5 + (top - base) * 0.5 * rise * (0.69 + 0.31 * cap)
    // Vertical gathers near the inside corners, cut seams across the back.
    const fold =
      (0.003 * cos(33 * a + 5 * rise) + 0.0019 * sin(58 * a - 4 * rise)) * bump((h - 0.455) / 0.126)
    const join = bump((abs(a) - 1.04) / 0.034)
    const radius = 0.367 + (0.081 - 0.006 * join) * cap * cross + 0.018 * rise + fold
    const seam = j === sections / 4 + 1
    const light = (1 - 0.32 * join - 0.19 * bump((h - 0.42) / 0.048) * max(0, -cross)) * (seam ? 0.67 : 1)
    return [sin(a) * radius, h, -cos(a) * radius * 0.941, tone, light, a * 1.15, v * 2.84]
  })
  // An independently upholstered seat. The piping projects beyond the
  // compressed edge, catching a sliver of daylight at a grazing angle.
  const profile = [
    [0, 0.102, 0.55],
    [0.8, 0.103, 0.59],
    [0.88, 0.114, 0.67],
    [0.935, 0.132, 0.76],
    [0.98, 0.16, 0.88],
    [1, 0.217, 1],
    [1, 0.251, 0.98],
    [0.997, 0.274, 0.9],
    [0.988, 0.288, 0.66],
    [0.978, 0.291, 0.43],
    [0.998, 0.295, 0.85],
    [1, 0.3, 1],
    [0.997, 0.306, 0.9],
    [0.98, 0.31, 0.68],
    [0.995, 0.327, 0.93],
    [1, 0.354, 1],
    [0.986, 0.39, 1],
    [0.955, 0.413, 1],
    [0.9, 0.431, 1],
    [0.79, 0.443, 1],
    [0.69, 0.449, 1],
    [0.52, 0.45, 1],
    [0.36, 0.446, 1],
    [0.18, 0.445, 1],
    [0, 0.444, 1],
  ]
  g.panel(
    count,
    profile.length - 1,
    (u, v, i, j) => {
      const [r, y, value] = profile[j],
        a = 2 * PI * u
      const pull = (0.002 * sin(22 * a + 0.8) + 0.0013 * cos(39 * a)) * bump((r - 0.86) / 0.13)
      const x = rounded(sin(a), 0.82) * r * 0.327
      const z = -rounded(cos(a), 0.86) * r * 0.351 + 0.061
      const contact = max(0, min(1, (Math.hypot(x, z) - 0.21) * 9)) * max(0, min(1, 1.5 - 6 * z))
      return [x, y + pull, z, tone, value * (1 - 0.37 * contact), x * 3, (z + 1.07 * y) * 3]
    },
    true,
  )
  const seat = g.finish()
  seat.translate(0, -0.466, 0)
  seat.scale(1 / 0.91, 1 / 0.73, 1 / 0.85)
  return seat
}

// A box-edge lumbar cushion and a looser square cushion. Shallow creases
// pull inward from each stitch line, with a little more fill at the base.
function pillow(tone, cord, lumbar, dense) {
  const g = tailoring()
  const n = dense ? 36 : 24
  for (const side of [-1, 1])
    g.panel(
      n,
      n,
      (u, v, i, j) => {
        const a = sin(PI * (u - 0.5)),
          b = sin(PI * (v - 0.5))
        const tx = 1 - a * a,
          ty = 1 - b * b
        const phase = lumbar ? 1.8 : 0.25
        const edge = min(i, j, n - i, n - j)
        const interior = (tx * ty) ** 0.37
        const welt = edge === 1
        const pleat = tx * b ** 6 * sin(18 * a + phase + 6 * b) + ty * a ** 6 * cos(16 * b + phase - 5 * a)
        const pinch = bump((a + 0.13 * ty - 0.19) / 0.144) * bump((b - 0.92) / 0.33) * (lumbar ? 0.32 : 0.75)
        const padding = interior * (0.496 - 0.039 * b + 0.108 * pleat - 0.174 * pinch)
        const x = a * (0.478 + 0.021 * b * b - 0.037 * (a * b) ** 6) + 0.006 * pleat
        const y =
          b * (0.464 + 0.036 * a * a - 0.042 * (a * b) ** 6) + 0.017 * sin(4 * a + phase) - 0.065 * pinch
        const z = side * (welt ? 0.026 : padding) + 0.037 * cos(3 * a + b) + 0.027 * pleat
        const stripe = lumbar && (abs(abs(a) - 0.707) < 0.045 || abs(abs(a) - 0.866) < 0.033)
        const light =
          (1 + 0.14 * pleat - 0.33 * pinch - 0.23 * bump((b + 1) / 0.43)) * (edge === 2 ? 0.69 : 1)
        return [x, y, z, welt || stripe ? cord : tone, light, 0.72 * a, (lumbar ? 0.42 : 0.71) * b]
      },
      side < 0,
    )
  return g.finish()
}

export function upholstery({
  mesh,
  registerShape,
  cyl,
  texture,
  material,
  decor,
  ultra,
  titan,
  umber,
  jade,
}) {
  const fabric = new MeshPhongMaterial({
    name: 'print',
    map: texture('linen'),
    normalMap: texture('weave'),
    side: DoubleSide,
    vertexColors: true,
    specular: 0x110e0a,
    shininess: 7,
  })
  fabric.normalScale.setScalar(0.62)
  fabric.userData = { fabric: 1, customFabric: true }
  const flax = new Color('#fff2d8')
  const accent = new Color(titan ? '#cc8152' : umber ? '#d9bda0' : jade ? '#c99456' : '#bc6b48')
  const contrast = new Color(titan ? '#78a7a7' : jade ? '#709690' : '#925437')
  registerShape('lumbar', pillow(flax, accent, true, ultra))
  function pillows(mid, width) {
    const withCushions = (form) => form !== 'umber'
    const square = decor.show(decor.woven(fabric.clone(), contrast, 2), withCushions)
    const striped = decor.show(decor.woven(fabric.clone(), flax, 3), withCushions)
    registerShape('tailored', pillow(contrast, flax, false, ultra))
    for (const side of [-1, 1]) {
      const right = side > 0
      const q = mid + side * (width / 2 - 0.504)
      mesh(
        'tailored',
        square,
        q,
        jade ? 0.735 : 0.749,
        right ? 9.244 : 9.269,
        0.478,
        0.482,
        0.239,
        0.387 * side,
        right ? -0.177 : 0.114,
        0.334,
      )
      mesh(
        'lumbar',
        striped,
        q - side * (right ? 0.151 : 0.113),
        0.662,
        right ? 9.058 : 9.089,
        0.414,
        0.275,
        0.177,
        0.289 * side,
        right ? 0.046 : -0.094,
        0.285,
      )
    }
  }
  function chair(x, z) {
    const barrel = (_, index) => index !== 1
    const seat = decor.show(decor.woven(fabric, accent, 1), barrel)
    const stripe = decor.show(decor.woven(fabric.clone(), flax, 3), barrel)
    const shade = decor.shadow(barrel)
    registerShape('barrel', lounge(accent, ultra))
    const yaw = -2.14
    mesh('barrel', seat, x, 0.466, z, 0.91, 0.73, 0.85, yaw)
    mesh(
      'lumbar',
      stripe,
      x - 0.179 * sin(yaw),
      0.578,
      z - 0.179 * cos(yaw),
      0.393,
      0.315,
      0.165,
      yaw + 0.066,
      0.034,
      -0.285,
    )
    // A recessed swivel plinth and narrow metal reveal above the rug.
    function ring(id) {
      const original = material(id)
      const own = new MeshPhongMaterial({
        color: original.color,
        map: original.map,
        specular: original.specular,
        shininess: original.shininess,
      })
      own.userData = { ...original.userData }
      return decor.show(own, barrel)
    }
    cyl(ring('darkwood'), x, 0.059, z, 0.532, 0.084, 0.532)
    cyl(ring('brass'), x, 0.09, z, 0.537, 0.014, 0.537)
    cyl(ring('trim'), x, 0.105, z, 0.511, 0.021, 0.511)
    shade(x, z, 1.38, 1.29, 0.023)
    shade(x, z, 0.851, 0.851, 0.026)
  }
  return { chair, pillows }
}
