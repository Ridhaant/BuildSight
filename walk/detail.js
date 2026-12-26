import * as T from 'three'

// A scene-linear capture remains unclipped until the output transform.
// Fixed 4K uses the same shading while moving. Adaptive rendering can
// temporarily skip diffuse transport to keep the controls responsive.
const vertexShader = `varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`
const depth = `
varying vec2 st;
uniform sampler2D depthMap;
uniform vec2 pixel;
uniform vec4 view;
uniform float lensShift;
float distanceAt(vec2 uv){
  float z=texture2D(depthMap,uv).r;
  return view.x/(view.y-z);
}
vec3 cameraPoint(vec2 uv) {
  float d=distanceAt(uv);
  return vec3((uv*2.-1.+vec2(0.,lensShift))*view.zw*d,-d);
}
`
const contact =
  depth +
  `
uniform sampler2D lit;
void main(){
  vec3 p=cameraPoint(st);
  if(-p.z>16. || p.z>-.09) {gl_FragColor=vec4(0.,0.,0.,1.); return;}
  // Recover local normal from the less discontinuous side on each axis.
  vec2 du=vec2(pixel.x,0.),dv=vec2(0.,pixel.y);
  vec3 l=p-cameraPoint(st-du),r=cameraPoint(st+du)-p;
  vec3 b=p-cameraPoint(st-dv),t=cameraPoint(st+dv)-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  vec2 radius=min(vec2(.245),vec2(.27)/(-p.z*view.zw));
  float phase=6.28318*fract(dot(floor(gl_FragCoord.xy),vec2(.127,.427)));
  vec2 axis=vec2(cos(phase),sin(phase));
  float sum=0.;
  vec3 irradiance=vec3(0.);
  for(int i=0;i<16;i++){
    float u=(float(i)+.6)/16.;
    vec2 at=st+axis*radius*(u*.82+.18)*u;
    vec3 delta=cameraPoint(at)-p;
    float d2=dot(delta,delta);
    float cosine=max(dot(delta,n)-.003,0.)*inversesqrt(d2+.00001);
    // A near, visible surface both blocks light and returns a fraction
    // of its own radiance. The range cutoff avoids sampling distant sky.
    float hit=max(cosine-.067,0.)*max(1.-d2*2.65,0.);
    sum+=hit;
    vec3 bounce=texture2D(lit,at).rgb;
    irradiance+=hit*min(bounce,vec3(2.4));
    axis=mat2(-.73739,.67549,-.67549,-.73739)*axis;
  }
  float ao=exp2(-sum*.418);
  gl_FragColor=vec4(sqrt(irradiance*.066),ao);
}`
const combine =
  depth +
  `
uniform sampler2D lit;
uniform sampler2D visibility;
uniform sampler2D radiance;
uniform vec2 tap;
uniform float quality;
uniform float glow;
#ifdef PACK_HDR
layout(location=1) out vec4 blueAlpha;
vec4 bits(vec2 pair){
  uint packedValue=packHalf2x16(pair);
  return vec4(uvec4(packedValue,packedValue>>8u,packedValue>>16u,packedValue>>24u)&uvec4(255u))/255.;
}
#endif
vec3 expose(vec3 color){
  // Apply the same midtone response on the move and at rest. Keep chroma
  // in shadow and gently roll the brightest practical lights into white.
  vec3 value=pow(max(color,vec3(.000012)),vec3(1.076));
  float luma=dot(value,vec3(.2126,.7152,.0722));
  value=mix(vec3(luma),value,.973);
  value*=1.04-.07*dot(st-.5,st-.5);
  #if defined(PACK_HDR) || defined(STREAM_HDR)
    const float knee=.86;
    const float headroom=1000./203.-knee;
    vec3 above=max(value-knee,0.);
    return min(value,knee)+headroom*(1.-exp(-above/headroom));
  #else
    const float knee=.40;
    vec3 d=max(value-knee,0.);
    return min(value,knee)+.60*(1.-1./(1.+d/.60+d*d*.96));
  #endif
}
// One-frame edge reconstruction keeps the glass rails, thin curtain tracks
// and cabinet gaps stable during a turn. No history buffer or motion trails.
float edgeLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 edgeResolve(vec2 p){
  vec3 center=texture2D(lit,p).rgb;
  float l=edgeLuma(center);
  vec2 u=vec2(pixel.x,0.), v=vec2(0.,pixel.y);
  float n=edgeLuma(texture2D(lit,p+v).rgb), s=edgeLuma(texture2D(lit,p-v).rgb);
  float e=edgeLuma(texture2D(lit,p+u).rgb), w=edgeLuma(texture2D(lit,p-u).rgb);
  float high=max(l,max(max(n,s),max(e,w)));
  float low=min(l,min(min(n,s),min(e,w)));
  float contrast=high-low;
  if(contrast<max(.035,high*.31))return center;
  vec2 tangent=vec2(s-n,e-w);
  tangent/=max(.001,max(abs(tangent.x),abs(tangent.y)));
  vec2 d=pixel*tangent;
  vec3 along=(texture2D(lit,p+.66*d).rgb+texture2D(lit,p-.66*d).rgb)*.5;
  float line=clamp(abs(n+s+e+w-4.*l)/(2.*contrast),0.,1.);
  vec3 sub=texture2D(lit,p+.29*pixel).rgb+texture2D(lit,p-.29*pixel).rgb;
  return mix(mix(center,along,.46),.5*sub,line*.72);
}
void main(){
  vec3 color=edgeResolve(st);
  if(quality>.5){
    float center=distanceAt(st);
    vec4 total=vec4(.0);
    float weight=.0;
    // Avoid leaking contact shadows onto the sky through a window frame.
    if(center<16.){
      for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++){
        vec2 v=st+vec2(float(i),float(j))*tap;
        float d=abs(distanceAt(v)-center);
        float w=1./(1.+d*87.+.42*float(i*i+j*j));
        total+=texture2D(visibility,v)*w;
        weight+=w;
      }
      total/=max(weight,.0001);
      vec3 bounced=total.rgb*total.rgb;
      color*=mix(vec3(.16,.17,.185),vec3(1.),total.a);
      color+=bounced*(.016+.65*min(color,vec3(.59)));
    }
  }
  if(glow>.0)color+=texture2D(radiance,st).rgb*glow;
  color=expose(color);
  #ifdef STREAM_HDR
    // The browser's interop path accepts an ordinary opaque RGB canvas.
    // Send each half as two RGB planes. Neither alpha premultiplication
    // nor an sRGB transfer curve should touch the binary payload.
    uvec3 channel=uvec3(packHalf2x16(vec2(color.r,0.)),packHalf2x16(vec2(color.g,0.)),
      packHalf2x16(vec2(color.b,0.)));
    gl_FragColor=vec4(vec3((channel>>uvec3(STREAM_HDR))&uvec3(255u))/255.,1.);
  #elif defined(PACK_HDR)
    gl_FragColor=bits(color.rg);
    blueAlpha=bits(vec2(color.b,1.));
  #else
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  #endif
}`

