import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { roomReflections, probeFunctions, probeLighting } from './reflections.js'
import { daylightField } from './light-field.js'
import { daylightStudy, eveningSky } from './sunlight.js'
import { finishStudy } from './finishes.js'

// Bake a soft local occlusion volume once for this furnished plan. One trilinear
// sample provides contact shadows even for walls and furniture away from the sun.
function contactVolume(width, depth, batches, lamps, residence, sunlight) {
  const density = Math.min(12, 176 / (Math.max(width, depth) + 1))
  const nx = Math.ceil((width + 1) * density)
  const nz = Math.ceil((depth + 1) * density)
  const ny = Math.ceil(5.7 * density)
  const plane = nx * ny
  const data = new Uint8Array(plane * nz)
  const scratch = new Uint8Array(data.length)
  const scale = new T.Vector3(density / nx, density / ny, density / nz)
  const bounds = new T.Box3()
  const cube = new T.Box3(new T.Vector3(-0.5, -0.5, -0.5), new T.Vector3(0.5, 0.5, 0.5))
  const cell = (x) => Math.round((x + 0.5) * density)
  for (const { shape, mat, matrices } of batches.values()) {
    if (shape === 'leaf' || mat.transparent || mat.isMeshBasicMaterial) continue
    // Duvets drape over the bed. Only a fraction of the bounding box is
    // actually occupied, as with a vase, pleated curtain or tapered cushion.
    const weight = mat.userData?.customFabric
      ? shape.startsWith('quilt')
        ? 48
        : 94
      : shape === 'cushion' || shape === 'pot' || shape === 'drape' || shape === 'orb'
        ? 128
        : shape === 'proxy'
          ? 182
          : 255
    for (const matrix of matrices) {
      bounds.copy(cube).applyMatrix4(matrix)
      const { min, max } = bounds
      if ((max.x - min.x) * (max.z - min.z) * (max.y - min.y) < 0.0012) continue
      const x0 = Math.max(0, cell(min.x)),
        x1 = Math.min(nx, cell(max.x))
      const y0 = Math.max(0, cell(min.y)),
        y1 = Math.min(ny, cell(max.y))
      const z0 = Math.max(0, cell(min.z)),
        z1 = Math.min(nz, cell(max.z))
      if (x0 >= x1) continue
      for (let z = z0; z < z1; z++)
        for (let y = y0; y < y1; y++) {
          const base = y * nx + z * plane
          data.fill(weight, base + x0, base + x1)
        }
    }
  }
  // Separable binomial blur, with a padded half-metre margin.
  function blur(src, dst, stride) {
    const limit = src.length - 2 * stride
    for (let i = stride * 2; i < limit; i++) {
      dst[i] =
        (src[i - 2 * stride] +
          4 * src[i - stride] +
          6 * src[i] +
          4 * src[i + stride] +
          src[i + 2 * stride] +
          8) >>
        4
    }
  }
  blur(data, scratch, 1)
  blur(scratch, data, nx)
  blur(data, scratch, plane)
  // The bedroom and washroom lights never move. Store their incident
  // direction and falloff alongside the occlusion sample. This replaces
  // up to seven per-pixel Phong lights in the larger homes.
  let packed = scratch
  if (lamps.length) {
    packed = new Uint8ClampedArray(data.length * 4)
    packed.fill(128)
    for (let i = 0; i < data.length; i++) packed[i * 4] = scratch[i]
    for (const { x, y, z, k, range } of lamps) {
      const span = Math.min(3.8, range)
      const x0 = Math.max(0, cell(x - span)),
        x1 = Math.min(nx, cell(x + span))
      const z0 = Math.max(0, cell(z - span)),
        z1 = Math.min(nz, cell(z + span))
      const scale = (64 * 0.6 * k) / Math.PI
      for (let row = z0; row < z1; row++) {
        const dz = z + 0.5 - (row + 0.5) / density
        for (let j = 0; j < ny; j++) {
          const dy = y + 0.5 - (j + 0.5) / density
          const yz = dy * dy + dz * dz + 0.11
          if (yz >= span * span) continue
          let offset = (row * plane + j * nx + x0) * 4
          for (let i = x0; i < x1; i++, offset += 4) {
            const dx = x + 0.5 - (i + 0.5) / density
            const dd = dx * dx + yz
            if (dd >= span * span) continue
            const f = 1 - (dd * dd) / span ** 4
            const beam = (scale * f * f) / (dd * Math.sqrt(dd))
            packed[offset + 1] += dx * beam
            packed[offset + 2] += dy * beam
            packed[offset + 3] += dz * beam
          }
        }
      }
    }
  }
  const texture = new T.Data3DTexture(new Uint8Array(packed.buffer), nx, ny, nz)
  texture.format = lamps.length ? T.RGBAFormat : T.RedFormat
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.unpackAlignment = 1
  texture.needsUpdate = true
  return {
    texture,
    scale,
    light: residence && daylightField(nx, ny, nz, density, scratch, batches, sunlight),
  }
}

