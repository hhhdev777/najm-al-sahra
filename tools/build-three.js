// Rebuilds vendor/three.min.js: three.js (MIT) with only the parts view3d.js uses, as one local file.
// Only needed to update three.js or to use another part of it. In an empty folder run:  npm i three@0.188.0 esbuild@0.28.2
// then from this project:  node tools/build-three.js <that folder>
'use strict'
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const dir = path.resolve(process.argv[2] || '.'), out = path.join(__dirname, '..', 'vendor', 'three.min.js')
const src = ['view3d.js', 'camel3d.js', 'gfx3d.js', 'falcon3d.js'].map(f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')).join('\n')
const names = [...new Set([...src.matchAll(/\bX\.([A-Z]\w+)/g)].map(m => m[1]))].sort()
fs.writeFileSync(path.join(dir, 'entry.js'), `export { ${names.join(', ')} } from 'three'\n`)
execFileSync(path.join(dir, 'node_modules', '.bin', 'esbuild'), ['entry.js', '--bundle', '--minify', '--format=iife', '--global-name=THREE', '--target=es2020', '--outfile=three.min.js'], { cwd: dir, stdio: 'inherit' })
const lic = fs.readFileSync(path.join(dir, 'node_modules', 'three', 'LICENSE'), 'utf8').trim()
fs.writeFileSync(out, `/*! three.js r188, only the parts used by view3d.js, camel3d.js and gfx3d.js (built by tools/build-three.js)\n${lic}\n*/\n` + fs.readFileSync(path.join(dir, 'three.min.js'), 'utf8'))
console.log(names.length + ' parts, ' + Math.round(fs.statSync(out).size / 1024) + ' KiB')
