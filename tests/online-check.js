// Checks for online explore and voice chat (website version only). Not part of the game.
// Run from the project folder:  node tests/online-check.js
// Needs: npm install in server/, and Playwright with Chromium.
// It starts the real game server on this computer, then plays with several browser windows.
// The microphone is Chromium's built-in fake microphone (a beeping tone), not a real voice.
'use strict'
const path = require('path')
const http = require('http')
const { spawn } = require('child_process')
const { chromium } = require('playwright')
const WS = require(path.join(__dirname, '..', 'server', 'node_modules', 'ws'))
const PORT = 8800 + Math.floor(Math.random() * 100)
const URL = `http://localhost:${PORT}/`
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 8000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(100) } }

function get(p) { return new Promise(r => http.get(URL.replace(/\/$/, '') + p, res => { res.resume(); r(res.statusCode) }).on('error', () => r(0))) }
function client() {
  return new Promise((res, rej) => {
    const w = new WS(`ws://localhost:${PORT}/ws`), inbox = []
    w.on('message', d => inbox.push(JSON.parse(d.toString())))
    w.on('open', () => res({ w, inbox, send: m => w.send(typeof m === 'string' ? m : JSON.stringify(m)), wait: (t, ms = 2000) => until(() => inbox.find(m => m.t === t), ms) }))
    w.on('error', rej)
  })
}

// ---------- 1. the server on its own ----------
async function serverChecks() {
  ok('server serves the game page', await get('/') === 200)
  ok('server serves fonts', await get('/fonts/baloo-bhaijaan-2-latin-700-normal.woff2') === 200)
  ok('server hides its own code and tests', await get('/server/server.js') === 404 && await get('/tests/online-check.js') === 404 && await get('/%2e%2e/%2e%2e/etc/passwd') === 404 && await get('/arena/index.html') === 404)
  const x = await client(), y = await client()
  x.send({ t: 'create', voice: true }); const j = await x.wait('joined')
  ok('a room gets a 6-character code', j && /^[A-Z2-9]{6}$/.test(j.code), j && j.code)
  y.send({ t: 'join', code: j.code.toLowerCase(), voice: false }); const jy = await y.wait('joined')
  ok('a friend joins with the code', jy && jy.players.length === 1 && !!await x.wait('player'))
  ok('players under 10 get no voice setup data', jy && Array.isArray(jy.ice) && jy.ice.length === 0)
  x.send({ t: 'sig', to: jy.self, d: { sdp: { type: 'offer', sdp: 'x' } } }); x.send({ t: 'talk', on: true })
  x.send({ t: 'phrase', i: 2 }); await sleep(400)
  ok('server never passes voice messages to a player under 10', !y.inbox.some(m => m.t === 'sig' || m.t === 'talk'))
  ok('preset phrases reach everyone', y.inbox.some(m => m.t === 'phrase' && m.i === 2))
  x.send({ t: 'phrase', i: 99 }); x.send({ t: 'pos', x: 'a', y: 1, a: 0, v: 0 }); x.send('{not json'); x.send({ t: 'chat', text: 'hello' }); await sleep(300)
  ok('bad, unknown and free-text messages are dropped', !y.inbox.some(m => m.i === 99 || m.t === 'chat' || (m.t === 'pos' && typeof m.x !== 'number')))
  x.send({ t: 'pos', x: 99999, y: -5, a: 1, v: 5000 }); await sleep(200)
  const pos = y.inbox.filter(m => m.t === 'pos').pop()
  ok('positions are kept inside limits', pos && pos.x === 10000 && pos.y === 0 && pos.v === 1000)
  const big = await client(); let closed = false; big.w.on('close', () => { closed = true }); big.send('x'.repeat(5000)); await until(() => closed, 2000)
  ok('messages over 4 KiB close that connection only', closed && x.w.readyState === 1)
  const z = await client(); z.send({ t: 'join', code: 'ZZZZZZ', voice: true })
  ok('wrong code gets "no room"', (await z.wait('error'))?.e === 'noroom')
  const extra = []; for (let i = 0; i < 6; i++) { const c = await client(); c.send({ t: 'join', code: j.code, voice: false }); await c.wait('joined'); extra.push(c) }
  const n9 = await client(); n9.send({ t: 'join', code: j.code, voice: false })
  ok('a room holds at most 8 players', (await n9.wait('error'))?.e === 'full')
  y.w.close(); ok('others are told when a player leaves', !!await x.wait('left'))
  for (const c of [x, z, big, n9, ...extra]) c.w.close()
}