// Approximate a lens's veiling glare in linear light, before exposure.
// The threshold excludes normal diffuse walls and textiles.
const highlights = `
varying vec2 st;
uniform sampler2D lit;
uniform vec2 pixel;
void main(){
 vec3 light=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 rgb=texture2D(lit,st+vec2(float(i),float(j))*pixel*1.45).rgb;
  float energy=dot(rgb,vec3(.2126,.7152,.0722));
  light+=min(rgb,vec3(8.))*smoothstep(1.08,2.2,energy);
 }
 gl_FragColor=vec4(light/9.,1.);
}`
const scatter = `
varying vec2 st;
uniform sampler2D radiance;
uniform vec2 delta;
void main(){
 vec3 light=texture2D(radiance,st).rgb*.227027;
 for(int side=-1;side<=1;side+=2){
   vec2 stepUV=delta*float(side);
   light+=texture2D(radiance,st+stepUV*1.384615).rgb*.316216;
   light+=texture2D(radiance,st+stepUV*3.230769).rgb*.070270;
 }
 gl_FragColor=vec4(light,1.);
}`

export function fineDetail(renderer) {
  const context = renderer.getContext()
  const floating = !!context.getExtension('EXT_color_buffer_float')
  const passCamera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const geo = new T.PlaneGeometry(2, 2)
  const uniforms = {
    depthMap: { value: null },
    lit: { value: null },
    visibility: { value: null },
    radiance: { value: null },
    pixel: { value: new T.Vector2() },
    tap: { value: new T.Vector2() },
    view: { value: new T.Vector4() },
    lensShift: { value: 0 },
    quality: { value: 1 },
    glow: { value: 0 },
    delta: { value: new T.Vector2() },
  }
  function material(fragmentShader, defines = {}) {
    return new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      defines,
      depthTest: false,
      depthWrite: false,
    })
  }
  const contactMat = material(contact),
    combineMat = material(combine),
    hdrMat = material(combine, { PACK_HDR: 1 }),
    lowMat = material(combine, { STREAM_HDR: 0 }),
    highMat = material(combine, { STREAM_HDR: 8 }),
    extractMat = material(highlights),
    blurMat = material(scatter)
  const quad = new T.Mesh(geo, contactMat)
  quad.frustumCulled = false
  let source, occlusion, bright, blur, width, height
  function pass(target, shader) {
    renderer.setRenderTarget(target)
    quad.material = shader
    renderer.render(quad, passCamera)
  }
  function release() {
    for (const item of [source, occlusion, bright, blur]) item?.dispose()
  }
  function allocate(w, h) {
    release()
    width = w
    height = h
    source = new T.WebGLRenderTarget(w, h, {
      ...(floating
        ? { type: T.HalfFloatType, colorSpace: T.LinearSRGBColorSpace }
        : { colorSpace: T.SRGBColorSpace }),
      depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType),
    })
    const k = Math.min(1, Math.sqrt(960000 / (w * h)))
    const x = Math.max(1, Math.round(w * k)),
      y = Math.max(1, Math.round(h * k))
    occlusion = new T.WebGLRenderTarget(x, y, { depthBuffer: false, format: T.RGBAFormat })
    if (floating) {
      const size = Math.min(1 / 4, Math.sqrt(350000 / (w * h)))
      bright = new T.WebGLRenderTarget(Math.max(1, Math.round(w * size)), Math.max(1, Math.round(h * size)), {
        depthBuffer: false,
        type: T.HalfFloatType,
      })
      blur = bright.clone()
    }
    uniforms.depthMap.value = source.depthTexture
    uniforms.lit.value = source.texture
    uniforms.visibility.value = occlusion.texture
    uniforms.pixel.value.set(1 / w, 1 / h)
    uniforms.tap.value.set(1 / x, 1 / y)
  }
  function draw(scene, camera, w, h, active = false, display) {
    if (width !== w || height !== h) allocate(w, h)
    const { near, far, projectionMatrix: m } = camera
    uniforms.lensShift.value = m.elements[9]
    uniforms.view.value.set(
      (near * far) / (far - near),
      far / (far - near),
      1 / m.elements[0],
      1 / m.elements[5],
    )
    renderer.setRenderTarget(source)
    renderer.render(scene, camera)
    uniforms.quality.value = active ? 0 : 1
    if (!active) pass(occlusion, contactMat)
    uniforms.glow.value = 0
    if (floating) {
      pass(bright, extractMat)
      const spread = Math.max(1, Math.max(bright.width, bright.height) * 0.004)
      uniforms.radiance.value = bright.texture
      uniforms.delta.value.set(spread / bright.width, 0)
      pass(blur, blurMat)
      uniforms.radiance.value = blur.texture
      uniforms.delta.value.set(0, spread / bright.height)
      pass(bright, blurMat)
      uniforms.radiance.value = bright.texture
      uniforms.glow.value = 0.046
    }
    // Copy both halves before the browser presents the WebGL canvas.
    // Always leave its final image in SDR, including when a copy fails.
    let presented = false
    if (floating && display?.streaming) {
      const dither = context.isEnabled(context.DITHER)
      if (dither) context.disable(context.DITHER)
      try {
        presented = display.stream(renderer.domElement, (layer) => pass(null, layer ? highMat : lowMat))
      } finally {
        if (dither) context.enable(context.DITHER)
      }
    }
    pass(null, combineMat)
    return presented
  }
  async function pixels() {
    if (!floating || !source) throw Error('A floating-point framebuffer is required')
    const w = width,
      h = height
    // The two normalized color attachments preserve binary16 values bit for bit.
    // RGBA8 reads are portable even where readPixels(HALF_FLOAT) is unavailable.
    const transfer = new T.WebGLRenderTarget(w, h, { count: 2, depthBuffer: false })
    try {
      pass(transfer, hdrMat)
      renderer.setRenderTarget(null)
      // Read strips from one immutable frame so camera movement can resume
      // without requiring two additional full-size CPU and GPU buffers.
      const rows = Math.min(384, h)
      const rg = new Uint8Array(w * rows * 4)
      const ba = new Uint8Array(rg.length)
      const pixels = new Uint16Array(w * h * 4)
      for (let y = 0; y < h; y += rows) {
        const height = Math.min(h - y, rows)
        const size = w * height * 4
        const read = (index, bytes) =>
          renderer.readRenderTargetPixelsAsync(transfer, 0, y, w, height, bytes.subarray(0, size), 0, index)
        await Promise.all([read(0, rg), read(1, ba)])
        for (let p = 0, i = w * y * 4; p < size; p += 4, i += 4) {
          pixels[i] = rg[p] | (rg[p + 1] << 8)
          pixels[i + 1] = rg[p + 2] | (rg[p + 3] << 8)
          pixels[i + 2] = ba[p] | (ba[p + 1] << 8)
          pixels[i + 3] = ba[p + 2] | (ba[p + 3] << 8)
        }
      }
      if (pixels[3] !== 0x3c00) throw Error('The HDR frame was incomplete')
      return { pixels, width: w, height: h }
    } finally {
      transfer.dispose()
    }
  }
  function dispose() {
    release()
    for (const item of [contactMat, combineMat, hdrMat, lowMat, highMat, extractMat, blurMat, geo])
      item.dispose()
  }
  return { draw, dispose, pixels, floating }
}
