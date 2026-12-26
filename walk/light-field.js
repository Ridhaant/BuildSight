import * as T from 'three'

// Inject light through the two exterior walls, then propagate it across
// the furnished floor. A shaded wall and a wall facing an open balcony have
// different indirect light even when the direct sun misses both surfaces.
// Dimensions match the existing contact field, sampled at half resolution.
export function daylightField(nx, ny, nz, density, coverage, batches, sun) {
  const w = Math.floor(nx / 2)
  const h = Math.floor(ny / 2)
  const d = Math.floor(nz / 2)
  const plane = w * h,
    size = plane * d
  const pitch = 2 / density
  const data = new Uint8ClampedArray(4 * size)
  const open = new Float32Array(size)
  const light = new Float32Array(size)
  const at = (i) => (i + 0.5) * pitch - 0.5
  const cell = (v) => Math.round((v + 0.5) / pitch)
  for (let z = 0; z < d; z++)
    for (let y = 0; y < h; y++) {
      let src = 2 * nx * (y + ny * z)
      let k = w * y + plane * z
      for (let x = 0; x < w; x++, src += 2, k++) {
        // The blurred occlusion field is a proxy for solid angle. Thin
        // mullions interrupt a fraction of daylight, a cabinet almost all.
        const s = src + nx * ny
        const occlusion = (coverage[src] + coverage[src + 1 + nx] + coverage[s + 1] + coverage[s + nx]) / 1020
        open[k] = Math.max(0.04, 1 - 1.45 * occlusion)
        data[k * 4 + 2] = 255 * occlusion
      }
    }
  // Directed sweeps diffuse through a cone as light travels. Treat the
  // balcony and bedroom row separately to preserve incident direction.
  function sweep(channel, length, breadth, step, side, bottom) {
    for (let i = 1; i < length - 1; i++) {
      const fade = Math.exp(-0.128 * i * pitch)
      for (let j = 1; j < breadth - 1; j++) {
        const span = at(j)
        const aperture = channel === 0 ? span > 4 && span < 10 : span > 0
        if (!aperture) continue
        let k = i * step + j * side + w
        for (let y = 1; y < h - 1; y++, k += w) {
          const p = k - step
          const received =
            i === 1
              ? at(y) > bottom && at(y) < 3.1
                ? 1
                : 0
              : 0.36 * light[p] + 0.16 * (light[p - w] + light[p + w] + light[p - side] + light[p + side])
          data[k * 4 + channel] = 255 * fade * received
          light[k] = received * open[k]
        }
      }
    }
    light.fill(0)
  }
  sweep(0, w, d, 1, plane, 0)
  sweep(1, d, w, plane, 1, 0.5)
  // Follow the same incident beam as the sun shadow map. A slice advances
  // one cell along x and a fractional distance in y and z. Only rays that
  // entered through an actual aperture can deposit indirect irradiance.
  // The main directional light still handles the direct beam per pixel.
  const glow = new Float32Array(size)
  const yStep = sun.y / -sun.x,
    zStep = sun.z / sun.x
  for (let x = 1; x < w - 1; x++) {
    const px = at(x)
    if (px < 0) continue
    for (let z = 1; z < d - 1; z++) {
      const pz = at(z)
      if (pz < 0) continue
      const fromDeck = px * zStep < pz
      if (fromDeck && pz - px * zStep < 4) continue
      const reach = fromDeck ? px : pz / zStep
      for (let y = 1; y < h - 1; y++) {
        const py = at(y)
        if (py < -0.18) continue
        const sourceY = py + reach * yStep
        if (sourceY > 3.1) break
        if (!fromDeck && sourceY < 0.5) continue
        const k = x + w * y + plane * z
        const p = k - 1
        const beam =
          reach < pitch
            ? 1
            : (1 - zStep) * ((1 - yStep) * light[p] + yStep * light[p + w]) +
              zStep * ((1 - yStep) * light[p - plane] + yStep * light[p - plane + w])
        const scattered = beam * (1 - open[k])
        light[k] = beam - scattered
        // Scatter back into the air on the incident side of the wall, rug
        // or furniture, preserving the wider footprint of a grazing beam.
        glow[p + w] += scattered * (py < 0.31 ? 1.0 : 0.56)
      }
    }
  }
  // A compact diffusion kernel spreads the first bounce through open air.
  // Keep the solar bounce separate from the electric fittings. A single
  // red channel lets the two vary independently without rebuilding the field.
  const local = new Float32Array(size)
  let src = glow,
    dst = light
  dst.fill(0)
  for (let pass = 0; pass < 9; pass++) {
    for (let z = 1; z < d - 1; z++) {
      const end = plane * (z + 1) - w
      for (let k = z * plane + w; k < end; k++) {
        const diffuse = src[k - 1] + src[k + 1] + src[k - w] + src[k + w] + src[k - plane] + src[k + plane]
        const v = (0.16 * src[k] + 0.14 * diffuse) * (0.46 + 0.54 * open[k])
        dst[k] = v
        if (pass >= 2) local[k] += v
      }
    }
    const swap = src
    src = dst
    dst = swap
  }
  const bounce = new Uint8ClampedArray(size)
  for (let k = 0; k < size; k++) bounce[k] = Math.min(51, local[k] * 49)
  // Integrate the actual luminous strips and lamps into a warm irradiance
  // field. Finite emitters illuminate the nearby counter, curtain or wall
  // without adding a point light and a shadow pass for every fitting.
  const box = new T.Box3()
  const unit = new T.Box3(new T.Vector3(-0.5, -0.5, -0.5), new T.Vector3(0.5, 0.5, 0.5))
  for (const { mat, shape, matrices } of batches.values()) {
    const opal = mat.name === 'opal'
    if (!opal && mat.name !== 'light') continue
    for (const matrix of matrices) {
      box.copy(unit).applyMatrix4(matrix)
      const { min, max } = box
      const strip = Math.max(max.x - min.x, max.z - min.z, max.y - min.y) > 0.43
      const down = !opal && shape === 'cyl' && min.y > 3
      if (!strip && !down && !opal) continue
      const span = strip ? 1.52 : down ? 2.38 : 1.64
      const gain = strip ? 2.23 : down ? 0.58 : 1.42
      const x0 = Math.max(0, cell(min.x - span)),
        x1 = Math.min(w, cell(max.x + span))
      const y0 = Math.max(0, cell(min.y - span)),
        y1 = Math.min(h, cell(max.y + span))
      const z0 = Math.max(0, cell(min.z - span)),
        z1 = Math.min(d, cell(max.z + span))
      for (let z = z0; z < z1; z++) {
        const dz = Math.max(min.z - at(z), at(z) - max.z, 0)
        for (let y = y0; y < y1; y++) {
          const dy = Math.max(min.y - at(y), at(y) - max.y, 0)
          const yz = dy * dy + dz * dz
          if (yz >= span * span) continue
          // Recessed fittings shine down. Headboard strips cast light up.
          const cut = down || (strip && max.y - min.y < 0.1 && (min.y > 2.7 || min.y < 1.86))
          const attenuation = cut && at(y) > max.y ? 0.06 : 1
          for (let x = x0; x < x1; x++) {
            const dx = Math.max(min.x - at(x), at(x) - max.x, 0)
            const dd = dx * dx + yz
            const t = Math.max(0, 1 - dd / (span * span))
            const falloff = 1 + dd * (strip ? 16 : down ? 2.7 : 6)
            // Recessed downlights are louvred, with a soft-edged beam.
            const cone = down ? Math.min(1, (dy * dy) / (dd + 0.003)) : 1
            data[(x + w * y + plane * z) * 4 + 3] += (81 * gain * attenuation * t * t * cone * cone) / falloff
          }
        }
      }
    }
  }
  const texture = new T.Data3DTexture(new Uint8Array(data.buffer), w, h, d)
  const solar = new T.Data3DTexture(new Uint8Array(bounce.buffer), w, h, d)
  solar.format = T.RedFormat
  for (const map of [texture, solar]) {
    map.minFilter = map.magFilter = T.LinearFilter
    map.unpackAlignment = 1
    map.needsUpdate = true
  }
  return { texture, solar, scale: new T.Vector3(1 / (pitch * w), 1 / (pitch * h), 1 / (pitch * d)) }
}
