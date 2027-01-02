// Records the trailer on this computer: plays demo.js in a browser without a window and saves tests/out/demo/najm-al-sahra-demo.mp4 (no sound).
// Run: node tools/render-demo.js            all scenes        node tools/render-demo.js 3 7      only scenes 3 and 7
//      node tools/render-demo.js --every=15 ...               one picture in fifteen as JPG files, for a quick look (no film)
// Two recordings of the same version print the same fingerprints.
// Needs Playwright with Chromium, and ffmpeg for the film.
'use strict'
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), crypto = require('crypto'), { chromium } = require('playwright')
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'tests', 'out', 'demo'), args = process.argv.slice(2), every = +(args.find(a => a.startsWith('--every=')) || '').slice(8) || 0, only = args.filter(a => /^\d+$/.test(a)).map(Number)
;(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const b = await chromium.launch(), page = async () => { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => { console.error('page error: ' + e.message); process.exitCode = 1 }); await p.addInitScript(() => { globalThis.IUArenaRecording = true }); await p.goto('file://' + path.join(ROOT, 'arena', 'index.html')); await p.waitForFunction(() => globalThis.IUArenaDemo); return p }
  const first = await page(), demo = await first.evaluate(() => ({ bpm: IUArenaDemo.bpm, scenes: IUArenaDemo.scenes })); let beats = 0
  const jobs = demo.scenes.map((s, i) => { const a = Math.round(beats * 1800 / demo.bpm); beats += s.beats; return { i, s, n: Math.round(beats * 1800 / demo.bpm) - a } }).filter(j => !only.length || only.includes(j.i)), t0 = Date.now(), list = [...jobs]
  const work = async p => { for (let j; (j = list.shift());) {
    const file = path.join(OUT, `scene-${String(j.i).padStart(2, '0')}-${j.s.tag}.mp4`), ff = every ? null : spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', file], { stdio: ['pipe', 'inherit', 'inherit'] }), end = ff && new Promise((ok, no) => { ff.on('close', c => c ? no(Error('ffmpeg ' + c)) : ok()); ff.on('error', no) })
    const sum = crypto.createHash('sha256'); for (let f = 0; f < j.n; f++) { const keep = !every || f % every === 0 || f === j.n - 1, d = await p.evaluate(async ([i, f, n, keep]) => { const c = await IUArenaDemo.draw(i, f, n); return keep ? c.toDataURL('image/jpeg', .94) : null }, [j.i, f, j.n, keep]); if (!keep) continue; const buf = Buffer.from(d.slice(23), 'base64'); sum.update(buf); if (ff) { if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)) } else fs.writeFileSync(path.join(OUT, `s${String(j.i).padStart(2, '0')}-${String(f).padStart(3, '0')}.jpg`), buf) }
    if (ff) { ff.stdin.end(); await end } j.file = file; console.log(`${j.s.tag}: ${j.n} pictures, ${((Date.now() - t0) / 1000).toFixed(0)} s, fingerprint ${sum.digest('hex').slice(0, 16)}`)
  } }
  await Promise.all([work(first), page().then(work)]); await b.close()
  if (every) return; const txt = path.join(OUT, 'list.txt'), film = path.join(OUT, 'najm-al-sahra-demo.mp4'); fs.writeFileSync(txt, jobs.map(j => `file '${j.file}'`).join('\n')); await new Promise((ok, no) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', txt, '-c', 'copy', '-movflags', '+faststart', film], { stdio: 'inherit' }).on('close', c => c ? no(Error('ffmpeg ' + c)) : ok())); console.log(film)
})().catch(e => { console.error(e.message); process.exit(1) })