// These additions run alongside Three's own Phong and shadow code, preserving
// instancing and its normal transforms for mirrored apartments.
function finishSurface(mat, volume, mirror, residence, imported = false) {
  const { fabric, panel, pitch, micro } = mat.userData
  const sheen = mat.userData.sheen ?? (residence && mat.shininess > 35 ? 0.2 : 0)
  const reflective = volume.probes && sheen > 0.065 && !panel
  mat.onBeforeCompile = (shader) => {
    if (reflective) {
      Object.assign(shader.uniforms, volume.probes.uniforms)
      shader.uniforms.metal = { value: mat.userData.metal || 0 }
    }
    shader.uniforms.contactMap = { value: volume.texture }
    shader.uniforms.volumeScale = { value: volume.scale }
    shader.uniforms.mirror = { value: mirror }
    shader.uniforms.planOrigin = { value: volume.origin }
    if (volume.light) {
      Object.assign(shader.uniforms, volume.study.uniforms)
      shader.uniforms.apertureMap = { value: volume.light.texture }
      shader.uniforms.solarMap = { value: volume.light.solar }
      shader.uniforms.apertureScale = { value: volume.light.scale }
    }
    if (micro) shader.uniforms.microMap = { value: micro }
    shader.uniforms.surface = {
      value: mat.userData.finishSurface || new T.Vector4(fabric || 0, panel || 0, pitch || 1, sheen || 0),
    }
    const varyings = `
      varying vec3 localPoint;
      varying vec3 objectScale;
      varying vec3 surfacePoint;
      uniform vec4 surface;
      uniform vec3 planOrigin;
      uniform vec3 mirror;
    `
    shader.vertexShader =
      varyings +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vec4 localVertex=vec4(position,1.);
      #ifdef USE_INSTANCING
        localVertex = instanceMatrix*localVertex;
        objectScale=vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      #else
        objectScale=vec3(1.);
      #endif
      localPoint = (modelMatrix*localVertex).xyz*mirror+planOrigin;
      surfacePoint = position;
    `,
      )
    shader.fragmentShader =
      varyings +
      `
      uniform highp sampler3D contactMap;
      uniform vec3 volumeScale;
      ${reflective ? probeFunctions : ''}
      ${residence ? 'uniform highp sampler3D apertureMap, solarMap; uniform vec3 apertureScale, roomScale, windowLight; uniform vec4 cycle;' : ''}
      ${micro ? 'uniform sampler2D microMap;' : ''}
    ` +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          imported
            ? mat.userData.slate
              ? `#include <map_fragment>
              float value=dot(diffuseColor.rgb,vec3(.3,.58,.12));
              diffuseColor.rgb=mix(vec3(.103,.139,.175),vec3(.93,.87,.74),smoothstep(.015,.46,value));
              diffuseColor.rgb+=value*.084;`
              : '#include <map_fragment>'
            : `
      #ifdef USE_MAP
        // Keep grain and weave at a stable scale on both a bedside table and a floor.
        vec3 ax = abs(normalize(vNormal) * mat3(viewMatrix));
        vec2 uvM = ax.y > max(ax.z,ax.x) ? localPoint.xz :
          (ax.z > ax.x ? localPoint.xy : localPoint.zy);
        vec3 base = texture2D(map,uvM / surface.z).rgb;
        // Explicit stone at -.125 includes bedrooms. Timber at -.25
        // uses the board seams in its texture instead of a grout grid.
        bool slabFloor=surface.x==-.125 || (surface.x==.0 && objectScale.x>10.);
        if(slabFloor && abs(localPoint.y)<.016 && ax.y>.9) {
          // Thin grout stays visible at oblique angles without a mesh
          // narrower than a screen pixel flickering against the marble.
          vec2 slab=uvM-vec2(.5,0.);
          vec2 seam=abs(fract(slab/1.18+.5)-.5)*1.18;
          vec2 pixel=max(fwidth(slab),vec2(.0001));
          vec2 line=1.-smoothstep(vec2(.0006),.0020+.53*pixel,seam);
          line*=min(vec2(1.),.003/pixel);
          base*=1.-.38*max(line.x,line.y);
        }
        // Fine-grained limewash modulates the wall colour just slightly.
        if(surface.x> -1.5)diffuseColor.rgb *= surface.x<-.5 ? clamp(.87+base*.43,.87,1.14) : base;
        if(surface.x > .5) {
          if(objectScale.y < .028 && min(objectScale.x,objectScale.z)>1.) {
            // Woven edge and double border on low-pile rugs.
            vec2 edge = (.5-abs(surfacePoint.xz))*objectScale.xz;
            float m = min(edge.x,edge.y);
            float band = smoothstep(.03,.035,m)*(1.-smoothstep(.073,.079,m));
            band+=smoothstep(.09,.094,m)*(1.-smoothstep(.10,.105,m));
            diffuseColor.rgb*=mix(vec3(.82,.79,.72),vec3(.31,.29,.24),band);
          }
        }
      #endif
    `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
          #include <normal_fragment_maps>
          ${
            micro
              ? `
          vec2 grain=texture2D(microMap,uvM/surface.z).rg*2.-1.;
          vec3 tangents=ax.y>max(ax.z,ax.x)?vec3(grain.x,0.,grain.y):
            (ax.z>ax.x?vec3(grain,0.):vec3(0.,grain.y,grain.x));
          float bump=surface.x>.5?.36:1.25;
          normal=normalize(normal+bump*mat3(viewMatrix)*(mirror*tangents));
          `
              : ''
          }
          ${
            residence && !imported && !fabric
              ? `
          // Millimetre eased edges on axial cabinet panels. Catch highlights
          // at the join of two doors instead of a mathematically sharp edge.
          vec3 planar=step(vec3(.499995),abs(surfacePoint));
          vec3 axisN=normal*mat3(viewMatrix)*mirror;
          if(dot(planar*sign(surfacePoint),axisN)>.96) {
            vec3 edges=(.5-abs(surfacePoint))*objectScale;
            vec3 bevel=(1.-planar)*sign(surfacePoint)*(1.-smoothstep(vec3(0.),vec3(.006),edges));
            normal=normalize(normal+mat3(viewMatrix)*(bevel*mirror)*.9);
          }
          `
              : ''
          }
        `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      vec3 localNormal = normalize(normal * mat3(viewMatrix)) * mirror;
      vec3 probe = localPoint + localNormal * .108;
      vec4 roomLight=texture(contactMap,(probe+.5)*volumeScale);
      float blocked=roomLight.r;
      float contact=1.-.69*smoothstep(.135,.625,blocked);
      if(surface.x>.5)contact=mix(contact,1.,.34);
      outgoingLight *= contact;
      // Soft, grazing highlights from the tall windows. The two vertical
      // bands use the reflected view vector and move as the camera turns.
      vec3 eye=normalize(vViewPosition);
      vec3 refl = reflect(-eye,normal) * mat3(viewMatrix) * mirror;
      float grazing = 1.-clamp(dot(eye,normal),0.,1.);
      float strip = smoothstep(.22,.85,max(-refl.x,-refl.z))*(1.-smoothstep(.02,.57,abs(refl.y-.15)));
      vec3 shaft=${residence ? 'windowLight' : 'vec3(1.)'};
      outgoingLight += shaft * vec3(1.,.9,.78) * surface.w * (strip+.09) * (.15+grazing*grazing) * contact;
      if(surface.x>.5)outgoingLight+=shaft*diffuseColor.rgb*.24*grazing*grazing*contact;
      if(surface.y>.5)diffuseColor.a+=grazing*grazing*.27;
      ${
        residence
          ? `
      // Read local direct and bounced light. The aperture channels come
      // from separate sweeps through the furnished scene on each axis.
      vec3 cell=(localPoint+localNormal*.235+.5)*apertureScale;
      vec4 field=texture(apertureMap,cell);
      float scattered=texture(solarMap,cell).r;
      vec3 daylight=vec3(.813,.941,1.085)*windowLight;
      float clearSky=field.r+field.g;
      vec2 toward=vec2(-localNormal.x,-localNormal.z)+localNormal.yy*.23;
      float energy=dot(field.rg,clamp(.39+.61*toward,0.,1.));
      float broad=1.-.51*smoothstep(.09,.62,field.b);
      float low=smoothstep(.0,.62,localPoint.y);
      float roomAO=mix(.78,1.,low)*broad;
      if(localNormal.y>.78) roomAO=broad;
      vec3 ambient=vec3(.051,.047,.042)*windowLight+daylight*(energy*1.68+clearSky*.32);
      ambient+=(field.a*cycle.z+scattered*cycle.w)*vec3(2.27,1.59,1.02);
      vec3 incident=(roomLight.gba*255.-128.)/64.;
      ambient+=cycle.z*vec3(1.,.835,.655)*max(0.,dot(localNormal,incident));
      // Lower sun reveals the soft pools below the recessed fittings.
      // Reuse the ceiling grid, shading only faces toward a light source.
      if(cycle.y*cycle.z>.001){
        vec2 delta=mod(localPoint.xz-vec2(1.85,1.4)+vec2(1.075,1.375),vec2(2.15,2.75))-vec2(1.075,1.375);
        float height=max(.04,3.1-localPoint.y);
        float facing=max(.0,dot(localNormal,normalize(vec3(-delta.x,height,-delta.y))));
        float cone=1./(1.+dot(delta,delta)/(.14+.17*height*height));
        float pool=cone*cone*facing;
        ambient+=cycle.y*cycle.z*vec3(1.,.687,.412)*(.094+pool*.171);
      }
      outgoingLight=(outgoingLight+diffuseColor.rgb*ambient*contact)*roomAO;
      // Project the reflected ray onto the glazing planes. Soft pane edges,
      // narrow dividers and Fresnel give polished stone a moving sheen.
      if (surface.w>.065){
        bool byDeck=localPoint.z>4.;
        float run=(byDeck?localPoint.x-1.5:localPoint.z)/max(.001,byDeck?-refl.x:-refl.z);
        vec3 at=localPoint+refl*run;
        float span=byDeck?at.z:at.x;
        float start=localPoint.x<6.?0.:6.+4.5*floor((localPoint.x-6.)/4.5);
        float end=start+(start<.5?6.:4.5);
        float pane=byDeck?smoothstep(4.02,4.62,span)*(1.-smoothstep(9.3,9.92,span)):
          smoothstep(start,start+.36,span)*(1.-smoothstep(end-.36,end,span))*smoothstep(.4,.75,at.y);
        float edge=abs(fract((span-(byDeck?4.:0.))/1.5)-.5);
        float view=pane*(1.-smoothstep(2.47,3.1,at.y))*smoothstep(.0,.39,at.y)*step(.0,run)*(1.-smoothstep(8.,14.,run));
        view*=mix(1.,.58,smoothstep(.40,.5,edge));
        // Reflect the window as a broad daylight source. Grazing incidence
        // picks up more sky and lowers the visible diffuse contribution.
        float f2=grazing*grazing;
        float fresnel=.036+.82*f2*f2*grazing;
        float gloss=min(1.,surface.w*2.65);
        vec3 skyRadiance=mix(vec3(.48,.54,.63),vec3(1.71,2.08,2.44),smoothstep(.4,2.75,at.y));
        outgoingLight=mix(outgoingLight,skyRadiance*windowLight*contact,fresnel*gloss*view);
        if(surface.y>.5){
          // Dielectric panels pick up the warm ceiling and the darker
          // floor on opposite sides of the reflected horizon.
          vec3 reflected=mix(vec3(.12,.093,.064),vec3(.56,.475,.385),smoothstep(-.22,.5,refl.y));
          float glint=pow(max(.0,dot(refl,normalize(vec3(-.74,.29,-.53)))),90.);
          outgoingLight=reflected*(windowLight+cycle.z*cycle.y*vec3(.31,.225,.126))+vec3(4.2,3.25,2.15)*glint*cycle.w;
          diffuseColor.a=.048+.82*fresnel;
        }
        // Small warm highlights from the grid of recessed luminaires.
        if (refl.y>.16) {
          vec2 ceiling=localPoint.xz+refl.xz*((3.10-localPoint.y)/refl.y);
          vec2 delta=mod(ceiling-vec2(1.85,1.4)+vec2(1.075,1.375),vec2(2.15,2.75))-vec2(1.075,1.375);
          float spread=1./(1.+dot(delta,delta)*29.);
          outgoingLight+=cycle.z*vec3(1.44,1.11,.74)*surface.w*spread*spread*contact*refl.y;
        }
      }
      ${reflective ? probeLighting : ''}
      // Keep linear radiance intact until the display or export transform.
      `
          : ''
      }
      #include <opaque_fragment>
    `,
        )
  }
  mat.customProgramCacheKey = () =>
    (residence ? 'world-interior' : 'base-interior') +
    (imported ? '-uv' : '') +
    (mat.userData.slate ? '-slate' : '') +
    (reflective ? '-reflection' : '') +
    (micro ? '-grain' : '') +
    (fabric ? '-soft' : '')
}

// World units are metres. All meshes and walk stops use the same plan coordinates.
export function studio(scene, width, depth, settings, refresh) {
  const root = new T.Group()
  scene.add(root)
  const { u, media } = settings
  const residence = u && settings.estate
  const lightStudy = residence && daylightStudy(scene)
  if (lightStudy) scene.userData.daylight = lightStudy.uniforms
  const style = residence && u.style
  const study = settings.study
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
    round: new RoundedBoxGeometry(1, 1, 1, residence ? 2 : 3, 0.18),
    cushion: new T.BoxGeometry(1, 1, 1, 20, 20, 2),
    orb: new T.SphereGeometry(0.5, 32, 18),
    cyl: new T.CylinderGeometry(0.5, 0.5, 1, residence ? 24 : 32),
    pot: new T.CylinderGeometry(0.5, 0.36, 1, 32),
    leaf: new T.SphereGeometry(0.5, 8, 7),
  }
  if (residence) {
    // A full drop of gathered fabric. Pleats open towards the sill, where
    // their uneven hem just touches the floor. Share it across all windows.
    const drape = (geo.drape = new T.BoxGeometry(1, 1, 1, 1, 6, 66))
    const points = drape.attributes.position
    for (let i = 0; i < points.count; i++) {
      const [x, y, z] = [points.getX(i), points.getY(i), points.getZ(i)]
      const t = 0.5 - y
      const a = 11 * Math.PI * z + 0.24 * Math.sin(21 * z + t * 2)
      const fold = 0.33 * Math.cos(a) + 0.075 * Math.cos(2 * a + 0.7)
      points.setXYZ(
        i,
        x * 0.08 + fold * (0.85 + t * 0.26),
        y + 0.004 * t * t * Math.sin(a),
        z * (0.86 + t * 0.14),
      )
    }
    drape.computeVertexNormals()
  }
  // Taper the filling toward the stitched perimeter. Shallow folds come from
  // the corners, leaving a soft centre on the two broad faces.
  const pillows = geo.cushion.attributes.position
  for (let i = 0; i < pillows.count; i++) {
    const x = pillows.getX(i),
      y = pillows.getY(i),
      z = pillows.getZ(i)
    const a = 1 - 4 * x * x,
      b = 1 - 4 * y * y
    const folds = 0.07 * (1 - a * b) * (Math.sin(36 * x + 8 * y) * a + Math.sin(30 * y + 5 * x) * b)
    const thickness = 0.11 + 0.89 * Math.pow(a * b, 0.49)
    pillows.setXYZ(i, x * (1 - 0.095 * b), y * (1 - 0.103 * a), z * thickness * (1 + folds))
  }
  geo.cushion.computeVertexNormals()
  const leaves = geo.leaf.attributes.position
  for (let i = 0; i < leaves.count; i++) {
    const x = leaves.getX(i),
      y = leaves.getY(i),
      z = leaves.getZ(i)
    leaves.setXYZ(i, x * (0.98 - 0.45 * y), y, z + 1.3 * Math.abs(x) + 2.7 * y * y - 0.4)
  }
  geo.leaf.computeVertexNormals()
  function texture(key, file = media[key]?.file) {
    if (!maps.has(key)) {
      const detail = key === 'weave' || key === 'grain'
      const size = settings.ultra ? 4096 : 1536
      const marble = residence && (key === 'stone' || key === 'marble')
      if (marble) file = 'media/light/' + (key === 'stone' ? 'calacatta' : 'noir') + '-' + size + '.webp'
      if (detail || (residence && key === 'linen')) file = 'media/light/' + key + '.webp'
      // Let still exports wait for the textures in this apartment.
      const pending = (scene.userData.mapsPending ||= [])
      let settled
      pending.push(
        new Promise((resolve) => {
          settled = resolve
        }),
      )
      const done = () => {
        settled()
        refresh()
      }
      const m = new T.TextureLoader().load(file, done, undefined, done)
      m.colorSpace = detail ? T.NoColorSpace : T.SRGBColorSpace
      m.anisotropy = detail ? 2 : settings.ultra ? 8 : 4
      if (['oak', 'linen', 'marble', 'stone'].includes(key)) m.wrapS = m.wrapT = T.MirroredRepeatWrapping
      if (['plaster', 'veneer', 'planks'].includes(key)) m.wrapS = m.wrapT = T.RepeatWrapping
      if (detail || marble || (residence && key === 'linen')) m.wrapS = m.wrapT = T.RepeatWrapping
      maps.set(key, m)
    }
    return maps.get(key)
  }
  const oak = media.veneer ? 'veneer' : 'oak'
  const palette = {
    wood: [media.veneer ? '#e2c5b1' : '#f6eee4', oak, 1.84, 0.115],
    darkwood: ['#896248', oak, 1.84, 0.09],
    floorboards: ['#f5ece5', media.planks ? 'planks' : 'oak', 2.75, 0.15],
    stone: ['#f7f6f5', 'stone', 2.35, 0.16],
    marble: ['#f9f3ee', 'marble', 1.45, 0.25],
    cloth: ['#fffaf5', 'linen', 0.68],
    sage: ['#91a992', 'linen', 0.68],
    rust: ['#cd7148', 'linen', 0.68],
    brass: ['#b38b57', null, 1, 0.68],
    white: ['#f1eeeb', media.plaster ? 'plaster' : null, 2.3],
    trim: ['#2e2928', null, 1, 0.12],
    glass: ['#95bdca', null, 1, 0.68],
  }
  if (residence) {
    // Separate sample finish schedules. All three reuse the same PBR source
    // textures at the same physical grain scale, even on mirrored layouts.
    const sets = {
      one: ['#c5a28d', '#724b3c', '#fbf6ed', '#607676', '#c18b4e', '#c9a35e', '#fff8ed', '#efe8e0'],
      view: ['#fff1de', '#9e846f', '#f7fcff', '#668ca6', '#465474', '#bca47d', '#f1f6fa', '#e2eef7'],
      crest: ['#d0bfa7', '#584841', '#fff6e4', '#548972', '#c97054', '#bf8354', '#f6efe0', '#f3e9da'],
      sand: ['#fae6cd', '#805846', '#fff6e6', '#968775', '#c5714b', '#c69f6c', '#fff8ed', '#f7ede0'],
      jade: ['#ba9b86', '#694c3c', '#fff5e9', '#528674', '#cd9c5d', '#bc9563', '#f4f6ef', '#f4f4ee'],
      umber: ['#a08377', '#513a31', '#f2e4d9', '#b59879', '#b25d3d', '#c38f67', '#f8efe6', '#e6dcd3'],
    }
    const finishes = study?.palette || sets[style] || sets[residence.tower] || sets.one
    ;['wood', 'darkwood', 'cloth', 'sage', 'rust', 'brass', 'white', 'stone'].forEach((id, i) => {
      palette[id][0] = finishes[i]
    })
    palette.stone[3] = 0.26
    palette.marble[3] = 0.4
    palette.marble[2] = 2.05
    palette.stone[2] = 2.92
    palette.velvet = [
      study?.velvet || { sand: '#fff7e8', jade: '#316456', umber: '#bd7855' }[style] || '#f4ede1',
      'linen',
      0.48,
    ]
  }
  palette.veneer = palette.wood
  function material(id) {
    if (id.isMaterial) return id
    if (!materials.has(id)) {
      if (id === 'opal') {
        const opal = new T.ShaderMaterial({
          vertexShader: `
            varying vec3 n;
            varying vec3 eye;
            varying vec3 unit;
            void main(){
              vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
              unit=position;
              n=normalMatrix*mat3(instanceMatrix)*normal;
              eye=-p.xyz;
              gl_Position=projectionMatrix*p;
            }`,
          fragmentShader: `
            uniform float lampRadiance;
            varying vec3 n;
            varying vec3 eye;
            varying vec3 unit;
            void main(){
              float v=max(0.,dot(normalize(n),normalize(eye)));
              vec3 diffuse=mix(vec3(.18,.105,.055),vec3(1.76,1.24,.86),pow(v,1.6));
              float diffuser=.56+.44*(1.-4.*unit.y*unit.y);
              float ribs=sin(atan(unit.x,unit.z)*58.);
              gl_FragColor=vec4(diffuse*(.84+.16*ribs)*lampRadiance*mix(1.,diffuser,step(1.01,lampRadiance)),1.);
              #include <colorspace_fragment>
            }`,
          uniforms: { lampRadiance: { value: residence ? 2.78 : 1 } },
        })
        opal.name = 'opal'
        materials.set(id, opal)
        return opal
      }
      const [color, key, pitch, sheen] = palette[id] || [id]
      const m =
        id === 'light'
          ? new T.MeshBasicMaterial({ color: 0xffefc7 })
          : id === 'glass'
            ? new T.MeshPhongMaterial({
                color,
                transparent: true,
                opacity: 0.09,
                depthWrite: false,
                shininess: 95,
              })
            : new T.MeshPhongMaterial({
                color,
                map: key ? texture(key) : null,
                shininess: id === 'brass' ? 85 : key === 'marble' ? 68 : key === 'stone' ? 38 : 12,
                specular: id === 'brass' ? 0xb9965e : key === 'linen' ? 0x080706 : 0x251f1a,
              })
      if (id === 'light' && residence) m.color.setRGB(6.1, 4.73, 2.99)
      m.userData = {
        fabric: key === 'linen' ? 1 : key === 'plaster' ? -1 : 0,
        metal: id === 'brass' ? 0.82 : 0,
        panel: id === 'glass' ? 1 : 0,
        pitch,
        sheen,
      }
      m.name = id
      if (residence && (key === 'linen' || key === 'veneer'))
        m.userData.micro = texture(key === 'linen' ? 'weave' : 'grain')
      materials.set(id, m)
    }
    return materials.get(id)
  }
  const selectFinish = residence && finishStudy(scene, width, texture, media)
  function mesh(shape, id, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) {
    if (w <= 0 || h <= 0 || d <= 0) return
    const base = material(id)
    const mat = selectFinish ? selectFinish(base, shape, x, y, z, w, h, d) : base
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
  function registerShape(name, geometry) {
    geo[name] = geometry
  }
  const proxy = { isMaterial: true, uuid: 'occlusion-only' }
  function occlude(x, y, z, w, h, d, ry = 0) {
    mesh('proxy', proxy, x, y, z, w, h, d, ry)
  }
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
  // Composite contact shading in linear light. The original tinted canvas
  // would otherwise lighten dark textiles beneath the furniture.
  const ao = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(sm),
    color: residence ? 0x000000 : 0xffffff,
    opacity: residence ? 0.72 : 1,
    transparent: true,
    depthWrite: false,
  })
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
    // Glazing stops at the central sliding doors. Keep the opening clear for
    // the camera on the way out to the terrace or garden.
    const panes =
      breakAt < 0
        ? [[0, len]]
        : [
            [0, breakAt - 1.1],
            [breakAt + 1.1, len],
          ]
    for (const [start, end] of panes) {
      const center = (start + end) / 2
      box(
        'glass',
        x + (alongX ? center : 0),
        h * 0.5,
        z + (alongX ? 0 : center),
        alongX ? end - start : 0.01,
        h - 0.12,
        alongX ? 0.01 : end - start,
      )
    }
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
    if (residence) {
      outlook()
      return
    }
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
         // Fade the horizon images to sky and shadow near the poles.
         gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.24,.37,.55),smoothstep(.91,1.44,y));
         gl_FragColor.rgb=mix(vec3(.035,.04,.03),gl_FragColor.rgb,smoothstep(-.27,.08,y));
         #include <colorspace_fragment>
       }`,
      }),
    )
    sky.position.set(width / 2, 1.6, depth / 2)
    sky.renderOrder = 1
    root.add(sky)
  }
  function outlook() {
    // Illustrative only. The full-sized photographs are also in the estate
    // gallery, which links their authors and CC BY-SA licences. They represent
    // distant scenery, never an assertion about a surveyed sightline.
    const { tower, level, count } = residence
    const altitude = Math.min(1, Math.max(0, (level - 1) / Math.max(1, count - 1)))
    const coast = u.sides[0] === 'west'
    const shift = { one: -0.035, view: 0.032, crest: -0.065 }[tower] || 0
    const sky = new T.Mesh(
      new T.SphereGeometry(94, 42, 26),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms: {
          cycle: lightStudy.uniforms.cycle,
          cityLight: lightStudy.uniforms.cityLight,
          shore: { value: texture('shore', 'estate/images/sea-wide.webp') },
          urban: { value: texture('cityWide', 'estate/images/mumbai-wide.webp') },
          altitude: { value: altitude },
          shift: { value: shift },
          coast: { value: coast },
          midpoint: { value: new T.Vector3(width * 0.5, 1.6, depth * 0.5) },
        },
        vertexShader: `
          varying vec3 dir, eye;
          uniform vec3 midpoint;
          void main(){
            eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz+midpoint;
            dir=position;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,
        fragmentShader: `
          varying vec3 dir, eye;
          uniform sampler2D shore, urban;
          uniform float altitude,shift;
          uniform bool coast;
          ${eveningSky}
          // Compress only at the edge of a photograph. Looking up or down
          // still changes the view after the edge would otherwise clamp.
          float bounds(float y){
            if(y<.23)return .23/(1.+(.23-y)*4.35);
            if(y>.77)return 1.-.23/(1.+(y-.77)*4.35);
            return y;
          }
          void main(){
            vec3 unit=normalize(dir);
            float h=asin(unit.y);
            // Resolve which opening a ray exits before sampling. A single
            // view can show the balcony and a bedroom doorway at once.
            float run=(eye.x-1.5)/max(.001,-unit.x);
            bool terrace=eye.z>4. && (eye.x<=1.5 || (unit.x<0. && eye.z+unit.z*run>=4.));
            float a=terrace ? atan(-unit.z,-unit.x) : atan(unit.x,-unit.z);
            // Uniform horizontal scale across the entire balcony keeps
            // buildings near the edges distinct as the camera pans.
            bool sea=terrace==coast;
            float u=.50+shift*.43+a*(sea?.275:.298);
            float v=sea ? .580+h*.590+altitude*.152 : .475+h*.730+altitude*.141;
            vec2 uv=vec2(clamp(u,.001,.999),bounds(v));
            vec3 color=sea ? texture2D(shore,uv).rgb : texture2D(urban,uv).rgb*vec3(1.08,.98,.92);
            color=mix(color,vec3(.25,.38,.56),smoothstep(.91,1.48,v));
            color=mix(color,vec3(.044,.058,.066),smoothstep(.0,.59,-v));
            // Calibrate these LDR backplates to the daylight exposure of
            // the room. This models exterior radiance, not measured HDR.
            float exteriorY=dot(color,vec3(.2126,.7152,.0722));
            if(!sea)color=mix(vec3(exteriorY),color,.79);
            else color*=vec3(1.31,1.39,1.54);
            color*=mix(1.60,sea?2.85:2.68,smoothstep(.055,.59,exteriorY));
            color+=vec3(.052,.065,.084)*smoothstep(.03,.46,v);
            gl_FragColor=vec4(evening(color,exteriorY,sea,uv,v),1.);
            #include <colorspace_fragment>
          }`,
      }),
    )
    sky.position.set(width * 0.5, 1.6, depth * 0.5)
    sky.name = 'Mumbai panorama'
    sky.renderOrder = 1
    root.add(sky)
  }
  let seed = 34
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function plant(x, z, s = 1, y = 0) {
    mesh('pot', 'stone', x, y + s * 0.24, z, 0.45 * s, 0.48 * s, 0.45 * s)
    cyl('trim', x, y + 0.022 * s, z, 0.34 * s, 0.041 * s, 0.34 * s)
    cyl('brass', x, y + 0.465 * s, z, 0.452 * s, 0.01 * s, 0.452 * s)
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
    cyl('brass', x, h - 0.018, z, 0.118, 0.036, 0.118)
    cyl('trim', x, (h + b) / 2, z, 0.012, h - b, 0.012)
    const rise = style === 'umber' ? 0.6 : style === 'jade' ? 0.275 : 0.41
    const top = b - 0.08 + r * rise
    cyl('brass', x, top + 0.043, z, 0.048, 0.108, 0.048)
    cyl('brass', x, top - 0.002, z, r * 0.35, 0.018, r * 0.35)
    orb('opal', x, b - 0.08, z, r, r * 2 * rise, r)
    if (style === 'jade') cyl('brass', x, b - 0.07, z, r * 1.1, 0.016, r * 1.1)
    if (style === 'umber') cyl('brass', x, top - r * 0.12, z, r * 0.64, r * 0.32, r * 0.64)
    cyl('brass', x, b - 0.08 - r * rise, z, r * 0.15, 0.009, r * 0.15)
  }
  function table(x, z, r, y = 0.42) {
    shade(x, z, r * 1.9, r * 1.9)
    cyl('darkwood', x, y / 2, z, r * 0.54, y, r * 0.54)
    for (let i = 0; i < 40; i++) {
      const a = (i * Math.PI) / 20
      cyl('wood', x + Math.cos(a) * r * 0.271, y * 0.51, z + Math.sin(a) * r * 0.271, 0.029, y * 0.88, 0.029)
    }
    cyl('brass', x, 0.043, z, r * 0.57, 0.034, r * 0.57)
    cyl('marble', x, y, z, r, 0.07, r)
    cyl('brass', x, y - 0.035, z, r * 0.992, 0.018, r * 0.992)
    block(x, z, r * 0.77, r * 0.77, 0.13)
    if (!residence) {
      box('#ede1c7', x, y + 0.057, z, r * 0.32, 0.04, r * 0.26, 0.26)
      box('trim', x, y + 0.08, z, r * 0.325, 0.006, r * 0.265, 0.26)
      box('#b59266', x, y + 0.098, z, r * 0.23, 0.03, r * 0.22, 0.1)
      box('trim', x, y + 0.115, z, r * 0.237, 0.005, r * 0.224, 0.1)
      box('brass', x, y + 0.118, z, r * 0.13, 0.002, r * 0.018, 0.1)
    } else shade(x - r * 0.27, z + 0.02, 0.235, 0.235, y + 0.037)
    cyl('brass', x - r * 0.27, y + 0.046, z + 0.02, r * 0.17, 0.012, r * 0.17)
    cyl('stone', x - r * 0.27, y + 0.108, z + 0.02, r * 0.127, 0.115, r * 0.127)
    cyl('darkwood', x - r * 0.27, y + 0.167, z + 0.02, r * 0.1, 0.004, r * 0.1)
  }
  function sofa(x, z, w = 2.6, dir = 1) {
    const upholstery = residence ? 'velvet' : 'cloth'
    block(x, z, w, 0.94, 0.13)
    shade(x, z, w * 1.55, 1.8)
    box('darkwood', x, 0.13, z, w - 0.12, 0.24, 0.82)
    if (residence) box('brass', x, 0.143, z, w - 0.1, 0.019, 0.84)
    round(upholstery, x, 0.32, z, w, 0.32, 0.94)
    round(upholstery, x, 0.63, z + dir * 0.39, w, 0.7, 0.23)
    for (let i of [-1, 1]) {
      round(upholstery, x + i * (w / 2 - 0.1), 0.49, z, 0.21, 0.55, 0.97)
      round(upholstery, x + (i * (w - 0.42)) / 4, 0.5, z - dir * 0.07, (w - 0.44) / 2, 0.19, 0.75)
      round(
        upholstery,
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
      mesh(
        'cushion',
        i === 1 ? 'sage' : 'rust',
        x + i * (w / 2 - 0.49),
        0.78,
        z,
        0.48,
        0.465,
        0.255,
        -0.29 * i * dir,
        0.23 * i,
        -0.2 * dir,
      )
      if (i === 1 || w > 2.5)
        mesh(
          'cushion',
          residence ? 'cloth' : i === 1 ? 'rust' : 'sage',
          x + i * (w / 2 - 0.705),
          0.705,
          z - dir * 0.203,
          0.475,
          0.312,
          0.23,
          -i * 0.31 * dir,
          i * 0.05,
          -0.23 * dir,
        )
    }
  }
  function art(x, y, z, w, h, id = 'west', yaw = 0) {
    box('brass', x, y, z, w + 0.07, h + 0.07, 0.052, yaw)
    box('white', x + Math.sin(yaw) * 0.04, y, z + Math.cos(yaw) * 0.04, w, h, 0.036, yaw)
    if (residence) {
      for (const s of [-1, 1]) {
        box(
          'darkwood',
          x + s * (w / 2 + 0.017) * Math.cos(yaw) + Math.sin(yaw) * 0.053,
          y,
          z - s * (w / 2 + 0.017) * Math.sin(yaw) + Math.cos(yaw) * 0.053,
          0.032,
          h + 0.069,
          0.057,
          yaw,
        )
        box(
          'darkwood',
          x + Math.sin(yaw) * 0.053,
          y + s * (h / 2 + 0.017),
          z + Math.cos(yaw) * 0.053,
          w,
          0.032,
          0.057,
          yaw,
        )
      }
    }
    box(
      residence
        ? new T.MeshPhongMaterial({
            map: texture(id),
            color: 0xfffaf2,
            specular: 0x191814,
            shininess: 18,
            name: 'print',
          })
        : new T.MeshBasicMaterial({ map: texture(id) }),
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
  const lamps = []
  function light(x, y, z, k = 6, range = 6, indirect = false) {
    if (residence && indirect) {
      lamps.push({ x, y, z, k, range })
      return
    }
    const l = new T.PointLight(
      residence ? 0xffe0bc : 0xffdbad,
      k * (residence ? 0.41 : 0.73),
      range,
      residence ? 2 : 1.7,
    )
    l.position.set(x, y, z)
    root.add(l)
  }
  let volume
  const mirror = new T.Vector3(sx, 1, sz)
  const finished = new WeakSet()
  function adaptMaterial(mat, imported = false) {
    if (!mat?.isMeshPhongMaterial || finished.has(mat)) return
    finishSurface(mat, volume, mirror, residence, imported)
    finished.add(mat)
  }
  function adaptModel(obj) {
    if (!volume || !residence) return
    obj.traverse((mesh) => {
      if (!mesh.isMesh) return
      if (Array.isArray(mesh.material)) for (const mat of mesh.material) adaptMaterial(mat, true)
      else adaptMaterial(mesh.material, true)
    })
  }
  function finish() {
    const azimuth = residence?.tower === 'view' ? -8.1 : residence?.tower === 'crest' ? -3 : -5
    const sunlight = new T.Vector3(-13, residence ? 6.4 : 6, azimuth)
    volume = contactVolume(width, depth, batches, lamps, residence, sunlight)
    volume.study = lightStudy
    volume.origin = root.position
    if (residence && settings.reflections) {
      volume.probes = roomReflections(scene, width, point, settings.ultra)
      lightStudy.trackCapture(volume.probes)
      scene.userData.probes = volume.probes
    }
    for (const mat of materials.values()) adaptMaterial(mat)
    adaptModel(root)
    // Free the shared volume with the first material on scene changes.
    materials
      .values()
      .next()
      .value?.addEventListener('dispose', () => {
        volume.texture.dispose()
        volume.light?.texture.dispose()
        volume.light?.solar.dispose()
        // A finish swap can leave a 4K map absent from every visible
        // mesh. Release even those parked materials on flat changes.
        for (const map of maps.values()) map.dispose()
      })
    for (const { shape, mat, matrices } of batches.values()) {
      if (shape === 'proxy') continue
      if (residence) adaptMaterial(mat, mat.name === 'print')
      const inst = new T.InstancedMesh(geo[shape], mat, matrices.length)
      matrices.forEach((matrix, i) => inst.setMatrixAt(i, matrix))
      inst.castShadow = !mat.transparent && !mat.isMeshBasicMaterial
      inst.receiveShadow = !mat.isMeshBasicMaterial
      root.add(inst)
    }
    const amb = new T.HemisphereLight(0xe7f2ff, 0xf8e6d6, residence ? 0.48 : 1.73)
    scene.add(amb)
    const sun = new T.DirectionalLight(
      residence?.tower === 'view' ? 0xfff3df : 0xffe5c1,
      residence ? 9.25 : 3.15,
    )
    sun.target.position.set(width / 2, residence ? 1.56 : 0, depth / 2)
    sun.position.copy(sun.target.position).add(sunlight.clone().multiply(mirror))
    sun.castShadow = true
    // Fit the light camera to the plan projected orthogonally onto the
    // solar direction. More of the shadow texels then cover the interior.
    const horizontal = Math.hypot(sunlight.x, sunlight.z)
    const lateral = (width * Math.abs(sunlight.z) + depth * Math.abs(sunlight.x)) / horizontal
    const along = (width * Math.abs(sunlight.x) + depth * Math.abs(sunlight.z)) / horizontal
    const rise = (along * sunlight.y + 3.32 * horizontal) / sunlight.length()
    const radius = residence ? lateral * 0.52 : Math.max(width, depth) * 0.82
    const vertical = residence ? rise * 0.52 : radius
    Object.assign(sun.shadow.camera, {
      left: -radius,
      right: radius,
      bottom: -vertical,
      top: vertical,
      near: 0.1,
      far: 42,
    })
    sun.shadow.mapSize.setScalar(residence && settings.ultra ? 3072 : innerWidth < 650 ? 1024 : 2048)
    if (residence) sun.shadow.radius = settings.ultra ? 3.15 : 1.9
    sun.shadow.bias = residence ? -0.000075 : -0.00018
    sun.shadow.normalBias = residence ? (settings.ultra ? 0.005 : 0.011) : settings.ultra ? 0.009 : 0.018
    scene.add(sun, sun.target)
    const setLight = lightStudy && lightStudy.bind({ root, sun, amb, batches, width, depth })
    return { width, depth, stops, blocks, setLight }
  }
  return {
    root,
    registerShape,
    texture,
    material,
    occlude,
    adaptModel,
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
