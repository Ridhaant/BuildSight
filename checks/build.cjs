// Run from the project root with three@0.180.0 and esbuild installed.
require('esbuild').buildSync({
  entryPoints: ['walk/engine.js'],
  bundle: true,
  format: 'esm',
  target: 'es2020',
  minify: true,
  outfile: 'tour/engine.js',
  nodePaths: process.env.NODE_PATH ? [process.env.NODE_PATH] : [],
})
