export const byId = (items, key) => items.find((i) => i.id === key)
export function validate(p, assets) {
  const check = (ok, why) => {
    if (!ok) throw Error('Property import: ' + why)
  }
  const ids = (arr, label) => {
    check(
      Array.isArray(arr) &&
        arr.length &&
        arr.every((x) => /^[a-z0-9-]+$/i.test(x.id) && typeof x.id === 'string') &&
        new Set(arr.map((x) => x.id)).size === arr.length,
      label,
    )
  }
  ids([p], 'property ID')
  check(typeof p.name === 'string' && typeof p.city === 'string', 'name or location')
  ids(p.floors, 'floor IDs')
  ids(p.sides, 'side IDs')
  const media = (id) => {
    if (id == null) return
    const asset = assets[id]
    check(asset?.id === id, 'media ' + id)
    for (const variant of [asset, asset.small, asset.clip, asset.ultra].filter(Boolean)) {
      check(/^media\/[\w./-]+$/.test(variant.file) && !variant.file.includes('..'), 'path ' + id)
    }
  }
  media(p.mapMedia)
  for (const s of p.sides) {
    media(s.media)
    media(s.elevation)
  }
  for (const k of ['west', 'north', 'east', 'south']) check(byId(p.sides, k), k)
  const all = p.floors.flatMap((f) => f.units)
  ids(all, 'unit IDs')
  const views = []
  for (const [i, f] of p.floors.entries()) {
    check(
      f.units.length && Number.isInteger(f.level) && (!i || p.floors[i - 1].level < f.level),
      'floor ' + f.id,
    )
    for (const u of f.units) {
      check(u.sides.length && u.sides.every((s) => byId(p.sides, s)), 'side in ' + u.id)
      ids(u.rooms, 'rooms in ' + u.id)
      check(Number.isInteger(u.beds) && u.beds >= 0 && u.width > 0 && u.height > 0, 'dimensions ' + u.id)
      for (const r of u.rooms) {
        let [x, y, w, h] = r.rect
        check(
          r.rect.every(Number.isFinite) &&
            w > 0 &&
            h > 0 &&
            x >= 0 &&
            y >= 0 &&
            x + w <= u.width &&
            y + h <= u.height,
          'room bounds ' + r.id,
        )
        media(r.media)
        if (r.view) {
          views.push(r.view)
          media(r.view.media)
          check(u.sides.includes(r.view.direction), 'opening ' + r.view.id)
        }
      }
    }
  }
  if (views.length) ids(views, 'view IDs')
  for (const c of [p.cameras.aerial, p.cameras.close]) {
    media(c.media)
    check(
      c.x.every((x, i) => Number.isFinite(x) && x >= 0 && x <= 1672 && (!i || x > c.x[i - 1])),
      'camera columns',
    )
    check(
      c.rows.length === p.floors.length + 1 &&
        c.x.length === 3 &&
        c.rows.every(
          (r, i) => r.length === 3 && r.every((y, j) => Number.isFinite(y) && (!i || y > c.rows[i - 1][j])),
        ),
      'camera rows',
    )
  }
  for (const key of ['amenities', 'landmarks']) {
    if (p[key].length) ids(p[key], key)
    for (const a of p[key]) {
      media(a.media)
      check(Number.isFinite(a.x) && Number.isFinite(a.y), a.id)
    }
  }
  return p
}
