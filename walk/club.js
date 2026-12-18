import {
  Matrix4,
  Mesh,
  MeshPhongMaterial,
  PlaneGeometry,
  ShaderMaterial,
  TubeGeometry,
  CatmullRomCurve3,
  Vector3,
} from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { studio } from './studio.js'

// An illustrative wellness suite. All three rooms share one model so walks
// between them use the same open doorways and obstacle geometry as free movement.
function poolSurface(root, settings) {
  const geometry = new PlaneGeometry(6, 13.5)
  const shader = {
    name: 'PoolWater',
    uniforms: {
      ...Reflector.ReflectorShader.uniforms,
      // Devices without floating-point colour buffers use an analytical
      // surface. They have no reflection camera to populate this uniform.
      textureMatrix: { value: new Matrix4() },
      time: { value: 0 },
    },
    vertexShader: `
      uniform mat4 textureMatrix;
      varying vec4 reflection;
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        reflection=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
      uniform float time;
      uniform sampler2D tDiffuse;
      varying vec4 reflection;
      varying vec3 point;
      void main(){
        vec2 p=point.xz;
        vec3 eye=normalize(cameraPosition-point);
        // Intersecting shallow waves bend both the mirrored room and the
        // view through the water to the blue mosaic lane markers.
        vec2 slope=vec2(sin(9.4*p.y+4.1*p.x+time),cos(13.8*p.x-9.2*p.y+time*.8));
        slope+=.57*vec2(cos(31.*p.x+13.*p.y-2.1*time+slope.x),sin(22.*p.y+17.*p.x+time+slope.y));
        slope+=.31*vec2(sin(41.*p.y+15.*p.x+slope.y),cos(38.*p.x-33.*p.y+slope.x));
        vec3 normal=normalize(vec3(.037*slope.x,1.,.055*slope.y));
        float grazing=1.-clamp(dot(eye,normal),.0,1.);
        vec2 uv=clamp(reflection.xy/max(.00001,reflection.w)+slope*vec2(.008,.018),.002,.998);
        vec3 sky=${settings.reflections ? 'texture2D(tDiffuse,uv).rgb' : 'vec3(.42,.6,.7)*(.8+.27*sin(22.*p.x+2.*slope.x))'};
        vec2 dist=vec2(3.,6.75)-abs(p-vec2(5.2,9.));
        float edge=smoothstep(0.,1.4,min(dist.x,dist.y));
        vec2 refracted=p-.64*eye.xz+.037*slope;
        vec2 tiled=refracted*8.;
        vec2 tile=fract(tiled)-.5;
        vec2 blend=fwidth(tiled);
        vec2 grid=smoothstep(.46-blend*.5,.48+blend*.5,abs(tile));
        float lanes=1.-smoothstep(.025,.11,abs(abs(refracted.x-5.2)-1.5));
        float glow=sin(9.*p.x+14.*p.y+slope.x)+cos(14.*p.x-7.*p.y+1.5*slope.y);
        vec3 base=mix(vec3(.042,.40,.46),vec3(.009,.205,.258),edge);
        base*=1.-.35*lanes+.068*max(grid.x,grid.y)+.11*glow;
        base+=vec3(.027,.102,.103)*smoothstep(1.5,2.,glow);
        vec3 reflected=mix(base,sky,.109+.82*pow(grazing,3.3));
        float glint=pow(max(0.,dot(normal,normalize(eye+normalize(vec3(-1.,.42,-.4))))),250.);
        gl_FragColor=vec4(reflected+vec3(1.,.92,.79)*glint,1.);
        #include <colorspace_fragment>
      }`,
  }
  const size = settings.ultra ? 1024 : 512
  const water = settings.reflections
    ? new Reflector(geometry, {
        shader,
        textureWidth: size,
        textureHeight: size,
        multisample: 0,
        clipBias: 0.001,
      })
    : new Mesh(geometry, new ShaderMaterial(shader))
  water.position.set(5.2, -0.057, 9)
  water.rotation.x = -Math.PI / 2
  water.layers.set(1)
  const render = water.onBeforeRender
  water.onBeforeRender = function (...args) {
    if (!settings.reduced) this.material.uniforms.time.value = performance.now() * 0.00064
    render.apply(this, args)
  }
  root.add(water)
}

