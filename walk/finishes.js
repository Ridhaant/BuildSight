import { Color, MeshPhongMaterial, Vector4 } from 'three'

// Swatches specify the approximate diffuse colour in white light. Divide
// by each scan's mean colour in linear space to keep its actual grain,
// vein contrast and local variation under a different stain.
const paints = [null, '#e4cfb6', '#a3b19b', '#c8886f', '#9bb2c2', '#425269']
const stains = [null, '#d8b691', '#845039', '#4b4645']
function tint(color, base) {
  const reference = new Color(base)
  const value = new Color(color)
  return value.setRGB(value.r / reference.r, value.g / reference.g, value.b / reference.b)
}
const oak = tint('#cba57d', '#a27555')
const timber = stains.map((s) => s && tint(s, '#a07e57'))

export function finishStudy(scene, width, texture, media) {
  const variants = new Map()
  const plaster = media.plaster ? texture('plaster') : null
  const veneer = texture(media.veneer ? 'veneer' : 'oak')
  const boards = texture(media.planks ? 'planks' : 'oak')
  const light = texture('stone')
  const dark = texture('marble')
  const floors = [
    null,
    { map: boards, color: oak, pitch: 2.75, sheen: 0.114, shine: 19, kind: -0.25 },
    { map: light, color: tint('#f6f2ea', '#e0ddd7'), pitch: 3.37, sheen: 0.327, shine: 56, kind: -0.125 },
    { map: dark, color: new Color(1.28, 1.21, 1.18), pitch: 2.86, sheen: 0.4, shine: 70, kind: -0.125 },
  ]
  // Classify before instancing so the ceiling, crockery, counters,
  // bathroom tiles and rugs keep their own materials throughout.
  function select(mat, shape, x, y, z, w, h, d) {
    if (shape !== 'box' || !mat.isMeshPhongMaterial) return mat
    const id = mat.name
    let role
    if (id === 'floorboards' || (id === 'stone' && y < 0 && w > 10 && d > 9)) role = 'floor'
    else if (id === 'white' && h > 0.32 && Math.max(w, d) > 0.2) role = 'wall'
    else if (['stone', 'wood', 'marble'].includes(id) && z > 9.8 && z < 9.86 && h > 2.6 && w > 1.3)
      role = 'panel'
    else if ((id === 'wood' || id === 'darkwood') && y > 0.06 && Math.max(w, h, d) > 0.3) role = id
    else if (
      x > width - 0.7 &&
      z >= 4.6 &&
      z < 6.6 &&
      ['#eae3d6', '#d5d9dc', '#e8dfd1', '#657787', 'sage'].includes(id)
    )
      role = 'cabinet'
    if (!role) return mat
    const key = role + ':' + id
    if (variants.has(key)) return variants.get(key).mat
    // Keep the same map slot and shader throughout the session. For
    // solid enamel doors the neutral setting bypasses the veneer sample.
    const copy = new MeshPhongMaterial({
      name: id,
      color: mat.color,
      map: mat.map || veneer,
      specular: mat.specular,
      shininess: mat.shininess,
    })
    const { fabric, pitch, sheen } = mat.userData
    const surface = new Vector4(mat.map ? fabric || 0 : -2, 0, pitch || 1, sheen || 0)
    copy.userData = { ...mat.userData, finishSurface: surface }
    if (role === 'cabinet') {
      copy.userData.fabric = 0
      copy.userData.sheen = 0.115
      delete copy.userData.micro
    }
    variants.set(key, { mat: copy, base: mat, role, original: surface.clone() })
    return copy
  }
  function setFinish(paintIndex = 0, floorIndex = 0, woodIndex = 0) {
    const paint =
      typeof paintIndex === 'string' && /^#[0-9a-f]{6}$/i.test(paintIndex) ? paintIndex : paints[+paintIndex]
    const floor = floors[+floorIndex]
    const wood = timber[+woodIndex]
    for (const { mat, base, role, original } of variants.values()) {
      const control = mat.userData.finishSurface
      mat.map = base.map || veneer
      mat.color.copy(base.color)
      mat.shininess = base.shininess
      mat.specular.copy(base.specular)
      control.copy(original)
      if (role === 'floor') {
        if (!floor) continue
        mat.map = floor.map
        mat.color.copy(floor.color)
        mat.shininess = floor.shine
        control.set(floor.kind, 0, floor.pitch, floor.sheen)
      } else if ((role === 'panel' || role === 'wall') && paint) {
        mat.map = plaster || veneer
        mat.color.set(paint)
        mat.shininess = 7
        mat.specular.set(0x151414)
        control.set(plaster ? -1 : -2, 0, 2.3, 0)
      } else if (wood && role !== 'wall' && (role !== 'panel' || base.name === 'wood')) {
        mat.map = veneer
        mat.color.copy(wood)
        if (role === 'darkwood') mat.color.multiplyScalar(0.52)
        mat.shininess = 17
        control.set(0, 0, 1.84, 0.115)
      }
    }
  }
  scene.userData.setFinish = setFinish
  return select
}