// ---------- 2. real players in browsers ----------
const SPY = () => {   // test-side spy on the page's connections (not part of the game)
  const P = window.RTCPeerConnection; window.__pcs = []
  window.RTCPeerConnection = function (...a) { const pc = new P(...a); window.__pcs.push(pc); return pc }
  window.RTCPeerConnection.prototype = P.prototype
  const W = window.WebSocket; window.__wss = []
  window.WebSocket = function (...a) { const w = new W(...a); window.__wss.push(w); return w }
  window.WebSocket.prototype = W.prototype; Object.assign(window.WebSocket, { OPEN: 1, CLOSED: 3, CONNECTING: 0, CLOSING: 2 })
}
async function player(browser, age, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: !!opts.touch, isMobile: !!opts.touch, permissions: ['microphone'] })
  await ctx.addInitScript(SPY)
  const page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await page.goto(URL)
  await page.click(`[data-lang=${opts.lang || 'en'}]`); await page.selectOption('#dA', String(age)); await page.click('#bAge')
  await page.waitForSelector('#s-menu.on')
  return { ctx, page, errors }
}
const others = p => p.page.evaluate(() => NajmGame.net.others.map(c => ({ x: c.x, y: c.y, name: c.name, talk: !!c.talk, bub: c.bub && c.bub.txt })))
const energy = p => p.page.evaluate(async () => { let e = 0; for (const pc of __pcs) { if (pc.connectionState === 'closed') continue; (await pc.getStats()).forEach(s => { if (s.type === 'inbound-rtp' && s.kind === 'audio') e += s.totalAudioEnergy || 0 }) } return e })
const connected = p => p.page.evaluate(() => __pcs.filter(pc => pc.connectionState === 'connected').length)
const openPanel = async p => { if (await p.page.isHidden('#roomPanel')) await p.page.click('#roomChip') }

