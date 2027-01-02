// Culture Atlas and the fort you can ride into. Plays the built Arena package (arena/index.html) in clean Chromium pages.
// 1. Every chapter in every language: same structure, no empty or foreign text. 2. Every page and question on desktop and phone: nothing clipped,
// wrong answers can be tried again, each chapter pays once, progress survives a reload. 3. The gate, walls, people, well, store, lookout and lost things.
// Run: node tests/atlas-check.js [dict|read|fort]   Pictures: tests/out/atlas/
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const ROOT = path.join(__dirname, '..'), OUT = path.join(__dirname, 'out', 'atlas'), CODES = ['en', 'ru', 'ar', 'es'], results = []
const ok = (n, v, d = '') => { results.push(!!v); console.log((v ? 'PASS ' : 'FAIL ') + n + (v || !d ? '' : '  (' + d + ')')) }
globalThis.NajmLang = {}; for (const c of CODES) { NajmLang[c] = {}; require('../lang/' + c + '-atlas.js') }
const D = c => NajmLang[c].atlas
const flat = (o, p = '') => typeof o === 'string' ? [[p, o]] : Object.entries(o).flatMap(([k, v]) => flat(v, p + '.' + k))

function dict() {
  const en = flat(D('en'))
  for (const c of CODES) {
    const f = flat(D(c)); ok(`atlas ${c}: the same ${en.length} texts as English`, f.length === en.length && f.every(([k], i) => k === en[i][0]))
    const empty = f.filter(([k, v]) => !v.trim() && !(c === 'ar' && /^\.say\.\d+\.0$/.test(k))); ok(`atlas ${c}: nothing is empty`, !empty.length, empty.map(x => x[0]).join())
    const holes = f.filter(([k, v], i) => (v.match(/\{\w+\}/g) || []).sort().join() !== (en[i][1].match(/\{\w+\}/g) || []).sort().join()); ok(`atlas ${c}: placeholders are complete`, !holes.length, holes.map(x => x[0]).join())
    const bad = f.filter(([, v]) => { const w = v.replace(/\{\w+\}/g, ''); return c === 'ar' ? /[A-Za-zА-я]/.test(w) : c === 'ru' ? /[A-Za-z\u0600-\u06ff]/.test(w) : /[А-я\u0600-\u06ff]/.test(w) }); ok(`atlas ${c}: no letters from another language`, !bad.length, bad.map(x => x[0]).join())
    const q = Object.values(D(c).ch).flatMap(h => h.q); ok(`atlas ${c}: ${q.length} questions with three different answers and a reason`, q.length >= 27 && q.every(x => x[1].length === 3 && new Set(x[1]).size === 3 && x[2]))
  }
}
const open = async (b, touch, lang, saved) => {
  const ctx = await b.newContext({ viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: touch, isMobile: touch, offline: false }), page = await ctx.newPage(), errors = []; page.setDefaultTimeout(8000)
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) }); page.on('dialog', d => { errors.push('dialog'); d.dismiss() })
  await page.addInitScript(saved => { const all = globalThis.__sim = saved || {}; let rev = 0; const L = []; globalThis.IUArena = { storage: { getItem: k => all[k] ?? null, setItem: (k, v) => { all[k] = String(v); setTimeout(() => L.forEach(f => f({ rev: ++rev })), 5) }, removeItem: k => { delete all[k] } }, on: (n, f) => { if (n === 'saved') L.push(f) } } }, saved)   // LOCAL SIMULATION of IU storage
  await page.goto('file://' + path.join(ROOT, 'arena', 'index.html')); await page.waitForFunction(() => globalThis.NajmAtlas && NajmGame.cur)
  if (!saved) await page.evaluate(async l => { await NajmGame.bootP; await IUArenaTest.setLanguage(l); NajmGame.S.ageSet = { a: 12, y: new Date().getFullYear() }; NajmGame.save(); NajmGame.show('menu') }, lang); return { ctx, page, errors }
}
const clipped = page => page.evaluate(() => { const out = []; if (document.documentElement.scrollWidth > innerWidth + 1) out.push('page too wide'); const s = document.querySelector('.screen.on'); for (const e of s.querySelectorAll('h2,h3,p,b,span,strong,i,em,button,small')) { if (!e.checkVisibility() || !e.textContent.trim()) continue; const r = e.getBoundingClientRect(); if (r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') out.push((e.id || e.tagName) + ': ' + e.textContent.slice(0, 30)) } return out })

async function read(b, lang, touch) {
  const N = `${lang} ${touch ? 'phone' : 'desktop'}`, { ctx, page, errors } = await open(b, touch, lang), a = D(lang), clip = [], see = async n => { for (const c of await clipped(page)) clip.push(n + ' ' + c) }, shot = n => page.screenshot({ path: path.join(OUT, `${N.replace(' ', '-')}-${n}.png`) })
  try {
    await page.click('#bAtlas'); await see('list'); await shot('1-list'); const ids = Object.keys(a.ch)
    ok(`${N}: the atlas opens from the menu with all ${ids.length} chapters and ${a.say.length} phrases`, await page.locator('.acard').count() === ids.length && await page.locator('.word').count() === a.say.length && (await page.textContent('#aTitle')) === a.title)
    await page.locator('#aGentle').scrollIntoViewIfNeeded(); await shot('2-words')
    let good = true, words = true
    for (const id of ids) {
      await page.click(`[data-ch=${id}]`); const c = a.ch[id]
      for (let i = 0; i < c.p.length; i++) { words &&= (await page.textContent('#aBody')).includes(c.p[i][1]); await see(id + i); if (i < c.p.length - 1) await page.click('#aNext') }
      await page.click('#aGo')
      for (let i = 0; i < c.q.length; i++) {
        if (i === 0) { await page.click('.ans [data-a="2"]'); good &&= (await page.textContent('#aSay')) === a.wrong && !(await page.locator('#aNext').count()) }
        await page.click('.ans [data-a="0"]'); good &&= (await page.textContent('#aSay')).includes(c.q[i][2]); await see(id + '?' + i); if (id === 'greet' && !i) await shot('3-question'); await page.click('#aNext')
      }
      await see(id + ' end'); if (id === ids[0]) { await shot('4-end'); good &&= (await page.textContent('#aBody')).includes(a.reward) } await page.click('#aList')
    }
    ok(`${N}: every page of every chapter shows its text`, words); ok(`${N}: a wrong answer can be tried again, the right one explains why`, good); ok(`${N}: nothing is cut off on any page`, !clip.length, [...new Set(clip)].slice(0, 6).join(' | '))
    const pts = () => page.evaluate(() => [NajmGame.S.points, NajmGame.S.atlas.length].join()); ok(`${N}: each chapter paid 20 points`, await pts() === ids.length * 20 + ',' + ids.length, await pts())
    await page.click(`[data-ch=${ids[0]}]`); await page.click('#aNext'); await page.click('#aNext'); await page.click('#aGo'); for (let i = 0; i < 3; i++) { await page.click('.ans [data-a="0"]'); await page.click('#aNext') }
    ok(`${N}: learning a chapter again pays nothing`, await pts() === ids.length * 20 + ',' + ids.length && !(await page.textContent('#aBody')).includes(a.reward))
    if (!touch) { await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); ok(`${N}: Escape leads back to the list and then to the menu`, await page.evaluate(() => NajmGame.cur) === 'menu') }
    { const f = await open(b, touch, lang, await page.evaluate(() => __sim)); try { ok(`${N}: learned chapters are still there in a fresh window`, await f.page.evaluate(async () => { await NajmGame.bootP; return [NajmGame.S.points, NajmGame.S.atlas.length].join() }) === ids.length * 20 + ',' + ids.length && !f.errors.length, await f.page.evaluate(() => [NajmGame.S.points, NajmGame.S.atlas.length, NajmGame.cur, Object.keys(__sim).join('/')].join()) + f.errors.join()) } finally { await f.ctx.close() } }
    ok(`${N}: no errors`, !errors.length, errors.join(' | '))
  } catch (e) { ok(`${N}: run`, false, e.message.slice(0, 300)) } finally { await ctx.close() }
}

async function fort(b, touch) {
  const N = touch ? 'fort phone' : 'fort desktop', { ctx, page, errors } = await open(b, touch, 'en')
  const put = (x, y, a = 0) => page.evaluate(([x, y, a]) => { Object.assign(NajmGame.player, { x: NajmGame.FX + x, y: NajmGame.FY + y, a, v: 0 }) }, [x, y, a]), me = () => page.evaluate(() => ({ x: NajmGame.player.x - NajmGame.FX, y: NajmGame.player.y - NajmGame.FY, v: NajmGame.player.v, stam: NajmGame.player.stam })), until = async (f, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await page.waitForTimeout(60) } return false }
  const use = () => touch ? page.tap('#bPrompt') : page.keyboard.press('KeyE'), prompt = () => page.evaluate(() => document.getElementById('prompt').hidden ? '' : document.getElementById('bPrompt').textContent), ride = async (on, x = 0) => touch ? page.evaluate(([on]) => { NajmGame.player.v = on ? 200 : 0 }, [on]) : page.keyboard[on ? 'down' : 'up']('KeyW')
  try {
    await page.click('#bExplore'); await page.waitForFunction(() => NajmGame.mode === 'explore' && !NajmGame.cur); ok(`${N}: the atlas button is there while exploring`, await page.isVisible('#bAtlasHud'))
    await put(112, 6); await page.waitForTimeout(250); { const hit = await page.evaluate(() => { const L = ['bAtlasHud', 'bView', 'bPause', 'bPrompt', 'tJump', 'tBoost', 'tAct', 'pad', 'meter', 'mm'].map(i => document.getElementById(i)).filter(e => e && e.checkVisibility()).map(e => [e.id, e.getBoundingClientRect()]), o = []; L.forEach(([a, r], i) => L.slice(i + 1).forEach(([b, q]) => { if (r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) o.push(a + '/' + b) })); return o }); ok(`${N}: no button covers another`, !hit.length, hit.join()) } await page.screenshot({ path: path.join(OUT, `${touch ? 'phone' : 'desktop'}-host.png`) })
    if (!touch) {
      await put(0, 330, -Math.PI / 2); await ride(true); ok(`${N}: you can ride in through the open gate`, await until(async () => (await me()).y < 150), JSON.stringify(await me())); await ride(false); ok(`${N}: inside, the hunt for lost things is counted`, await until(async () => /0 of 5/.test(await page.textContent('#hLap'))))
      for (const [n, x, y, a, f] of [['south wall', 110, 340, -Math.PI / 2, p => p.y > 250], ['west wall', -330, 100, 0, p => p.x < -250], ['tower', 0, -105, Math.PI, p => Math.hypot(p.x + 105, p.y + 105) > 99]]) { await put(x, y, a); await ride(true); await page.waitForTimeout(1300); await ride(false); const p = await me(); ok(`${N}: the ${n} cannot be ridden through`, f(p), JSON.stringify(p)) }
    }
    await put(112, 6); ok(`${N}: the host offers coffee`, await until(async () => (await prompt()).includes(D('en').spot.host))); await use(); ok(`${N}: and opens the kahwa chapter`, await until(() => page.evaluate(() => NajmGame.cur === 'chapter' && NajmAtlas.state.chap === 'kahwa')))
    await page.click('#aNext'); await page.click('#aNext'); await page.click('#aGo'); for (let i = 0; i < 3; i++) { await page.click('.ans [data-a="0"]'); await page.click('#aNext') } await page.click('#aEnd'); ok(`${N}: after the lesson the ride goes on`, await until(() => page.evaluate(() => NajmGame.mode === 'explore' && !NajmGame.cur)))
    await page.evaluate(() => { NajmGame.player.stam = 5 }); await put(-100, 105); await until(async () => (await prompt()).includes(D('en').spot.well)); await use(); ok(`${N}: water from the well fills Yalla!`, await until(async () => (await me()).stam > 60))
    await page.evaluate(() => { NajmGame.player.stam = 5 }); await put(112, -140); await until(async () => (await prompt()).includes(D('en').spot.store)); await use(); ok(`${N}: the date store gives dates`, await until(async () => (await me()).stam > 40))
    await put(-85, 30); await until(async () => (await prompt()).includes(D('en').spot.tower)); await use(); ok(`${N}: the great tower can be climbed`, await until(() => page.evaluate(() => NajmGame.lookout))); await page.waitForTimeout(200); await page.screenshot({ path: path.join(OUT, `${touch ? 'phone' : 'desktop'}-lookout.png`) }); await use(); ok(`${N}: and left again`, await until(() => page.evaluate(() => !NajmGame.lookout)))
    const F = await page.evaluate(() => NajmGame.FINDS.map(f => [f.x - NajmGame.FX, f.y - NajmGame.FY])), before = await page.evaluate(() => NajmGame.S.points); for (const [x, y] of F) { await put(x, y); await page.waitForTimeout(120) }
    ok(`${N}: all five lost things can be found and pay 10 points each`, await until(() => page.evaluate(b => NajmGame.S.finds.length === 5 && NajmGame.S.points === b + 50, before))); for (const [x, y] of F) { await put(x, y); await page.waitForTimeout(60) } ok(`${N}: and only once`, await page.evaluate(b => NajmGame.S.points === b + 50, before))
    const S = await page.evaluate(() => NajmGame.SPOTS.map(s => [s.id, s.ch || '', s.x - NajmGame.FX, s.y - NajmGame.FY, s.act || ''])); let all = true; for (const [id, ch, x, y] of S.filter(s => s[1])) { await put(x, y + 1); if (!await until(async () => (await prompt()).includes(D('en').spot[id]), 3000)) { all = false; console.log('  no prompt at', id, await prompt()); continue } await use(); if (!await until(() => page.evaluate(c => NajmGame.cur === 'chapter' && NajmAtlas.state.chap === c, ch), 3000)) { all = false; console.log('  no chapter at', id) } await page.evaluate(() => { NajmAtlas.back(); NajmAtlas.back() }); await page.waitForTimeout(60) }
    ok(`${N}: everyone in the land opens the right chapter`, all); const bad = await page.evaluate(() => { const o = []; for (const s of [...NajmGame.SPOTS, ...NajmGame.FINDS]) { for (const [x, y, w, h] of NajmGame.WALLS) if (s.x > x - 18 && s.x < x + w + 18 && s.y > y - 18 && s.y < y + h + 18) o.push(s.id) } return o }); ok(`${N}: nothing to find is inside a wall`, !bad.length, bad.join())
    if (!touch) { await page.keyboard.press('KeyC'); ok(`${N}: C opens the atlas`, await until(() => page.evaluate(() => NajmGame.cur === 'atlas'))); await page.keyboard.press('Escape') }
    ok(`${N}: no errors`, !errors.length, errors.join(' | '))
  } catch (e) { ok(`${N}: run`, false, e.message.slice(0, 300)) } finally { await ctx.close() }
}
;(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const only = process.argv[2], want = k => !only || only === k; if (want('dict')) dict(); if (only === 'dict') return end()
  const b = await chromium.launch(); if (want('fort')) await Promise.all([fort(b, false), fort(b, true)])
  if (want('read')) for (const set of [['en', 'ar'], ['ru', 'es']]) await Promise.all(set.flatMap(c => [read(b, c, false), read(b, c, true)]))
  await b.close(); end()
  function end() { const bad = results.filter(r => !r).length; console.log(`\n${results.length - bad}/${results.length} atlas checks passed. Pictures: tests/out/atlas/`); process.exit(bad ? 1 : 0) }
})()
