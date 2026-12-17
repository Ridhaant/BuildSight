import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { validate } from '../tour/data.mjs'
const json = (path) => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
const media = json('media/index.json')
const prompts = json('media/prompts.json')
for (const m of Object.values(media)) {
  if (m.kind === 'Surface texture') {
    assert(m.source.startsWith('https://polyhaven.com/a/') && m.usage.includes('CC0'), m.id)
    assert.equal(m.sha256.length, 64)
    assert.deepEqual(m.ultra.size, [4096, 4096])
  } else assert(prompts[m.prompt], m.id)
  for (const a of [m, m.small, m.clip, m.ultra].filter(Boolean)) assert(statSync(a.file).size > 0, a.file)
}
for (const property of ['aravalli', 'nandi']) {
  const data = validate(json('data/' + property + '.json'), media)
  let rooms = 0,
    views = 0,
    units = 0
  for (const f of data.floors) {
    for (const side of data.sides) assert.equal(f.units.filter((u) => u.sides.includes(side.id)).length, 2)
    for (const u of f.units) {
      units++
      let area = 0
      for (const [i, r] of u.rooms.entries()) {
        rooms++
        const [x, y, w, h] = r.rect
        if (r.id !== 'balcony') area += w * h
        for (const other of u.rooms.slice(i + 1)) {
          const [a, b, c, d] = other.rect
          assert(
            x + w <= a || a + c <= x || y + h <= b || b + d <= y,
            u.id + ' overlap ' + r.id + ' ' + other.id,
          )
        }
        if (r.view) {
          views++
          assert.equal(r.view.media, r.view.direction)
          assert.equal(r.view.id, [u.id, r.id, r.view.direction].join('-'))
          assert(Math.abs(5.6 + 3.3 * (f.level - 1) - r.view.eyeHeight) < 1e-6)
        }
      }
      assert.equal(area, u.area)
    }
  }
  console.log(property, { units, rooms, views })
  for (const fn of [
    (p) => p.floors.push(p.floors[0]),
    (p) => (p.floors[1].units[1].rooms[0].media = 'orphan'),
    (p) => p.cameras.aerial.rows.pop(),
    (p) => (p.floors[1].units[0].sides = ['south-pole']),
  ]) {
    const invalid = structuredClone(data)
    fn(invalid)
    assert.throws(() => validate(invalid, media), /Property import/)
  }
}
console.log('PASS local assets, opening references, rooms, area totals, and rejection of invalid imports')
