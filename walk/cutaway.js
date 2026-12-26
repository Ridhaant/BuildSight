import {
  BoxGeometry,
  Color,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  ShaderMaterial,
} from 'three'

const mix = (a, b, t) => a + (b - a) * t
const ramp = (lo, hi, x) => {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)))
  return t * t * (3 - 2 * t)
}
const angle = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t

// The apartment remains in the same world coordinates in both views.
// Lower tall joinery, uncover the slab, and restore the original instance
// matrices before the camera reaches eye level. Keep the navigation mesh intact.
export function cutaway(scene, unit, renderer) {
  const { width: w, height: d } = unit
  const rows = [],
    doors = []
  const original = scene.background
  let sky
  scene.traverse((obj) => {
    if (obj.name === 'Recessed door') doors.push(obj)
    if (
      obj.name === 'Mumbai panorama' ||
      (obj.isMesh &&
        obj.renderOrder === 1 &&
        obj.material?.isShaderMaterial &&
        obj.geometry?.parameters?.radius > 20)
    )
      sky = obj
    if (!obj.isInstancedMesh) return
    const edits = []
    for (let i = 0; i < obj.count; i++) {
      const source = new Matrix4()
      obj.getMatrixAt(i, source)
      const e = source.elements
      const high = e[13] + (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) * 0.5
      if (high < 1.33) continue
      // Light fittings, soffits and artwork above the section disappear
      // altogether. Tall uprights retain a solid finished top face.
      const low = 2 * e[13] - high
      edits.push({
        i,
        source,
        remove: low > 1.39,
        scale: Math.max(0.1, (1.37 - Math.max(0, low)) / (high - low)),
      })
    }
    if (edits.length) {
      // Cache bounds while the ceiling and fittings are in their true locations.
      // Three otherwise culls a lamp after it was first rendered above the roof.
      if (!obj.boundingSphere) obj.computeBoundingSphere()
      rows.push({ obj, edits })
    }
  })
  const base = new Group()
  base.position.set(w / 2, 0, d / 2)
  function plinth(width, depth, y, h, color) {
    const slab = new Mesh(new BoxGeometry(width, h, depth), new MeshBasicMaterial({ color }))
    slab.position.y = y
    base.add(slab)
  }
  plinth(w + 0.21, d + 0.21, -0.264, 0.174, 0xac9676)
  plinth(w + 0.175, d + 0.175, -0.43, 0.164, 0x37312d)
  // A softened contact shadow and a low-contrast field, drawn in linear
  // light under the model without another texture or postprocessing pass.
  const floor = new Mesh(
    new PlaneGeometry(200, 200),
    new ShaderMaterial({
      uniforms: { halfWidth: { value: w / 2 }, dusk: { value: 0 } },
      vertexShader: `varying vec2 coord;
 void main(){ coord=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 coord;
 uniform float halfWidth,dusk;
 void main(){
   vec2 edge=abs(coord+vec2(.24,.63))-vec2(halfWidth,5.);
   float dist=length(max(edge,vec2(0.)));
   float shadow=1.-.68*exp(-dist*.8)-.16*exp(-dist*2.7);
   float soft=exp(-length(coord+vec2(1.,-3.))*.072);
   vec3 lit=mix(vec3(.014,.026,.038),vec3(.25,.195,.129),soft);
   vec3 night=mix(vec3(.002,.006,.014),vec3(.025,.046,.061),soft);
   gl_FragColor=vec4(mix(lit,night,dusk)*shadow,1.);
   #include <colorspace_fragment>
 }`,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.93
  base.add(floor)
  scene.add(base)
  base.visible = false
  base.updateMatrixWorld(true)
  const fill = new Color(0x24323a)
  const temp = new Matrix4()
  let previous = 0
  function section(amount, hour) {
    floor.material.uniforms.dusk.value = ramp(16, 19.6, hour)
    if (amount === previous) return
    const open = amount > 0
    if (sky) sky.visible = amount < 0.55
    base.visible = amount >= 0.55
    scene.background = open ? fill : original
    for (const { obj, edits } of rows) {
      for (const { i, source, remove, scale } of edits) {
        temp.copy(source)
        const e = temp.elements
        if (remove) {
          // Place the whole assembly beyond the camera far plane.
          if (open) e[13] += 240
        } else {
          const k = mix(1, Math.min(1, scale), amount)
          const h = (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) * 0.5
          e[13] -= h * (1 - k)
          e[1] *= k
          e[5] *= k
          e[9] *= k
        }
        obj.setMatrixAt(i, temp)
      }
      obj.instanceMatrix.needsUpdate = true
    }
    for (const door of doors) {
      door.scale.y = mix(1, 0.56, amount)
      door.updateMatrixWorld(true)
    }
    if (previous === 0 || amount === 0 || amount === 1) renderer.shadowMap.needsUpdate = true
    previous = amount
  }
  let yaw,
    pitch = 1.11,
    portrait
  function orient(aspect) {
    const vertical = aspect < 0.89
    if (portrait === vertical) return
    portrait = vertical
    yaw = portrait ? Math.PI * 0.5 + 0.105 : 0.22
  }
  const swing = (dx, dy) => {
    yaw += dx * 0.0065
    pitch = Math.min(1.556, Math.max(0.68, pitch + dy * 0.004))
  }
  function compose(camera, pose, amount, shift, fov, hour, reveal) {
    const a = camera.aspect
    orient(a)
    // Fit all eight corners in the free area, regardless of layout,
    // rotation, phone orientation, or the direction the flat faces.
    const half = Math.tan((32 * Math.PI) / 360)
    const turn = yaw - reveal * 0.185
    const elevation = pitch - reveal * 0.385
    const sx = Math.sin(turn),
      cz = Math.cos(turn),
      sp = Math.sin(elevation),
      cp = Math.cos(elevation)
    const short = innerHeight < 540
    const marginTop = short ? 64 : portrait ? 119 : 90
    const marginBottom = short ? 82 : portrait ? 210 : 145
    const offset = (marginBottom - marginTop) / innerHeight
    const box = Math.max(0.38, 1 - (marginTop + marginBottom) / innerHeight)
    let distance = 0
    for (const x of [-w / 2 - 0.18, w / 2 + 0.18])
      for (const y of [-1, 1])
        for (const z of [-d / 2 - 0.52, d / 2 + 0.52]) {
          const along = x * sx + z * cz
          const depth = along * cp + y * sp
          distance = Math.max(
            distance,
            depth + Math.abs(x * cz - z * sx) / (half * a * 0.932),
            depth + Math.abs(y * cp - along * sp) / (half * box),
          )
        }
    const sweep = ramp(0.28, 1, amount)
    const rise = amount * amount * (0.83 + 0.17 * amount)
    // Orbit around the point of interest as it moves from the room
    // to the centre of the apartment. The camera stays over the chosen
    // walkable spot until it has cleared the top of the walls.
    const y = mix(1.6, 0.5 + distance * sp, rise)
    const towardPlan = ramp(0.12, 0.98, amount)
    const heading = angle(pose.yaw, turn, towardPlan)
    const incline = mix(1.49, elevation, sweep)
    const radius = ((y - 0.5) / Math.tan(incline)) * ramp(0.28, 0.6, amount)
    camera.position.set(
      mix(pose.x, w * 0.5, sweep) + radius * Math.sin(heading),
      y,
      mix(pose.z, d * 0.5, sweep) + radius * Math.cos(heading),
    )
    camera.rotation.set(mix(pose.pitch - shift, -incline, ramp(0, 0.38, amount)), heading, 0, 'YXZ')
    camera.fov = mix(fov, 32, ramp(0.13, 0.97, amount))
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[9] = mix(
      Math.tan(shift) * camera.projectionMatrix.elements[5],
      -offset,
      ramp(0, 0.45, amount),
    )
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    section(ramp(2.72, 5.4, camera.position.y), hour)
  }
  return { compose, swing, section }
}
