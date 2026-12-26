import {
  CatmullRomCurve3,
  DoubleSide,
  Float32BufferAttribute,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PlaneGeometry,
  TubeGeometry,
  Vector3,
} from 'three'

// The kitchen is built in the local coordinates of the apartment. All working
// surfaces and fittings are in metres. Reuse the room's instanced materials.
export function kitchenDetail({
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
  plate,
  bowl,
  plant,
  study,
  mirrorX = 1,
  mirrorZ = 1,
}) {
  const pi = Math.PI
  const steelBand = (x, y, z, width, depth) => cyl(steel, x, y, z, width, depth, width, 0, pi / 2)
  const dial = new MeshBasicMaterial({ color: 0xb8e8fc })
  const black = new MeshPhongMaterial({ color: 0x111314, shininess: 88, specular: 0x646870 })
  const smoked = new MeshPhongMaterial({
    color: 0x1c252e,
    opacity: 0.58,
    transparent: true,
    depthWrite: false,
    specular: 0x8c8b88,
    shininess: 90,
  })
  smoked.userData.sheen = 0.46
  black.userData.sheen = 0.51
  const hardware = study?.style === 'contours' ? 'brass' : steel
  // Legible displays on mirrored floor plans. Individual segments share a
  // single draw call, with no font, texture, canvas or network dependency.
  function readout(x, y, z, text, size) {
    const masks = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111]
    const points = [
      [0, 1],
      [0.5, 0.5],
      [0.5, -0.5],
      [0, -1],
      [-0.5, -0.5],
      [-0.5, 0.5],
      [0, 0],
    ]
    const unit = (n) => n * size
    const widths = [...text].map((c) => (c === ':' ? 0.68 : 1.48))
    let start = -widths.reduce((sum, n) => sum + n, 0) / 2
    for (let i = 0; i < text.length; i++) {
      const digit = text[i],
        center = start + widths[i] / 2
      const mark = (u, v, a, b) =>
        box(dial, x, y + unit(v), z + unit(u + center) * mirrorX * mirrorZ, 0.0016, unit(b), unit(a))
      if (digit === ':') {
        for (const side of [-1, 1]) mark(0, side * 0.42, 0.18, 0.18)
      } else {
        points.forEach(([u, v], j) => {
          if (masks[digit] & (1 << j)) mark(u, v, u ? 0.14 : 0.85, u ? 0.85 : 0.14)
        })
      }
      start += widths[i]
    }
  }

  // A built-in induction range concealed in the run, fitted under the
  // extractor. Leave air around the oven racks behind smoked double glazing.
  const hob = 6.447
  const face = k - 0.327
  box(enamel, k + 0.03, 0.519, hob, 0.44, 0.742, 0.566)
  for (const side of [-1, 1]) {
    box(black, face + 0.063, 0.466, hob + side * 0.251, 0.155, 0.545, 0.035)
    box(steel, face, 0.492, hob + side * 0.262, 0.023, 0.699, 0.021)
  }
  for (const y of [0.182, 0.74]) box(enamel, face + 0.05, y, hob, 0.18, 0.112, 0.528)
  for (const y of [0.333, 0.464, 0.595]) {
    box(steel, face + 0.062, y, hob, 0.007, 0.007, 0.458)
    for (const side of [-1, 1]) box(steel, face + 0.112, y, hob + side * 0.227, 0.105, 0.007, 0.007)
  }
  box(smoked, face - 0.008, 0.451, hob, 0.012, 0.402, 0.462)
  for (const side of [-1, 1]) {
    box(black, face - 0.008, 0.451, hob + side * 0.245, 0.013, 0.475, 0.032)
    box(black, face - 0.008, 0.451 + side * 0.216, hob, 0.013, 0.046, 0.473)
    box(steel, face - 0.034, 0.663, hob + side * 0.208, 0.046, 0.022, 0.022)
  }
  cyl(steel, face - 0.058, 0.663, hob, 0.025, 0.477, 0.025, 0, 0, pi / 2)
  box(steel, face - 0.003, 0.72, hob, 0.025, 0.045, 0.515)
  for (let i = 0; i < 3; i++) box(enamel, face - 0.017, 0.705 + 0.014 * i, hob, 0.004, 0.007, 0.471)
  box(black, face, 0.821, hob, 0.027, 0.126, 0.535)
  readout(face - 0.016, 0.822, hob, '12:36', 0.016)
  for (const sign of [-1, 1]) {
    const z = hob + sign * 0.182
    steelBand(face - 0.028, 0.82, z, 0.062, 0.033)
    cyl(enamel, face - 0.045, 0.82, z, 0.051, 0.004, 0.051, 0, pi / 2)
    box('brass', face - 0.048, 0.838, z, 0.003, 0.015, 0.003)
    for (let i = -5; i <= 5; i++) {
      const a = (i * pi) / 7
      box(
        steel,
        face - 0.015,
        0.82 + 0.042 * Math.cos(a),
        z + 0.042 * Math.sin(a),
        0.002,
        0.007,
        0.002,
        0,
        0,
        a,
      )
    }
  }
  // Four ceramic zones with inset outlines, touch controls and a stainless
  // saucepan. Low raised rims catch specular highlights at standing height.
  box(steel, k, 0.952, hob, 0.535, 0.01, 0.566)
  box(black, k, 0.958, hob, 0.528, 0.008, 0.559)
  for (const m of [-1, 1])
    for (const n of [-1, 1]) {
      const x = k + 0.024 + m * 0.112,
        z = hob + n * 0.126,
        diameter = m === n ? 0.202 : 0.172
      mesh('relief', steel, x, 0.9625, z, diameter, diameter, 0.067, 0, 0, pi / 2)
      for (const a of [0, pi / 2]) box(steel, x, 0.963, z, 0.025, 0.0008, 0.0014, a)
    }
  for (let i = 0; i < 7; i++) box(steel, k - 0.235, 0.963, hob + (i - 3) * 0.027, 0.0025, 0.001, 0.014)
  const px = k - 0.088,
    pz = hob + 0.126
  cyl(enamel, px, 0.969, pz, 0.18, 0.014, 0.18)
  cyl(steel, px, 1.032, pz, 0.19, 0.118, 0.19)
  for (const y of [0.981, 1.092]) cyl(steel, px, y, pz, 0.198, 0.007, 0.198)
  cyl(black, px, 1.1, pz, 0.19, 0.009, 0.19)
  orb(smoked, px, 1.102, pz, 0.194, 0.048, 0.194)
  cyl(steel, px, 1.131, pz, 0.022, 0.026, 0.022)
  round(enamel, px, 1.147, pz, 0.066, 0.018, 0.034)
  for (const side of [-1, 1]) mesh('handle', steel, px, 1.055, pz + side * 0.105, 0.057, 0.068, 0.054, pi / 2)
  box(steel, w - 0.371, 1.716, hob, 0.565, 0.101, 0.588)
  box(black, w - 0.655, 1.723, hob, 0.009, 0.067, 0.556)
  for (let j = 0; j < 5; j++) steelBand(w - 0.661, 1.719, hob + 0.076 + 0.032 * j, 0.014, 0.006)
  for (let i = 0; i < 8; i++) box(enamel, w - 0.195 - 0.031 * i, 1.664, hob, 0.021, 0.003, 0.436)
  box('light', w - 0.514, 1.663, hob, 0.063, 0.014, 0.465)
  // Recessed grille and separate temperature displays on the cold unit.
  for (let i = 0; i < 6; i++) box(black, k - 0.365, 0.039 + i * 0.0066, 7.123, 0.01, 0.003, 0.604)
  readout(k - 0.446, 1.683, 7.243, '04', 0.015)
  readout(k - 0.446, 1.622, 7.243, '18', 0.012)
  box(dial, k - 0.446, 1.622, 7.243 - 0.03 * mirrorX * mirrorZ, 0.002, 0.002, 0.01)
  box(steel, k - 0.446, 1.652, 7.243, 0.002, 0.001, 0.116)

  // True worktop cutout and recessed stainless bowl with strainer. Split
  // the slab around the opening so the viewer can look down into the well.
  const sink = 5.284
  for (const [start, end] of [
    [4.405, sink - 0.232],
    [sink + 0.232, 6.745],
  ])
    box('stone', k, 0.919, (start + end) / 2, 0.699, 0.056, end - start)
  for (const side of [-1, 1]) {
    box('stone', k + side * 0.27725, 0.919, sink, 0.1445, 0.056, 0.464)
    box(steel, k + side * 0.206, 0.858, sink, 0.009, 0.186, 0.47)
    box(steel, k, 0.858, sink + side * 0.232, 0.411, 0.186, 0.007)
    box(steel, k + side * 0.21, 0.95, sink, 0.02, 0.006, 0.482)
    box(steel, k, 0.95, sink + side * 0.235, 0.403, 0.006, 0.015)
  }
  box(steel, k, 0.762, sink, 0.407, 0.012, 0.461)
  cyl(enamel, k + 0.067, 0.77, sink, 0.096, 0.007, 0.096)
  cyl(steel, k + 0.067, 0.774, sink, 0.081, 0.004, 0.081)
  for (let i = 0; i < 12; i++) {
    const a = (2 * pi * i) / 12
    box(enamel, k + 0.067 + 0.029 * Math.sin(a), 0.7763, sink + 0.029 * Math.cos(a), 0.005, 0.0009, 0.017, a)
  }
  const panel = study?.style === 'rawat' ? '#e8dfd1' : study?.style === 'titan' ? '#657787' : 'wood'
  box(panel, k - 0.263, 0.503, sink, 0.046, 0.767, 0.574)
  box('brass', k - 0.312, 0.832, sink, 0.054, 0.014, 0.3)
  // Bent spout, aerator, rotating neck, and lever.
  const stem = k + 0.252
  cyl(hardware, stem, 0.955, sink, 0.071, 0.016, 0.071)
  cyl(hardware, stem, 1.034, sink, 0.049, 0.151, 0.049)
  // Equal axis scales keep the bent chrome tube circular.
  const curve = new CatmullRomCurve3(
    [
      [0.106, 0],
      [0.227, 0],
      [0.295, -0.017],
      [0.326, -0.057],
      [0.336, -0.104],
      [0.323, -0.154],
      [0.285, -0.193],
      [0.239, -0.2],
    ].map(([y, x]) => new Vector3((x + 0.1) / 0.357, y / 0.357 - 0.5, 0)),
  )
  registerShape('spout', new TubeGeometry(curve, 30, 0.012 / 0.357, 12))
  mesh('spout', hardware, stem - 0.1, 0.947 + 0.1785, sink, 0.357, 0.357, 0.357)
  cyl(hardware, stem - 0.2, 1.174, sink, 0.034, 0.058, 0.034)
  cyl(enamel, stem - 0.2, 1.144, sink, 0.029, 0.004, 0.029)
  cyl(hardware, stem, 1.041, sink + 0.032, 0.04, 0.048, 0.04, 0, 0, pi / 2)
  cyl(hardware, stem - 0.016, 1.084, sink + 0.053, 0.01, 0.11, 0.01, 0, 0.35)
  // Outlets under the cabinets and a small herb pot.
  for (const z of [4.69, 6.022]) {
    round(porcelain, k + 0.29, 1.263, z, 0.012, 0.091, 0.135)
    for (const offset of [-0.031, 0.031])
      for (const [dy, dz] of [
        [0.014, 0],
        [-0.011, -0.012],
        [-0.011, 0.012],
      ])
        cyl(enamel, k + 0.282, 1.263 + dy, z + offset + dz, 0.007, 0.005, 0.007, 0, pi / 2)
  }
  plant(k + 0.05, 4.619, 0.49, 0.948)
  cyl(enamel, k - 0.044, 1.016, 4.84, 0.079, 0.138, 0.079)
  cyl('brass', k - 0.044, 1.103, 4.84, 0.025, 0.041, 0.025)
  box('brass', k - 0.044, 1.124, 4.87, 0.013, 0.013, 0.074)
  shade(k - 0.044, 4.84, 0.139, 0.139, 0.949)
  round('wood', k + 0.212, 1.14, 5.791, 0.035, 0.392, 0.335, 0, -0.142)
  round('wood', k + 0.236, 1.367, 5.791, 0.03, 0.126, 0.058, 0, -0.142)
  cyl(enamel, k + 0.219, 1.401, 5.791, 0.022, 0.002, 0.022, 0, pi / 2)
  for (let i = 0; i < 3; i++) {
    const z = 5.642 + i * 0.148,
      ht = [0.165, 0.205, 0.228][i],
      x = k - 0.051 + 0.014 * Math.sin(i * 3.71)
    shade(x, z, 0.207, 0.207, 0.949)
    cyl(porcelain, x, 0.947 + ht / 2, z, 0.115, ht, 0.115)
    cyl('wood', x, 0.957 + ht, z, 0.118, 0.02, 0.118)
    cyl('brass', x, 0.973 + ht, z, 0.036, 0.014, 0.036)
    cyl('brass', x, 0.972, z, 0.116, 0.004, 0.116)
  }

  if (kw <= 3) return
  const island = w - 2.452,
    x = island - 0.032,
    z = 6.395
  shade(island, 6.39, 0.566, 0.343, 0.962)
  shade(x, z, 0.193, 0.196, 0.988)
  ceramic(plate, x, 0.987, z, 0.175, 0.012, 0.175)
  ceramic(bowl, x, 0.993, z, 0.098, 0.092, 0.098)
  mesh('handle', porcelain, x, 1.043, z + 0.053, 0.062, 0.059, 0.06, pi / 2)
  cyl('#87401d', x, 1.074, z, 0.09, 0.003, 0.09)
  cyl('#ca8752', x, 1.076, z, 0.083, 0.002, 0.083)
  for (let i = 0; i < 5; i++)
    for (const sign of [-1, 1])
      mesh(
        'leaf',
        porcelain,
        x + 0.015 - 0.007 * i,
        1.077,
        z + sign * 0.009,
        0.014 + i * 0.004,
        0.0007,
        0.008,
        -sign * 0.58,
      )
  cyl(steel, island + 0.094, 1, 6.371, 0.005, 0.163, 0.005, 0, 0, pi / 2)
  orb(steel, island + 0.094, 1, 6.458, 0.03, 0.009, 0.048)

  // A woven towel folds over the waterfall edge. Model the fold as a
  // continuous surface so its silhouette holds up from either side.
  const towel = new PlaneGeometry(1, 1, 38, 54)
  const pos = towel.attributes.position,
    colors = []
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i),
      v = 0.5 - pos.getY(i),
      t = v * 0.596
    const fold = Math.sin(22 * u + 0.17 * Math.sin(v * 8)) * 0.006 + Math.sin(48 * u + 1.3) * 0.002
    const bend = Math.max(0, Math.min(pi / 2, (t - 0.266) / 0.023))
    const radius = 0.025 + fold
    const dx = 0.266 - Math.min(0.266, t) - Math.sin(bend) * radius
    const dy =
      Math.cos(bend) * radius - Math.max(0, t - 0.266 - (0.023 * pi) / 2) * (1 - 0.024 * Math.cos(21 * u))
    pos.setXYZ(i, dx / 0.33 - 0.36, dy / 0.36 + 0.356, u)
    const stripe = [3, 6, 32, 35].includes(i % 39)
    const c = stripe ? [0.026, 0.08, 0.125] : [0.97, 0.887, 0.773]
    const hem = v < 0.04 || v > 0.96 || Math.abs(u) > 0.476 ? 0.76 : 1
    colors.push(...c.map((n) => n * hem))
  }
  towel.computeVertexNormals()
  towel.setAttribute('color', new Float32BufferAttribute(colors, 3))
  registerShape('teaTowel', towel)
  const cloth = new MeshPhongMaterial({ vertexColors: true, side: DoubleSide, shininess: 4 })
  cloth.userData = { fabric: 1, customFabric: true }
  mesh('teaTowel', cloth, island - 0.405 + 0.36 * 0.33, 0.945 - 0.356 * 0.36, 5.66, 0.33, 0.36, 0.226)
  shade(island - 0.286, 5.66, 0.38, 0.312, 0.962)
}