async function browserChecks(browser) {
  const A = await player(browser, 12), B = await player(browser, 12)
  try {
    await A.page.click('#bOnline')
    ok('Online button opens the friends screen', await A.page.isVisible('#s-online.on') && /code/i.test(await A.page.textContent('#oInfo')))
    ok('age 12 is told voice chat is on', /talk with players aged 10/.test(await A.page.textContent('#oVoice')))
    await A.page.click('#oCreate'); await A.page.waitForSelector('#room:not([hidden])')
    const code = await A.page.textContent('#roomCodeBig')
    ok('making a room starts explore with a room code', /^[A-Z2-9]{6}$/.test(code) && await A.page.evaluate(() => NajmGame.mode) === 'explore', code)
    await B.page.click('#bOnline'); await B.page.fill('#oCode', 'abc'); await B.page.click('#oJoin')
    ok('a short code is refused with a message', /6 letters/.test(await B.page.textContent('#oErr')))
    await B.page.fill('#oCode', code.toLowerCase()); await B.page.click('#oJoin'); await B.page.waitForSelector('#room:not([hidden])')
    ok('a friend joins by typing the code', await until(async () => (await others(A)).length === 1 && (await others(B)).length === 1))
    ok('each sees the other\'s preset name (no real names)', (await others(B))[0].name === 'Falcon' && (await others(A))[0].name === 'Oryx')
    const before = (await others(B))[0]
    await A.page.keyboard.down('KeyW'); await sleep(1200); await A.page.keyboard.up('KeyW'); await sleep(500)
    const after = (await others(B))[0]
    ok('camel movement is seen by the friend', Math.hypot(after.x - before.x, after.y - before.y) > 60, Math.round(Math.hypot(after.x - before.x, after.y - before.y)) + ' px')
    // voice
    ok('voice links between two 10+ players', !!await until(async () => await connected(A) === 1 && await connected(B) === 1, 10000))
    await openPanel(A); await openPanel(B)
    ok('mic is off until the player turns it on', /Turn on my mic/.test(await A.page.textContent('#micBtn')))
    await A.page.click('#micBtn'); await B.page.click('#micBtn')
    ok('mic turns on and push-to-talk hint shows', /Turn off my mic/.test(await A.page.textContent('#micBtn')) && /Hold V/.test(await A.page.textContent('#talkHint')))
    await A.page.evaluate(() => document.activeElement.blur())   // keys go to the game, not the mic button
    const e0 = await energy(B); await sleep(1500); const quiet = await energy(B) - e0
    await A.page.keyboard.down('KeyV'); await sleep(300)
    ok('holding V shows "talking" to the friend', !!await until(async () => (await others(B))[0].talk, 3000))
    const e1 = await energy(B); await sleep(1500); const loud = await energy(B) - e1
    await A.page.keyboard.up('KeyV')
    ok('friend hears sound only while V is held', loud > 0.0005 && loud > quiet * 20, `while held ${loud.toExponential(1)}, not held ${quiet.toExponential(1)}`)
    ok('releasing V clears "talking"', !!await until(async () => !(await others(B))[0].talk, 3000))
    await B.page.click('#roster button'); ok('a player can mute someone', /Unmute/.test(await B.page.textContent('#roster button')))
    await B.page.click('#roster button')
    // under 10
    const C = await player(browser, 8)
    try {
      await C.page.click('#bOnline')
      ok('age 8 is told voice chat is for 10 and up', /aged 10 and up/.test(await C.page.textContent('#oVoice')))
      await C.page.fill('#oCode', code); await C.page.click('#oJoin'); await C.page.waitForSelector('#room:not([hidden])')
      await until(async () => (await others(A)).length === 2); await sleep(1500)
      ok('age 8: no mic button, friendly phrases instead', await C.page.isHidden('#voiceBox') && await C.page.locator('#oPhr button').count() === 6)
      ok('age 8: no voice connection at all', await C.page.evaluate(() => __pcs.length) === 0 && await connected(A) === 1)
      await A.page.keyboard.down('KeyV'); await sleep(800)
      ok('age 8 never sees who is talking', !(await others(C)).some(o => o.talk))
      await A.page.keyboard.up('KeyV')
      await openPanel(C); await C.page.click('#oPhr button >> nth=1')
      ok('a preset phrase shows over the camel for others', !!await until(async () => (await others(A)).some(o => o.bub === 'Follow me!')))
      // connection drop and rejoin
      await A.page.evaluate(() => __wss[__wss.length - 1].close())
      ok('after a dropped connection the player rejoins the same room', !!await until(async () => (await A.page.textContent('#roomCodeBig')) === code && (await others(A)).length === 2 && await A.page.evaluate(() => NajmGame.mode) === 'explore', 10000))
      ok('voice comes back after rejoining', !!await until(async () => await connected(A) >= 1 && await connected(B) >= 1, 10000))
      // leaving
      await openPanel(B); await B.page.click('#leaveBtn')
      ok('Leave room goes back to the menu', await B.page.isVisible('#s-menu.on') && await B.page.isHidden('#room'))
      ok('the others see the player leave', !!await until(async () => (await others(A)).length === 1))
      await C.ctx.close()
      ok('closing the window counts as leaving', !!await until(async () => (await others(A)).length === 0))
    } finally { await C.ctx.close().catch(() => {}) }
    for (const [n, p] of [['A', A], ['B', B]]) ok(`player ${n}: no page errors`, p.errors.length === 0, p.errors.join(' | '))
  } finally { await A.ctx.close(); await B.ctx.close() }
}

