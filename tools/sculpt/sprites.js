// Photographs the 3D models from above for the 2D view and packs the pictures into sprites2d.js.
// Run after tools/sculpt/build.js, from the project folder:  node tools/sculpt/sprites.js   (needs Playwright with Chromium)
'use strict'
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), ROOT = path.join(__dirname, '..', '..')
;(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1 })
  for (const f of ['vendor/three.min.js', 'models3d.js', 'camel3d.js', 'falcon3d.js']) await p.addScriptTag({ content: fs.readFileSync(path.join(ROOT, f), 'utf8') })
  const out = await p.evaluate(() => {
    const X = THREE, A = NajmActors, PX = 3, SS = 2, CW = 136, CH = 52, MID = 12, R = new X.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), res = {}
    R.setClearColor(0, 0)
    const scene = new X.Scene(), sun = new X.DirectionalLight('#fff3dc', 2.9), FAR = 5000, cam = new X.PerspectiveCamera(1, 1, FAR - 300, FAR + 100); sun.position.set(70, 210, -120); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 10, far: 500 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .5; R.shadowMap.enabled = true
    scene.add(new X.HemisphereLight('#e6f0ff', '#d9a566', 1.75), sun)
    const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
    // one picture, small and smooth
    const snap = (w, h) => { R.setSize(w * PX * SS, h * PX * SS, false); cam.fov = 2 * Math.atan(h / 2 / FAR) * 180 / Math.PI; cam.aspect = w / h; cam.updateProjectionMatrix(); R.render(scene, cam); const c = canvas(w * PX, h * PX), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(R.domElement, 0, 0, c.width, c.height); return g.getImageData(0, 0, c.width, c.height) }
    // where the picture gets darker with a black cloth is where the camel's own colour belongs
    const both = (w, h, white, black) => { white(); const W = snap(w, h); black(); const K = snap(w, h), M = new ImageData(W.width, W.height); for (let i = 0; i < W.data.length; i += 4) { const s = W.data[i] + W.data[i + 1] + W.data[i + 2], k = K.data[i] + K.data[i + 1] + K.data[i + 2]; M.data[i + 3] = s ? Math.round(W.data[i + 3] * Math.max(0, Math.min(1, 1 - k / s))) : 0 } return [W, M] }
    const sheet = (name, w, h, cols, shots) => { const rows = Math.ceil(shots.length / cols), a = canvas(cols * w * PX, rows * h * PX), m = canvas(a.width, a.height); shots.forEach(([W, M], i) => { const x = i % cols * w * PX, y = Math.floor(i / cols) * h * PX; a.getContext('2d').putImageData(W, x, y); m.getContext('2d').putImageData(M, x, y) }); res[name] = { mid: ['person', 'falcon', 'falconer'].includes(name) ? 0 : MID, w, h, cols, n: shots.length, px: PX, img: a.toDataURL('image/webp', .86), tint: m.toDataURL('image/webp', .8) } }
    cam.up.set(0, 0, -1)
    for (const kind of ['human', 'robot', 'farm']) {
      const mk = color => { const a = A.makeActor({ color, rider: kind === 'farm' ? null : kind }, 0); a.detail(true); a.blink = 0; return a }, w = mk('#ffffff'), k = mk('#000000'), shots = []
      cam.position.set(MID, FAR, 0); cam.lookAt(MID, 0, 0)
      const one = (s, v) => shots.push(both(CW, CH, () => { scene.remove(k.root); scene.add(w.root); A.pose(w, s, v, 0, 0, false) }, () => { scene.remove(w.root); scene.add(k.root); A.pose(k, s, v, 0, 0, false) }))
      one(0, 0); if (kind !== 'farm') { for (let i = 0; i < 8; i++) one(i / 8, 120); for (let i = 0; i < 12; i++) one(i / 12, 400) }
      scene.remove(w.root, k.root); sheet(kind, CW, CH, kind === 'farm' ? 1 : 3, shots)
    }
    const g = c => { const q = new X.Mesh(A.geo('person'), A.material(c, '#d4202c')); q.scale.setScalar(.86); q.castShadow = q.receiveShadow = true; return q }, w = g('#ffffff'), k = g('#000000'); cam.position.set(0, FAR, 0); cam.lookAt(0, 0, 0)
    sheet('person', 20, 20, 1, [both(20, 20, () => { scene.remove(k); scene.add(w) }, () => { scene.remove(w); scene.add(k) })]); scene.remove(w, k)
    // the falconer holding his bird, and the bird alone
    const holder = c => { const q = new X.Group(); for (const n of ['falconer', 'glove']) { const m = new X.Mesh(A.geo(n), A.material(c, '#d4202c')); m.castShadow = m.receiveShadow = true; q.add(m) } const f = NajmFalcon.make(3); f.scale.setScalar(.7); f.position.set(9.7, 36.5, 7); f.rotation.y = -1.15; q.add(f); q.scale.setScalar(.86); return q }, a = holder('#ffffff'), b = holder('#000000'), f = NajmFalcon.make(); f.scale.setScalar(.72)
    sheet('falconer', 36, 36, 1, [both(36, 36, () => { scene.remove(b); scene.add(a) }, () => { scene.remove(a); scene.add(b) })]); scene.remove(a, b); scene.add(f); sheet('falcon', 26, 26, 1, [both(26, 26, () => {}, () => {})]); scene.remove(f)
    // the guide on the cards: the falcon on the glove, seen from the front
    const g3 = new X.Mesh(A.geo('glove'), A.material('#ffffff', '#d4202c')), f3 = NajmFalcon.make(); g3.castShadow = g3.receiveShadow = f3.castShadow = true; f3.scale.setScalar(.58); f3.position.set(9.7, 36.5, 7); f3.rotation.y = -1.2; f3.children[1].rotation.y = -.25; scene.add(g3, f3); sun.position.set(-60, 190, 150); sun.target.position.set(9, 40, 7); scene.add(sun.target)
    const N = 360, M = 270; R.setSize(M * 2, N * 2, false); const c3 = new X.PerspectiveCamera(11.9, M / N, 10, 400); c3.position.set(24, 50, 104); c3.lookAt(8.9, 43.2, 7); R.render(scene, c3); const c = canvas(M, N), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(R.domElement, 0, 0, M, N); res.icon = c.toDataURL('image/webp', .9); return res
  })
  // the guide falcon lives in index.html, as the symbol #falc
  { const f = path.join(ROOT, 'index.html'), h = fs.readFileSync(f, 'utf8'), q = h.replace(/<g id="falc">[^]*?<\/g><\/defs>/, () => `<g id="falc"><image width="75" height="100" href="${out.icon}"/></g></defs>`); if (q === h && !h.includes(out.icon)) throw Error('no #falc in index.html'); fs.writeFileSync(f, q); console.log('guide falcon', Math.round(out.icon.length / 1024) + ' KiB'); if (process.argv[2]) fs.writeFileSync(path.join(process.argv[2], 'falcon-icon.webp'), Buffer.from(out.icon.split(',')[1], 'base64')); delete out.icon }
  fs.writeFileSync(path.join(ROOT, 'sprites2d.js'), '/* Najm Al Sahra: the 3D models photographed from above, for the 2D view. Made by tools/sculpt/sprites.js; do not edit by hand. */\nglobalThis.NajmSprites = ' + JSON.stringify(out) + '\n')
  for (const k in out) { console.log(k, out[k].n, 'pictures', Math.round((out[k].img.length + out[k].tint.length) / 1024) + ' KiB'); if (process.argv[2]) for (const q of ['img', 'tint']) fs.writeFileSync(path.join(process.argv[2], `sp-${k}-${q}.webp`), Buffer.from(out[k][q].split(',')[1], 'base64')) }
  await b.close()
})()
