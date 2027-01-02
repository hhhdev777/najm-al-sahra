// Builds the IU Arena package in arena/ from the website files. Run: node tools/build-arena.js
// It is the same game: index.html, style.css, fonts and game.js are shared. Only the online transport differs:
// the website connects to the game's own server (net-ws.js), Arena uses IU rooms (net-iu.js).
// Arena wants one script, game.js, at the end of body, so arena/game.js = vendor/three.min.js + sprites2d.js + lang/*.js + game.js + models3d.js + camel3d.js + gfx3d.js + falcon3d.js + view3d.js + net-iu.js + online.js + team.js + atlas.js + demo.js.
'use strict'
if (process.env.ARENA_BUILT && require.main !== module) return   // the release already built it; checks running side by side must not rebuild it
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const OUT = path.join(ROOT, 'arena')
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8')

let html = read('index.html')
const before = html
html = html.replace(/<!-- Online play:[^>]*-->\s*\n/, '')
  .replace(/<meta name="najm-server"[^>]*>\s*\n/, '')
  .replace(/<script src="vendor\/three\.min\.js"><\/script>\s*\n/, '')
  .replace(/<script src="(sprites2d|models3d|camel3d|gfx3d|falcon3d|view3d)\.js"><\/script>\s*\n/g, '')
  .replace(/<script src="lang\/[a-z-]+\.js"><\/script>\s*\n/g, '')
  .replace(/<script src="net-ws\.js"><\/script>\s*\n/, '')
  .replace(/<script src="online\.js"><\/script>\s*\n/, '')
  .replace(/<script src="team\.js"><\/script>\s*\n/, '')
  .replace(/<script src="atlas\.js"><\/script>\s*\n/, '')
  .replace(/<script src="demo\.js"><\/script>\s*\n/, '')
if (html === before || /lang\/|net-ws|online\.js|team\.js|demo\.js|atlas\.js|najm-server|[23]d\.js|three\.min/.test(html)) throw Error('build-arena: website-only parts not found or not removed in index.html')

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'index.html'), html)
fs.copyFileSync(path.join(ROOT, 'style.css'), path.join(OUT, 'style.css'))
fs.writeFileSync(path.join(OUT, 'game.js'), [read('vendor/three.min.js'), read('sprites2d.js'), ...['en', 'ru', 'ar', 'es'].flatMap(c => [read(`lang/${c}.js`), read(`lang/${c}-atlas.js`)]), read('game.js'), read('models3d.js'), read('camel3d.js'), read('gfx3d.js'), read('falcon3d.js'), read('view3d.js'), read('net-iu.js'), read('online.js'), read('team.js'), read('atlas.js'), read('demo.js')].join('\n'))
for (const f of fs.readdirSync(path.join(ROOT, 'fonts'))) fs.copyFileSync(path.join(ROOT, 'fonts', f), path.join(OUT, 'fonts', f))

fs.cpSync(path.join(ROOT, 'photos'), path.join(OUT, 'photos'), { recursive: true })

// Safety net: Arena allows no direct network connections or code generation.
for (const f of ['index.html', 'game.js', 'style.css']) {
  const s = fs.readFileSync(path.join(OUT, f), 'utf8')
  for (const bad of ['WebSocket', 'RTCPeerConnection', 'getUserMedia', 'fetch(', 'XMLHttpRequest', 'najm-server', 'new Worker', 'eval(', 'new Function'])
    if (s.includes(bad)) throw Error(`build-arena: ${f} contains ${bad}`)
}
const files = fs.readdirSync(OUT, { recursive: true }).filter(f => fs.statSync(path.join(OUT, f)).isFile())
console.log(`arena/ built: ${files.length} files`)
