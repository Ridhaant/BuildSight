import { PlaneGeometry, ShaderMaterial, DoubleSide, Vector2 } from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'

// The glass and sheer layer sit on separate tracks. Both stop at the door
// opening, so the camera can walk out to the terrace without intersecting cloth.
export function slidingDoors(scene, studio, h, settings) {
  const { root, point, registerShape, mesh, box, cyl, texture } = studio
  const veil = new PlaneGeometry(1, 1, 168, 24)
  const position = veil.attributes.position
  for (let i = 0; i < position.count; ++i) {
    const u = position.getX(i) + 0.5,
      v = 0.5 - position.getY(i)
    const wave = (u * 16 + 0.18 * Math.sin(15 * u + v * 1.7)) * Math.PI + v * v * 1.24
    const hem = v ** 8 * (0.004 * Math.cos(wave) + 0.002 * Math.sin(u * 37))
    const drape = 0.35 * Math.cos(wave) + 0.06 * Math.cos(2 * wave + 0.5)
    position.setXYZ(i, (u - 0.5) * (0.86 + 0.14 * v) + 0.013 * Math.sin(v * 5), 0.5 - v + hem, drape)
  }
  veil.computeVertexNormals()
  registerShape('voile', veil)
  const fabric = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    uniforms: { linen: { value: texture('linen') }, ...scene.userData.daylight },
    vertexShader: `
      varying vec2 coord;
      varying float facing;
      varying float fullness;
      void main(){
        coord = uv;
        vec4 p = modelViewMatrix * instanceMatrix * vec4(position,1.);
        vec3 N = normalMatrix * mat3(instanceMatrix) * vec3(normal.x,normal.y,normal.z*38.);
        facing = abs(dot(normalize(N), normalize(-p.xyz)));
        fullness = position.z;
        gl_Position = projectionMatrix*p;
      }`,
    fragmentShader: `
      varying vec2 coord;
      varying float facing;
      varying float fullness;
      uniform sampler2D linen;
      uniform vec3 windowLight;
      uniform vec4 cycle;
      void main() {
        float weave = texture2D(linen,coord*vec2(1.9,4.3)).g;
        float hem = 1.-smoothstep(.018,.021,min(coord.x,1.-coord.x));
        hem += 1.-smoothstep(.039,.041,min(coord.y,1.-coord.y));
        float alpha = 1.-exp(-(.24+.27*weave+.46*hem) / max(.22,facing));
        float exposure = (.88+fullness*.48+facing*.31)*(.94+.19*weave);
        vec3 backlight=vec3(1.18,1.12,1.024)*windowLight;
        vec3 inside=cycle.y*cycle.z*vec3(.18,.13,.089)*(.7+.3*coord.y);
        gl_FragColor=vec4((backlight+inside)*exposure, alpha);
        #include <colorspace_fragment>
      }`,
  })
  fabric.forceSinglePass = true
  mesh('voile', fabric, 1.61, (h - 0.1) * 0.5, 4.817, 1.184, h - 0.193, 0.114, Math.PI / 2)
  mesh('voile', fabric, 1.61, (h - 0.1) * 0.5, 8.73, 1.83, h - 0.193, 0.114, Math.PI / 2)
  // Door seals, latch plate, brushed pull and recessed track.
  for (const [z, sign] of [
    [5.4, -1],
    [7.4, 1],
  ]) {
    box('trim', 1.564, h / 2, z + 0.044 * sign, 0.015, h, 0.02)
    box('brass', 1.567, h / 2, z - 0.028 * sign, 0.006, h, 0.008)
    box('trim', 1.562, 1.052, z, 0.026, 0.425, 0.046)
    for (const y of [0.897, 1.207]) cyl('brass', 1.599, y, z, 0.02, 0.085, 0.02, 0, Math.PI / 2)
    cyl('brass', 1.642, 1.052, z, 0.028, 0.365, 0.028)
    cyl('darkwood', 1.642, 1.052, z, 0.029, 0.233, 0.029)
  }
  for (const z of [4.29, 9.71]) box('trim', 1.72, h - 0.16, z, 0.34, 0.024, 0.05)
  if (!settings.reflections) return fabric
  // Reflection travels with the eye and is projected onto the two closed
  // panes. Exclude all layer-one mirrors from the reflection camera.
  const size = settings.ultra ? 640 : 320
  const panel = new Reflector(new PlaneGeometry(6, h), {
    multisample: 0,
    textureWidth: size,
    textureHeight: size,
    shader: {
      name: 'Balcony glazing',
      uniforms: {
        ...Reflector.ReflectorShader.uniforms,
        opening: { value: new Vector2(-1.6, 0.4) },
      },
      vertexShader: `
        uniform mat4 textureMatrix;
        varying vec4 reflected;
        varying vec3 incident;
        varying float along;
        void main(){
          reflected = textureMatrix*vec4(position,1.);
          incident = cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
          along = position.x;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec4 reflected;
        varying vec3 incident;
        varying float along;
        uniform vec2 opening;
        uniform sampler2D tDiffuse;
        void main(){
          if (along>opening.x && along<opening.y)discard;
          vec2 p = reflected.xy/reflected.w;
          vec3 a = texture2D(tDiffuse,p).rgb;
          vec3 b = texture2D(tDiffuse,p+vec2(.0018,0.)).rgb;
          float angle = 1.-abs(normalize(incident).x);
          float amount = .076+.44*pow(angle,5.);
          gl_FragColor=vec4(mix(a,b,.24)*vec3(.92,.986,1.),amount);
          #include <colorspace_fragment>
        }`,
    },
  })
  const [x, z] = point(1.512, 7)
  panel.position.set(x, h / 2, z)
  panel.rotation.y = (Math.PI / 2) * root.scale.x
  if (root.scale.x * root.scale.z > 0) panel.material.uniforms.opening.value.set(-0.4, 1.6)
  panel.material.depthWrite = false
  panel.material.transparent = true
  panel.layers.set(1)
  panel.userData.glazing = true
  panel.renderOrder = 1
  scene.add(panel)
  return fabric
}
