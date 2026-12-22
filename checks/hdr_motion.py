"""Exercise the real WebGL / WebGPU HDR bridge with synthetic frames.

Requires Playwright Chromium, Node, esbuild and three. The HDR display signal
is simulated. The shaders, cross-API copies and framebuffer samples are real.
Windows runs on WARP. No development server or physical HDR panel is needed.
"""

import math
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import Error, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = """
const build = require('esbuild').buildSync({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
      export * as T from 'three'
      export { fineDetail } from './walk/detail.js'
      export { hdrDisplay } from './walk/hdr-display.js'
    `,
  },
  nodePaths: (process.env.NODE_PATH || '').split(require('path').delimiter).filter(Boolean),
  bundle: true, format: 'esm', write: false
})
process.stdout.write(build.outputFiles[0].contents)
"""
HTML = """
<body>
<div id="screen" style="position:relative;width:384px;height:216px">
  <canvas style="position:absolute;width:100%;height:100%" class="viewport"></canvas>
  <button id="control" style="position:absolute">Open</button>
</div>
</body>
"""


def verify_sample(result, width, height, expected):
    assert result["scope"] == "on" and result["mode"] == "extended", result
    assert [result["w"], result["h"]] == [width, height], result
    assert result["cs"] in ("srgb", "srgb-linear")
    if expected:
        assert len(expected) == len(result["sample"]) == 8
        if result["cs"] == "srgb":
            expected = [v * 12.92 if v < 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055 for v in expected]
        assert all(
            math.isclose(a, b, rel_tol=0.002, abs_tol=0.001) for a, b in zip(expected, result["sample"])
        ), (expected, result)


def check():
    js = subprocess.check_output(["node", "-e", BUNDLE], cwd=ROOT).decode("utf-8")
    with sync_playwright() as pw:
        for channel in [None, "chrome"]:
            args = ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"]
            if sys.platform == "win32":
                args.extend(["--use-angle=d3d11", "--use-webgpu-adapter=warp"])
                if not channel:
                    args.append("--disable-dawn-features=use_dxc")
            try:
                b = pw.chromium.launch(channel=channel, args=args)
            except Error as exc:
                if channel and any(msg in str(exc) for msg in ["is not found", "doesn't exist"]):
                    print("Chrome unavailable, only Chromium was tested.")
                    continue
                raise
            try:
                print("Testing", channel or "chromium", b.version)
                run_frames(b.new_page(), js)
            finally:
                b.close()


