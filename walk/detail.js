import * as T from 'three'

// A static full-detail pass over the actual depth buffer. This anchors even
// asynchronously loaded meshes and fine bed folds without baking a separate
// lightmap for every layout. Moving frames skip both offscreen targets.
const vertexShader = `varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`
const depth = `
varying vec2 st;
uniform sampler2D depthMap;
uniform vec2 pixel;
uniform vec4 view;
float distanceAt(vec2 uv){
  float z=texture2D(depthMap,uv).r;
  return view.x/(view.y-z);
}
vec3 cameraPoint(vec2 uv) {
  float d=distanceAt(uv);
  return vec3((uv*2.-1.)*view.zw*d,-d);
}
`
const contact =
  depth +
  `
void main(){
  vec3 p=cameraPoint(st);
  if(-p.z>16. || p.z>-.09) {gl_FragColor=vec4(1.); return;}
  // Recover local normal from the less discontinuous side on each axis.
  vec2 du=vec2(pixel.x,0.),dv=vec2(0.,pixel.y);
  vec3 l=p-cameraPoint(st-du),r=cameraPoint(st+du)-p;
  vec3 b=p-cameraPoint(st-dv),t=cameraPoint(st+dv)-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  vec2 radius=min(vec2(.245),vec2(.27)/(-p.z*view.zw));
  float phase=6.28318*fract(dot(floor(gl_FragCoord.xy),vec2(.127,.427)));
  vec2 axis=vec2(cos(phase),sin(phase));
  float sum=0.;
  for(int i=0;i<16;i++){
    float u=(float(i)+.6)/16.;
    vec2 at=st+axis*radius*(u*.82+.18)*u;
    vec3 delta=cameraPoint(at)-p;
    float d2=dot(delta,delta);
    float cosine=max(dot(delta,n)-.003,0.)*inversesqrt(d2+.00001);
    sum+=max(cosine-.085,0.)*max(1.-d2*2.7,0.);
    axis=mat2(-.73739,.67549,-.67549,-.73739)*axis;
  }
  float ao=exp2(-sum*.398);
  gl_FragColor=vec4(ao,ao,ao,1.);
}`
const combine =
  depth +
  `
uniform sampler2D lit;
uniform sampler2D visibility;
uniform vec2 tap;
void main(){
 float center=distanceAt(st);
 float total=.0, weight=.0;
 // A small cross-bilateral filter keeps darkening on its own side of a silhouette.
 for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++){
   vec2 v=st+vec2(float(i),float(j))*tap;
   float d=abs(distanceAt(v)-center);
   float w=1./(1.+d*74.+.42*float(i*i+j*j));
   total+=texture2D(visibility,v).r*w;
   weight+=w;
 }
 float ao=total/max(weight,.0001);
 vec3 color=texture2D(lit,st).rgb;
 color*=mix(vec3(.22,.224,.24),vec3(1.),ao);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`
export function fineDetail(renderer) {
  let source, occlusion, width, height
  const passCamera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const geo = new T.PlaneGeometry(2, 2)
  const uniforms = {
    depthMap: { value: null },
    lit: { value: null },
    visibility: { value: null },
    pixel: { value: new T.Vector2() },
    tap: { value: new T.Vector2() },
    view: { value: new T.Vector4() },
  }
  function material(fragmentShader) {
    return new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
    })
  }
  const contactMat = material(contact),
    combineMat = material(combine)
  const quad = new T.Mesh(geo, contactMat)
  quad.frustumCulled = false
  const draw = (scene, camera, w, h) => {
    if (width !== w || height !== h) {
      width = w
      height = h
      source?.dispose()
      occlusion?.dispose()
      source = new T.WebGLRenderTarget(w, h, {
        colorSpace: T.SRGBColorSpace,
        depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType),
      })
      // Keep the contact buffer under a megapixel even on 4K displays.
      const k = Math.min(1, Math.sqrt(960000 / (w * h)))
      const x = Math.round(w * k),
        y = Math.round(h * k)
      occlusion = new T.WebGLRenderTarget(x, y, { depthBuffer: false, format: T.RedFormat })
      uniforms.depthMap.value = source.depthTexture
      uniforms.lit.value = source.texture
      uniforms.visibility.value = occlusion.texture
      uniforms.pixel.value.set(1 / w, 1 / h)
      uniforms.tap.value.set(1 / x, 1 / y)
    }
    const { near, far, projectionMatrix: m } = camera
    uniforms.view.value.set(
      (near * far) / (far - near),
      far / (far - near),
      1 / m.elements[0],
      1 / m.elements[5],
    )
    renderer.setRenderTarget(source)
    renderer.render(scene, camera)
    renderer.setRenderTarget(occlusion)
    quad.material = contactMat
    renderer.render(quad, passCamera)
    renderer.setRenderTarget(null)
    quad.material = combineMat
    renderer.render(quad, passCamera)
  }
  function dispose() {
    source?.dispose()
    occlusion?.dispose()
    contactMat.dispose()
    combineMat.dispose()
    geo.dispose()
  }
  return { draw, dispose }
}
