import { CubeCamera, HalfFloatType, LinearMipmapLinearFilter, WebGLCubeRenderTarget } from 'three'

// One local radiance capture on each side of the open plan, and one in the
// bedroom row. The cameras see only the base layer, never a planar mirror.
export function roomReflections(scene, width, point, ultra) {
  const views = [
    [width > 16 ? 4.92 : 3.51, 1.38, 7.22],
    [width - 1.4, 1.49, 5.84],
    [3.65, 1.54, 2.35],
  ]
  const uniforms = {
    sittingMap: { value: null },
    cookingMap: { value: null },
    suiteMap: { value: null },
    planWidth: { value: width },
    captured: { value: false },
  }
  const targets = []
  const keys = ['sittingMap', 'cookingMap', 'suiteMap']
  function reset() {
    for (const key of keys) uniforms[key].value = null
    uniforms.captured.value = false
    for (const target of targets) target.dispose()
    targets.length = 0
  }
  function bake(renderer) {
    if (uniforms.captured.value) return
    const previous = renderer.getRenderTarget()
    try {
      // Keep all samplers unbound until the last face is complete to
      // prevent a read/write feedback loop during the cube render.
      for (const [x, y, z] of views) {
        const [X, Z] = point(x, z)
        const target = new WebGLCubeRenderTarget(ultra ? 128 : 64, {
          type: HalfFloatType,
          generateMipmaps: true,
          minFilter: LinearMipmapLinearFilter,
        })
        targets.push(target)
        const camera = new CubeCamera(0.045, 125, target)
        camera.position.set(X, y, Z)
        camera.update(renderer, scene)
      }
      keys.forEach((key, i) => {
        uniforms[key].value = targets[i].texture
      })
      uniforms.captured.value = true
    } catch (error) {
      reset()
      console.warn('Room reflections unavailable', error)
    } finally {
      renderer.setRenderTarget(previous)
    }
  }
  return { uniforms, bake, reset }
}

export const probeFunctions = `
  uniform samplerCube sittingMap, cookingMap, suiteMap;
  uniform float planWidth;
  uniform bool captured;
  uniform float metal;
  // Intersect the reflected ray with a room-sized box to keep the image
  // fixed to the walls, even when the viewer leans close to a surface.
  vec3 localRay(vec3 p, vec3 r, vec3 extent, vec3 center, vec3 origin){
    vec3 q=clamp(p-center,-extent+.02,extent-.02);
    vec3 t=(mix(-extent,extent,step(vec3(0.),r))-q)/(r+vec3(1.e-7));
    return (center+q+r*min(t.x,min(t.y,t.z))-origin)*mirror;
  }
  vec3 roomSample(vec3 p,vec3 r,float lod){
    if(p.z<4.) {
      float x=p.x<6.?p.x:mod(p.x-6.,4.5)*1.3333;
      vec3 ray=localRay(vec3(x,p.yz),r,vec3(3.,1.56,2.),vec3(3.,1.56,2.),vec3(3.65,1.54,2.35));
      return textureLod(suiteMap,ray,lod).rgb;
    }
    if(p.x>planWidth-5.15) {
      vec3 ray=localRay(p,r,vec3(2.85,1.56,2.8),vec3(planWidth-2.85,1.56,6.8),vec3(planWidth-1.4,1.49,5.84));
      return textureLod(cookingMap,ray,lod).rgb;
    }
    vec3 ray=localRay(p,r,vec3(5.6,1.56,3.),vec3(6.5,1.56,7.),vec3(planWidth>16.?4.92:3.51,1.38,7.22));
    return textureLod(sittingMap,ray,lod).rgb;
  }
`

export const probeLighting = `
  if (captured && surface.w>.065 && surface.y<.5) {
    float roughness=clamp(1.-surface.w*1.55,.105,.86);
    float lod=1. + roughness*4.8;
    vec3 radiance=roomScale*roomSample(localPoint,refl,lod);
    float f=pow(grazing,5.);
    float spec=clamp(.039+.16*surface.w+.44*f,.0,.62);
    if(metal>.0) {
      vec3 tint=mix(normalize(diffuseColor.rgb+.0001)*1.41,vec3(1.),f);
      vec3 polished=radiance*tint*contact;
      outgoingLight=outgoingLight*(1.-.72*metal)+polished*metal;
    } else {
      outgoingLight=mix(outgoingLight,radiance*contact,spec*(1.-.61*roughness));
    }
  }
`
