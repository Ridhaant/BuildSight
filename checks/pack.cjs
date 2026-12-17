// Optional asset packaging. Run from the app with sharp installed and source PNG directory as argument.
const sharp = require('sharp'),
  fs = require('fs'),
  dir = process.argv[2]
const records = {}
const groups = {
  e8f86: ['hero', 'close'],
  ae423: ['wide', 'aerial'],
  '4eccb': ['rooms', 'living', 'dining', 'kitchen', 'entry'],
  '592b8': ['sleep', 'main', 'second', 'third', 'bath'],
  '86d15': ['views', 'west', 'north', 'east', 'south'],
  aca47: ['amenity', 'lobby', 'lifts', 'garden', 'roof'],
}
async function packageAssets() {
  for (const [prefix, [prompt, ...ids]] of Object.entries(groups)) {
    const name = fs.readdirSync(dir).find((n) => n.startsWith('exec-' + prefix))
    const { width, height, depth, space } = await sharp(dir + '/' + name).metadata()
    for (const [k, id] of ids.entries()) {
      const crop =
        ids.length === 4
          ? { left: (k % 2) * 836 + 3, top: Math.floor(k / 2) * 470 + 3, width: 830, height: 464 }
          : null
      const file = 'media/' + id + '.webp'
      let im = sharp(dir + '/' + name)
      if (crop) im = im.extract(crop)
      const out = await im.webp({ quality: 91 }).toFile(file)
      records[id] = {
        id,
        file,
        kind: 'AI visualization',
        source: 'Built-in imagegen',
        sourceName: name,
        prompt,
        seed: null,
        original: [width, height],
        crop,
        size: [out.width, out.height],
        depth,
        space,
        captureDate: null,
        created: '2026-12-17',
        usage: 'Generated for fictional tour',
        position: id,
      }
    }
  }
  records.balcony = {
    id: 'balcony',
    file: 'media/balcony.webp',
    kind: 'AI visualization',
    source: 'black-forest-labs/FLUX.1-schnell',
    prompt: 'balcony',
    seed: 1729,
    steps: 4,
    original: [1024, 576],
    size: [1024, 576],
    space: 'srgb',
    depth: 'uchar',
    usage: 'Generated for fictional tour, Apache 2.0 model',
    position: 'balcony',
    captureDate: null,
    created: '2026-12-17',
  }
  for (const [id, width] of [
    ['aerial', 960],
    ['close', 1100],
  ]) {
    const file = 'media/' + id + '-small.webp'
    const out = await sharp(records[id].file).resize(width).webp({ quality: 78 }).toFile(file)
    records[id].small = { file, size: [out.width, out.height] }
  }
  records.aerial.reference = 'close'
  const facade = JSON.parse(fs.readFileSync('media/index.json', 'utf8')).balconies
  await sharp(dir + '/' + facade.sourceName).webp({ quality: 94 }).toFile(facade.file)
  records.balconies = facade
  records.aerial.clip = {
    id: 'arrival',
    file: 'media/arrival.mp4',
    kind: 'Rendered motion over AI visualization',
    duration: 10,
    source: 'aerial',
    frames: 240,
    fps: 24,
    size: [1280, 720],
    format: 'AVC SDR BT.709 8-bit 4:2:0',
    captureDate: null,
    usage: 'Generated for fictional tour',
    workflow: 'checks/motion.cjs',
  }
  fs.writeFileSync('media/index.json', JSON.stringify(records, null, 2))
}
packageAssets()
