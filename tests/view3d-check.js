// Checks for the 3D view on the exact IU Arena build. Not part of the game.
// Run from the project folder:  node tests/view3d-check.js   (needs Playwright with Chromium)
'use strict'
const path = require('path')
const { chromium } = require('playwright')
require('../tools/build-arena.js')
const ARENA = 'file://' + path.join(__dirname, '..', 'arena', 'index.html')
const results = []
const ok = (name, pass, info = '') => { results.push(pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 8000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(80) } }
async function open(browser, o = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 720 } }, o)), page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await ctx.route(/^https?:/, r => { errors.push('external request'); return r.abort() }); await page.goto(ARENA)
  await page.click('[data-lang=en]'); await page.selectOption('#dA', '12'); await page.click('#bAge'); await page.waitForSelector('#s-menu.on'); return { ctx, page, errors }
}
const is3d = p => p.evaluate(() => document.getElementById('cv3').checkVisibility() && NajmGame.gfx.v3.info.triangles > 10000)
const me = p => p.evaluate(() => { const c = NajmGame.player, i = NajmGame.gfx.v3.info; return { x: c.x, y: c.y, a: c.a, v: c.v, cam: i.camera, ox: i.ox, oy: i.oy, locked: i.locked } })
// how far the camera is behind the camel's back, in its own direction (negative = behind)
const behind = s => (s.cam[0] - s.x) * Math.cos(s.a) + (s.cam[2] - s.y) * Math.sin(s.a)

