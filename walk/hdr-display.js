// Only the settled frame crosses from WebGL to WebGPU. Keep the interactive
// canvas and its event handlers in place underneath this presentation layer.
const shader = `
  @group(0) @binding(0) var frame: texture_2d<f32>;
  override linearOutput: bool = false;

  @vertex fn vertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    let triangle = array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
    return vec4f(triangle[i],0,1);
  }

  @fragment fn fragment(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let y = i32(textureDimensions(frame).y) - 1 - i32(pos.y);
    let rgb = max(textureLoad(frame,vec2i(i32(pos.x),y),0).rgb,vec3f(0));
    if (linearOutput) { return vec4f(rgb,1); }
    // Extended sRGB uses the same transfer function above reference white.
    let encoded = select(1.055*pow(rgb,vec3f(1.0/2.4))-0.055, 12.92*rgb, rgb<=vec3f(0.0031308));
    return vec4f(encoded,1);
  }
`

export function hdrDisplay(host, onReady = () => {}) {
  const screen = matchMedia('(dynamic-range: high)')
  const format = 'rgba16float'
  let epoch = 0,
    disposed = false
  let device, canvas, context, pipeline, texture, group

  function hide() {
    if (disposed) return
    if (canvas) canvas.style.visibility = 'hidden'
    host.dataset.hdr = pipeline ? 'ready' : 'sdr'
  }

  function release() {
    epoch++
    pipeline = group = undefined
    hide()
    texture?.destroy()
    context?.unconfigure()
    canvas?.remove()
    device?.destroy()
    texture = context = canvas = device = undefined
  }

  async function configure() {
    if (disposed) return
    release()
    if (!screen.matches || !navigator.gpu) return
    const request = epoch
    try {
      const adapter = await navigator.gpu.requestAdapter()
      if (!adapter || request !== epoch) return
      const gpu = await adapter.requestDevice()
      if (request !== epoch) {
        gpu.destroy()
        return
      }
      device = gpu
      const fail = () => {
        if (request === epoch) release()
      }
      gpu.lost.then(fail)
      gpu.addEventListener('uncapturederror', fail)
      canvas = document.createElement('canvas')
      canvas.setAttribute('aria-hidden', 'true')
      canvas.style.cssText =
        'position:absolute;inset:0;width:100%;height:100%;visibility:hidden;pointer-events:none'
      context = canvas.getContext('webgpu')
      if (!context?.getConfiguration) return fail()
      const config = { device, format, toneMapping: { mode: 'extended' }, alphaMode: 'opaque' }
      try {
        context.configure({ ...config, colorSpace: 'srgb-linear' })
      } catch {
        context.configure({ ...config, colorSpace: 'srgb' })
      }
      const current = context.getConfiguration()
      if (current?.toneMapping?.mode !== 'extended' || current.format !== format) return fail()
      const module = gpu.createShaderModule({ code: shader })
      const program = await gpu.createRenderPipelineAsync({
        layout: 'auto',
        vertex: { module, entryPoint: 'vertex' },
        fragment: {
          module,
          entryPoint: 'fragment',
          targets: [{ format }],
          constants: { linearOutput: current.colorSpace === 'srgb-linear' ? 1 : 0 },
        },
      })
      if (request !== epoch) return
      const viewport = host.querySelector('canvas.viewport')
      if (!viewport) return fail()
      viewport.after(canvas)
      pipeline = program
      host.dataset.hdr = 'ready'
      onReady()
    } catch {
      if (request === epoch) release()
    }
  }

  function present({ pixels, width, height }) {
    if (!pipeline || disposed) return false
    if (
      !(pixels instanceof Uint16Array) ||
      pixels.length !== width * height * 4 ||
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      Math.min(width, height) < 1 ||
      Math.max(width, height) > device.limits.maxTextureDimension2D
    ) {
      hide()
      return false
    }
    try {
      const size = [width, height]
      if (!texture || canvas.width !== width || canvas.height !== height) {
        texture?.destroy()
        canvas.width = width
        canvas.height = height
        texture = device.createTexture({
          size,
          format,
          usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING,
        })
        group = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: texture.createView() }],
        })
      }
      device.queue.writeTexture({ texture }, pixels, { bytesPerRow: width * 8 }, size)
      const encoder = device.createCommandEncoder()
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: context.getCurrentTexture().createView(),
            loadOp: 'clear',
            storeOp: 'store',
            clearValue: [0, 0, 0, 1],
          },
        ],
      })
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, group)
      pass.draw(3)
      pass.end()
      device.queue.submit([encoder.finish()])
      canvas.style.visibility = 'visible'
      host.dataset.hdr = 'on'
      return true
    } catch {
      release()
      return false
    }
  }

  screen.addEventListener('change', configure)
  window.addEventListener('resize', hide)
  configure()
  return {
    present,
    hide,
    get enabled() {
      return !!pipeline
    },
    destroy() {
      if (disposed) return
      screen.removeEventListener('change', configure)
      window.removeEventListener('resize', hide)
      release()
      disposed = true
    },
  }
}
