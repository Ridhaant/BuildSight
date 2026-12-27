import {
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  MeshPhongMaterial,
  PlaneGeometry,
  Shape,
  Vector3,
} from 'three'

// The oak top and inset stone share a soft, asymmetrical outline. Normalize
// the geometry so instancing, the light volume and the movement bounds agree.
function pebble() {
  const outline = new Shape()
  outline.moveTo(-0.62, -0.16)
  outline.bezierCurveTo(-0.71, 0.11, -0.51, 0.43, -0.22, 0.446)
  outline.bezierCurveTo(0.065, 0.47, 0.61, 0.28, 0.65, 0.021)
  outline.bezierCurveTo(0.715, -0.3, 0.37, -0.39, 0.047, -0.419)
  outline.bezierCurveTo(-0.313, -0.454, -0.573, -0.343, -0.62, -0.16)
  const geo = new ExtrudeGeometry(outline, {
    depth: 0.032,
    bevelThickness: 0.008,
    bevelSize: 0.007,
    bevelSegments: 4,
    curveSegments: 20,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  geo.computeBoundingBox()
  const size = geo.boundingBox.getSize(new Vector3())
  return geo.scale(1 / size.x, 1 / size.y, 1 / size.z)
}

export function coffeeTables({
  mid,
  registerShape,
  mesh,
  block,
  cyl,
  shade,
  ceramic,
  plate,
  porcelain,
  steel,
  titan,
}) {
  const z = 7.96
  registerShape('pebble', pebble())
  mesh('pebble', 'wood', mid, 0.424, z, 1.32, 0.053, 0.825, 0.09)
  mesh('pebble', titan ? 'stone' : 'marble', mid, 0.45, z, 1.266, 0.01, 0.776, 0.09)
  shade(mid, z, 1.85, 1.24, 0.021)
  for (const [x, d] of [
    [-0.426, -0.14],
    [-0.284, 0.242],
    [0.412, 0.029],
  ]) {
    const angle = Math.atan2(-d, x),
      tilt = 0.198
    cyl('trim', mid + x, 0.206, z + d, 0.032, 0.39, 0.032, angle, tilt)
    const footX = mid + x + 0.038 * Math.cos(angle),
      footZ = z + d - 0.038 * Math.sin(angle)
    cyl('brass', footX, 0.042, footZ, 0.034, 0.048, 0.034, angle, tilt)
    cyl(
      'brass',
      mid + x - 0.037 * Math.cos(angle),
      0.391,
      z + d + 0.037 * Math.sin(angle),
      0.061,
      0.022,
      0.061,
    )
    shade(footX, footZ, 0.194, 0.194, 0.023)
  }
  block(mid, z, 1.246, 0.787, 0.12)
  const x = mid - 0.727,
    sub = z - 0.193
  cyl('darkwood', x, 0.299, sub, 0.578, 0.044, 0.578)
  cyl('brass', x, 0.321, sub, 0.564, 0.006, 0.564)
  cyl('wood', x, 0.325, sub, 0.548, 0.006, 0.548)
  cyl('brass', x, 0.16, sub, 0.047, 0.275, 0.047)
  cyl('brass', x, 0.029, sub, 0.347, 0.02, 0.347)
  shade(x, sub, 0.74, 0.74, 0.021)
  block(x, sub, 0.51, 0.51, 0.105)
  // Coffee on its own saucer, with a rolled ceramic lip and a steel spoon.
  ceramic(plate, x - 0.064, 0.328, sub, 0.173, 0.015, 0.173)
  cyl(porcelain, x - 0.064, 0.383, sub, 0.093, 0.082, 0.093)
  cyl('darkwood', x - 0.064, 0.4245, sub, 0.084, 0.002, 0.084)
  mesh('handle', porcelain, x - 0.119, 0.389, sub, 0.071, 0.066, 0.066)
  cyl(steel, x + 0.05, 0.335, sub, 0.007, 0.139, 0.007, 0.16, 0, Math.PI / 2)
  mesh('orb', steel, x + 0.063, 0.336, sub + 0.076, 0.029, 0.008, 0.046, 0.16)
  shade(x - 0.064, sub, 0.229, 0.229, 0.33)
}

// Measurements follow the centre cushion of the three-seat mesh. A single
// continuous textile falls over the rounded front edge and ends above the rug.
export function sofaThrow({ mid, mesh, registerShape, texture, titan, shade, decor }) {
  const f = new PlaneGeometry(1, 1, 88, 62)
  const p = f.attributes.position,
    uv = f.attributes.uv
  const rgb = [],
    base = new Color(titan ? '#789e9e' : '#d1b493'),
    cream = new Color('#f6eddd'),
    selvedge = new Color(titan ? '#b7744b' : '#946246')
  const { sin, cos, PI } = Math
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i),
      v = 0.5 - p.getY(i),
      t = v * (0.927 + 0.067 * u + 0.013 * cos(u * 15))
    const bend = Math.min(PI / 2, Math.max(0, (t - 0.474) / 0.121))
    const fall = Math.max(0, t - 0.474 - (PI * 0.121) / 2)
    // A heavy fold rolls diagonally across the cushion before the weave
    // hangs vertically. The overhang and the density of gathers vary with it.
    const roll = 0.029 * Math.exp(-((u + 0.19 - 0.138 * v) ** 2) / 0.0047) * (0.5 + 0.5 * cos(3 * v))
    const drape =
      sin(28 * u + v * 1.8 + sin(11 * u) + 0.65 * cos(v * 5 + u)) * 0.0135 + sin(67 * u - v * 3) * 0.0037
    const edge = cos(12 * u + v * 2) * 0.012
    const lift = (0.017 + drape) * (0.93 + 0.45 * v) + roll
    const x = u * (0.52 + 0.106 * v) + 0.045 * sin(v * 4) + 0.094 * v
    const y = 0.454 + (0.121 + lift) * cos(bend) - fall + edge * v * v - 0.008 * sin(7 * v)
    const z = 9.324 - Math.min(t, 0.474) - (0.121 + lift) * sin(bend) + 0.034 * fall
    p.setXYZ(i, x / 0.7, (y - 0.39) / 0.52, (z - 9.018) / 0.696)
    uv.setXY(i, u * 1.33, v * 2.01)
    const border = (v > 0.87 && v < 0.903) || (v > 0.916 && v < 0.943) || Math.abs(u) > 0.475
    const c = border ? cream : v > 0.951 && v < 0.961 ? selvedge : base
    const intensity = (0.89 + drape * 5) * (0.93 + 0.07 * cos(124 * u))
    rgb.push(c.r * intensity, c.g * intensity, c.b * intensity)
  }
  f.computeVertexNormals()
  f.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  registerShape('knit', f)
  const cloth = new MeshPhongMaterial({
    name: 'print',
    side: DoubleSide,
    vertexColors: true,
    map: texture('linen'),
    normalMap: texture('weave'),
    shininess: 5,
    specular: 0x0b1011,
  })
  cloth.userData = { fabric: 1, customFabric: true }
  cloth.normalScale.setScalar(0.48)
  const onLinen = (form) => form === 'sand'
  const fringe = new MeshPhongMaterial({ color: 0xeee1d1, shininess: 7, specular: 0x0b1011 })
  if (decor) {
    decor.show(decor.woven(cloth, base, 2), onLinen)
    decor.show(fringe, onLinen)
    shade = decor.shadow(onLinen)
  }
  mesh('knit', cloth, mid + 0.029, 0.39, 9.018, 0.7, 0.52, 0.696)
  shade(mid + 0.04, 9.055, 0.87, 0.602, 0.574)
  for (let j = 0; j < 45; j++) {
    const i = p.count - 1 - j * 2
    const x = mid + 0.029 + p.getX(i) * 0.7,
      y = 0.39 + p.getY(i) * 0.52,
      z = 9.018 + p.getZ(i) * 0.696
    const length = 0.051 + sin(j * 2.71) * 0.011
    for (const a of [-1, 1])
      mesh(
        'cyl',
        fringe,
        x + a * 0.0025,
        y - length * 0.46,
        z,
        0.0037,
        length,
        0.0037,
        0,
        a * 0.096 + 0.084 * cos(j * 3.1),
        0.041 * sin(j),
      )
  }
}
