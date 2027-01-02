// Builds models3d.js, the packed 3D models of the camel, the saddle and the riders (used by camel3d.js).
// Only needed to change the models. In an empty folder run:  npm i meshoptimizer@1
// then from this project:  SCULPT_MODULES=<that folder> node tools/sculpt/build.js
'use strict'
const fs = require('fs'), path = require('path'), C = require('./core'), camel = require('./camel')
;(async () => {
  const t0 = Date.now(), M = {}, only = process.argv[2]
  const out = path.join(__dirname, '..', '..', 'models3d.js')
  if (only && fs.existsSync(out)) Object.assign(M, new Function('globalThis', fs.readFileSync(out, 'utf8').replace(/^\/\*[^]*?\*\//, '') + ';return globalThis.NajmModels')({}))
  const put = (k, o) => { M[k] = C.pack(o); console.log(k.padEnd(10), String(o.i.length / 3).padStart(6), 'triangles', String(o.p.length / 3).padStart(6), 'points', Math.round(M[k].d.length / 1024) + ' KiB', ((Date.now() - t0) / 1000).toFixed(1) + ' s') }
  if (!only || only.includes('camel')) { const [a, b] = await C.sculpt(camel.F, { h: +process.env.H || .24, tris: [11000, 2600], paint: camel.paint, bones: camel.bones }); put('camel0', C.join(a, camel.face(false), camel.tufts(false))); put('camel1', C.join(b, camel.face(true), camel.tufts(true))) }
  if (fs.existsSync(path.join(__dirname, 'riders.js')) && (!only || /tack|human|robot|person/.test(only))) await require('./riders').build(put, only)
  M.bones = camel.BONES
  fs.writeFileSync(out, '/* Najm Al Sahra: 3D models of the camel, saddle and riders. Made by tools/sculpt/build.js; do not edit by hand. */\nglobalThis.NajmModels = ' + JSON.stringify(M) + '\n')
  console.log(Math.round(fs.statSync(out).size / 1024) + ' KiB')
})()
