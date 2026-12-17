// Render traffic, a walker and wind on a fixed calibrated background.
// The viewport supplies the final camera framing, so hits travel with the plate.
const { createCanvas, loadImage, Path2D } = require('@napi-rs/canvas')
const { spawn } = require('node:child_process')
const { once } = require('node:events')
async function render() {
  const img = await loadImage('media/aerial.webp')
  const output = createCanvas(1280, 720),
    g = output.getContext('2d')
  const plate = createCanvas(1672, 941),
    b = plate.getContext('2d')
  b.drawImage(img, 0, 0)
  // Road surface sampled parallel to the outer lane, in calibrated image space.
  b.save()
  const shape = new Path2D('M841 850 L876 843 L911 861 L916 884 L884 895 L841 869 Z')
  b.clip(shape)
  const gradient = b.createLinearGradient(842, 845, 896, 890)
  gradient.addColorStop(0, '#443a39')
  gradient.addColorStop(1, '#2a272b')
  b.fillStyle = gradient
  b.fillRect(839, 842, 81, 59)
  b.restore()
  const car = new Path2D('M843 864L845 854Q863 847 881 849L905 867L906 879L883 885L874 885L869 879L850 872Z')
  const encoder = spawn(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      '-s',
      '1280x720',
      '-r',
      '24',
      '-i',
      'pipe:0',
      '-an',
      '-vf',
      'scale=out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709',
      '-vcodec',
      'libx264',
      '-x264-params',
      'colorprim=bt709:transfer=bt709:colormatrix=bt709',
      '-threads',
      '3',
      '-preset',
      'veryfast',
      '-crf',
      '18',
      '-movflags',
      '+faststart',
      '-color_primaries',
      'bt709',
      '-colorspace',
      'bt709',
      '-color_trc',
      'bt709',
      process.argv[2] || 'media/arrival.mp4',
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  g.scale(1280 / 1672, 720 / 941)
  for (let i = 0; i < 240; i++) {
    const t = i / 239,
      sec = t * 10
    g.drawImage(plate, 0, 0)
    // Perspective road parametrization with braking to a stop behind existing traffic.
    let d = 1 - Math.min(t / 0.94, 1)
    const dx = (167 * d * d) / (1 + 0.4 * (1 - d))
    g.save()
    g.translate(875 + dx, 867 + dx * 0.47)
    g.scale(1 + dx / 525, 1 + dx / 525)
    g.translate(-875, -867)
    const shadow = g.createRadialGradient(877, 877, 7, 877, 877, 37)
    shadow.addColorStop(0, 'rgba(0,0,0,.8)')
    shadow.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = shadow
    g.save()
    g.translate(877, 877)
    g.rotate(0.34)
    g.scale(1.2, 0.43)
    g.translate(-877, -877)
    g.fillRect(839, 839, 78, 78)
    g.restore()
    g.clip(car)
    g.drawImage(img, 840, 845, 70, 44, 840, 845, 70, 44)
    g.restore()
    const blend = Math.max(0, (t - 0.83) / 0.17)
    g.globalAlpha = blend
    g.drawImage(img, 830, 840, 100, 70, 830, 840, 100, 70)
    g.globalAlpha = 1
    // A walker on the clear pavement east of the driveway.
    g.save()
    g.globalAlpha = Math.sin((Math.PI * Math.min(1, t * 4)) / 2) * Math.min(1, (1 - t) * 6)
    g.translate(1034 + sec * 6, 892 + sec * 2.7)
    const stride = Math.sin(sec * 5)
    g.fillStyle = '#2e211b75'
    g.beginPath()
    g.ellipse(5, 0, 8, 1, 0.18, 0, 2 * Math.PI)
    g.fill()
    g.strokeStyle = '#251d1a'
    g.lineWidth = 2
    for (const sign of [-1, 1]) {
      g.beginPath()
      g.moveTo(0, -12)
      g.lineTo(sign * stride * 2, -6)
      g.lineTo(sign * stride * 3, -Math.max(sign * stride, 0))
      g.stroke()
    }
    g.fillStyle = '#a88366'
    g.fillRect(-2.5, -22, 5, 11)
    g.fillStyle = '#382314'
    g.beginPath()
    g.arc(0, -24, 2.8, 0, Math.PI * 2)
    g.fill()
    g.restore()
    for (const [x, y, r] of [
      [267, 721, 64],
      [338, 764, 62],
      [1477, 687, 45],
      [1525, 683, 39],
      [1381, 727, 36],
      [122, 814, 66],
      [425, 813, 54],
    ]) {
      g.save()
      g.beginPath()
      g.arc(x, y, r, 0, 2 * Math.PI)
      g.clip()
      g.translate(x, y + r)
      g.rotate(Math.sin(sec * 1.7 + x) * 0.009 * Math.sin(Math.PI * t))
      g.translate(-x, -y - r)
      g.drawImage(img, x - r - 3, y - r - 3, 2 * r + 6, 2 * r + 6, x - r - 3, y - r - 3, 2 * r + 6, 2 * r + 6)
      g.restore()
    }
    if (!encoder.stdin.write(output.data())) await once(encoder.stdin, 'drain')
  }
  encoder.stdin.end()
  const [status] = await once(encoder, 'exit')
  if (status !== 0) throw Error('encoding failed')
}
render()
