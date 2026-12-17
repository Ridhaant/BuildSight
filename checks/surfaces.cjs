// Run after the illustrated media pack. Supply the original Poly Haven 4K diffuse JPEGs.
const sharp = require('sharp')
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const assets = require('../media/index.json')
async function build() {
  for (const [id, asset] of Object.entries({
    veneer: 'oak_veneer_01',
    planks: 'oak_wood_planks',
    plaster: 'beige_wall_001',
  })) {
    const name = asset + '_diff_4k.jpg'
    const file = path.join(process.argv[2], name)
    const input = fs.readFileSync(file)
    const meta = await sharp(input).metadata()
    const source = 'https://polyhaven.com/a/' + asset
    const download = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/4k/' + asset + '/' + name
    const record = {
      id,
      source,
      download,
      original: [meta.width, meta.height],
      sha256: crypto.createHash('sha256').update(input).digest('hex'),
      usage: 'CC0 1.0 · https://polyhaven.com/license',
      kind: 'Surface texture',
      depth: meta.depth,
      space: meta.space,
      captureDate: null,
      position: id,
    }
    for (const [tier, width, quality] of [
      ['standard', 1536, 88],
      ['ultra', 4096, 86],
    ]) {
      const out = 'media/' + id + '-' + width + '.webp'
      const result = await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(out)
      const detail = { file: out, size: [result.width, result.height] }
      if (tier === 'standard') Object.assign(record, detail)
      else record.ultra = detail
      console.log(out, detail.size, result.size)
    }
    assets[id] = record
  }
  fs.writeFileSync('media/index.json', JSON.stringify(assets, null, 2))
}
build()
