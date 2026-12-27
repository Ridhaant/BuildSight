import { Box3, CylinderGeometry, Group, Mesh, MeshPhongMaterial, SphereGeometry, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// The same local, static meshes are reused for subsequent flats. Each scene
// gets its own materials so its lighting volume is never bound to another flat.
const cache = new Map()
const loader = new GLTFLoader()
const models = ['sand', 'jade', 'umber', 'tree', 'chair', 'dining', 'plant', 'aloe', 'apple', 'lemon']
const greenery = new Set(['tree', 'plant', 'aloe'])
const sofas = new Set(['sand', 'jade', 'umber'])

// Measured foot centres from the lowest 13 mm of each source mesh,
// normalised to the object's width and depth. Both sides mirror in X.
const feet = {
  sand: [
    [0, 0.339],
    [0, -0.364],
    [0.443, 0.339],
    [0.443, -0.367],
  ],
  jade: [
    [0.437, 0.466],
    [0.41, -0.185],
  ],
  umber: [
    [0.394, 0.417],
    [0.394, -0.411],
  ],
  dining: [
    [0.386, 0.432],
    [0.354, -0.281],
  ],
  chair: [
    [0.456, 0.481],
    [0.397, -0.463],
  ],
}
function load(name) {
  if (!cache.has(name)) {
    const model = name === 'sand' ? 'three-seat' : name
    const result = loader
      .loadAsync('media/props/' + model + '.glb')
      .then(({ scene }) => {
        const bounds = new Box3().setFromObject(scene, true)
        const size = bounds.getSize(new Vector3())
        const offset = bounds.getCenter(new Vector3())
        offset.y = bounds.min.y
        // Preserve the pivot on the pot, even for asymmetric foliage.
        if (greenery.has(name)) offset.x = offset.z = 0
        return { scene, size, offset }
      })
      .catch((error) => {
        console.warn('Unable to load furniture', name, error)
        cache.delete(name)
        return null
      })
    cache.set(name, result)
  }
  return cache.get(name)
}
export function preloadProps() {
  if (typeof window !== 'undefined') return Promise.all(models.map(load))
}

function surface(name, original, style) {
  const leather = name === 'dining' || name === 'jade' || name === 'chair'
  const fruit = name === 'lemon' || name === 'apple'
  const textile = name === 'sand' || name === 'umber'
  const specular = fruit ? 0x453d31 : leather ? 0x363839 : textile ? 0x16120f : 0x1b1a16
  function texture(map) {
    if (!map) return null
    const copy = map.clone()
    copy.anisotropy = 4
    return copy
  }
  const material = new MeshPhongMaterial({
    map: texture(original.map),
    normalMap: texture(original.normalMap),
    vertexColors: original.vertexColors,
    color: original.color,
    side: original.side,
    alphaTest: original.alphaTest || 0,
    specular,
    shininess: fruit ? 44 : leather ? 23 : 15,
  })
  material.name = original.name
  if (original.normalScale) material.normalScale.copy(original.normalScale)
  // Warm flax upholstery. The mesh also carries baked ambient occlusion
  // in the creases between the seats, armrests and back cushions.
  if (name === 'sand') {
    if (style === 'titan') material.color.setRGB(0.082, 0.174, 0.365)
    else material.color.setRGB(1.14, 0.938, 0.752)
    material.normalScale.multiplyScalar(0.75)
  }
  // Leather and timber retain detail in the shaded seating areas.
  if (name === 'jade') {
    if (style === 'rawat') material.color.setRGB(0.51, 1.21, 1.88)
    else material.color.setRGB(0.81, 1.86, 1.69)
  }
  if (name === 'dining' || name === 'chair') material.color.multiplyScalar(1.36)
  if (name === 'dining' && style === 'jade') material.color.setRGB(0.84, 1.68, 1.62)
  if (name === 'dining' && style === 'titan') material.color.setRGB(1.36, 2.37, 3.95)
  if (name === 'chair' && style === 'umber') material.color.setRGB(1.84, 1.1, 0.76)
  material.userData = { fabric: textile ? 1 : 0, sheen: leather ? 0.084 : fruit ? 0.066 : 0.021 }
  return material
}

// These low-cost placeholders occupy the same footprint while an asset is
// streaming and remain usable if an individual network request fails.
function preview(name) {
  const model = new Group()
  const timber = new MeshPhongMaterial({ color: 0x664329 })
  const seat = new MeshPhongMaterial({
    color: name === 'jade' ? 0x304941 : name === 'sand' ? 0xc5b9a1 : 0x754634,
  })
  function add(geometry, material, x, y, z, w, h, d) {
    const item = new Mesh(geometry, material)
    item.position.set(x, y, z)
    item.scale.set(w, h, d)
    item.castShadow = item.receiveShadow = true
    model.add(item)
  }
  const sphere = new SphereGeometry(0.5, 12, 9)
  if (greenery.has(name)) {
    add(new CylinderGeometry(0.34, 0.24, 1, 16), timber, 0, 0.22, 0, 1, 0.44, 1)
    const leaf = new MeshPhongMaterial({ color: 0x586a35 })
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4
      add(
        sphere,
        leaf,
        0.26 * Math.sin(a),
        0.66 + 0.09 * Math.sin(2 * a),
        0.26 * Math.cos(a),
        0.33,
        0.54,
        0.28,
      )
    }
  } else if (name === 'apple' || name === 'lemon') {
    const fruit = new MeshPhongMaterial({ color: name === 'apple' ? 0xc7481f : 0xe9c743 })
    add(sphere, fruit, 0, 0.5, 0, 1, 1, 1)
  } else {
    const rounded = new RoundedBoxGeometry(1, 1, 1, 2, 0.13)
    for (const x of [-0.4, 0.4])
      for (const z of [-0.38, 0.38]) add(rounded, timber, x, 0.2, z, 0.07, 0.4, 0.07)
    add(rounded, seat, 0, 0.406, 0, 1, 0.21, 1)
    add(rounded, seat, 0, 0.72, -0.38, 1, 0.56, 0.22)
    if (sofas.has(name)) for (const x of [-0.46, 0.46]) add(rounded, seat, x, 0.53, 0, 0.08, 0.39, 1)
  }
  return model
}

