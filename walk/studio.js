import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// World units are metres. All meshes and walk stops use the same plan coordinates.
export function studio(scene, width, depth, settings, refresh) {
  const root = new T.Group()
  scene.add(root)
  const { u, media } = settings
  const sx = u?.sides[0] === 'east' ? -1 : 1,
    sz = u?.sides[1] === 'south' ? -1 : 1
  root.scale.set(sx, 1, sz)
  root.position.set(sx < 0 ? width : 0, 0, sz < 0 ? depth : 0)
  const point = (x, z) => [sx < 0 ? width - x : x, sz < 0 ? depth - z : z]
  const stops = {},
    blocks = [],
    materials = new Map(),
    maps = new Map(),
    batches = new Map(),
    group = new T.Object3D()
  const geo = {
    box: new T.BoxGeometry(),
    round: new RoundedBoxGeometry(1, 1, 1, 3, 0.12),
    orb: new T.SphereGeometry(0.5, 18, 14),
    cyl: new T.CylinderGeometry(0.5, 0.5, 1, 24),
    pot: new T.CylinderGeometry(0.5, 0.36, 1, 18),
    leaf: new T.SphereGeometry(0.5, 10, 7),
  }
  function texture(key) {
    if (!maps.has(key)) {
      const m = new T.TextureLoader().load(
        media[key].file,
        () => refresh(),
        undefined,
        () => refresh(),
      )
      m.colorSpace = T.SRGBColorSpace
      m.anisotropy = 4
      maps.set(key, m)
    }
    return maps.get(key)
  }
  const palette = {
    wood: ['#fff6e7', 'oak'],
    darkwood: ['#855e42', 'oak'],
    stone: ['#fffbf3', 'stone'],
    marble: ['#ffedd6', 'marble'],
    cloth: ['#fff7ea', 'linen'],
    sage: ['#8a9d78', 'linen'],
    rust: ['#c87b56', 'linen'],
    brass: ['#ac8051'],
    white: ['#f3efe9'],
    trim: ['#302720'],
  }
  function material(id) {
    if (id.isMaterial) return id
    if (!materials.has(id)) {
      const [color, key] = palette[id] || [id]
      const m =
        id === 'light'
          ? new T.MeshBasicMaterial({ color: 0xffefc7 })
          : id === 'glass'
            ? new T.MeshPhongMaterial({
                color: 0xbad4dd,
                transparent: true,
                opacity: 0.15,
                depthWrite: false,
                shininess: 95,
              })
            : new T.MeshPhongMaterial({
                color,
                map: key ? texture(key) : null,
                shininess: id === 'brass' ? 75 : key === 'marble' ? 42 : 5,
                specular: id === 'brass' ? 0x8a6232 : 0x151210,
              })
      materials.set(id, m)
    }
    return materials.get(id)
  }
  function mesh(shape, id, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) {
    if (w <= 0 || h <= 0 || d <= 0) return
    const mat = material(id)
    const key = shape + mat.uuid
    if (!batches.has(key)) batches.set(key, { shape, mat, matrices: [] })
    group.position.set(x, y, z)
    group.rotation.set(rx, ry, rz, 'YXZ')
    group.scale.set(w, h, d)
    group.updateMatrix()
    batches.get(key).matrices.push(group.matrix.clone())
  }
  const box = (...args) => mesh('box', ...args),
    round = (...args) => mesh('round', ...args),
    cyl = (...args) => mesh('cyl', ...args),
    orb = (...args) => mesh('orb', ...args)
  function block(x, z, w, d, pad = 0.21) {
    let [a, b] = point(x, z)
    blocks.push([a - w / 2 - pad, b - d / 2 - pad, a + w / 2 + pad, b + d / 2 + pad])
  }
  function stop(key, x, z, tx, tz, pitch = -0.14) {
    const [X, Z] = point(x, z),
      [xx, zz] = point(tx, tz)
    stops[key] = { x: X, z: Z, yaw: Math.atan2(X - xx, Z - zz), pitch }
  }
  const sm = document.createElement('canvas')
  sm.width = sm.height = 128
  const ctx = sm.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(27,18,11,.84)')
  g.addColorStop(0.58, 'rgba(30,22,15,.43)')
  g.addColorStop(1, 'rgba(20,10,4,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const ao = new T.MeshBasicMaterial({ map: new T.CanvasTexture(sm), transparent: true, depthWrite: false })
  function shade(x, z, w, d, y = 0.018) {
    box(ao, x, y, z, w, 0.002, d)
  }
  function wall(x, z, w, d, h = 2.9, id = 'white') {
    box(id, x, h / 2, z, w, h, d)
    block(x, z, w, d)
    box('wood', x, 0.062, z, w + 0.022, 0.124, d + 0.022)
    shade(x, z, Math.max(0.65, w * 1.5), Math.max(0.65, d * 1.5))
  }
  function windowWall(x, z, len, alongX, h, breakAt = -10) {
    for (let i = 0; i <= Math.round(len / 1.5); i++) {
      let v = (i * len) / Math.round(len / 1.5)
      if (Math.abs(v - breakAt) < 0.75) continue
      box('trim', x + (alongX ? v : 0), h / 2, z + (alongX ? 0 : v), 0.058, h, 0.058)
    }
    for (let y of [0.04, h - 0.08, h - 0.4])
      box(
        'trim',
        x + (alongX ? len / 2 : 0),
        y,
        z + (alongX ? 0 : len / 2),
        alongX ? len : 0.065,
        0.065,
        alongX ? 0.065 : len,
      )
  }
  // Blend adjacent views over the corners of one distant sky. The background
  // stays at the horizon as the visitor walks from the living room to the rail.
  function environment(ids, rise = 0, vertical = 0.83) {
    const uniforms = Object.fromEntries(ids.map((id, i) => ['face' + i, { value: texture(id) }]))
    uniforms.rise = { value: rise }
    uniforms.vertical = { value: vertical }
    const sky = new T.Mesh(
      new T.SphereGeometry(58, 56, 28),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms,
        vertexShader: `varying vec3 local;
       void main(){
         local=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,
        fragmentShader: `varying vec3 local;
       uniform sampler2D face0,face1,face2,face3;
       uniform float rise,vertical;
       vec4 sampleFace(float i,vec2 uv){
         if(i<.5)return texture2D(face0,uv);
         if(i<1.5)return texture2D(face1,uv);
         if(i<2.5)return texture2D(face2,uv);
         return texture2D(face3,uv);
       }
       void main(){
         float angle=mod(atan(local.x,-local.z)*.63661977+4.,4.);
         float f=fract(angle);
         float y=local.y/max(length(local.xz),.1)*vertical+rise+.5;
         vec4 a=sampleFace(floor(angle),vec2(.5+f*.77,y));
         vec4 b=sampleFace(mod(floor(angle)+1.,4.),vec2(.5+(f-1.)*.77,y));
         gl_FragColor=mix(a,b,smoothstep(.36,.64,f));
         #include <colorspace_fragment>
       }`,
      }),
    )
    sky.position.set(width / 2, 1.6, depth / 2)
    sky.renderOrder = 1
    root.add(sky)
  }
  let seed = 34
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function plant(x, z, s = 1, y = 0) {
    mesh('pot', 'stone', x, y + s * 0.24, z, 0.45 * s, 0.48 * s, 0.45 * s)
    cyl('#45301d', x, y + 0.48 * s, z, 0.43 * s, 0.02, 0.43 * s)
    shade(x, z, s * 0.82, s * 0.82, y + 0.013)
    for (let i = 0; i < 19; i++) {
      const a = i * 2.399,
        r = (0.08 + 0.25 * random()) * s,
        b = (0.33 + random() * 0.49) * s
      const dx = Math.cos(a) * r,
        dz = Math.sin(a) * r
      const tilt = Math.atan2(r, b)
      cyl(
        '#465234',
        x + dx * 0.52,
        y + 0.47 * s + b * 0.52,
        z + dz * 0.52,
        0.008 * s,
        Math.hypot(b, r) * 1.04,
        0.008 * s,
        -a,
        -tilt,
      )
      mesh(
        'leaf',
        ['#45612e', '#667d3e', '#364c25', '#808f53'][i % 4],
        x + dx,
        y + 0.47 * s + b,
        z + dz,
        (0.06 + 0.08 * random()) * s,
        (0.27 + 0.23 * random()) * s,
        0.018 * s,
        -a,
        -tilt - 0.56 * random(),
        random() * 0.35,
      )
    }
  }
  function fixture(x, z, h = 2.9, b = 2.15, r = 0.28) {
    cyl('trim', x, (h + b) / 2, z, 0.012, h - b, 0.012)
    cyl('brass', x, b + 0.075, z, 0.06, 0.15, 0.06)
    orb('light', x, b - 0.08, z, r, r * 0.82, r)
    cyl('brass', x, b - 0.076, z, r * 1.01, 0.006, r * 1.01)
  }
  function table(x, z, r, y = 0.42) {
    shade(x, z, r * 1.9, r * 1.9)
    cyl('darkwood', x, y / 2, z, r * 0.54, y, r * 0.54)
    cyl('marble', x, y, z, r, 0.07, r)
    cyl('brass', x, y - 0.035, z, r * 0.992, 0.018, r * 0.992)
    block(x, z, r * 0.77, r * 0.77, 0.13)
    box('#ede1c7', x, y + 0.064, z, r * 0.32, 0.04, r * 0.26, 0.26)
    box('trim', x, y + 0.097, z, r * 0.23, 0.03, r * 0.22, 0.1)
    cyl('brass', x - r * 0.27, y + 0.046, z + 0.02, r * 0.17, 0.012, r * 0.17)
    cyl('stone', x - r * 0.27, y + 0.108, z + 0.02, r * 0.127, 0.115, r * 0.127)
    cyl('darkwood', x - r * 0.27, y + 0.167, z + 0.02, r * 0.1, 0.004, r * 0.1)
  }
  function sofa(x, z, w = 2.6, dir = 1) {
    block(x, z, w, 0.94, 0.13)
    shade(x, z, w * 1.55, 1.8)
    box('darkwood', x, 0.15, z, w - 0.12, 0.22, 0.82)
    round('cloth', x, 0.32, z, w, 0.32, 0.94)
    round('cloth', x, 0.63, z + dir * 0.39, w, 0.7, 0.23)
    for (let i of [-1, 1]) {
      round('cloth', x + i * (w / 2 - 0.1), 0.49, z, 0.21, 0.55, 0.97)
      round('cloth', x + (i * (w - 0.42)) / 4, 0.5, z - dir * 0.07, (w - 0.44) / 2, 0.19, 0.75)
      round(
        'cloth',
        x + (i * (w - 0.42)) / 4,
        0.78,
        z + dir * 0.21,
        (w - 0.46) / 2,
        0.54,
        0.26,
        0,
        0,
        0.14 * dir,
      )
      round(
        i === 1 ? 'sage' : 'rust',
        x + i * (w / 2 - 0.49),
        0.78,
        z,
        0.47,
        0.48,
        0.21,
        -0.29 * i * dir,
        0.13 * i,
        0.18 * dir,
      )
    }
  }
  function art(x, y, z, w, h, id = 'west', yaw = 0) {
    box('brass', x, y, z, w + 0.07, h + 0.07, 0.052, yaw)
    box('white', x + Math.sin(yaw) * 0.04, y, z + Math.cos(yaw) * 0.04, w, h, 0.036, yaw)
    box(
      new T.MeshBasicMaterial({ map: texture(id) }),
      x + Math.sin(yaw) * 0.065,
      y,
      z + Math.cos(yaw) * 0.065,
      w * 0.91,
      h * 0.88,
      0.008,
      yaw,
    )
  }
  function downlights(w, d, h) {
    for (let x = 1.85; x < w; x += 2.15)
      for (let z = 1.4; z < d; z += 2.75) {
        cyl('trim', x, h - 0.01, z, 0.13, 0.025, 0.13)
        cyl('light', x, h - 0.024, z, 0.095, 0.01, 0.095)
      }
  }
  function light(x, y, z, k = 6, range = 6) {
    let l = new T.PointLight(0xffdbad, k * 0.73, range, 1.7)
    l.position.set(x, y, z)
    root.add(l)
  }
  function finish() {
    for (const { shape, mat, matrices } of batches.values()) {
      const inst = new T.InstancedMesh(geo[shape], mat, matrices.length)
      matrices.forEach((matrix, i) => inst.setMatrixAt(i, matrix))
      inst.castShadow = !mat.transparent && !mat.isMeshBasicMaterial
      inst.receiveShadow = !mat.isMeshBasicMaterial
      root.add(inst)
    }
    const amb = new T.HemisphereLight(0xe7f2ff, 0xf8e6d6, 1.66)
    scene.add(amb)
    const sun = new T.DirectionalLight(0xffe5c1, 3.15)
    sun.target.position.set(width / 2, 0, depth / 2)
    sun.position.copy(sun.target.position).add(new T.Vector3(-13 * sx, 6, -5 * sz))
    sun.castShadow = true
    const radius = Math.max(width, depth) * 0.82
    Object.assign(sun.shadow.camera, {
      left: -radius,
      right: radius,
      bottom: -radius,
      top: radius,
      near: 0.1,
      far: 42,
    })
    sun.shadow.mapSize.setScalar(innerWidth < 650 ? 1024 : 2048)
    sun.shadow.bias = -0.00018
    sun.shadow.normalBias = 0.022
    scene.add(sun, sun.target)
    return { width, depth, stops, blocks }
  }
  return {
    root,
    box,
    round,
    mesh,
    cyl,
    orb,
    light,
    downlights,
    finish,
    point,
    shade,
    stop,
    block,
    wall,
    windowWall,
    plant,
    table,
    sofa,
    environment,
    art,
    fixture,
  }
}
