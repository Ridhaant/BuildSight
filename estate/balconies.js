// A continuous curved facade in local storey coordinates. Position and
// depth are evaluated for each vertex, including the setback behind the
// rail, slab soffit and return walls. One instanced draw per surface type.
const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec2 uv;
layout(location=2) in float part;
uniform vec4 lens;  // cell width, storey height, radius and focal length
uniform vec4 frame; // pixel size and principal point
uniform vec4 focus; // orbit offset, closest index, storey, homes per level
uniform vec4 range; // first storey, count, tower hue, selected index
uniform vec4 reveal; // projected level, depth, upper and lower clearance
out vec2 v;
out vec3 local;
out float facing;
flat out float kind;
flat out vec4 state;
void main(){
 float col=float(gl_InstanceID%7-3);
 float level=range.x+float(gl_InstanceID/7);
 float index=mod(col+focus.y,focus.w);
 float angle=(point.x+col-focus.x)*lens.x/lens.z;
 float row=level-reveal.x;
 bool openRow=abs(row)<.5;
 float advance=openRow?reveal.y:0.;
 float shift=openRow?0.:(row>.5?-reveal.z:reveal.w);
 if(part>7.5){
    if(!openRow || advance<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    // Stitch the projecting fascia back into the tower. The rear edge
    // remains locked to the recessed storey above or below it.
    if(part<9.5) {
       advance*=1.-uv.y;
       shift=uv.y*(part<8.5?-reveal.z:reveal.w);
    }
 }
 float radius=lens.z-point.z*lens.y;
 float z=lens.z-radius*cos(angle)-advance*lens.w;
 float dist=lens.w+z;
 vec2 pos=vec2(radius*sin(angle),(point.y+shift+(focus.z-level)*(1.-advance))*lens.y);
 vec2 clip=vec2(2.,-2.)*((frame.zw/frame.xy-.5)*dist+pos*lens.w/frame.xy);
 gl_Position=vec4(clip, z,dist);
 v=uv;
 local=point;
 facing=sin(angle);
 kind=part;
 state=vec4(index,level,abs(level-focus.z)<.01?1.:0.,abs(index-range.w)<.01?1.:0.);
}`
const fragment = `#version 300 es
precision highp float;
in vec2 v;
in vec3 local;
in float facing;
flat in float kind;
flat in vec4 state;
uniform sampler2D warm;
uniform sampler2D cool;
uniform sampler2D city;
uniform vec4 range;
uniform float arriving;
uniform vec4 reveal;

uniform float aspect;
out vec4 outputColor;
void main(){
 float id=mod(state.x+range.z+2.*state.y+floor(state.y/3.),6.);
 float seed=fract(sin(state.y*4.721+id*1.23)*521.97);
 float chosen=state.z*state.w;
 float row=state.y-reveal.x;
 float lift=reveal.y*6.25;
 float deck=lift*(1.-step(.5,abs(row)));
 float light=mix(.68+seed*.17,mix(.90,1.03,state.w),state.z);
 float sun=clamp(.75-facing*.85,.03,1.);
 vec3 color;
 float alpha=1.;
 float xx=v.x;
 float y=v.y;
 if(kind<.5) {
    // The source is set back from the projected balcony. Crop at fixed
    // aspect ratio on phones, so chairs and door frames keep their shape.
    float sx=.5+(xx-.5)*min(1.,aspect*.213);
    if (mod(state.y+state.x,2.)>.5) sx=1.-sx;
    float row=mod(id,3.);
    float start=row<.5?40.:(row<1.5?390.:715.);
    float stop=row<.5?349.:(row<1.5?676.:990.);
    vec2 coord=vec2(.009+.982*sx,mix(start,stop,y)/1024.);
    vec3 room=id<3.?texture(warm,coord).rgb:texture(cool,coord).rgb;
    float occlusion=smoothstep(-.04,.31,y)*smoothstep(-.15,.075,.5-abs(xx-.5));
    color=room*(.81+.23*occlusion);
     color*=mix(vec3(.91,.975,1.03), vec3(1.10,1.,.87),seed);
    color*=mix(vec3(.95,1.,1.06),vec3(1.13,1.04,.94),sun);
    color*=1.-.4*smoothstep(.96,1.,y);
    // A warmer light falls on the room surfaces behind the window.
    float glow=occlusion*(.76+.24*cos((xx-.5)*6.283));
    color+=deck*vec3(.095,.047,.009)*glow*color*(1.5-.8*color)*(.43+.57*chosen);
 } else if(kind<1.5 || kind>9.5) {
    // Slab fascia and its lower reveal.
    color=mix(vec3(.49,.51,.54),vec3(.99,.932,.836),sun);
    color*=.85+.14*smoothstep(.05,.19,y)-.21*smoothstep(.88,1.,y);
    if (y<.057) color*=1.19;
    if (y>.94) color*=.61;
    color+=vec3(.18,.092,.025)*deck*exp(-abs(y-.71)*16.);
 } else if(kind<2.5) {
    color=mix(vec3(.105,.093,.089),vec3(.51,.477,.44),.12+.78*y);
    color+=vec3(.23,.137,.071)*pow(max(0.,1.-abs(y-.28)*8.),2.);
 } else if(kind<3.5) {
    color=mix(vec3(.68,.626,.537), vec3(.165,.154,.15),smoothstep(.05,1.,y));
    color*=.77+.23*sun;
 } else if(kind<4.5) {
    color=mix(vec3(.28,.32,.368),vec3(.94,.885,.78),sun);
    color*=.54+.46*smoothstep(.0,.31,y)-.27*smoothstep(.9,1.,y);
    color*=.64+.36*smoothstep(.02,.16,xx);
 } else if(kind<5.5) {
    color=vec3(.54,.49,.434)*(.36+.61*xx)*(.52+.48*smoothstep(.01,.31,y));
 } else if(kind<6.5) {
    // Clear laminated glass with moving skyline reflections and edge highlights.
    float u=clamp(.51+facing*.88,.02,.98);
    vec3 reflection=texture(city,vec2(u,.42+.38*y)).rgb;
    float seam=abs(fract(xx*10.)-.5);
    color=reflection*vec3(.86,.95,1.1);
    alpha=.095+.11*y+.34*pow(abs(facing),2.);
    float aa=max(.002,fwidth(xx)*5.);
    float line=smoothstep(.485-aa,.485+aa,seam);
    color=mix(color,vec3(.74,.81,.84),line);
    alpha=mix(alpha,.4,line);
 } else if(kind<7.5) {
    color=mix(vec3(.105,.114,.131),vec3(.86,.835,.8),smoothstep(.48,.80,y)*(.4+.6*sun));
 } else if(kind<8.5) {
    // Stone coping in front, recessed shadow at the back of the terrace.
    float tiles=xx*max(3.,floor(aspect*2.+.5));
    float joint=abs(fract(tiles)-.5);
    float aa=max(.001,fwidth(tiles)*.5);
    float seam=smoothstep(.491-aa,.491+aa,joint);
    float grain=fract(sin(dot(floor(vec2(tiles,y*3.)),vec2(23.63,31.3)))*439.3);
    color=mix(vec3(.58,.63,.66),vec3(.98,.894,.746),sun);
    color*=.97+.052*grain-.2*seam;
    color*=1.-.34*smoothstep(.035,.4,y)-.43*smoothstep(.32,1.,y);
    color*=.83+.17*smoothstep(0.,.12,min(xx,1.-xx));
    color+=vec3(.103,.081,.044)*exp(-y*37.);
    color*=1.-.27*exp(-abs(y-.14)*52.);
 } else {
    // Recessed downlights under the overhang and a continuous brass trim.
    float spot=fract(xx*max(2.,floor(aspect*1.4)))-.5;
    float r=length(vec2(spot*4.2,y-.45));
    color=mix(vec3(.387,.334,.276),vec3(.113,.105,.101),smoothstep(.0,.94,y));
    color+=vec3(.63,.42,.215)*(exp(-r*4.)+.64*exp(-r*27.)+.32*exp(-abs(y-.09)*16.));
 }
 // Shade surrounding flats, keeping only this apartment in full sunlight.
 float brightness=mix(light,1.,arriving);
 vec3 shaded=mix(color*.72, color, .33+.67*max(chosen,arriving));
 color=mix(shaded, color, .38);
 color=brightness*color+(.025*(1.-brightness))*vec3(.54,.76,1.);
 if(abs(row+1.)<.5) color*=1.-.52*lift*(1.-smoothstep(.0,.82,y));
 if(abs(row-1.)<.5) color*=1.-.18*lift*smoothstep(.58,1.,y);
 outputColor=vec4(color,alpha);
}`
function program(gl) {
  const shader = (type, src) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
    return s
  }
  const p = gl.createProgram()
  gl.attachShader(p, shader(gl.VERTEX_SHADER, vertex))
  gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fragment))
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p))
  gl.useProgram(p)
  return p
}
function geometry(gl) {
  const vertices = []
  function quad(a, b, c, d, part) {
    vertices.push(
      ...a,
      0,
      0,
      part,
      ...b,
      1,
      0,
      part,
      ...c,
      1,
      1,
      part,
      ...a,
      0,
      0,
      part,
      ...c,
      1,
      1,
      part,
      ...d,
      0,
      1,
      part,
    )
  }
  const segments = 16
  // Keep a common set of UVs across curved sections.
  function arc(y0, d0, y1, d1, part) {
    for (let i = 0; i < segments; i++) {
      const l = i / segments,
        r = (i + 1) / segments
      const a = [l - 0.5, y0, d0, l, 0, part],
        b = [r - 0.5, y0, d0, r, 0, part],
        c = [r - 0.5, y1, d1, r, 1, part],
        d = [l - 0.5, y1, d1, l, 1, part]
      vertices.push(...a, ...b, ...c, ...a, ...c, ...d)
    }
  }
  arc(-0.461, 0.38, 0.461, 0.38, 0)
  arc(-0.54, 0, -0.46, 0, 1)
  arc(-0.46, 0.38, -0.46, 0, 2)
  arc(0.46, 0, 0.46, 0.38, 3)
  for (const side of [-1, 1]) {
    const a = 0.5 * side,
      b = 0.477 * side
    quad([a, -0.46, 0.042], [b, -0.46, 0.042], [b, 0.46, 0.042], [a, 0.46, 0.042], 4)
    quad([b, -0.46, 0.38], [b, -0.46, 0.042], [b, 0.46, 0.042], [b, 0.46, 0.38], 5)
  }
  arc(0.145, 0.022, 0.159, 0.022, 7)
  arc(-0.54, 0, -0.54, 0, 8)
  arc(0.54, 0, 0.46, 0, 9)
  arc(0.46, 0, 0.54, 0, 10)
  const glass = vertices.length / 6
  arc(0.159, 0.026, 0.46, 0.026, 6)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW)
  for (const [i, count, start] of [
    [0, 3, 0],
    [1, 2, 12],
    [2, 1, 20],
  ]) {
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i, count, gl.FLOAT, false, 24, start)
  }
  return { glass, total: vertices.length / 6 }
}
export function balconies(canvas, refresh) {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: true,
    powerPreference: 'high-performance',
  })
  if (!gl) return null
  const p = program(gl),
    geo = geometry(gl)
  const u = (name) => gl.getUniformLocation(p, name)
  const textures = []
  const city = new Image()
  city.onload = refresh
  city.src = 'estate/images/worli-sm.webp'
  const uniforms = ['lens', 'frame', 'focus', 'range', 'arriving', 'aspect', 'reveal'].map(u)
  function upload(map, i) {
    if (textures[i] === map) return
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(u(['warm', 'cool', 'city'][i]), i)
    textures[i] = map
  }
  gl.enable(gl.DEPTH_TEST)
  gl.depthFunc(gl.LEQUAL)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  return function draw(maps, cam) {
    const { w, h, x, y, width, height, radius, focal, angle, count, index, level, tower, tint, enter } = cam
    // Dimensions can be known while a WebP is still streaming. Uploading
    // it early leaves a permanently empty texture in the facade cache.
    if (
      gl.isContextLost() ||
      !city.complete ||
      !city.naturalWidth ||
      maps.some((img) => !img?.complete || !img.naturalWidth)
    )
      return false
    upload(maps[0], 0)
    upload(maps[1], 1)
    upload(city, 2)
    const first = Math.max(1, level - Math.ceil(((h - y) * 1.5) / height) - 1)
    const last = Math.min(tower.count, level + Math.ceil((y * 1.5) / height) + 1)
    if (last < first) return false
    const instances = 7 * (last - first + 1)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform4f(uniforms[0], width, height, radius, focal)
    gl.uniform4f(uniforms[1], w, h, x, y)
    gl.uniform4f(uniforms[2], angle - Math.round(angle), Math.round(angle), level, count)
    gl.uniform4f(uniforms[3], first, last - first + 1, tint, index)
    gl.uniform1f(uniforms[4], enter)
    gl.uniform1f(uniforms[5], width / height)
    gl.uniform4fv(uniforms[6], cam.reveal)
    gl.drawArraysInstanced(gl.TRIANGLES, 0, geo.glass, instances)
    gl.enable(gl.BLEND)
    gl.depthMask(false)
    gl.drawArraysInstanced(gl.TRIANGLES, geo.glass, geo.total - geo.glass, instances)
    gl.depthMask(true)
    gl.disable(gl.BLEND)
    return true
  }
}