export function furnishingSet({ scene, root, refresh, adaptModel, lifetime, style, shade, decor }) {
  const slots = new Map()
  let live = true
  lifetime.addEventListener('dispose', () => {
    live = false
  })
  function place(name, x, y, z, w, h, d, yaw = 0, lean = 0, when = null) {
    const slot = new Group()
    slot.name = 'furnishing-' + name
    slot.position.set(x, y, z)
    slot.rotation.set(0, yaw, lean, 'YXZ')
    // Keep the three-seater's cushion tops 0.50 m above the floor while
    // retaining the footprint and throw cushions of the furnished plan.
    slot.scale.set(w, name === 'sand' ? h * 0.9 : h, d)
    root.add(slot)
    if (when) decor.show(slot, when)
    const footSize = sofas.has(name) ? 0.17 : 0.118
    const drawShadow = when ? decor.shadow(when) : shade
    for (const [dx, dz] of feet[name] || [])
      for (const side of dx ? [1, -1] : [1]) {
        const a = side * dx * w,
          b = dz * d
        const fx = x + Math.cos(yaw) * a + Math.sin(yaw) * b
        const fz = z - Math.sin(yaw) * a + Math.cos(yaw) * b
        drawShadow(fx, fz, footSize, footSize, y + 0.004)
        drawShadow(fx, fz, footSize * 1.91, footSize * 1.91, y + 0.006)
      }
    if (!slots.has(name)) slots.set(name, [])
    slots.get(name).push(slot)
  }
  function draw() {
    scene.userData.dirtyShadows = true
    root.updateMatrixWorld(true)
    refresh()
  }
  async function install(name, targets) {
    let temp
    function placeholder() {
      if (!live || temp) return
      temp = preview(name)
      for (const target of targets) target.add(temp.clone())
      draw()
    }
    const wait = setTimeout(placeholder, 160)
    const data = await load(name)
    clearTimeout(wait)
    if (!live) return
    if (!data) {
      placeholder()
      return
    }
    const normalized = new Group()
    const mesh = data.scene.clone()
    mesh.position.sub(data.offset)
    normalized.scale.set(1 / data.size.x, 1 / data.size.y, 1 / data.size.z)
    normalized.add(mesh)
    const materials = new Map()
    mesh.traverse((obj) => {
      if (!obj.isMesh) return
      const base = obj.material
      if (!materials.has(base)) materials.set(base, surface(name, base, style))
      obj.material = materials.get(base)
      obj.castShadow = obj.receiveShadow = true
    })
    if (temp) {
      const dispose = new Set()
      temp.traverse((obj) => {
        if (obj.isMesh) {
          dispose.add(obj.geometry)
          dispose.add(obj.material)
        }
      })
      for (const item of dispose) item.dispose()
    }
    for (const target of targets) {
      target.clear()
      target.add(normalized.clone())
      adaptModel(target)
    }
    if (decor) for (const mat of materials.values()) decor.fitted(mat, name)
    draw()
  }
  function fill() {
    scene.userData.propsReady = Promise.all([...slots].map(([name, targets]) => install(name, targets)))
  }
  return { place, fill }
}
