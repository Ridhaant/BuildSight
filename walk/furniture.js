import { Color, Vector4, MeshBasicMaterial, DataTexture, LinearFilter } from 'three'

// The first look is always the one chosen for this apartment. The other
// two use the remaining full-size models, even in mirrored corner flats.
const forms = ['sand', 'umber', 'jade']
const schemes = [
  null,
  ['#39776d', '#d7b98d', '#82b4a3', '#f9f0de'],
  ['#c3744d', '#597b80', '#dfa578', '#fff0d9'],
  ['#e2d0af', '#81614c', '#738993', '#fff9ed'],
].map((row) => row?.map((color) => new Color(color)))

// Reference reflectance of the upholstery in each baked texture. The leather
// meshes carry substantially darker albedo than the linen three-seater.
const reflectance = { sand: 0.49, jade: 0.011, umber: 0.042, dining: 0.017, chair: 0.007 }
export function furniture(scene, original, refresh, mesh) {
  const looks = [original, ...forms.filter((name) => name !== original)]
  const pieces = [],
    dyes = []
  let selection = 0,
    fabric = 0
  // For an instanced piece bind its own material. This survives regrouping
  // of the instances by room when the static scene is prepared.
  function show(object, when) {
    pieces.push([object, when])
    object.visible = when(looks[selection], selection)
    return object
  }
  // Foot shadows switch with their own legs. Keeping the original broad
  // contact layer beneath all the sofas avoids a second light-volume bake.
  const feet = new Map()
  const bytes = new Uint8Array(64 * 64 * 4)
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 64; x++) {
      const r = Math.hypot(x - 31.5, y - 31.5) / 32
      bytes[4 * (x + 64 * y) + 3] = Math.max(0, 155 * (1 - r * r))
    }
  const map = new DataTexture(bytes, 64, 64)
  map.minFilter = map.magFilter = LinearFilter
  map.needsUpdate = true
  function shadow(when) {
    if (!feet.has(when)) {
      const mat = show(new MeshBasicMaterial({ map, transparent: true, depthWrite: false }), when)
      feet.set(when, (x, z, w, d, y) => mesh('box', mat, x, y, z, w, 0.002, d))
    }
    return feet.get(when)
  }
  function stain(paint) {
    dyes.push(paint)
    paint(schemes[fabric])
  }
  function tint(role) {
    const shade = new Vector4(0, 0, 0, 0)
    stain((scheme) => {
      const color = scheme?.[role]
      if (color) shade.set(color.r, color.g, color.b, 1)
      else shade.set(0, 0, 0, 0)
    })
    return shade
  }
  // Install after the studio supplies its daylight and contact lighting.
  // A chroma mask preserves piping and stripes woven from contrasting yarn.
  const sewing = []
  function woven(material, baseColor, role) {
    const shade = tint(role)
    sewing.push(() => {
      const finish = material.onBeforeCompile
      const key = material.customProgramCacheKey()
      material.customProgramCacheKey = () => key + '-woven'
      material.onBeforeCompile = (shader, renderer) => {
        finish.call(material, shader, renderer)
        shader.uniforms.upholsteryDye = { value: shade }
        shader.uniforms.yarnBase = { value: baseColor }
        shader.fragmentShader =
          'uniform vec4 upholsteryDye; uniform vec3 yarnBase;\n' +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            `float yarnScale=dot(vColor.rgb, yarnBase)/max(dot(yarnBase,yarnBase),.001);
           float edgeContrast=length(vColor.rgb-yarnScale*yarnBase);
           float dyeWeight=upholsteryDye.a*(1.-smoothstep(.045,.18,edgeContrast));
           diffuseColor.rgb*=mix(vColor.rgb,yarnScale*upholsteryDye.rgb,dyeWeight);`,
          )
      }
    })
    return material
  }
  function fitted(material, name) {
    if (!reflectance[name] || !material.map || (name === 'chair' && !material.name.includes('pillow'))) return
    const shade = tint(name === 'chair' || name === 'dining' ? 1 : 0)
    // Preserve the baked creases, highlights and normal map while changing
    // fabric. One shader handles every swatch including the original finish.
    const finish = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + '-dye-' + name
    material.onBeforeCompile = (shader, renderer) => {
      finish.call(material, shader, renderer)
      shader.uniforms.upholsteryDye = { value: shade }
      shader.fragmentShader =
        'uniform vec4 upholsteryDye;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `#include <map_fragment>
        float weaveEnergy = dot(sampledDiffuseColor.rgb,vec3(.25,.65,.1)) / ${reflectance[name]};
        float fabricLight = 2.0 * weaveEnergy / (1.0 + weaveEnergy);
        float trimMask = smoothstep(${name === 'dining' ? '.30,.40' : '.045,.12'},localPoint.y);
        diffuseColor.rgb = mix(diffuseColor.rgb,upholsteryDye.rgb * fabricLight,upholsteryDye.a*trimMask);`,
        )
    }
  }
  scene.userData.setFurniture = (index) => {
    if (!Number.isInteger(index) || !looks[index] || index === selection) return
    selection = index
    for (const [object, when] of pieces) object.visible = when(looks[index], index)
    scene.userData.dirtyShadows = true
    refresh()
  }
  scene.userData.setFabric = (index) => {
    if (!Number.isInteger(index) || index < 0 || index >= schemes.length || index === fabric) return
    fabric = index
    for (const dye of dyes) dye(schemes[index])
    refresh()
  }
  return { looks, show, woven, fitted, shadow, finish: () => sewing.forEach((install) => install()) }
}
