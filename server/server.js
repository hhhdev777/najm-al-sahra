// Najm Al Sahra online server: serves the game page and runs "explore with friends" rooms.
// It relays camel positions, preset phrases and the setup messages for voice chat.
// Voice audio itself goes directly between players (WebRTC); it never passes through or is stored here.
'use strict'
const http = require('http')
const fs = require('fs')
const path = require('path')
const { WebSocketServer } = require('ws')

const PORT = +process.env.PORT || 8080
const GAME = path.join(__dirname, '..')
const MAX_PLAYERS = 8
const MAX_MSG = 4096          // bytes per message
const MAX_RATE = 40           // messages per second per player
const PHRASES = 6             // preset explore phrases in online.js
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const MAX_WRONG = 10          // wrong room codes per address per minute, so codes can't be guessed
// Behind a proxy (most hosting services), set TRUST_PROXY=1 so each player's own address is used.
const TRUST_PROXY = process.env.TRUST_PROXY === '1'
// STUN/TURN servers for voice between players on different networks, as JSON, e.g.
// ICE_SERVERS='[{"urls":"turn:turn.example.org:3478","username":"u","credential":"p"}]'
let ICE = []
try { const v = JSON.parse(process.env.ICE_SERVERS || '[]'); if (Array.isArray(v)) ICE = v } catch { console.error('ICE_SERVERS is not valid JSON; voice will only work on the same network') }

// ---------- static files: only the game itself ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' }
const PUBLIC = new Set(['index.html', 'style.css', 'game.js', 'online.js'])
function staticFile(req, res) {
  let p = decodeURIComponent((req.url || '/').split('?')[0])
  if (p === '/') p = '/index.html'
  const rel = p.replace(/^\/+/, '')
  const okPath = PUBLIC.has(rel) || /^fonts\/[A-Za-z0-9._-]+\.(woff2|txt)$/.test(rel)
  if (!okPath || rel.includes('..')) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found') }
  fs.readFile(path.join(GAME, rel), (err, buf) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found') }
    res.writeHead(200, { 'content-type': TYPES[path.extname(rel)] || 'application/octet-stream', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' })
    res.end(buf)
  })
}

// ---------- rooms ----------
const rooms = new Map()       // code -> Map(id -> player)
let nextId = 1
function newCode() {
  for (;;) { let c = ''; for (let i = 0; i < 6; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]; if (!rooms.has(c)) return c }
}
const info = p => ({ id: p.id, slot: p.slot, voice: p.voice })
const send = (p, m) => { if (p.ws.readyState === 1) p.ws.send(JSON.stringify(m)) }
function others(p, fn) { const r = rooms.get(p.room); if (r) for (const q of r.values()) if (q !== p) fn(q) }
const wrong = new Map()       // address -> {n, since}
function tooManyWrong(addr) { const w = wrong.get(addr); return !!w && Date.now() - w.since < 60000 && w.n >= MAX_WRONG }
function noteWrong(addr) { const now = Date.now(); let w = wrong.get(addr); if (!w || now - w.since >= 60000) { w = { n: 0, since: now }; wrong.set(addr, w) } w.n++ }
setInterval(() => { const now = Date.now(); for (const [a, w] of wrong) if (now - w.since >= 60000) wrong.delete(a) }, 60000).unref()
function enter(p, code) {
  if (tooManyWrong(p.addr)) return send(p, { t: 'error', e: 'wait' })
  const r = rooms.get(code)
  if (!r) { noteWrong(p.addr); return send(p, { t: 'error', e: 'noroom' }) }
  if (r.size >= MAX_PLAYERS) return send(p, { t: 'error', e: 'full' })
  const used = new Set([...r.values()].map(q => q.slot)); let slot = 0; while (used.has(slot)) slot++
  p.room = code; p.slot = slot; r.set(p.id, p)
  send(p, { t: 'joined', code, self: p.id, slot, players: [...r.values()].filter(q => q !== p).map(info), ice: p.voice ? ICE : [] })
  others(p, q => send(q, { t: 'player', p: info(p) }))
}
function leave(p) {
  const r = rooms.get(p.room); if (!r) return
  r.delete(p.id); for (const q of r.values()) send(q, { t: 'left', id: p.id })
  if (!r.size) rooms.delete(p.room)
  p.room = null
}
const num = (v, lo, hi) => typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : null

function handle(p, m) {
  if (!m || typeof m !== 'object' || typeof m.t !== 'string') return
  if (!p.room) {
    if (m.t !== 'create' && m.t !== 'join') return
    p.voice = m.voice === true            // only players aged 10+ ask for voice
    if (m.t === 'create') { const code = newCode(); rooms.set(code, new Map()); return enter(p, code) }
    const code = typeof m.code === 'string' ? m.code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) : ''
    return enter(p, code)
  }
  switch (m.t) {
    case 'pos': {
      const x = num(m.x, 0, 10000), y = num(m.y, 0, 10000), a = num(m.a, -10, 10), v = num(m.v, 0, 1000)
      if (x === null || y === null || a === null || v === null) return
      return others(p, q => send(q, { t: 'pos', id: p.id, x, y, a, v }))
    }
    case 'phrase': {
      if (!Number.isInteger(m.i) || m.i < 0 || m.i >= PHRASES) return
      return others(p, q => send(q, { t: 'phrase', id: p.id, i: m.i }))
    }
    case 'talk': {        // push-to-talk light, shared only between voice players
      if (!p.voice || typeof m.on !== 'boolean') return
      return others(p, q => { if (q.voice) send(q, { t: 'talk', id: p.id, on: m.on }) })
    }
    case 'sig': {         // WebRTC setup, only between two voice players in the same room
      const r = rooms.get(p.room), q = r && r.get(m.to)
      if (!p.voice || !q || !q.voice || q === p || !m.d || typeof m.d !== 'object') return
      return send(q, { t: 'sig', from: p.id, d: m.d })
    }
    case 'leave': return leave(p)
  }
}

const server = http.createServer(staticFile)
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: MAX_MSG })
wss.on('connection', (ws, req) => {
  const fwd = TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  const p = { ws, id: nextId++, room: null, slot: 0, voice: false, win: 0, count: 0, addr: fwd || req.socket.remoteAddress || '?' }
  ws.on('pong', () => { ws._najmDead = false })
  ws.on('message', (data, isBinary) => {
    const now = Date.now(); if (now - p.win > 1000) { p.win = now; p.count = 0 }
    if (++p.count > MAX_RATE || isBinary) return
    let m; try { m = JSON.parse(data.toString()) } catch { return }
    handle(p, m)
  })
  ws.on('close', () => leave(p))
  ws.on('error', () => {})
})
const beat = setInterval(() => { for (const ws of wss.clients) { if (ws._najmDead) { ws.terminate(); continue } ws._najmDead = true; ws.ping() } }, 20000)
wss.on('close', () => clearInterval(beat))

server.listen(PORT, () => console.log(`Najm Al Sahra server on http://localhost:${PORT}`))
module.exports = server
