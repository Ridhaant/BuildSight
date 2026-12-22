// Copy both halves of the WebGL image during the same rendering task, before
// the browser presents or discards the WebGL drawing buffer. Keep the event
// handlers and standard-range fallback on the canvas underneath this one.
const shader = `
  @group(0) @binding(0) var frame: texture_2d_array<f32>;
  override linearOutput: bool = false;

  @vertex fn vertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    let triangle = array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
    return vec4f(triangle[i],0,1);
  }

  fn radiance(p: vec2i) -> vec3f {
    if (textureNumLayers(frame)==1u) {
      // Still fallback from WebGL readPixels has a bottom-left origin.
      let y=i32(textureDimensions(frame).y)-1-p.y;
      return textureLoad(frame,vec2i(p.x,y),0,0).rgb;
    }
    let low=vec3u(round(textureLoad(frame,p,0,0).rgb*255.));
    let high=vec3u(round(textureLoad(frame,p,1,0).rgb*255.));
    let bits=low | (high << vec3u(8u));
    return vec3f(unpack2x16float(bits.r | (bits.g << 16u)),unpack2x16float(bits.b).x);
  }

  @fragment fn fragment(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let rgb = clamp(radiance(vec2i(pos.xy)),vec3f(0),vec3f(5.));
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
  let device,
    canvas,
    context,
    pipeline,
    texture,
    group,
    streamReady = false

  function hide() {
    if (disposed) return
    if (canvas && canvas.style.visibility !== 'hidden') canvas.style.visibility = 'hidden'
    const state = pipeline ? 'ready' : 'sdr'
    if (host.dataset.hdr !== state) host.dataset.hdr = state
  }

  function release() {
    epoch++
    streamReady = false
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
      streamReady = typeof gpu.queue.copyExternalImageToTexture === 'function'
      host.dataset.hdr = 'ready'
      onReady()
    } catch {
      if (request === epoch) release()
    }
  }

  function allocate(width, height, layers) {
    if (
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      Math.min(width, height) < 1 ||
      Math.max(width, height) > device.limits.maxTextureDimension2D
    )
      throw Error('Invalid HDR frame size')
    if (
      texture &&
      canvas.width === width &&
      canvas.height === height &&
      texture.depthOrArrayLayers === layers
    )
      return
    texture?.destroy()
    canvas.width = width
    canvas.height = height
    texture = device.createTexture({
      size: [width, height, layers],
      format: layers === 2 ? 'rgba8unorm' : format,
      usage:
        GPUTextureUsage.COPY_DST |
        GPUTextureUsage.TEXTURE_BINDING |
        (layers === 2 ? GPUTextureUsage.RENDER_ATTACHMENT : 0),
    })
    group = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [{ binding: 0, resource: texture.createView({ dimension: '2d-array' }) }],
    })
  }

  function show() {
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
    if (canvas.style.visibility !== 'visible') canvas.style.visibility = 'visible'
    if (host.dataset.hdr !== 'on') host.dataset.hdr = 'on'
    return true
  }

  function stream(source, drawLayer) {
    if (!pipeline || disposed || !streamReady) return false
    try {
      const { width, height } = source
      allocate(width, height, 2)
      for (let layer = 0; layer < 2; layer++) {
        drawLayer(layer)
        device.queue.copyExternalImageToTexture(
          { source },
          { texture, origin: [0, 0, layer], colorSpace: 'srgb' },
          [width, height],
        )
      }
      return show()
    } catch {
      // If interop fails, keep still HDR and leave motion to the SDR canvas.
      streamReady = false
      hide()
      return false
    }
  }

  function present({ pixels, width, height }) {
    if (!pipeline || disposed) return false
    if (!(pixels instanceof Uint16Array) || pixels.length !== width * height * 4) {
      hide()
      return false
    }
    try {
      allocate(width, height, 1)
      device.queue.writeTexture({ texture }, pixels, { bytesPerRow: width * 8 }, [width, height])
      return show()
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
    stream,
    hide,
    get streaming() {
      return !!pipeline && streamReady
    },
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
