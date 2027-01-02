// Repeatable IU Arena checks for Najm Al Sahra. Not part of the game build.
// Run from the project folder:  node tests/arena-check.js
// It first rebuilds arena/ (the IU Arena package: the same game, online play through IU rooms) and tests that build.
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
const fs = require('fs'), path = require('path')
const { chromium } = require('playwright')
require('../tools/build-arena.js')
const SITE = path.join(__dirname, '..')          // website version (GitHub Pages)
const ROOT = path.join(SITE, 'arena')             // IU Arena build
const OUT = path.join(__dirname, 'out')
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info ? '  (' + info + ')' : '')) }

// ---------- 1. files, paths, sizes, dependencies ----------
function fileChecks() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
  const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8')
  const js = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8')
  ok('index.html declares UTF-8', /<meta charset="utf-8">/i.test(html))
  ok('stylesheet link is exactly style.css', html.includes('<link rel="stylesheet" href="style.css">'))
  ok('game.js script is the last thing in body', /<script src="game\.js"><\/script>\s*<\/body>/.test(html))
  const deps = ['style.css', 'game.js', ...[...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1].replace(/["']/g, ''))]
  for (const d of deps) {
    const exists = fs.existsSync(path.join(ROOT, d)) && fs.readdirSync(path.join(ROOT, path.dirname(d))).includes(path.basename(d))
    ok('dependency exists with exact case: ' + d, exists)
    ok('ASCII relative path: ' + d, /^[A-Za-z0-9._\-/]+$/.test(d) && !d.startsWith('/') && !d.includes('://'))
  }
  const exts = deps.map(d => path.extname(d).toLowerCase())
  ok('asset formats allowed', exts.every(e => ['.css', '.js', '.woff2', '.woff', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.mp3', '.wav', '.ogg'].includes(e)), exts.join(' '))
  const all = [html, css, js].join('\n')
  ok('no remote URLs in page, CSS or JS', !/https?:\/\//i.test(all.replace('http://www.w3.org/1999/xhtml', '').replace('http://www.w3.org/2000/svg', '')))   // two standard names, never requested
  ok('Arena build has the same online play, through IU rooms only', js.includes('globalThis.NajmNet') && js.includes('iu.join(') && js.includes('Play with friends') && !/RTCPeerConnection|getUserMedia/.test(js))
  ok('no fetch/WebSocket/Worker/eval/Function/import', !/\bfetch\(|WebSocket|new Worker|\beval\(|new Function|^\s*import\s|\bimport\(/m.test(js))
  ok('no async/module script tags, iframes or forms in page', !/<script[^>]*(async|type="module")|<iframe|<form/i.test(html))
  ok('no icons, manifest or preconnect links', !/rel="(icon|manifest|preconnect|apple-touch-icon)"/i.test(html))
  const files = [path.join(ROOT, 'index.html'), ...deps.map(d => path.join(ROOT, d))]
  const total = files.reduce((s, f) => s + fs.statSync(f).size, 0)
  ok('file count <= 96', files.length <= 96, files.length + ' files')
  ok('total size <= 16 MiB', total <= 16 * 1024 * 1024, (total / 1024).toFixed(0) + ' KiB')
  return { html, css, js }
}

// ---------- inline build for the offline test (same files, nothing changed) ----------
function inline({ html, css, js }) {
  const css2 = css.replace(/url\(([^)]+)\)/g, (m, p) => {
    const f = p.replace(/["']/g, ''); const b = fs.readFileSync(path.join(ROOT, f)).toString('base64')
    return `url(data:font/woff2;base64,${b})`
  })
  const out = html.replace(/src="(photos\/[a-z]+\.jpg)"/g, (m, p) => `src="data:image/jpeg;base64,${fs.readFileSync(path.join(ROOT, p)).toString('base64')}"`).replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css2 + '</style>')
    .replace('<script src="game.js"></script>', () => '<script>' + js + '</script>')
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'inline.html'), out)
  ok('inlined size <= 16 MiB', out.length <= 16 * 1024 * 1024, (out.length / 1024).toFixed(0) + ' KiB')
  return out
}
// LOCAL SIMULATION of globalThis.IUArena storage (no real IU environment available here).
const withMock = (html, initial = {}) => html.replace('<head>', () => `<head><script>(()=>{const store=new Map(Object.entries(${JSON.stringify(initial)}));const ls={};let rev=0;globalThis.__mockStore=store;globalThis.IUArena={storage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>{if(String(v).length>512*1024)throw Error('size');store.set(k,String(v));setTimeout(()=>(ls.saved||[]).forEach(f=>f({rev:++rev})),30)}},on:(e,f)=>{(ls[e]=ls[e]||[]).push(f)}}})()</script>`)

// ---------- 2. the launch test supplied by IU (unchanged) ----------
async function checkLaunch(browser, html, touch) {
  const viewport = touch ? {width:390,height:844} : {width:1280,height:720}
  const ctx = await browser.newContext({viewport, hasTouch:touch, isMobile:touch, offline:true, serviceWorkers:'block'})
  try {
    const page = await ctx.newPage(), issues = []
    page.setDefaultTimeout(5000)
    page.on('pageerror', e => issues.push(e.name))
    page.on('dialog', d => { issues.push('dialog'); d.dismiss().catch(()=>{}) })
    await ctx.route('**/*', route => { issues.push('external'); return route.abort() })
    await page.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0"><iframe sandbox="allow-scripts allow-pointer-lock" style="border:0;width:100vw;height:100vh"></iframe>')
    const [f] = await Promise.all([
      page.waitForEvent('framenavigated', {predicate: frame => frame.url()==='about:srcdoc'}),
      page.locator('iframe').evaluate((f, code) => { f.srcdoc = code }, html)
    ])
    await f.waitForLoadState()
    const state = () => f.evaluate(async () => {
      const value = await globalThis.IUArenaTest.state()
      if (!['string','number','boolean'].includes(typeof value)) throw Error('state')
      return String(value).slice(0,512)
    })
    const before = await state()
    const start = f.locator('[data-iu-start]').first()
    const r = await start.count() ? await start.boundingBox() : null
    const x = r ? r.x+r.width/2 : viewport.width/2
    const y = r ? r.y+r.height/2 : viewport.height/2
    if (touch) await page.touchscreen.tap(x,y)
    else { await page.mouse.click(x,y); await page.keyboard.press('ArrowRight') }
    await page.waitForTimeout(700)
    if (before === await state()) issues.push('input')
    if (await f.evaluate(() => document.documentElement.scrollWidth > innerWidth+5)) issues.push('width')
    if (issues.length) throw Error(viewport.width+' '+issues.join(', '))
  } finally { await ctx.close() }
}
const timed = (p, ms, what) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(Error(what + ' timed out')), ms))])

// ---------- helpers for real play in the same sandboxed frame ----------
async function openFrame(browser, html, touch) {
  const viewport = touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }
  const ctx = await browser.newContext({ viewport, hasTouch: touch, isMobile: touch, offline: true, serviceWorkers: 'block' })
  const page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await ctx.route('**/*', r => { errors.push('external request'); return r.abort() })
  await page.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0"><iframe sandbox="allow-scripts allow-pointer-lock" style="border:0;width:100vw;height:100vh"></iframe>')
  const [f] = await Promise.all([page.waitForEvent('framenavigated', { predicate: fr => fr.url() === 'about:srcdoc' }), page.locator('iframe').evaluate((el, code) => { el.srcdoc = code }, html)])
  await f.waitForLoadState()
  return { ctx, page, f, errors, state: () => f.evaluate(() => IUArenaTest.state()), progress: () => f.evaluate(() => IUArenaTest.progress()) }
}

async function desktopPlay(browser, html) {
  const w = await openFrame(browser, withMock(html), false), { f, page } = w
  try {
    await f.click('[data-lang=en]'); await f.selectOption('#dA', '9'); await f.click('#bAge')
    ok('desktop: age 9 reaches menu', (await w.state()).startsWith('screen:menu'))
    const playing = () => f.evaluate(() => document.documentElement.dataset.iuPlaying)
    ok('iuPlaying is false in the menu', await playing() === 'false')
    await f.click('#bSet'); await f.click('[data-diff=easy]'); await f.click('#s-set [data-back]')
    await f.click('#bRace'); await f.click('[data-laps="1"]'); await f.click('#bGo')
    ok('desktop: race starts with countdown', (await w.state()).includes('race:cd'))
    ok('iuPlaying is true when the race starts', await playing() === 'true')
    await page.waitForTimeout(3000); await page.keyboard.down('KeyW')
    await page.waitForTimeout(1500); await page.keyboard.press('Space'); await page.waitForTimeout(250)
    const hop = await f.evaluate(() => [NajmGame.player.h, NajmGame.player.stam, NajmGame.player.st.smax]); ok('Space makes the camel jump and costs no Yalla!', hop[0] > 8 && hop[1] === hop[2], Math.round(hop[0]) + ' high')
    await page.waitForTimeout(900); ok('and it lands again', await f.evaluate(() => NajmGame.player.h) === 0); await page.keyboard.press('KeyF'); await page.waitForTimeout(120); ok('F is the Yalla! boost', await f.evaluate(() => NajmGame.player.boostT > 0))
    const spd = await f.textContent('#spd'); ok('desktop: camel runs (speed readout)', /[1-9]/.test(spd), spd)
    const t0 = Date.now(); while (!(await f.isVisible('#s-res')) && Date.now() - t0 < 70000) await page.waitForTimeout(500)
    await page.keyboard.up('KeyW')
    ok('desktop: race reaches results screen', await f.isVisible('#s-res'), ((Date.now() - t0) / 1000).toFixed(0) + ' s')
    ok('iuPlaying is false at the end of the race', await playing() === 'false')
    const earned = await f.textContent('#resEarn'), title = await f.textContent('#resTitle')
    ok('desktop: points awarded', /\+\d+/.test(earned), title + ' ' + earned)
    await f.click('[data-ph="1"]'); ok('desktop: preset phrase appears in chat', (await f.textContent('#chatLog')).includes('Mabrook'))
    ok('desktop: free-text box hidden for age 9', !(await f.isVisible('#freeIn')))
    await f.click('#bAgain'); ok('desktop: replay starts a new race', (await w.state()).includes('mode:race'))
    ok('iuPlaying is true again on replay', await playing() === 'true')
    await page.keyboard.press('Escape'); ok('desktop: pause screen', (await w.state()).startsWith('screen:pause'))
    ok('iuPlaying is false on pause', await playing() === 'false')
    await f.click('#bResume'); ok('iuPlaying is true on resume', await playing() === 'true')
    await page.keyboard.press('Escape')
    await f.click('#bQuit'); ok('iuPlaying is false after quitting to the menu', await playing() === 'false')
    await f.click('#bShop')
    const pts = JSON.parse(await w.progress()).points, buy = f.locator('#shopGrid button:not(:disabled)').first()
    if (pts >= 40) { const k = await buy.getAttribute('data-up'); await buy.click(); const after = JSON.parse(await w.progress()); ok('desktop: upgrade bought with earned points', after.points === pts - 40 && after.up.split('.')[0] === (k === 'speed' ? '1' : '0'), `${pts} -> ${after.points}`) }
    else ok('desktop: shop blocks upgrades the player cannot afford', (await buy.count()) === 0, pts + ' points')
    await f.click('#s-shop [data-back]'); await f.click('#bExplore')
    await page.keyboard.down('KeyW'); await page.waitForTimeout(1200); await page.keyboard.up('KeyW')
    ok('desktop: explore mode runs', (await w.state()).includes('mode:explore'))
    ok('iuPlaying is true while exploring', await playing() === 'true')
    const saved = await f.evaluate(() => IUArenaTest.save()); ok('progress: save() confirmed by saved event (simulated IUArena)', /^saved:\d+$/.test(saved), saved)
    const progA = await w.progress(); const store = await f.evaluate(() => Object.fromEntries(globalThis.__mockStore))
    ok('storage: progress in progress.v1, the language choice apart in settings.v1', Object.keys(store).sort().join() === 'progress.v1,settings.v1' && store['settings.v1'] === '{"v":1,"lang":"en"}', Object.keys(store).join())
    ok('desktop: no console or page errors', w.errors.length === 0, w.errors.join(' | '))
    return { progA, store }
  } finally { await w.ctx.close() }
}

async function freshWindow(browser, html, store, progA) {
  const w = await openFrame(browser, withMock(html, store), false)
  try {
    const progB = await w.progress()
    ok('progress: fresh window shows the same checkpoint before input', progB === progA, progB)
    ok('progress: returning player starts at menu', (await w.state()).startsWith('screen:menu'))
    ok('fresh window: no errors', w.errors.length === 0, w.errors.join(' | '))
  } finally { await w.ctx.close() }
  // Tampered save must be rejected safely
  const bad = { 'progress.v1': JSON.stringify({ v: 1, lang: 'en', ageSet: { a: 9, t: 1 }, points: -5, up: { speed: 99 }, cards: ['hack', 'oasis'], diff: 'god', laps: 9 }) }
  const w2 = await openFrame(browser, withMock(html, bad), false)
  try { const p = JSON.parse(await w2.progress()); ok('progress: out-of-range values are rejected', p.points === 0 && p.up.startsWith('0') && p.cards === 'oasis' && p.diff === 'normal' && p.laps === 2, JSON.stringify(p)) }
  finally { await w2.ctx.close() }
}

async function touchPlay(browser, html) {
  const w = await openFrame(browser, html, true), { f, page } = w
  try {
    await f.tap('[data-lang=ar]'); await f.selectOption('#dA', '11'); await f.tap('#bAge')
    ok('touch: Arabic menu reached', (await w.state()).startsWith('screen:menu') && (await f.evaluate(() => document.documentElement.dir)) === 'rtl')
    await f.tap('#bRace'); await f.tap('#bGo'); await page.waitForTimeout(3300)
    ok('touch: on-screen controls visible', await f.isVisible('#pad') && await f.isVisible('#tBoost'))
    const pad = await f.locator('#pad').boundingBox()
    await page.mouse.move(pad.x + pad.width / 2, pad.y + pad.height / 2); await page.mouse.down(); await page.mouse.move(pad.x + pad.width, pad.y + pad.height / 2, { steps: 4 })
    await page.waitForTimeout(2500)
    const spd = await f.textContent('#spd'); ok('touch: joystick makes the camel run', /[١-٩1-9]/.test(spd), spd)
    await page.mouse.up(); await f.tap('#tBoost')
    ok('touch: page has no sideways scroll', !(await f.evaluate(() => document.documentElement.scrollWidth > innerWidth + 5)))
    await f.tap('#bPause'); await f.tap('#bQuit'); ok('touch: quit returns to menu', (await w.state()).startsWith('screen:menu'))
    const r = await f.evaluate(() => IUArenaTest.save()); ok('no IUArena: save falls back without errors', ['memory', 'local'].includes(r), r)
    ok('touch: no console or page errors', w.errors.length === 0, w.errors.join(' | '))
  } finally { await w.ctx.close() }
}

async function trackCheck(browser, html) {   // the tracks don't depend on each other: one window each, side by side
  await Promise.all(['wadi', 'fort', 'dunes'].map(async id => {
    const w = await openFrame(browser, withMock(html), false), { f, page } = w
    try {
      await f.click('[data-lang=en]'); await f.selectOption('#dA', '12'); await f.click('#bAge')
      await f.click('#bSet'); await f.click('[data-diff=easy]'); await f.click('#s-set [data-back]')
      await f.click('#bRace'); await f.click(`[data-track=${id}]`); await f.click('[data-laps="1"]'); await f.click('#bGo')
      await page.waitForTimeout(3000); await page.keyboard.down('KeyW')
      const t0 = Date.now(); while (!(await f.isVisible('#s-res')) && Date.now() - t0 < 90000) await page.waitForTimeout(500)
      await page.keyboard.up('KeyW')
      ok(`track ${id}: one lap completed on Easy`, await f.isVisible('#s-res'), ((Date.now() - t0) / 1000).toFixed(0) + ' s')
      ok(`track ${id}: the chosen track is saved`, JSON.parse(await w.progress()).track === id)
      ok(`track ${id}: no errors`, w.errors.length === 0, w.errors.join(' | '))
    } finally { await w.ctx.close() }
  }))
}

async function blockedCheck(browser, html) {
  const w = await openFrame(browser, withMock(html), false), { f } = w
  let store
  try {
    await f.click('[data-lang=en]'); await f.selectOption('#dA', '5'); await f.click('#bAge')
    ok('under 7: blocked screen shown', (await w.state()).startsWith('screen:blocked'))
    const nb = f.locator('#s-blocked button'), n = await nb.count(); for (let i = 0; i < n; i++) await nb.nth(i).click()
    ok('under 7: the only buttons change the language and none gets past the block', n === 5 && await f.locator('#s-blocked [data-setlang]').count() === 5 && (await w.state()).startsWith('screen:blocked'))
    await f.evaluate(() => IUArenaTest.save()); store = await f.evaluate(() => Object.fromEntries(globalThis.__mockStore))
  } finally { await w.ctx.close() }
  const w2 = await openFrame(browser, withMock(html, store), false)
  try { ok('under 7: still blocked in a fresh window', (await w2.state()).startsWith('screen:blocked')) } finally { await w2.ctx.close() }
}

async function pagesCheck(browser) {
  // Original GitHub Pages behaviour: normal page, no IUArena, browser storage keeps progress.
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message))
  try {
    await page.goto('file://' + path.join(SITE, 'index.html')); await page.click('[data-lang=en]'); await page.selectOption('#dA', '12'); await page.click('#bAge')
    await page.click('#bSet'); await page.click('[data-diff=pro]')
    const a = await page.evaluate(() => IUArenaTest.progress()); await page.reload(); const b = await page.evaluate(() => IUArenaTest.progress())
    ok('GitHub Pages copy: progress kept after reload (localStorage)', a === b && JSON.parse(b).diff === 'pro', b)
    ok('GitHub Pages copy: fonts load locally', await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check("700 20px 'Baloo Bhaijaan 2'") }))
    await page.click('#bOnline')
    ok('GitHub Pages copy without a server: Online explains that a server is needed', /server/i.test(await page.textContent('#oInfo')) && await page.isDisabled('#oCreate'))
    ok('GitHub Pages copy: no errors', errors.length === 0, errors.join(' | '))
  } finally { await ctx.close() }
}

(async () => {
  const src = fileChecks(), html = inline(src)
  const browser = await chromium.launch()
  try {
    for (const [label, h] of [['no IUArena', html], ['simulated IUArena', withMock(html)]])
      for (const touch of [false, true]) {
        try { await timed(checkLaunch(browser, h, touch), 30000, 'checkLaunch'); ok(`checkLaunch ${touch ? '390x844 touch' : '1280x720 desktop'} (${label})`, true) }
        catch (e) { ok(`checkLaunch ${touch ? 'touch' : 'desktop'} (${label})`, false, e.message) }
      }
    const { progA, store } = await timed(desktopPlay(browser, html), 150000, 'desktop play')
    await timed(freshWindow(browser, html, store, progA), 30000, 'fresh window')
    await timed(touchPlay(browser, html), 60000, 'touch play')
    await timed(trackCheck(browser, html), 320000, 'track check')
    await timed(blockedCheck(browser, html), 30000, 'blocked check')
    await timed(pagesCheck(browser), 30000, 'pages check')
  } catch (e) { ok('test run', false, e.message) }
  finally { await browser.close() }
  const failed = results.filter(r => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
  process.exit(failed.length ? 1 : 0)
})()
