import * as T from 'three'

// Inject light through the two exterior walls, then propagate it across
// the furnished floor. A shaded wall and a wall facing an open balcony have
// different indirect light even when the direct sun misses both surfaces.
// Dimensions match the existing contact field, sampled at half resolution.
export function daylightField(nx, ny, nz, density, coverage, batches) {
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
      const span = strip ? 1.24 : down ? 1.62 : 1.35
      const gain = strip ? 2.45 : down ? 0.34 : 1.56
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
            const falloff = 1 + dd * (strip ? 12 : down ? 3 : 5)
            data[(x + w * y + plane * z) * 4 + 3] += (81 * gain * attenuation * t * t) / falloff
          }
        }
      }
    }
  }
  const texture = new T.Data3DTexture(new Uint8Array(data.buffer), w, h, d)
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.unpackAlignment = 1
  texture.needsUpdate = true
  return { texture, scale: new T.Vector3(1 / (pitch * w), 1 / (pitch * h), 1 / (pitch * d)) }
}
