const fs = require('fs'),
  sharp = require('sharp')
const root = process.argv[2],
  lib = require('../media/index.json')
async function pack() {
  async function split(prefix, prompt, parts) {
    const name = fs.readdirSync(root).find((n) => n.startsWith('exec-' + prefix)),
      file = root + '/' + name
    const { width, height } = await sharp(file).metadata()
    for (const [id, rect] of Object.entries(parts)) {
      const [left, top, w, h] = rect || [0, 0, width, height],
        crop = { left, top, width: w, height: h },
        out = 'media/' + id + '.webp'
      await sharp(file).extract(crop).webp({ quality: 93 }).toFile(out)
      lib[id] = {
        id,
        file: out,
        kind: 'AI visualization',
        source: 'Built-in imagegen',
        sourceName: name,
        prompt,
        seed: null,
        original: [width, height],
        crop,
        size: [w, h],
        depth: 'uchar',
        space: 'srgb',
        captureDate: null,
        created: '2026-12-17',
        usage: 'Generated for fictional tour',
        position: id,
      }
    }
  }
  await split('408787', 'street', { promenade: null })
  await split('1bb59', 'streetStops', {
    metro: [0, 0, 1254, 419],
    park: [0, 425, 1254, 409],
    market: [0, 840, 1254, 414],
  })
  await split('8a32a', 'avenue', { school: [0, 0, 1536, 508], clinic: [0, 516, 1536, 508] })
  await split('fdc37', 'materials', {
    oak: [2, 2, 621, 621],
    stone: [631, 2, 621, 621],
    linen: [2, 631, 621, 621],
    marble: [631, 631, 621, 621],
  })
  fs.writeFileSync('media/index.json', JSON.stringify(lib, null, 2))
}
pack()
