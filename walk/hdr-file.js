// Opaque 16-bit RGB, BT.2100 PQ. The source is the bottom-up RGBA16F
// readback before any SDR conversion. White is 203 cd/m² at linear 1.0.
// https://www.w3.org/TR/png-3/#cICP-chunk
// https://www.itu.int/rec/R-REC-BT.2100 (Table 4, inverse EOTF)
const white = 203
const peak = 1000

function tables() {
  // Binary16 to linear display light, including subnormals. Leave non-finite
  // entries at zero. Keep signed values through the primary conversion.
  const light = new Float64Array(65536)
  for (let i = 0; i < 0x7c00; ++i) {
    const exponent = i >> 10
    const fraction = i & 1023
    light[i] = white * (exponent ? (1024 + fraction) * 2 ** (exponent - 25) : fraction * 2 ** -24)
    light[i + 32768] = -light[i]
  }

  // Concentrate interpolation samples near black. Avoid two powers per
  // channel for every pixel while retaining full precision in the shadows.
  const steps = 16384
  const pq = new Float64Array(steps + 2)
  for (let i = 0; i <= steps; ++i) {
    const l = (((i / steps) ** 4 * peak) / 10000) ** (2610 / 16384)
    pq[i] = 65535 * ((3424 / 4096 + (2413 / 128) * l) / (1 + (2392 / 128) * l)) ** (2523 / 32)
  }
  function code(nits) {
    const x = steps * Math.sqrt(Math.sqrt(nits / peak))
    const i = Math.floor(x)
    return Math.round(pq[i] + (pq[i + 1] - pq[i]) * (x - i))
  }
  return { light, code }
}

const crcTable = new Uint32Array(256)
for (let i = 0; i < 256; ++i) {
  let c = i
  for (let j = 0; j < 8; ++j) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  crcTable[i] = c
}

// Each zlib output block can be its own IDAT. Wrap it immediately, so a
// 4K mobile export needs neither a full scanline buffer nor a second PNG.
function chunk(name, data = new Uint8Array()) {
  const head = new Uint8Array(8)
  new DataView(head.buffer).setUint32(0, data.length)
  for (let i = 0; i < 4; ++i) head[4 + i] = name.charCodeAt(i)
  let crc = 0xffffffff
  for (let i = 4; i < 8; ++i) crc = crcTable[(crc ^ head[i]) & 255] ^ (crc >>> 8)
  for (let i = 0; i < data.length; ++i) crc = crcTable[(crc ^ data[i]) & 255] ^ (crc >>> 8)
  const tail = new Uint8Array(4)
  new DataView(tail.buffer).setUint32(0, ~crc)
  return new Blob([head, data, tail])
}

export async function hdrFile({ pixels, width, height }) {
  if (
    !(pixels instanceof Uint16Array) ||
    !Number.isSafeInteger(width) ||
    width < 1 ||
    !Number.isSafeInteger(height) ||
    height < 1 ||
    pixels.length !== width * height * 4
  )
    throw new Error('Expected an RGBA16F image')
  const compressor = new CompressionStream('deflate')
  const { light, code } = tables()
  const rowBytes = 1 + width * 6
  let row = height,
    sum = 0,
    high = 0
  let slice = performance.now()
  const scanlines = new ReadableStream({
    async pull(controller) {
      if (performance.now() - slice > 8) {
        await new Promise((resolve) => setTimeout(resolve, 0))
        slice = performance.now()
      }
      const count = Math.min(8, row)
      const data = new Uint8Array(count * rowBytes)
      let pos = 0
      for (let j = 0; j < count; ++j) {
        let i = --row * width * 4
        let prevR = 0,
          prevG = 0,
          prevB = 0
        data[pos++] = 1 // PNG Sub filter. Each byte is differenced independently.
        for (let x = 0; x < width; ++x, i += 4) {
          const r = light[pixels[i]],
            g = light[pixels[i + 1]],
            b = light[pixels[i + 2]]
          // D65 linear sRGB to D65 linear Rec.2020, then bound the display light.
          const red = Math.max(
            0,
            Math.min(peak, 0.627403895935 * r + 0.329283038378 * g + 0.043313065687 * b),
          )
          const green = Math.max(
            0,
            Math.min(peak, 0.069097289358 * r + 0.919540395075 * g + 0.011362315567 * b),
          )
          const blue = Math.max(
            0,
            Math.min(peak, 0.016391438875 * r + 0.088013307877 * g + 0.895595253248 * b),
          )
          const y = 0.262700212011 * red + 0.677998071519 * green + 0.05930171647 * blue
          high = Math.max(high, y)
          sum += y
          const rr = code(red),
            gg = code(green),
            bb = code(blue)
          data[pos++] = (rr >>> 8) - (prevR >>> 8)
          data[pos++] = rr - prevR
          data[pos++] = (gg >>> 8) - (prevG >>> 8)
          data[pos++] = gg - prevG
          data[pos++] = (bb >>> 8) - (prevB >>> 8)
          data[pos++] = bb - prevB
          prevR = rr
          prevG = gg
          prevB = bb
        }
      }
      controller.enqueue(data)
      if (!row) controller.close()
    },
  })
  const reader = scanlines.pipeThrough(compressor).getReader()
  const blocks = []
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (value.length) blocks.push(chunk('IDAT', value))
  }

  const header = new DataView(new ArrayBuffer(13))
  header.setUint32(0, width)
  header.setUint32(4, height)
  header.setUint8(8, 16)
  header.setUint8(9, 2)
  // PNG 3 §11.3.2.7–8. The virtual mastering target uses Rec.2020
  // primaries, D65 and 0–1000 cd/m². The two light levels are per-image.
  const target = new DataView(new ArrayBuffer(24))
  const xy = [35400, 14600, 8500, 39850, 6550, 2300, 15635, 16450]
  xy.forEach((value, i) => target.setUint16(2 * i, value))
  target.setUint32(16, peak * 10000)
  target.setUint32(20, 0)
  const levels = new DataView(new ArrayBuffer(8))
  levels.setUint32(0, Math.round(high * 10000))
  levels.setUint32(4, Math.round((sum * 10000) / (width * height)))
  return new Blob(
    [
      Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
      chunk('IHDR', new Uint8Array(header.buffer)),
      chunk('cICP', Uint8Array.of(9, 16, 0, 1)),
      chunk('mDCV', new Uint8Array(target.buffer)),
      chunk('cLLI', new Uint8Array(levels.buffer)),
      ...blocks,
      chunk('IEND'),
    ],
    { type: 'image/png' },
  )
}
