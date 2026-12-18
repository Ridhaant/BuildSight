// The source directory contains original licensed files and credits.json.
const sharp = require('sharp'),
  fs = require('node:fs'),
  path = require('node:path'),
  dir = process.argv[2]
async function build() {
  const photos = JSON.parse(fs.readFileSync(path.join(dir, 'credits.json'), 'utf8').replace(/^\uFEFF/, ''))
  for (const photo of photos) {
    const source = path.join(dir, photo.file)
    const original = await sharp(source).metadata()
    photo.original = [original.width, original.height]
    photo.file = photo.file.replace('.jpg', '.webp')
    const dest = 'estate/images/' + photo.file
    const out = await sharp(source)
      .rotate()
      .resize(3840, 3840, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 87 })
      .toFile(dest)
    photo.size = [out.width, out.height]
    photo.preview = photo.file.replace('.webp', '-sm.webp')
    await sharp(source)
      .rotate()
      .resize({ width: 680, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile('estate/images/' + photo.preview)
    console.log(dest, out.size)
  }
  fs.writeFileSync(
    'estate/photos.js',
    '// Photo credits apply to full and preview WebP sizes.\nexport const photos=' +
      JSON.stringify(photos, null, 2) +
      '\n',
  )
}
build()
