// Build the actual geometry in Node without a browser or a graphics context.
const assert = require('node:assert/strict')
const esbuild = require('esbuild')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const media = require('../media/index.json')
const prop = require('../data/aravalli.json')
const compiled = esbuild.buildSync({
  stdin: {
    resolveDir: root,
    contents: `
      export {Scene, TextureLoader, Texture} from 'three'
      export {apartment} from './walk/flat.js'
      export {common} from './walk/common.js'
      export {navigation} from './walk/path.js'
      export {makeHome,examples} from './estate/layout.js'
      export {towers} from './estate/towers.js'
    `,
  },
  bundle: true,
  write: false,
  platform: 'node',
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(path.delimiter) : [],
})
const library = {}
new Function('module', compiled.outputFiles[0].text)(library)
const { Scene, TextureLoader, Texture, apartment, common, navigation } = library.exports
TextureLoader.prototype.load = () => new Texture()
global.innerWidth = 390
global.document = {
  createElement: () => ({
    getContext: () => ({
      createRadialGradient: () => ({ addColorStop() {} }),
      fillRect() {},
    }),
  }),
}
// Independent separating-axis check. The rectangle and segment need only
// overlap along x, z and the normal of the segment to count as a collision.
function intersects(a, b, [left, top, right, bottom]) {
  if (
    Math.max(a.x, b.x) < left ||
    Math.min(a.x, b.x) > right ||
    Math.max(a.z, b.z) < top ||
    Math.min(a.z, b.z) > bottom
  )
    return false
  const side = (x, z) => (b.z - a.z) * (x - a.x) - (b.x - a.x) * (z - a.z)
  const s = [side(left, top), side(left, bottom), side(right, top), side(right, bottom)]
  return Math.min(...s) <= 0 && Math.max(...s) >= 0
}

let count = 0,
  direct = 0
function audit(label, world, expected) {
  const nav = navigation(world)
  const { stops, blocks } = world
  const ids = Object.keys(stops)
  for (const id of expected) assert.ok(stops[id], label + ' missing ' + id)
  const blocked = (a, b) => blocks.some((rect) => intersects(a, b, rect))
  function walk(a, b, name) {
    const path = nav.route(a, b)
    assert.ok(path.length, name + ' disconnected')
    assert.deepEqual(path.at(-1), { x: b.x, z: b.z }, name + ' missed destination')
    if (!blocked(a, b)) {
      assert.equal(path.length, 1, name + ' unnecessary detour')
      direct++
    }
    let from = a
    for (const to of path) {
      assert.ok(nav.valid(to.x, to.z), name + ' invalid point')
      assert.ok(!blocked(from, to), name + ' collision ' + JSON.stringify([from, to]))
      from = to
    }
    return path
  }

  for (const [id, a] of Object.entries(stops)) {
    assert.ok(nav.valid(a.x, a.z), label + ' invalid start ' + id)
    for (const [target, b] of Object.entries(stops)) {
      if (id === target) continue
      const name = label + ' ' + id + ' -> ' + target
      const path = walk(a, b, name)
      // A drag can cancel motion between two route points. Choose a third stop.
      const i = Math.floor(path.length / 2),
        p = path[i - 1] || a,
        q = path[i]
      const mid = { x: p.x + (q.x - p.x) * 0.43, z: p.z + (q.z - p.z) * 0.43 }
      const next = ids.find((k) => k !== id && k !== target)
      walk(mid, stops[next], name + ' interrupted -> ' + next)
      count++
    }
  }
  console.log(label, ids.length, 'destinations')
}

// Identical plans repeat across floors. Exercise each orientation separately.
const seen = new Set()
for (const f of prop.floors)
  for (const u of f.units) {
    const signature = JSON.stringify([
      u.width,
      u.sides,
      u.rooms.map((r) => [r.id, r.rect, r.view?.direction]),
    ])
    if (seen.has(signature)) continue
    seen.add(signature)
    const world = apartment(new Scene(), { f, u, media }, () => {})
    const expected = u.rooms.flatMap((r) => (r.view ? [r.id, r.id + '-view'] : [r.id]))
    audit(u.id, world, expected)
    for (const room of u.rooms) {
      const [x, z, w, d] = room.rect,
        p = world.stops[room.id]
      assert.ok(p.x >= x && p.x <= x + w && p.z >= z && p.z <= z + d, u.id + ' misplaced ' + room.id)
      if (room.view) {
        const direction = room.view.direction
        const yaw = { west: Math.PI / 2, east: -Math.PI / 2, north: 0, south: Math.PI }[direction]
        const view = world.stops[room.id + '-view']
        assert.ok(Math.cos(view.yaw - yaw) > 0.99, u.id + ' view should face ' + direction)
      }
    }
  }
for (const [id, expected] of [
  ['lobby', ['lobby', 'garden', 'lifts', 'bench']],
  ['roof', ['roof', 'skyline', 'lounge']],
]) {
  audit(
    id,
    common(new Scene(), { a: { id }, media }, () => {}),
    expected,
  )
}
const split = navigation({ width: 4, depth: 4, blocks: [[1.9, 0, 2.1, 4]] })
const { makeHome, examples, towers } = library.exports
const checked = new Set()
for (const tower of towers) {
  for (let level = 1; level <= tower.count; level++) {
    for (const p of examples(tower, level)) {
      const u = makeHome(tower, level, p.code)
      assert.equal(u.beds, p.beds)
      assert.equal(u.rooms.length, p.beds + 7)
      const key = tower.id + '-' + p.code + '-' + p.beds
      if (checked.has(key)) continue
      checked.add(key)
      const estate = { tower: tower.id, level, count: tower.count, wing: p.code, beds: p.beds }
      const f = { level, ceiling: 3.12 }
      const world = apartment(new Scene(), { estate, f, u, media }, () => {})
      audit(
        key,
        world,
        u.rooms.flatMap((r) => (r.view ? [r.id, r.id + '-view'] : [r.id])),
      )
      for (const r of u.rooms) {
        const [x, z, w, d] = r.rect,
          p = world.stops[r.id]
        assert.ok(p.x >= x && p.x <= x + w && p.z >= z && p.z <= z + d, key + ' room mismatch ' + r.id)
      }
    }
  }
}
assert.equal(checked.size, 19)
for (const reflections of [true, false]) {
  audit(
    'Club W',
    common(
      new Scene(),
      { estate: { tower: 'one', level: 51, count: 78 }, a: { id: 'pool' }, reflections, media },
      () => {},
    ),
    ['pool', 'gym', 'spa'],
  )
}
const a = { x: 1, z: 1 }
assert.deepEqual(split.route(a, { x: 3, z: 1 }), [], 'cannot cross a solid wall')
const edge = split.snap({ x: 1.91, z: 1 })
assert.ok(edge.x < 1.9 && split.valid(edge.x, edge.z), 'snap to near side')
assert.deepEqual(split.route(a, { x: 1.91, z: 1 }), [edge])
console.log(count, 'routes and', count, 'mid-walk reroutes checked,', direct, 'direct')
