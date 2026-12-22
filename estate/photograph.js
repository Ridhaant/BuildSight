// Creater903a, The World Towers, CC0. Coordinates are in half-size pixels of
// the 2880 × 3840 photograph in images/world.webp. The leftmost tower is
// partly behind World View. The unfinished building at the right is excluded.
// World View keeps its cloverleaf plan up to the crown. World One steps
// back to a narrower top tier, visible on the right in this photograph.
// https://www.architectmagazine.com/project-gallery/the-world-towers/
// The markers identify the building, not a surveyed unit or floor.
//
// Each knot describes a vertical rib. Top and bottom coordinates allow
// converging verticals and the bowed balcony edges at eye level. The last
// number clips the hit area above the foreground canopy or nearby offices.
const buildings = {
  view: {
    pin: [632, 340],
    taper: 0.214,
    ribs: [
      [520, 239, 451, 1384, 915],
      [554, 225, 481, 1388, 943],
      [584, 197, 518, 1393, 944],
      [598, 148, 534, 1399, 958],
      [608, 133, 545, 1401, 959],
      [627, 128, 567, 1402, 965],
      [643, 127, 589, 1403, 1028],
      [660, 129, 615, 1402, 1028],
      [677, 136, 641, 1401, 1010],
      [688, 154, 665, 1398, 1007],
      [705, 196, 686, 1394, 1040],
      [731, 228, 717, 1390, 1055],
      [756, 244, 742, 1385, 1066],
    ],
  },
  one: {
    pin: [920, 509],
    taper: 0.156,
    ribs: [
      [816, 398, 817, 1404, 835],
      [839, 373, 845, 1407, 838],
      [879, 352, 892, 1410, 860],
      [928, 344, 951, 1411, 716],
      [952, 343, 976, 1411, 615],
      [988, 345, 1018, 1409, 611],
      [1011, 351, 1044, 1407, 627],
      [1029, 369, 1065, 1404, 642],
    ],
  },
  crest: {
    pin: [451, 668],
    taper: 0.114,
    ribs: [
      [421, 568, 354, 1370, 912],
      [436, 547, 367, 1375, 918],
      [451, 535, 385, 1380, 919],
      [468, 531, 405, 1383, 922],
      [485, 531, 429, 1383, 926],
      [501, 533, 450, 1382, 928],
    ],
  },
}
const lerp = (a, b, u) => a + (b - a) * u

export function framing(w, h) {
  const portrait = w / h < 0.91 || (w <= 640 && h > w)
  const short = h < 520
  const k = portrait
    ? Math.min(w / 785, h * (h < 720 ? 0.00065 : 0.00073))
    : Math.min(w / 1260, h * (short ? 0.00102 : 0.00104), Math.max(w * 0.000596, h * 0.00088))
  const top = portrait ? Math.max(94, h * 0.145) : w <= 870 ? Math.min(92, h * 0.14) : h * 0.048
  // Hold the skyline clear of navigation and use the horizontal room on
  // an extra-wide monitor without introducing the right photo edge.
  const x = portrait ? w * 0.5 - 702 * k : Math.max(w - 1325 * k, Math.min(w - 1089 * k, w * 0.728 - 638 * k))
  return { x, y: top, k, angle: 0 }
}

export function pinPosition(t) {
  return buildings[t.id].pin
}

function surface(t, n) {
  const { ribs, taper } = buildings[t.id]
  const v = 1 - (n - 0.5) / t.count
  const u = (v * (1 - taper)) / (1 - taper * v)
  return ribs.map(([x0, y0, x1, y1, limit]) => [lerp(x0, x1, u), lerp(y0, y1, u), limit])
}

// Virtual storeys behind foreground objects still have a destination.
// Aim through the last visible row before the 3D close-up takes over.
export function levelAim(t, n) {
  const rib = t.id === 'one' ? 2 : Math.floor(buildings[t.id].ribs.length / 2)
  const [cx, cy, limit] = surface(t, n)[rib]
  const pitch = surface(t, n - 0.5)[rib][1] - surface(t, n + 0.5)[rib][1]
  return { cx, cy: Math.min(cy, limit - 15), pitch }
}