async function desktop(b) {
  const { ctx, page: p, errors } = await open(b)
  ok('the game starts in 2D', !await p.isVisible('#cv3') && await p.getAttribute('#s-menu [data-view="2d"]', 'aria-pressed') === 'true')
  ok('every menu button is inside the 1280x720 screen', await p.evaluate(() => [...document.querySelectorAll('#s-menu button')].every(e => e.getBoundingClientRect().bottom <= innerHeight)))
  ok('the menu asks "Choose your view" with two big picture buttons above Race', await p.evaluate(() => { const c = [...document.querySelectorAll('#s-menu .vcard')], r = c.map(e => e.getBoundingClientRect()); return document.querySelector('#s-menu .viewpick h2').textContent === 'Choose your view' && c.length === 2 && r.every(q => q.height >= 60 && q.width >= 200 && q.bottom <= document.getElementById('bRace').getBoundingClientRect().top) }))
  for (const [name, openIt, back] of [['setup', '#bRace', '#s-setup [data-back]'], ['set', '#bSet', '#s-set [data-back]']]) { await p.click(openIt); ok(`the view choice is on the ${name} screen without scrolling`, await p.evaluate(n => [...document.querySelectorAll(`#s-${n} .vcard`)].filter(e => e.checkVisibility() && e.getBoundingClientRect().bottom <= innerHeight).length, name) === 2); if (name === 'setup') ok('race setup fits a 1280x720 screen without scrolling', await p.evaluate(() => { const e = document.getElementById('s-setup'); return e.scrollHeight <= e.clientHeight })); await p.click(back) }
  await p.click('#s-menu [data-view="3d"]')
  ok('3D can be chosen on the menu', !!await until(() => is3d(p)))
  await p.click('#bExplore'); await sleep(600)
  let s = await me(p); ok('3D: the camera is behind and above the camel', behind(s) < -90 && s.cam[1] > 60, JSON.stringify([Math.round(behind(s)), Math.round(s.cam[1])]))
  await p.keyboard.down('KeyW'); await p.keyboard.down('KeyD'); await until(async () => (await me(p)).a - s.a > .5, 15000); await p.keyboard.up('KeyD'); await until(async () => { const q = await me(p); return Math.hypot(q.x - s.x, q.y - s.y) > 80 && behind(q) < -90 }, 15000); await p.keyboard.up('KeyW')
  const s2 = await me(p); ok('3D: W rides, D turns right and the camera follows round', Math.hypot(s2.x - s.x, s2.y - s.y) > 60 && s2.a - s.a > .3 && behind(s2) < -90, `turned ${(s2.a - s.a).toFixed(2)}`)
  // looking around with the mouse
  await until(async () => (await me(p)).v < 5, 8000); await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.up()
  const locked = !!await until(async () => (await me(p)).locked, 3000); ok('3D: a click captures the mouse', locked)
  // The test tool cannot move a captured mouse, so the movement events themselves are simulated here.
  const turn = (dx, n) => p.evaluate(([dx, n]) => { for (let i = 0; i < n; i++) dispatchEvent(new PointerEvent('pointermove', { movementX: dx, pointerType: 'mouse' })); return NajmGame.gfx.v3.info.ox }, [dx, n])
  const o0 = await turn(0, 1), o1 = await turn(60, 40), o2 = await turn(-60, 80)
  ok('3D: no jump when the mouse is captured', Math.abs(o0) < .2, o0.toFixed(2))
  ok('3D: the mouse turns the view both ways without a limit (simulated movement)', o1 - o0 > 6.3 && o2 < o0 - 6.3, [o0, o1, o2].map(v => v.toFixed(1)).join(' > '))
  await p.evaluate(() => document.exitPointerLock()); await until(async () => !(await me(p)).locked); await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.up(); ok('3D: after release, another click captures it again', !!await until(async () => (await me(p)).locked, 4000))
  await p.keyboard.press('KeyP'); ok('3D: pausing frees the mouse', !!await until(async () => !(await me(p)).locked) && await p.isVisible('#s-pause.on'))
  await p.click('#s-pause [data-view="2d"]'); const in2 = !await p.isVisible('#cv3'); await p.click('#s-pause [data-view="3d"]'); ok('the pause screen switches 2D and 3D', in2 && !!await until(() => is3d(p))); await p.click('#bResume')
  ok('the button during play says "2D view"', (await p.textContent('#bView')).trim() === '2D view')
  // switching during play keeps the ride
  const r0 = await me(p); await p.keyboard.press('KeyV'); await until(async () => !await p.isVisible('#cv3')); await sleep(300); ok('2D: the camel is drawn from the models\' photographs', await p.evaluate(() => { const c = document.getElementById('cv'), w = Math.round(c.width / 5), d = c.getContext('2d').getImageData(Math.round(c.width / 2 - w / 2), Math.round(c.height / 2 - w / 2), w, w).data; let red = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 120 && d[i + 1] < 70 && d[i + 2] < 80) red++; return red }) > 40); const r1 = await me(p); ok('V switches to 2D without moving the camel or leaving the game', Math.hypot(r1.x - r0.x, r1.y - r0.y) < 40 && await p.evaluate(() => NajmGame.mode) === 'explore' && !await p.isVisible('#cv3'))
  await p.click('#bView'); ok('the 3D button switches back', !!await until(() => is3d(p)))
  // walls are solid
  ok('the falcon is the detailed model, and the guide on the cards is its picture', await p.evaluate(() => { const q = NajmFalcon.make(); let n = 0; q.traverse(o => { if (o.geometry) n += o.geometry.index.count / 3 }); const im = document.querySelector('#falc image'); return n > 15000 && !!NajmModels.falconer && !!NajmModels.glove && /^data:image\/webp/.test(im.getAttribute('href')) && !!NajmSprites.falcon && !!NajmSprites.falconer }))
  await p.evaluate(() => { const c = NajmGame.player; c.x = 2340; c.y = 1060; c.a = -Math.PI / 2; c.v = 0 }); await p.keyboard.down('KeyW'); await until(async () => (await me(p)).y < 965, 15000); await sleep(1200); await p.keyboard.up('KeyW'); ok('the fort wall stops the camel', (await me(p)).y >= 700 + 240 && (await me(p)).y < 1000, Math.round((await me(p)).y))
  ok('3D: place names and the card prompt work', await p.isVisible('#prompt') && /Fort/.test(await p.textContent('#bPrompt')))
  await p.keyboard.press('KeyE'); ok('3D: E opens the fact card', await p.isVisible('#s-card.on')); await p.click('#bCollect'); await p.click('#bCardClose')
  await p.reload(); ok('3D is remembered after a reload', !!await until(() => is3d(p)) && /"view":"3d"/.test(await p.evaluate(() => IUArenaTest.progress())))
  ok('desktop 3D: no errors', errors.length === 0, errors.join(' | ')); await ctx.close()
}
async function race(b) {
  const { ctx, page: p, errors } = await open(b, { viewport: { width: 640, height: 360 } })
  await p.evaluate(() => document.querySelector('#s-menu [data-view="3d"]').click()); await p.click('#bRace'); await p.click('[data-laps="1"]'); await p.click('#bGo'); await p.keyboard.down('KeyW')
  ok('3D race: seven rivals, dates and cars are drawn', !!await until(() => is3d(p)) && await p.evaluate(() => NajmGame.gfx.v3.info.camels) === 8)
  await until(async () => (await me(p)).v > 100, 20000); await p.screenshot({ path: path.join(__dirname, 'out', '3d-race.png') })
  const done = await (async () => { const end = Date.now() + 150000; while (Date.now() < end) { if (await p.isVisible('#s-res.on')) return true; await p.evaluate(() => 0); await steer(p); await sleep(60) } return false })()
  ok('3D race: a full lap finishes with a place and points', done && /\+\d+/.test(await p.textContent('#resEarn')), done ? await p.textContent('#resTitle') : 'not finished'); await p.keyboard.up('KeyW')
  const pts = JSON.parse(await p.evaluate(() => IUArenaTest.progress())).points; ok('3D race: the points are the same as in 2D (100, 75, 50, 25 or 10)', [100, 75, 50, 25, 10].includes(pts), pts)
  ok('3D race: no errors', errors.length === 0, errors.join(' | ')); await ctx.close()
}
// steer with the real keys towards the track ahead, like a player
let held = null
async function steer(p) {
  const d = await p.evaluate(() => { const G = NajmGame, c = G.player, T = G.T; let b = 0, q = 1e18; for (let i = 0; i < T.n; i++) { const e = (T.xs[i] - c.x) ** 2 + (T.ys[i] - c.y) ** 2; if (e < q) { q = e; b = i } } const j = (b + 13) % T.n; let a = Math.atan2(T.ys[j] - c.y, T.xs[j] - c.x) - c.a; return Math.atan2(Math.sin(a), Math.cos(a)) })
  const want = d > .12 ? 'KeyD' : d < -.12 ? 'KeyA' : null; if (want === held) return; if (held) await p.keyboard.up(held); if (want) await p.keyboard.down(want); held = want
}
async function phone(b) {
  const { ctx, page: p, errors } = await open(b, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  await p.tap('#s-menu [data-view="3d"]'); await p.tap('#bExplore'); await until(() => is3d(p)); const cdp = await ctx.newCDPSession(p)
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts }), b0 = await p.locator('#pad').boundingBox(), cx = b0.x + b0.width / 2, cy = b0.y + b0.height / 2
  const s = await me(p); await touch('touchStart', [{ x: cx, y: cy, id: 1 }]); await touch('touchMove', [{ x: cx, y: cy - 60, id: 1 }]); await until(async () => { const q = await me(p); return Math.hypot(q.x - s.x, q.y - s.y) > 60 }, 15000); const s1 = await me(p)
  ok('phone 3D: pushing the pad up rides forward', (s1.x - s.x) * Math.cos(s.a) + (s1.y - s.y) * Math.sin(s.a) > 60 && Math.abs(s1.a - s.a) < .5)
  await touch('touchMove', [{ x: cx + 50, y: cy - 20, id: 1 }]); await until(async () => (await me(p)).a - s1.a > .3, 8000); const s2 = await me(p); await touch('touchEnd', []); ok('phone 3D: pushing it right turns right', s2.a - s1.a > .3, (s2.a - s1.a).toFixed(2))
  await until(async () => (await me(p)).v < 5); const o = (await me(p)).ox; await touch('touchStart', [{ x: 120, y: 420, id: 2 }]); for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x: 120 + i * 20, y: 420, id: 2 }]); const o2 = (await me(p)).ox; await touch('touchEnd', []); ok('phone 3D: dragging the picture looks around', Math.abs(o2 - o) > .4, (o2 - o).toFixed(2))
  ok('phone 3D: no sideways scroll, view button on screen', await p.evaluate(() => { const r = document.getElementById('bView').getBoundingClientRect(); return document.documentElement.scrollWidth <= innerWidth + 5 && r.right <= innerWidth && r.width >= 44 }))
  ok('phone 3D: no errors', errors.length === 0, errors.join(' | ')); await ctx.close()
}
async function sandbox(b) {   // the way IU Arena shows games: a sandboxed frame
  const ctx = await b.newContext({ viewport: { width: 800, height: 450 } }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  const read = (f, e) => require('fs').readFileSync(path.join(__dirname, '..', 'arena', f), e)
  const css = read('style.css', 'utf8').replace(/url\(([^)]+)\)/g, (m, u) => `url(data:font/woff2;base64,${read(u.replace(/["']/g, '')).toString('base64')})`)
  const html = read('index.html', 'utf8').replace(/src="(photos\/[a-z]+\.jpg)"/g, (m, p) => `src="data:image/jpeg;base64,${read(p).toString('base64')}"`).replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`).replace('<script src="game.js"></script>', () => `<script>${read('game.js', 'utf8')}</script>`)
  await page.setContent('<body style="margin:0"><iframe sandbox="allow-scripts allow-pointer-lock" style="border:0;width:100vw;height:100vh"></iframe>')
  const [f] = await Promise.all([page.waitForEvent('framenavigated', { predicate: x => x.url() === 'about:srcdoc' }), page.locator('iframe').evaluate((e, code) => { e.srcdoc = code }, html)]); await f.waitForLoadState()
  await f.click('[data-lang=en]'); await f.selectOption('#dA', '12'); await f.click('#bAge'); await f.click('#s-menu [data-view="3d"]'); await f.click('#bExplore')
  ok('3D works inside a sandboxed frame like IU Arena\'s', !!await until(() => is3d(f))); await page.mouse.click(400, 200); ok('sandboxed frame: the mouse can be captured', !!await until(async () => (await me(f)).locked, 4000)); ok('sandboxed frame: no errors', errors.length === 0, errors.join(' | ')); await ctx.close()
}
async function friends(b) {   // two players in one room, both in 3D (LOCAL SIMULATION of IU rooms)
  const { IUSim } = require('./iu-sim'), sim = new IUSim(), P = []
  for (const who of ['a3', 'b3']) { const ctx = await b.newContext({ viewport: { width: 480, height: 270 } }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await sim.attach(page, who); await page.goto(ARENA); await page.click('[data-lang=en]'); await page.selectOption('#dA', '9'); await page.click('#bAge'); await page.click('#s-menu [data-view="3d"]'); P.push({ ctx, page, errors }) }
  for (const { page } of P) await page.evaluate(() => IUArenaTest.join())
  const count = q => q.page.evaluate(() => NajmGame.gfx.v3.info.camels)   // own camel + 5 farm camels + friend
  ok('3D online: two friends see each other\'s camel', !!await until(async () => await count(P[0]) === 7 && await count(P[1]) === 7)); await P[0].page.evaluate(() => IUArenaTest.send()); ok('3D online: a friendly phrase arrives', !!await until(() => P[1].page.evaluate(() => NajmGame.net.others[0].bub))); await P[1].ctx.close(); ok('3D online: a friend who leaves disappears', !!await until(async () => await count(P[0]) === 6) && P.every(q => !q.errors.length)); await P[0].ctx.close()
}
async function noWebGL() {   // a real browser with WebGL switched off
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis', '--disable-software-rasterizer'] }); try {
    const { ctx, page: p, errors } = await open(b); await p.click('#s-menu [data-view="3d"]')
    ok('without WebGL the game says so and stays playable in 2D', /3D does not work/.test(await p.textContent('#toast')) && !await p.isVisible('#cv3') && await p.getAttribute('#s-menu [data-view="2d"]', 'aria-pressed') === 'true'); await p.click('#bExplore'); await sleep(300); ok('without WebGL: explore starts, no errors', await p.evaluate(() => NajmGame.mode) === 'explore' && errors.length === 0, errors.join(' | ')); await ctx.close()
  } finally { await b.close() }
}
(async () => {
  const b = await chromium.launch(), run = (f, n) => f(b).catch(e => ok(n + ' run', false, e.message.slice(0, 300)))
  require('fs').mkdirSync(path.join(__dirname, 'out'), { recursive: true })
  await Promise.all([run(desktop, 'desktop'), run(race, 'race'), run(phone, 'phone')]); await Promise.all([run(sandbox, 'sandbox'), run(friends, 'friends'), run(noWebGL, 'no WebGL')]); await b.close()
  const bad = results.filter(r => !r).length; console.log(`\n${results.length - bad}/${results.length} 3D checks passed`); process.exit(bad ? 1 : 0)
})()
