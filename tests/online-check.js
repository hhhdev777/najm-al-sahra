// Checks for online explore on the website version (the game's own server). Not part of the game.
// Run from the project folder:  node tests/online-check.js   (needs: npm install in server/, and Playwright with Chromium)
// It starts the real game server on this computer, then plays with several browser windows.
// The IU Arena build's rooms are checked in tests/iu-check.js.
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
  ok('server serves the game page and its scripts', await get('/') === 200 && await get('/online.js') === 200 && await get('/net-ws.js') === 200 && (await Promise.all(['view3d', 'camel3d', 'models3d', 'sprites2d', 'demo', 'lang/en', 'lang/ru', 'lang/ar', 'lang/es'].map(f => get(`/${f}.js`)))).every(c => c === 200) && await get('/vendor/three.min.js') === 200)
  ok('server serves the photos', await get('/photos/fort.jpg') === 200 && await get('/photos/../server/server.js') === 404)
  ok('server serves fonts', await get('/fonts/baloo-bhaijaan-2-latin-700-normal.woff2') === 200)
  ok('server hides its own code, tests and the Arena build', await get('/server/server.js') === 404 && await get('/tests/online-check.js') === 404 && await get('/%2e%2e/%2e%2e/etc/passwd') === 404 && await get('/arena/index.html') === 404 && await get('/net-iu.js') === 404)
  const x = await client(), y = await client()
  x.send({ t: 'create' }); const j = await x.wait('joined')
  ok('a room gets a 4-digit code', j && /^[1-9]\d{3}$/.test(j.code), j && j.code)
  const rnd = await client(); rnd.send({ t: 'quick', kind: 'team' }); const jr = await rnd.wait('joined'); ok('a random players\' room has no number that could be typed', !!jr && !/^\d+$/.test(jr.code), jr && jr.code); rnd.w.close()
  y.send({ t: 'join', code: j.code }); const jy = await y.wait('joined')
  ok('a friend joins with the code', jy && jy.players.length === 1 && !!await x.wait('player'))
  x.send({ t: 'phrase', i: 2, n: 1 }); await sleep(300)
  ok('preset phrases reach everyone, with their number', y.inbox.some(m => m.t === 'phrase' && m.i === 2 && m.n === 1))
  x.send({ t: 'phrase', i: 99 }); x.send({ t: 'pos', x: 'a', y: 1, a: 0, v: 0 }); x.send('{not json'); x.send({ t: 'chat', text: 'hello' }); x.send({ t: 'sig', to: jy.self, d: {} }); x.send({ t: 'talk', on: true }); await sleep(300)
  ok('bad, unknown, free-text and voice messages are dropped', !y.inbox.some(m => m.i === 99 || ['chat', 'sig', 'talk'].includes(m.t) || (m.t === 'pos' && typeof m.x !== 'number')))
  x.send({ t: 'pos', x: 99999, y: -5, a: 1, v: 5000, n: 2 }); await sleep(200)
  const pos = y.inbox.filter(m => m.t === 'pos').pop()
  ok('positions are kept inside limits', pos && pos.x === 10000 && pos.y === 0 && pos.v === 1000)
  const big = await client(); let closed = false; big.w.on('close', () => { closed = true }); big.send('x'.repeat(5000)); await until(() => closed, 2000)
  ok('messages over 4 KiB close that connection only', closed && x.w.readyState === 1)
  const z = await client(); z.send({ t: 'join', code: '0999' })
  ok('wrong code gets "no room"', (await z.wait('error'))?.e === 'noroom')
  const extra = []; for (let i = 0; i < 6; i++) { const c = await client(); c.send({ t: 'join', code: j.code }); await c.wait('joined'); extra.push(c) }
  const n9 = await client(); n9.send({ t: 'join', code: j.code })
  ok('a room holds at most 8 players', (await n9.wait('error'))?.e === 'full')
  y.w.close(); ok('others are told when a player leaves', !!await x.wait('left'))
  for (const c of [x, z, big, n9, ...extra]) c.w.close()
}

// ---------- 2. real players in browsers ----------
async function player(browser, age, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: !!opts.touch, isMobile: !!opts.touch })
  const page = await ctx.newPage(), errors = [], sockets = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  // Passes the game's connection through unchanged; the test can cut it to imitate a network drop.
  await page.routeWebSocket(/\/ws$/, ws => { ws.connectToServer(); sockets.push(ws) })
  await page.goto(URL)
  await page.click(`[data-lang=${opts.lang || 'en'}]`); await page.selectOption('#dA', String(age)); await page.click('#bAge')
  await page.waitForSelector('#s-menu.on')
  return { ctx, page, errors, sockets }
}
const others = p => p.page.evaluate(() => NajmGame.net.others.map(c => ({ x: c.x, y: c.y, name: c.name, bub: c.bub && c.bub.txt })))
const openPanel = async p => { if (await p.page.isHidden('#roomPanel')) await p.page.click('#roomChip') }