export function floorAt(t, x, y) {
  const { ribs, taper } = buildings[t.id]
  // Intersect the pointer row with the projected rib segments, then
  // invert the perspective correction for that point on the facade.
  let previous
  for (const [x0, y0, x1, y1, limit] of ribs) {
    const u = (y - y0) / (y1 - y0)
    const px = lerp(x0, x1, u)
    if (px >= x) {
      if (!previous) return
      const f = (x - previous.px) / (px - previous.px)
      const z = lerp(previous.u, u, f)
      if (z < 0 || z > 1 || y > lerp(previous.limit, limit, f)) return
      const v = z / (1 - taper + taper * z)
      return Math.max(1, t.count - Math.floor(v * t.count))
    }
    previous = { px, u, limit }
  }
}

export function ribbon(ctx, pose, t, n, tower, still) {
  const rows = surface(t, n)
  const { cx, cy, pitch } = levelAim(t, n)
  const x = pose.x + pose.k * cx,
    y = pose.y + pose.k * cy
  const pad = Math.max(tower ? 3 : 2, pitch * pose.k * 0.77)
  const segments = []
  const line = new Path2D()
  const magnify = 1.063
  // Trim the projected strip where it crosses the roof of the foreground
  // building or the tree line. Never paint the hover on a neighbouring wall.
  for (let j = 1; j < rows.length; j++) {
    const [ax, ay, al] = rows[j - 1]
    const [bx, by, bl] = rows[j]
    if (ay >= al && by >= bl) continue
    const cut = (al - ay) / (al - ay - bl + by)
    const start = ay >= al ? cut : 0
    const end = by >= bl ? cut : 1
    if (end <= start) continue
    const x0 = x + (lerp(ax, bx, start) - cx) * pose.k * magnify,
      x1 = x + (lerp(ax, bx, end) - cx) * pose.k * magnify
    const y0 = pose.y + lerp(ay, by, start) * pose.k,
      y1 = pose.y + lerp(ay, by, end) * pose.k
    line.moveTo(x0, y0 - pad)
    line.lineTo(x1, y1 - pad)
    line.lineTo(x1, y1 + pad)
    line.lineTo(x0, y0 + pad)
    line.closePath()
    segments.push({ x0, y0, x1, y1 })
  }
  if (!segments.length) return null
  ctx.save()
  ctx.fillStyle = '#ffdb89'
  ctx.shadowColor = '#061524bd'
  ctx.shadowBlur = 8
  ctx.shadowOffsetY = 5
  ctx.fill(line)
  ctx.shadowColor = 'transparent'
  ctx.clip(line)
  // Reproject the same row from the real photograph. Magnify vertically
  // about the local tangent of each curved section, keeping the corners
  // continuous. The full-resolution source supplies the extra detail.
  if (still.naturalWidth) {
    const sy = (2 * pad) / (pitch * pose.k)
    for (const { x0, y0, x1, y1 } of segments) {
      const slope = (y1 - y0) / (x1 - x0)
      const sourceX = cx + (x0 - x) / (pose.k * magnify)
      const sourceY = (y0 - pose.y) / pose.k
      const sourceWidth = (x1 - x0 + 0.8) / (pose.k * magnify)
      const sourceHeight = (Math.abs(y1 - y0) + 2 * pad) / pose.k
      ctx.save()
      ctx.translate(x0, y0)
      ctx.transform(1, slope * (1 - sy), 0, sy, 0, 0)
      ctx.drawImage(
        still,
        2 * sourceX,
        2 * (sourceY - sourceHeight),
        2 * sourceWidth,
        4 * sourceHeight,
        0,
        -sourceHeight * pose.k,
        x1 - x0 + 0.8,
        2 * sourceHeight * pose.k,
      )
      ctx.restore()
    }
  }
  ctx.fillStyle = '#ffd68658'
  ctx.fill(line)
  ctx.strokeStyle = '#ffdfa0'
  ctx.lineWidth = 2.4
  ctx.beginPath()
  for (const { x0, y0, x1, y1 } of segments) {
    ctx.moveTo(x0, y0 - pad)
    ctx.lineTo(x1, y1 - pad)
    ctx.moveTo(x0, y0 + pad)
    ctx.lineTo(x1, y1 + pad)
  }
  ctx.stroke()
  ctx.restore()
  return { x, y: y - pad }
}