async function phoneCheck(browser) {
  const H = await player(browser, 11), P = await player(browser, 13, { touch: true, lang: 'ar' })
  try {
    await H.page.click('#bOnline'); await H.page.click('#oCreate'); await H.page.waitForSelector('#room:not([hidden])')
    const code = await H.page.textContent('#roomCodeBig')
    await P.page.click('#bOnline'); await P.page.fill('#oCode', code); await P.page.click('#oJoin'); await P.page.waitForSelector('#room:not([hidden])')
    ok('phone (Arabic): room chip in Arabic', /غرفة/.test(await P.page.textContent('#roomChip')))
    ok('phone (Arabic): friend\'s name in Arabic', !!await until(async () => (await others(P))[0]?.name === 'صقر'))
    await until(async () => await connected(P) === 1, 10000)
    await openPanel(P); await P.page.click('#micBtn'); await P.page.click('#roomChip')
    ok('phone: Talk button appears after turning on the mic', await P.page.isVisible('#tTalk'))
    const box = n => P.page.locator(n).boundingBox()
    const [chip, pad, talk, boost, meter] = [await box('#roomChip'), await box('#pad'), await box('#tTalk'), await box('#tBoost'), await box('#meter')]
    const overlap = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
    ok('phone: Talk button and room chip don\'t cover the joystick, Yalla button or meter', !overlap(talk, pad) && !overlap(talk, boost) && !overlap(chip, pad) && !overlap(chip, meter))
    await P.page.locator('#tTalk').dispatchEvent('pointerdown', { pointerId: 1 })
    ok('phone: holding Talk shows "talking" to the friend', !!await until(async () => (await others(H))[0].talk, 3000))
    await P.page.locator('#tTalk').dispatchEvent('pointerup', { pointerId: 1 })
    ok('phone: letting go stops talking', !!await until(async () => !(await others(H))[0].talk, 3000))
    ok('phone: no sideways scroll', await P.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 5))
    ok('phone and host: no page errors', P.errors.length === 0 && H.errors.length === 0, [...P.errors, ...H.errors].join(' | '))
  } finally { await H.ctx.close(); await P.ctx.close() }
}

// Run last: all test players share one address, and this blocks it for a minute.
async function guessCheck() {
  const host = await client(); host.send({ t: 'create', voice: true }); const j = await host.wait('joined')
  const z = await client()
  for (let i = 0; i < 12; i++) z.send({ t: 'join', code: 'ZZZZZ' + (i % 10), voice: true })
  await until(() => z.inbox.filter(m => m.t === 'error').length >= 12, 3000); z.send({ t: 'join', code: j.code, voice: true }); await sleep(400)
  ok('too many wrong codes: even a right code must wait a minute', z.inbox.filter(m => m.e === 'wait').length >= 2 && !z.inbox.some(m => m.t === 'joined'))
  host.w.close(); z.w.close()
}

(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'server.js')], { env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'inherit'] })
  await until(async () => await get('/') === 200, 8000)
  const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] })
  const timed = (p, ms, n) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(Error(n + ' timed out')), ms))])
  try {
    await timed(serverChecks(), 30000, 'server checks')
    await timed(browserChecks(browser), 120000, 'browser checks')
    await timed(phoneCheck(browser), 60000, 'phone check')
    await timed(guessCheck(), 15000, 'code guessing check')
  } catch (e) { ok('test run', false, e.message) }
  finally { await browser.close(); srv.kill() }
  const failed = results.filter(r => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} online checks passed`)
  process.exit(failed.length ? 1 : 0)
})()