async function browserChecks(browser) {
  const A = await player(browser, 12), B = await player(browser, 8)
  try {
    await A.page.click('#bOnline')
    ok('Online button opens the friends screen', await A.page.isVisible('#s-online.on') && /code/i.test(await A.page.textContent('#oInfo')))
    ok('the screen says rooms use friendly phrases', /friendly phrases/.test(await A.page.textContent('#s-online')))
    await A.page.click('#oCreate'); await A.page.waitForSelector('#room:not([hidden])')
    const code = await A.page.textContent('#roomCodeBig')
    ok('making a room starts explore with a room code', /^[1-9]\d{3}$/.test(code) && await A.page.evaluate(() => NajmGame.mode) === 'explore', code)
    await B.page.click('#bOnline'); await B.page.fill('#oCode', '12a'); await B.page.click('#oJoin')
    ok('a short code is refused with a message', /4 numbers/.test(await B.page.textContent('#oErr')))
    await B.page.fill('#oCode', code); await B.page.click('#oJoin'); await B.page.waitForSelector('#room:not([hidden])')
    ok('a friend (age 8) joins by typing the code', await until(async () => (await others(A)).length === 1 && (await others(B)).length === 1))
    ok('each sees the other\'s preset name (no real names)', (await others(B))[0].name === 'Falcon' && (await others(A))[0].name === 'Oryx')
    ok('no voice controls anywhere', await A.page.locator('#micBtn, #tTalk').count() === 0)
    const before = (await others(B))[0]
    await A.page.keyboard.down('KeyW'); await sleep(1200); await A.page.keyboard.up('KeyW'); await sleep(500)
    const after = (await others(B))[0]
    ok('camel movement is seen by the friend', Math.hypot(after.x - before.x, after.y - before.y) > 60, Math.round(Math.hypot(after.x - before.x, after.y - before.y)) + ' px')
    await openPanel(B); await B.page.click('#oPhr button >> nth=1')
    ok('a preset phrase shows over the camel for others', !!await until(async () => (await others(A)).some(o => o.bub === 'Follow me!')))
    ok('the IU test hook received() counts handled phrases here too', await A.page.evaluate(() => IUArenaTest.received()) === 1)
    // network drop and rejoin
    await A.sockets[A.sockets.length - 1].close()
    ok('a dropped connection pauses the game', !!await until(async () => await A.page.evaluate(() => NajmGame.cur) === 'pause', 3000))
    await A.page.click('#bResume')
    ok('after a dropped connection the player rejoins the same room', !!await until(async () => (await A.page.textContent('#roomCodeBig')) === code && (await others(A)).length === 1 && A.sockets.length === 2 && await A.page.evaluate(() => NajmGame.mode) === 'explore', 10000))
    await openPanel(B); await B.page.click('#leaveBtn')
    ok('Leave room goes back to the menu', await B.page.isVisible('#s-menu.on') && await B.page.isHidden('#room'))
    ok('the others see the player leave', !!await until(async () => (await others(A)).length === 0))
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
    const box = n => P.page.locator(n).boundingBox()
    const [chip, pad, boost, meter] = [await box('#roomChip'), await box('#pad'), await box('#tBoost'), await box('#meter')]
    const overlap = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
    ok('phone: room chip doesn\'t cover the joystick, Yalla button or meter', !overlap(chip, pad) && !overlap(chip, boost) && !overlap(chip, meter))
    ok('phone: no sideways scroll', await P.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 5))
    ok('phone and host: no page errors', P.errors.length === 0 && H.errors.length === 0, [...P.errors, ...H.errors].join(' | '))
  } finally { await H.ctx.close(); await P.ctx.close() }
}

// Run last: all test players share one address, and this blocks it for a minute.
async function guessCheck() {
  const host = await client(); host.send({ t: 'create' }); const j = await host.wait('joined')
  const z = await client()
  for (let i = 0; i < 12; i++) z.send({ t: 'join', code: '000' + (i % 10) })
  await until(() => z.inbox.filter(m => m.t === 'error').length >= 12, 3000); z.send({ t: 'join', code: j.code }); await sleep(400)
  ok('too many wrong codes: even a right code must wait a minute', z.inbox.filter(m => m.e === 'wait').length >= 2 && !z.inbox.some(m => m.t === 'joined'))
  host.w.close(); z.w.close()
}

(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'server.js')], { env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'inherit'] })
  await until(async () => await get('/') === 200, 8000)
  const browser = await chromium.launch()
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
