// Najm Al Sahra online server: serves the game page and runs the online rooms:
// "explore with friends" and team races (private rooms with a code, or public rooms for random players).
// It checks and relays camel positions, race messages and preset phrases. There is no free chat and no voice.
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

// ---------- static files: only the game itself ----------
const TYPES = { '.jpg': 'image/jpeg', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' }
const PUBLIC = new Set(['index.html', 'style.css', 'game.js', 'online.js', 'net-ws.js', 'team.js', 'demo.js', 'atlas.js', 'view3d.js', 'camel3d.js', 'gfx3d.js', 'falcon3d.js', 'models3d.js', 'sprites2d.js', 'lang/en.js', 'lang/ru.js', 'lang/ar.js', 'lang/es.js', 'lang/en-atlas.js', 'lang/ru-atlas.js', 'lang/ar-atlas.js', 'lang/es-atlas.js', 'vendor/three.min.js'])
function staticFile(req, res) {
  let p = decodeURIComponent((req.url || '/').split('?')[0])
  if (p === '/') p = '/index.html'
  const rel = p.replace(/^\/+/, '')
  const okPath = PUBLIC.has(rel) || /^photos\/[a-z]+\.jpg$/.test(rel) || /^fonts\/[A-Za-z0-9._-]+\.(woff2|txt)$/.test(rel)
  if (!okPath || rel.includes('..')) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found') }
  fs.readFile(path.join(GAME, rel), (err, buf) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found') }
    res.writeHead(200, { 'content-type': TYPES[path.extname(rel)] || 'application/octet-stream', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' })
    res.end(buf)
  })
}

// ---------- rooms ----------
const rooms = new Map()       // code -> Map(id -> player) with .kind ('explore' or 'team'), .pub (random players) and .racing
let nextId = 1
// Friends' rooms have 4 numbers, easy to say and type. Rooms for random players get letters, so nobody can type their way in.
function newCode(pub) {
  for (let k = 0; k < 400; k++) { const c = pub ? 'P' + Array.from({ length: 7 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('') : String(1000 + Math.floor(Math.random() * 9000)); if (!rooms.has(c)) return c }
  return null                        // nearly every number is in use
}
const info = p => ({ id: p.id, slot: p.slot })
const send = (p, m) => { if (p.ws.readyState === 1) p.ws.send(JSON.stringify(m)) }
function others(p, fn) { const r = rooms.get(p.room); if (r) for (const q of r.values()) if (q !== p) fn(q) }
const wrong = new Map()       // address -> {n, since}
function tooManyWrong(addr) { const w = wrong.get(addr); return !!w && Date.now() - w.since < 60000 && w.n >= MAX_WRONG }
function noteWrong(addr) { const now = Date.now(); let w = wrong.get(addr); if (!w || now - w.since >= 60000) { w = { n: 0, since: now }; wrong.set(addr, w) } w.n++ }
setInterval(() => { const now = Date.now(); for (const [a, w] of wrong) if (now - w.since >= 60000) wrong.delete(a) }, 60000).unref()
const hostOf = r => r.keys().next().value          // the player who has been in the room longest
function open(kind, pub) { const code = newCode(pub); if (!code) return null; const r = new Map(); r.kind = kind; r.pub = pub; r.racing = false; rooms.set(code, r); return code }
function enter(p, code, kind) {
  if (code === null) return send(p, { t: 'error', e: 'failed' })
  if (tooManyWrong(p.addr)) return send(p, { t: 'error', e: 'wait' })
  const r = rooms.get(code)
  if (!r || r.kind !== kind) { noteWrong(p.addr); return send(p, { t: 'error', e: 'noroom' }) }
  if (r.size >= MAX_PLAYERS) return send(p, { t: 'error', e: 'full' })
  const used = new Set([...r.values()].map(q => q.slot)); let slot = 0; while (used.has(slot)) slot++
  p.room = code; p.slot = slot; r.set(p.id, p)
  send(p, { t: 'joined', code, self: p.id, slot, host: hostOf(r), players: [...r.values()].filter(q => q !== p).map(info) })
  others(p, q => send(q, { t: 'player', p: info(p) }))
}
function leave(p) {
  const r = rooms.get(p.room); if (!r) return
  const was = hostOf(r); r.delete(p.id); for (const q of r.values()) send(q, { t: 'left', id: p.id })
  if (r.size && was === p.id) for (const q of r.values()) send(q, { t: 'host', id: hostOf(r) })
  if (!r.size) rooms.delete(p.room)
  p.room = null
}
const num = (v, lo, hi) => typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : null

// ---------- team race messages: checked field by field, never passed on as they came ----------
const TRACKS = ['oval', 'wadi', 'fort', 'dunes']
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi
const state = (c, extra) => {        // one camel: [index, x, y, angle, speed, boost (1) + in the air (2), finish time, ...]
  if (!Array.isArray(c) || c.length !== 7 + extra || !int(c[0], 0, 7) || c.some(v => typeof v !== 'number' || !Number.isFinite(v))) return null
  return c.map((v, i) => i === 0 ? v : Math.min(20000, Math.max(-20000, v)))
}
const list = (a, max, f) => { if (!Array.isArray(a) || a.length > max) return null; const r = a.map(f); return r.includes(null) ? null : r }
const race = m => TRACKS.includes(m.track) && int(m.laps, 1, 3) && int(m.sun, 0, 1)
const RACE = {
  pick: m => int(m.team, 0, 1) ? { team: m.team } : null,
  away: () => ({}),
  here: m => int(m.rid, 0, 1e9) ? { rid: m.rid } : null,
  lobby: m => {
    const teams = list(m.teams, 8, e => Array.isArray(e) && int(e[0], 0, 7) && int(e[1], 0, 1) ? [e[0], e[1]] : null)
    return teams && race(m) && int(m.racing, 0, 1) && int(m.rid, 0, 1e9) && int(m.go, -1, 60) ? { track: m.track, laps: m.laps, sun: m.sun, teams, racing: m.racing, rid: m.rid, go: m.go } : null
  },
  start: m => {
    const grid = list(m.grid, 8, e => Array.isArray(e) && int(e[0], -1, 7) && int(e[1], 0, 1) && int(e[2], 0, 7) ? [e[0], e[1], e[2]] : null)
    return grid && grid.length === 8 && race(m) && int(m.rid, 1, 1e9) ? { rid: m.rid, track: m.track, laps: m.laps, sun: m.sun, grid } : null
  },
  rp: m => { const c = int(m.rid, 1, 1e9) && state(m.c, 0); return c ? { rid: m.rid, c } : null },
  cpu: m => { const c = int(m.rid, 1, 1e9) && list(m.c, 8, e => state(e, 0)); return c ? { rid: m.rid, c } : null },
  sync: m => { const c = int(m.rid, 1, 1e9) && int(m.to, 0, 7) && num(m.tm, -10, 3600) !== null && list(m.c, 8, e => state(e, 2)); return c && c.length === 8 ? { rid: m.rid, to: m.to, tm: num(m.tm, -10, 3600), c } : null },
  end: m => int(m.rid, 1, 1e9) && Array.isArray(m.order) && m.order.length === 8 && m.order.every(i => int(i, 0, 7)) && new Set(m.order).size === 8 ? { rid: m.rid, order: m.order.slice() } : null
}
function quickRoom() {               // random players: fill waiting rooms first, then rooms with a race on, then a new room
  let busy = null
  for (const [code, r] of rooms) if (r.kind === 'team' && r.pub && r.size < MAX_PLAYERS) { if (!r.racing) return code; busy = busy || code }
  return busy || open('team', true)
}

function handle(p, m) {
  if (!m || typeof m !== 'object' || typeof m.t !== 'string') return
  if (!p.room) {
    const kind = m.kind === 'team' ? 'team' : 'explore'
    if (m.t === 'create') return enter(p, open(kind, false), kind)
    if (m.t === 'quick') return kind === 'team' ? enter(p, quickRoom(), kind) : undefined
    if (m.t !== 'join') return
    const code = typeof m.code === 'string' ? m.code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) : ''
    return enter(p, code, kind)
  }
  const r = rooms.get(p.room)
  if (r.kind === 'team' && Object.hasOwn(RACE, m.t)) {
    const out = RACE[m.t](m); if (!out || !int(m.n, 1, 1e9)) return
    if (m.t === 'start') r.racing = true
    if (m.t === 'end') r.racing = false
    return others(p, q => send(q, { t: m.t, id: p.id, n: m.n, ...out }))
  }
  switch (m.t) {
    case 'pos': {
      const x = num(m.x, 0, 10000), y = num(m.y, 0, 10000), a = num(m.a, -10, 10), v = num(m.v, 0, 1000)
      if (x === null || y === null || a === null || v === null) return
      const n = Number.isInteger(m.n) && m.n > 0 ? m.n : 0
      return others(p, q => send(q, { t: 'pos', id: p.id, x, y, a, v, ...(m.j === 1 ? { j: 1 } : {}), n }))
    }
    case 'phrase': {
      if (!Number.isInteger(m.i) || m.i < 0 || m.i >= PHRASES) return
      const n = Number.isInteger(m.n) && m.n > 0 ? m.n : 0
      return others(p, q => send(q, { t: 'phrase', id: p.id, i: m.i, n }))
    }
    case 'leave': return leave(p)
  }
}

const server = http.createServer(staticFile)
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: MAX_MSG })
wss.on('connection', (ws, req) => {
  const fwd = TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  const p = { ws, id: nextId++, room: null, slot: 0, win: 0, count: 0, addr: fwd || req.socket.remoteAddress || '?' }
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
