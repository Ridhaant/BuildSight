// Metres. Each wall and piece of furniture already includes body clearance.
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const clamp = (x, l, r) => Math.max(l, Math.min(x, r))
const turn = (x) => Math.atan2(Math.sin(x), Math.cos(x))
const ease = (t) => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t

// Integrate a smooth velocity ramp on each end of a walk. The middle keeps
// a steady pace, even over a long route with many short navigation segments.
function stride(t) {
  const ramp = 0.22
  const x = Math.min(t, 1 - t) / ramp
  if (x >= 1) return (t - ramp / 2) / (1 - ramp)
  const d = (ramp * x * x * x * (1 - x / 2)) / (1 - ramp)
  return t > 0.5 ? 1 - d : d
}

// Precompute the turn profile once per destination. Only the view direction
// is filtered. Position always follows the collision-checked route by length.
export function cameraPath(from, dest, route) {
  const points = [from, ...route],
    lengths = [0]
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + distance(points[i - 1], points[i]))
  const length = lengths.at(-1)
  const along = (d) => {
    let i = 1
    while (i < lengths.length - 1 && d > lengths[i]) i++
    const f = (d - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1)
    return { x: mix(points[i - 1].x, points[i].x, f), z: mix(points[i - 1].z, points[i].z, f) }
  }
  const steps = 144
  const headings = new Float64Array(steps + 1)
  const final = from.yaw + turn(dest.yaw - from.yaw)
  const weight = dest.keepHeading ? 0 : ease(clamp((length - 0.65) / 1.85, 0, 1))
  let tangent = from.yaw
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      d = length * stride(t)
    const a = along(Math.max(0, d - 0.54)),
      b = along(Math.min(length, d + 1.08))
    if (distance(a, b) > 0.01) tangent += turn(Math.atan2(a.x - b.x, a.z - b.z) - tangent)
    const baseline = mix(from.yaw, final, ease(t))
    const influence = weight * ease(Math.min(1, t / 0.34, (1 - t) / 0.4))
    // When a sequence of tight corners would cause a full spin, favour
    // a sideways step while keeping the destination in front of the viewer.
    headings[i] = baseline + influence * clamp(tangent - baseline, -1.55, 1.55)
  }
  // A short symmetric filter anticipates turns without lag on straight runs.
  const yaw = new Float64Array(steps + 1)
  yaw[0] = from.yaw
  yaw[steps] = final
  for (let i = 1; i < steps; i++) {
    const radius = Math.min(11, i, steps - i)
    for (let j = -radius; j <= radius; j++) yaw[i] += headings[i + j] * (radius + 1 - Math.abs(j))
    yaw[i] /= (radius + 1) ** 2
  }
  // Allocate extra time near a tight turn instead of accelerating the camera
  // around the bend. The same path is sampled on a phone or a fast desktop.
  const times = new Float64Array(steps + 1)
  const run = clamp(470 + length * 362, 780, 6100)
  for (let i = 1; i <= steps; i++)
    times[i] = times[i - 1] + Math.max(run / steps, Math.abs(yaw[i] - yaw[i - 1]) * 390)
  const duration = times[steps]
  function sample(t, pose) {
    const at = t * duration
    let i = 1
    while (i < steps && times[i] < at) i++
    const f = (at - times[i - 1]) / (times[i] - times[i - 1])
    const phase = (i - 1 + f) / steps
    const p = along(length * stride(phase))
    pose.x = p.x
    pose.z = p.z
    pose.yaw = mix(yaw[i - 1], yaw[i], f)
    pose.pitch = mix(from.pitch, dest.pitch, ease(phase))
  }
  return { duration, sample }
}