export function club(scene, settings, refresh) {
  const width = 19,
    depth = 18,
    h = 4.4
  const {
    root,
    box,
    round,
    cyl,
    orb,
    shade,
    plant,
    windowWall,
    environment,
    wall,
    block,
    stop,
    light,
    downlights,
    fixture,
    finish,
  } = studio(scene, width, depth, { ...settings, u: null }, refresh)
  const steel = new MeshPhongMaterial({ color: 0xadb7bb, specular: 0xfcf8ee, shininess: 76 })
  const frame = new MeshPhongMaterial({ color: 0x34383c, specular: 0x636059, shininess: 24 })
  const half = Math.PI / 2
  environment(['north', 'east', 'south', 'west'], 0.01, 0.95)
  // Slab and coping around a recessed pool. Keep the walkable boundary
  // clear of the water's edge, ladder, columns, loungers and planters.
  const tile = (x, z, w, d) => box('stone', x, -0.123, z, w, 0.246, d)
  tile(6.3, 1.125, 12.6, 2.25)
  tile(6.3, 16.875, 12.6, 2.25)
  tile(1.1, 9, 2.2, 13.5)
  tile(10.4, 9, 4.4, 13.5)
  box('floorboards', 15.8, -0.1, 9, 6.4, 0.2, 18)
  for (let x of [2.04, 8.36]) {
    box('marble', x, 0.003, 9, 0.32, 0.038, 13.51)
    for (let i = 0; i <= 18; i++) box('trim', x, 0.022, 2.25 + 0.75 * i, 0.319, 0.001, 0.006)
  }
  for (let z of [2.09, 15.91]) {
    box('marble', 5.2, 0.003, z, 6.64, 0.038, 0.32)
    for (let i = -4; i <= 4; i++) box('trim', 5.2 + 0.75 * i, 0.022, z, 0.006, 0.001, 0.319)
  }
  block(5.2, 9, 6, 13.5, 0.18)
  poolSurface(root, settings)

  // Tubular stainless-steel ladder with rolled handrails.
  for (let z of [12.47, 13.05]) {
    const path = new CatmullRomCurve3(
      [
        [8.47, 0],
        [8.47, 0.39],
        [8.41, 0.6],
        [8.24, 0.69],
        [8.04, 0.63],
        [7.91, 0.45],
        [7.86, -0.24],
      ].map(([x, y]) => new Vector3(x, y, z)),
    )
    const rail = new Mesh(new TubeGeometry(path, 29, 0.024, 10, false), steel)
    rail.castShadow = rail.receiveShadow = true
    root.add(rail)
    cyl(steel, 8.47, 0.032, z, 0.126, 0.026, 0.126)
  }
  block(8.29, 12.76, 0.45, 0.61)
  windowWall(0, 0, width, true, h)
  windowWall(0, 0, depth, false, h)
  wall(width, 9, 0.16, 18, h, 'white')
  wall(9.5, 18, 19, 0.16, h, 'stone')
  box('white', 9.5, h + 0.08, 9, 19, 0.16, 18)
  // Slim timber fins across the ceiling frame a luminous central recess.
  for (let i = 0; i < 74; i++) {
    const z = 0.13 + i * 0.243
    for (let [x, w] of [
      [1.26, 2.52],
      [10.16, 4.87],
    ])
      box('wood', x, h - 0.115, z, w, 0.218, 0.106)
  }
  for (let x of [2.57, 7.67]) {
    box('darkwood', x, h - 0.147, 9, 0.13, 0.291, 18)
    box('light', x, h - 0.297, 9, 0.071, 0.012, 17.85)
  }
  for (let i = 0; i < 4; i++) {
    let z = 2.25 + 4.5 * i
    box('white', 5.12, h - 0.072, z, 4.96, 0.14, 4.4)
    box('brass', 5.12, h - 0.155, z, 4.94, 0.024, 0.016)
  }
  for (let z of [1.9, 6.35, 10.81, 15.26]) {
    wall(0.21, z, 0.42, 0.47, h, 'marble')
    box('brass', 0.43, h / 2, z, 0.016, h, 0.049)
    box('light', 0.438, 2.15, z, 0.025, 1.72, 0.041)
  }
  for (let x of [0.76, 9.4, 11.8])
    for (let z of [0.73, 17.24]) {
      plant(x, z, 1.79)
      block(x, z, 0.78, 0.78)
    }
  // Glass gym wall and open passage. The treatment suite has an opaque
  // partition with inset pocket doors and a lower timber ceiling.
  windowWall(12.6, 0, 9.6, false, h, 4.8)
  block(12.6, 1.85, 0.1, 3.7)
  block(12.6, 7.75, 0.1, 3.7)
  wall(15.8, 9.6, 6.4, 0.176, h, 'white')
  for (let z of [11.225, 16.375]) wall(12.6, z, 0.18, 3.25, h, 'wood')
  box('wood', 12.6, 3.7, 13.8, 0.18, 1.4, 2.15)
  for (let z of [12.84, 14.76]) box('brass', 12.6, 1.5, z, 0.212, 3, 0.042)
  for (let z of [11.225, 16.375]) {
    for (let i = -16; i <= 16; i++) box('darkwood', 12.481, 2.2, z + i * 0.092, 0.069, 4.4, 0.041)
    box('light', 12.422, 2.22, z, 0.045, 1.53, 0.046)
  }
  downlights(19, 9.45, h)
  for (let z of [2.1, 6.65, 11.1, 15.6]) {
    light(10.9, 3.05, z, 9.1, 5)
    fixture(11.52, z, h - 0.22, 2.74, 0.39)
  }

  function towel(x, y, z, axis = 0) {
    cyl('cloth', x, y, z, 0.149, 0.49, 0.149, axis, 0, half)
    cyl('sage', x, y, z, 0.15, 0.09, 0.15, axis, 0, half)
  }
  function bottle(x, y, z) {
    cyl('glass', x, y + 0.105, z, 0.071, 0.21, 0.071)
    cyl('#b6d1cc', x, y + 0.083, z, 0.065, 0.155, 0.065)
    cyl(steel, x, y + 0.224, z, 0.04, 0.034, 0.04)
  }
  for (let z of [2.52, 5.48, 8.44, 11.4, 15.6]) {
    block(11.06, z, 2.14, 0.843)
    shade(11.06, z, 3.11, 1.58)
    for (let s of [-1, 1]) box('darkwood', 11.04, 0.178, z + s * 0.342, 1.96, 0.296, 0.069)
    round('wood', 11.06, 0.318, z, 2.14, 0.13, 0.84)
    round('cloth', 10.658, 0.452, z, 1.33, 0.151, 0.8)
    round('cloth', 11.674, 0.637, z, 0.81, 0.149, 0.8, 0, 0.513)
    round('sage', 11.858, 0.836, z, 0.219, 0.122, 0.64, 0, 0.515)
    towel(10.243, 0.598, z)
    const t = z + 0.763
    cyl('brass', 10.69, 0.04, t, 0.409, 0.08, 0.409)
    cyl('brass', 10.69, 0.285, t, 0.04, 0.49, 0.04)
    cyl('marble', 10.69, 0.534, t, 0.485, 0.061, 0.485)
    bottle(10.68, 0.565, t)
    block(10.69, t, 0.43, 0.43, 0.142)
  }
  stop('pool', 5.62, 17.17, 4.67, 4.03, -0.18)

  // Cardio machines face the glass. Screens, stainless grips, rollers and
  // running belts are instanced with the rest of the room fittings.
  function treadmill(x) {
    const z = 1.78
    block(x, z, 0.87, 2.16)
    shade(x, z, 1.54, 2.86)
    round(frame, x, 0.13, z, 0.895, 0.2, 2.06)
    box('#1c2228', x, 0.233, z, 0.637, 0.034, 1.98)
    round(frame, x, 0.306, z - 0.868, 0.86, 0.18, 0.41)
    cyl(frame, x, 0.175, z + 0.965, 0.17, 0.842, 0.17, 0, half)
    for (let s of [-1, 1]) {
      box(steel, x + s * 0.377, 0.24, z, 0.031, 0.026, 1.85)
      round(frame, x + s * 0.391, 0.772, z - 0.612, 0.085, 1.26, 0.128, 0, 0, 0.185)
      round(frame, x + s * 0.391, 1.115, z - 0.216, 0.072, 0.079, 0.593, 0, 0, -0.159)
      cyl(steel, x + s * 0.391, 1.102, z - 0.117, 0.073, 0.154, 0.073, 0, 0, half - 0.159)
      cyl('#b6b4a8', x + s * 0.263, 1.071, z - 0.457, 0.096, 0.106, 0.096)
    }
    round(frame, x, 1.106, z - 0.462, 0.816, 0.09, 0.265)
    round(frame, x, 1.349, z - 0.44, 0.509, 0.377, 0.081, 0, 0, -0.24)
    box('#0c1f28', x, 1.349, z - 0.39, 0.465, 0.301, 0.012, 0, 0, -0.24)
    for (let j = -9; j <= 9; j++) {
      let d = 0.051 + 0.048 * Math.sin(j * 0.57)
      box('#65adae', x + 0.021 * j, 1.306 + d / 2, z - 0.37 - 0.119 * d, 0.012, d, 0.005, 0, 0, -0.24)
    }
    box('light', x, 1.437, z - 0.403, 0.302, 0.009, 0.009, 0, 0, -0.24)
    cyl('#ad392c', x, 1.174, z - 0.409, 0.082, 0.047, 0.082)
  }
  for (let x of [13.93, 15.83, 17.73]) treadmill(x)
  plant(18.29, 3.57, 1.6)
  block(18.29, 3.57, 0.742, 0.742)
  box('#393d41', 16.1, 0.009, 7.05, 5.44, 0.013, 4.27)
  for (let j = 0; j < 2; j++) {
    const z = 6.31 + j * 1.68
    block(15.63, z, 1.59, 0.53)
    for (let s of [-1, 1]) {
      round(frame, 15.63 + s * 0.535, 0.067, z, 0.072, 0.08, 0.519)
      box(steel, 15.63 + s * 0.537, 0.244, z, 0.084, 0.369, 0.107)
    }
    box(frame, 15.61, 0.352, z, 1.39, 0.074, 0.089)
    round('trim', 15.157, 0.462, z, 0.477, 0.137, 0.411)
    round('trim', 15.948, 0.624, z, 1.047, 0.131, 0.411, 0, 0.306)
  }
  for (let z of [4.88, 8.82]) {
    block(18.4, z, 0.79, 0.15)
    box(frame, 18.4, 0.035, z, 0.78, 0.07, 0.11)
    round(frame, 18.445, 0.655, z, 0.1, 1.35, 0.12, 0, 0.182)
  }
  block(18.4, 6.85, 0.79, 3.95)
  for (let j = 0; j < 3; j++) {
    const x = 18.248 + j * 0.115,
      y = 0.456 + j * 0.408
    for (let s of [-1, 1]) box(frame, x + s * 0.13, y - 0.041, 6.85, 0.118, 0.086, 4.05)
    for (let i = -5; i <= 5; i++) {
      const z = 6.85 + i * 0.351,
        r = 0.165 + 0.055 * j + 0.006 * i
      cyl(steel, x, y + r / 2, z, 0.041, 0.42, 0.041, 0, half)
      for (let s of [-1, 1]) {
        cyl(frame, x + s * 0.137, y + r / 2, z, r, 0.161, r, 0, half)
        cyl(steel, x + s * 0.221, y + r / 2, z, r * 0.39, 0.011, r * 0.39, 0, half)
      }
    }
  }
  for (let i = 0; i < 54; i++) box('wood', 13.04 + i * 0.107, 2.24, 9.473, 0.063, 4.31, 0.093)
  for (let x of [14.5, 17.25]) light(x, 3.51, 6.52, 13, 6)
  stop('gym', 13.41, 5.7, 16.55, 1.46, -0.174)

  // Soft backlighting and treatment couches, with folded linen, bolsters,
  // candle trays, stone bowls and fluted oak panelling.
  box('wood', 15.8, 3.348, 13.8, 6.4, 0.23, 8.4)
  box('darkwood', 15.8, 3.193, 13.8, 5.76, 0.13, 7.76)
  for (let x of [12.945, 18.65]) box('light', x, 3.112, 13.8, 0.035, 0.032, 7.75)
  for (let z of [9.977, 17.623]) box('light', 15.8, 3.112, z, 5.73, 0.032, 0.035)
  for (let j = 0; j < 75; j++) box('wood', 18.868, 1.625, 9.775 + j * 0.109, 0.11, 3.25, 0.065)
  for (let [finish, x, r] of [
    ['light', 18.761, 1.86],
    ['brass', 18.73, 1.792],
    ['marble', 18.681, 1.731],
  ]) {
    cyl(finish, x, 1.815, 13.8, r, 0.081, r, 0, half)
  }
  for (let z of [11.65, 15.95]) {
    block(16.088, z, 2.165, 0.946)
    shade(16.088, z, 3.525, 1.893)
    box('darkwood', 16.085, 0.329, z, 1.769, 0.586, 0.684)
    box('brass', 16.085, 0.055, z, 1.805, 0.047, 0.717)
    round('cloth', 16.088, 0.699, z, 2.149, 0.244, 0.939)
    round('sage', 16.531, 0.821, z, 0.612, 0.025, 0.968)
    round('cloth', 16.85, 0.899, z, 0.464, 0.161, 0.63)
    towel(15.399, 0.898, z)
    for (let i = 0; i < 3; i++) {
      orb('trim', 16.32 + 0.077 * i, 0.872, z - 0.22 + 0.14 * i, 0.11, 0.071, 0.137)
      fixture(17.96 + 0.188 * i, z - 0.11 + i * 0.19, 3.14, 2.28 + 0.23 * i, 0.26 - 0.033 * i)
    }
    light(17.642, 2.443, z, 7.44, 4.4)
    plant(13.7, z, 1.57)
    block(13.7, z, 0.733, 0.733)
  }
  for (let z of [10.414, 17.186]) {
    plant(18.144, z, 1.518)
    block(18.144, z, 0.686, 0.686)
  }
  block(18.22, 13.8, 0.722, 5.49)
  box('darkwood', 18.221, 0.344, 13.8, 0.645, 0.57, 5.49)
  box('marble', 18.221, 0.644, 13.8, 0.723, 0.087, 5.46)
  box('light', 17.896, 0.553, 13.8, 0.008, 0.026, 5.325)
  for (let z of [11.6, 16]) {
    for (let j = -1; j <= 1; j++) {
      const y = 0.798 + j * 0.021
      cyl('cloth', 18.05, y, z + j * 0.175, 0.121, 0.217 + 0.042 * j, 0.121)
      orb('opal', 18.05, y + 0.156 + j * 0.021, z + j * 0.175, 0.029, 0.071, 0.032)
    }
  }
  cyl('brass', 18.245, 0.724, 13.8, 0.515, 0.072, 0.515)
  cyl('stone', 18.245, 0.821, 13.8, 0.474, 0.18, 0.474)
  cyl('#8fb2a9', 18.245, 0.913, 13.8, 0.432, 0.008, 0.432)
  light(17.601, 1.702, 13.8, 4.95, 3.7)
  light(14.315, 2.803, 13.8, 6.41, 5.79)
  stop('spa', 13.03, 12.77, 17.387, 15.48, -0.154)
  return finish()
}
