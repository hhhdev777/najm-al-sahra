// Builds the IU Arena version in arena/ from the website files.
// Arena blocks the microphone and allows no network connections, so the build leaves out
// online.js (online explore and voice chat). Everything else is copied unchanged.
// Run: node tools/build-arena.js
'use strict'
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const OUT = path.join(ROOT, 'arena')

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
const before = html
html = html.replace(/<!-- Online play:[^>]*-->\s*\n/, '')
  .replace(/<meta name="najm-server"[^>]*>\s*\n/, '')
  .replace(/<script src="online\.js"><\/script>\s*\n/, '')
  .replace(' The website version adds online exploring with friends by room code, with push-to-talk voice chat for players aged 10 and up.', '')
if (html === before) throw Error('build-arena: online parts not found in index.html')

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'index.html'), html)
for (const f of ['style.css', 'game.js']) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f))
for (const f of fs.readdirSync(path.join(ROOT, 'fonts'))) fs.copyFileSync(path.join(ROOT, 'fonts', f), path.join(OUT, 'fonts', f))

// Safety net: the Arena build must not contain any network or microphone code.
for (const f of ['index.html', 'game.js', 'style.css']) {
  const s = fs.readFileSync(path.join(OUT, f), 'utf8')
  for (const bad of ['online.js', 'WebSocket', 'RTCPeerConnection', 'getUserMedia', 'fetch(', 'XMLHttpRequest', 'najm-server'])
    if (s.includes(bad)) throw Error(`build-arena: ${f} contains ${bad}`)
}
const files = fs.readdirSync(OUT, { recursive: true }).filter(f => fs.statSync(path.join(OUT, f)).isFile())
console.log(`arena/ built: ${files.length} files`)