export function navigation({ width, depth, blocks }) {
  const valid = (x, z) =>
    x > 0.27 &&
    z > 0.27 &&
    x < width - 0.27 &&
    z < depth - 0.27 &&
    !blocks.some(([l, t, r, b]) => x >= l && x <= r && z >= t && z <= b)

  // Keep exact positions when interrupting a walk. For taps inside furniture,
  // project onto the nearest free edge, including edges of overlapping blocks.
  function snap({ x, z }) {
    if (valid(x, z)) return { x, z }
    const xs = [clamp(x, 0.3, width - 0.3)],
      zs = [clamp(z, 0.3, depth - 0.3)]
    for (const [l, t, r, b] of blocks) {
      xs.push(l - 0.03, r + 0.03)
      zs.push(t - 0.03, b + 0.03)
    }
    let best,
      least = Infinity
    for (const px of xs)
      for (const pz of zs) {
        const d = (x - px) ** 2 + (z - pz) ** 2
        if (d < least && valid(px, pz)) {
          best = { x: px, z: pz }
          least = d
        }
      }
    return best
  }

  // A segment hits a rectangle when its x and z intervals inside it overlap.
  // Clipping the entire segment catches grazing corners even on long diagonals.
  function clear(a, b) {
    const dx = b.x - a.x,
      dz = b.z - a.z
    for (const [l, t, r, bottom] of blocks) {
      if (
        (a.x < l && b.x < l) ||
        (a.x > r && b.x > r) ||
        (a.z < t && b.z < t) ||
        (a.z > bottom && b.z > bottom)
      )
        continue
      if (!dx || !dz) return false
      const nearX = ((dx > 0 ? l : r) - a.x) / dx,
        farX = ((dx > 0 ? r : l) - a.x) / dx
      const nearZ = ((dz > 0 ? t : bottom) - a.z) / dz,
        farZ = ((dz > 0 ? bottom : t) - a.z) / dz
      if (nearX <= farZ && nearZ <= farX) return false
    }
    return true
  }

  // Cache lines of sight between corners for successive walks in this scene.
  function corners(offset) {
    const nodes = []
    for (const [l, t, r, b] of blocks) {
      for (const x of [l - offset, r + offset])
        for (const z of [t - offset, b + offset]) {
          if (valid(x, z)) nodes.push({ x, z })
        }
    }
    return { nodes, edges: [] }
  }
  function search(start, end, { nodes, edges }) {
    // A* with Euclidean distance as a lower bound. A clear final leg is optimal
    // as soon as its starting corner has the lowest estimated total distance.
    const costs = nodes.map((p) => (clear(start, p) ? distance(start, p) : Infinity))
    const estimates = nodes.map((p) => distance(p, end))
    const previous = new Int32Array(nodes.length).fill(-1)
    const visited = new Uint8Array(nodes.length)
    while (true) {
      let i = -1,
        least = Infinity
      for (let j = 0; j < nodes.length; j++) {
        const total = costs[j] + estimates[j]
        if (!visited[j] && total < least) {
          i = j
          least = total
        }
      }
      if (i < 0) return []
      if (clear(nodes[i], end)) {
        const path = [end]
        for (; i >= 0; i = previous[i]) path.push(nodes[i])
        return path.reverse()
      }
      visited[i] = 1
      if (!edges[i]) {
        edges[i] = []
        nodes.forEach((p, j) => {
          if (i !== j && clear(nodes[i], p)) edges[i].push([j, distance(nodes[i], p)])
        })
      }
      for (const [j, length] of edges[i]) {
        if (costs[i] + length < costs[j]) {
          costs[j] = costs[i] + length
          previous[j] = i
        }
      }
    }
  }

  // Round the approach and exit at a turn. Shrink the curve at narrow doors,
  // checking every chord the camera will actually travel along.
  function rounded(start, path) {
    if (path.length < 2) return path
    const points = []
    for (let i = 0; i < path.length - 1; i++) {
      const a = i ? path[i - 1] : start,
        p = path[i],
        b = path[i + 1]
      const incoming = distance(a, p),
        outgoing = distance(p, b)
      let curve = [p]
      for (let d = Math.min(0.36, incoming * 0.45, outgoing * 0.45); d > 0.02; d /= 2) {
        const arc = [0, 0.25, 0.5, 0.75, 1].map((t) => {
          const u = ((1 - t) ** 2 * d) / incoming,
            v = (t * t * d) / outgoing
          return { x: p.x + (a.x - p.x) * u + (b.x - p.x) * v, z: p.z + (a.z - p.z) * u + (b.z - p.z) * v }
        })
        if (arc.every((q, j) => valid(q.x, q.z) && (!j || clear(arc[j - 1], q)))) {
          curve = arc
          break
        }
      }
      points.push(...curve)
    }
    points.push(path.at(-1))
    return points
  }

  let normal, tight
  function route(start, target) {
    const end = snap(target)
    if (!end || !valid(start.x, start.z)) return []
    if (clear(start, end)) return [end]
    normal ||= corners(0.07)
    const path = search(start, end, normal)
    if (path.length) return rounded(start, path)
    // A doorway narrower than the extra corner offset may still be passable.
    tight ||= corners(0.002)
    return rounded(start, search(start, end, tight))
  }
  return { route, valid, snap, clear }
}