def run_frames(p, js):
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("console", lambda c: errors.append(c.text[:600]) if c.type == "error" else None)
    p.route("http://localhost:9978/", lambda r: r.fulfill(status=200, content_type="text/html", body=HTML))
    p.route(
        "http://localhost:9978/hdr.js",
        lambda r: r.fulfill(status=200, content_type="text/javascript", body=js),
    )
    p.goto("http://localhost:9978/")

    p.evaluate(
        """async()=>{
      const {hdrDisplay,T,fineDetail}=await import('/hdr.js');window.T=T;window.fineDetail=fineDetail
      window.hdrDisplay=hdrDisplay
      window.host=document.querySelector('#screen')
      window.mq=Object.assign(new EventTarget(),{matches:false})
      window.matchMedia=()=>mq
      window.requests=0
      const original=navigator.gpu.requestAdapter.bind(navigator.gpu)
      navigator.gpu.requestAdapter=(...args)=>{requests++;return window.pending=original(...args)}
      const real=GPUCanvasContext.prototype.configure
      GPUCanvasContext.prototype.configure=function(options){
         window.gpu=options.device
         gpu.onuncapturederror=(e)=>console.error(e.error.message)
         real.call(this,{...options,usage:GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC})
      }
      // Sample opposite edges for orientation without copying a whole 4K image to the CPU.
      window.sampleFrame=async ()=>{
        const canvas=host.querySelector('canvas:not(.viewport)')
        const ctx=canvas.getContext('webgpu')
        const config=ctx.getConfiguration()
        const src=ctx.getCurrentTexture()
        const result=gpu.createBuffer({size:512,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})
        const enc=gpu.createCommandEncoder()
        for(const [y,offset] of [[0,0],[src.height-1,256]])
          enc.copyTextureToBuffer({texture:src,origin:[0,y]},{buffer:result,offset,bytesPerRow:256},[1,1])
        gpu.queue.submit([enc.finish()])
        await result.mapAsync(GPUMapMode.READ)
        const v=new Float16Array(result.getMappedRange())
        const sample=[...v.slice(0,4),...v.slice(128,132)]
        result.unmap()
        result.destroy()
        return {sample,cs:config.colorSpace,w:src.width,h:src.height,mode:config.toneMapping.mode,scope:host.dataset.hdr}
      }
      window.ready=0
      window.display=hdrDisplay(host,()=>ready++)
    }"""
    )
    assert p.evaluate(
        "requests===0 && !display.enabled && host.dataset.hdr==='sdr' && host.querySelectorAll('canvas').length===1"
    )
    p.evaluate("mq.matches=true; mq.dispatchEvent(new Event('change'))")
    p.wait_for_function("ready===1", timeout=30000)
    p.evaluate(
        """()=>{
      const canvas=host.querySelector('.viewport')
      const r=window.r=new T.WebGLRenderer({canvas,antialias:false,alpha:false})
      const gl=window.gl=r.getContext()
      if(!gl.getExtension('EXT_color_buffer_float'))throw Error('Missing float')
      const detail=window.detail=fineDetail(r)
      const uniforms=window.uniforms={phase:{value:0}}
      const scene=window.scene=new T.Scene()
      const camera=window.camera=new T.PerspectiveCamera(52,1,.05,30)
      const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
        uniforms,
        vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader:'varying vec2 p;uniform float phase;void main(){gl_FragColor=vec4(p.y*phase+.007+p.x*.1,.05+p.x+.002+p.y*.1,6.*p.y+phase,1.);}',
      }))
      mesh.frustumCulled=false
      scene.add(mesh)
      if(!display.streaming)throw Error('Not ready for stream')
    }"""
    )
    # Exercise both adaptive movement and the full quality path used in fixed 4K.
    for width, height, phase, adaptive in [
        (80, 56, 0.45, True),
        (80, 56, 1.28, True),
        (80, 56, 0.11, False),
        (3840, 2160, 1.14, False),
        (80, 56, 1.95, True),
    ]:
        result = p.evaluate(
            """async ([width,height,phase,adaptive])=>{
           r.setSize(width,height,false)
           uniforms.phase.value=phase
           display.hide()
           const real=gl.readPixels
           let reads=0
           gl.readPixels=function(...args){reads++;return real.apply(gl,args)}
           if(!detail.draw(scene,camera,width,height,adaptive,display))throw Error('stream failed')
           if(reads!==0)throw Error('used CPU readback')
           gl.readPixels=real
           const frame=sampleFrame()
           const sdr=new Uint8Array(4)
           gl.readPixels(0,height-1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,sdr)
           let reference=[]
           if(width<300) {
             const expected=await detail.pixels()
             const values=new Float16Array(expected.pixels.buffer)
             reference=[...values.slice((height-1)*width*4,(height-1)*width*4+4),...values.slice(0,4)]
           }
           return {...await frame,reference,sdr:[...sdr]}
         }""",
            [width, height, phase, adaptive],
        )
        verify_sample(result, width, height, result["reference"])
        if width == 3840:
            print(
                f"Moving frame {width}x{height}, extended {result['cs']}, blue {result['sample'][2]:.4f}, no CPU readback"
            )
        else:
            assert len(result["reference"]) == 8
        assert result["sample"][2] > 1.5 and result["sample"][0] > result["sample"][4]
        assert result["sdr"][-1] == 255 and result["sdr"][2] > 180
    assert p.evaluate(
        """()=>{
       gpu.queue.copyExternalImageToTexture=()=>{throw Error('copy test')}
       const ok=detail.draw(scene,camera,80,56,true,display)
       return !ok && !display.streaming && display.enabled && host.dataset.hdr==='ready'
    }"""
    )
    for width, height in [(3, 2), (3840, 2160), (3, 2)]:
        result = p.evaluate(
            """async ([width,height])=>{
           const values=new Float16Array(width*height*4)
           values.set([.003,.05,.5,1],0)
           values.set([1,2,5,1],(height-1)*width*4)
           const pixels=new Uint16Array(values.buffer)
           if(!display.present({pixels,width,height}))throw Error('not presented')
           return {...await sampleFrame(),clicks:document.elementFromPoint(200,100).className,over:document.elementFromPoint(12,12).id}
         }""",
            [width, height],
        )
        verify_sample(result, width, height, [1, 2, 5, 1, 0.003, 0.05, 0.5, 1])
        assert result["clicks"] == "viewport" and result["over"] == "control", result
    assert p.evaluate(
        "display.hide(); host.dataset.hdr==='ready' && window.getComputedStyle(host.querySelector('canvas:not(.viewport)')).visibility==='hidden'"
    )
    p.evaluate("gpu.destroy()")
    p.wait_for_function(
        "!display.enabled && host.dataset.hdr==='sdr' && host.querySelectorAll('canvas').length===1"
    )
    p.evaluate(
        "mq.matches=false;mq.dispatchEvent(new Event('change'));mq.matches=true;mq.dispatchEvent(new Event('change'));display.destroy()"
    )
    assert p.evaluate("pending.then(() => requests===2)")
    assert p.evaluate(
        "host.querySelectorAll('canvas').length===1 && !display.enabled && host.dataset.hdr==='sdr' && ready===1"
    )
    assert not errors, errors
    print("PASS SDR fallback, HDR readback, orientation, controls, resizing, device loss, disposal")


if __name__ == "__main__":
    check()
