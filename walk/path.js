// Metres. Each wall and piece of furniture already includes body clearance.
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const clamp = (x, l, r) => Math.max(l, Math.min(x, r))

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
