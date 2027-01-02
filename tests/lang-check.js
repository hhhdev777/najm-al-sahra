// The four languages on the Arena package, with a LOCAL SIMULATION of IUArena (tests/iu-sim.js).
// 1. The dictionaries against each other, with no fallback. 2. Every screen, a race and the results in every language at
// 1280x720 and 390x844, looking for clipped or untranslated text. 3. Auto, switching during play, storage and IU's setLanguage hook.
// Run: node tests/lang-check.js [dict|play|switch]   Pictures: tests/out/lang/
'use strict'
const fs = require('fs'), path = require('path')
const { chromium } = require('playwright')
const { IUSim } = require('./iu-sim')
require('../tools/build-arena.js')
const ROOT = path.join(__dirname, '..'), ARENA = 'file://' + path.join(ROOT, 'arena', 'index.html'), OUT = path.join(__dirname, 'out', 'lang'), CODES = ['en', 'es', 'ru', 'ar']
fs.mkdirSync(OUT, { recursive: true })
for (const c of CODES) require('../lang/' + c + '.js')
const D = globalThis.NajmLang, results = []
const ok = (name, pass, info = '') => { results.push(!!pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 8000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(100) } }

// ---------- 1. dictionaries ----------
function flat(o, p = '', out = {}) { for (const [k, v] of Object.entries(o)) { const isPlural = v && typeof v === 'object' && !Array.isArray(v) && 'other' in v; if (typeof v === 'string' || isPlural) out[p + k] = v; else flat(v, p + k + '.', out) } return out }
const holes = s => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join()
function dictionaries() {
  const F = Object.fromEntries(CODES.map(c => [c, flat(D[c])])), keys = Object.keys(F.en), same = new Set()
  for (const c of CODES) {
    const miss = keys.filter(k => !(k in F[c])), extra = Object.keys(F[c]).filter(k => !(k in F.en)); ok(`dictionary ${c}: the same ${keys.length} texts as English`, !miss.length && !extra.length, [...miss, ...extra].join())
    const bad = [], cats = new Intl.PluralRules(c).resolvedOptions().pluralCategories
    for (const [k, v] of Object.entries(F[c])) { const all = typeof v === 'string' ? [v] : Object.values(v), want = holes(typeof F.en[k] === 'string' ? F.en[k] : F.en[k]?.other || ''); if (all.some(s => typeof s !== 'string' || !s.trim() || holes(s) !== want)) bad.push(k); if (typeof v === 'object' && !cats.every(x => x in v)) bad.push(k + ' plural') }
    ok(`dictionary ${c}: placeholders and plural forms are complete`, !bad.length, bad.join())
    const script = { ru: /\p{Script=Cyrillic}/u, ar: /\p{Script=Arabic}/u }[c], lazy = []
    if (script) for (const [k, v] of Object.entries(F[c])) for (const s of typeof v === 'string' ? [v] : Object.values(v)) if (!script.test(s) && !/^(ui\.v[23]|ord\.\d)$/.test(k)) lazy.push(k)
    if (c === 'es') for (const k of keys) if (typeof F.es[k] === 'string' && F.es[k] === F.en[k] && !/^(camels\.|ord\.)|^ui\.(auto|v2|v3|normal|chat|kmh)$|^places\.(oasis|falaj|majlis|wadi)\.0$/.test(k)) lazy.push(k)
    ok(`dictionary ${c}: nothing left in another language`, !lazy.length, lazy.join())
  }
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), used = new Set([...page.matchAll(/data-t="(\w+)"/g)].map(m => m[1])); ok('page: every label has a text', [...used].every(k => k in D.en.ui), [...used].filter(k => !(k in D.en.ui)).join())
  { const ids = Object.keys(D.en.places), has = p => ids.filter(i => !fs.existsSync(path.join(ROOT, p, i + '.jpg'))), credits = fs.readFileSync(path.join(ROOT, 'PHOTOS.md'), 'utf8'); ok('photos: every place has one, in both packages and in the credits', !has('photos').length && !has('arena/photos').length && ids.every(i => page.includes(`id="ph-${i}"`) && credits.includes(`photos/${i}.jpg`))) }
  const built = fs.readFileSync(path.join(ROOT, 'arena/index.html'), 'utf8'), title = c => (built.match(new RegExp(`<meta name="iu:title:${c}" content="([^"]{2,54})">`)) || [])[1]
  ok('Arena page: catalogue titles in English, Russian and Arabic', title('en') === 'Star of the Desert' && title('ru') === 'Звезда пустыни' && title('ar') === 'نجم الصحراء')
}

// ---------- shared page tools ----------
const VP = { desktop: { width: 1280, height: 720 }, phone: { width: 390, height: 844 } }
async function open(b, size, { sim = new IUSim(), who = 'a', language, initial, locale } = {}) {
  const touch = size === 'phone', ctx = await b.newContext({ viewport: VP[size], hasTouch: touch, isMobile: touch, deviceScaleFactor: 1, locale }), page = await ctx.newPage(), errors = []
  page.setDefaultTimeout(15000); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text())); await ctx.route(/^https?:/, r => { errors.push('external'); return r.abort() })
  if (sim) await sim.attach(page, who, initial || {}, language); await page.goto(ARENA); return { ctx, page, errors, sim }
}
// Clipped text, text outside the window, and HUD parts on top of each other. Read-only.
const layout = page => page.evaluate(() => {
  const bad = [], vis = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }), W = innerWidth
  if (document.documentElement.scrollWidth > W + 2) bad.push('page scrolls sideways')
  const walk = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT)
  for (let n; (n = walk.nextNode());) {
    const e = n.parentElement; if (!n.data.trim() || !vis(e) || e.closest('svg,option,select')) continue
    const on = document.querySelector('.screen.on'); if (on && !on.contains(e)) continue
    const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect(), name = n.data.trim().slice(0, 40); if (!q.width) continue
    if (q.left < -1 || q.right > W + 1) bad.push('outside: ' + name)
    const box = e.closest('button,.chip,.hl,#com,#toast,#meter,.tcol,th,td,.panel,#resTeams>div'); if (box) { const b = box.getBoundingClientRect(); if (q.left < b.left - 1 || q.right > b.right + 1 || q.top < b.top - 3 || q.bottom > b.bottom + 3) bad.push('clipped: ' + name) }
  }
  const hud = ['.hl', '#mm', '#bPause', '#bView', '#meter', '#room #roomChip', '#pad', '#tBoost', '#tAct', '#tJump'].map(s => [s, document.querySelector(s)]).filter(([, e]) => e && vis(e)).map(([s, e]) => [s, e.getBoundingClientRect()])
  if (!document.querySelector('.screen.on')) hud.forEach(([a, p], i) => hud.slice(i + 1).forEach(([b, q]) => { if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) bad.push(`overlap ${a} ${b}`) }))
  return bad
})
// A fresh window of the same player: the simulation keeps saves per account, like IU.
const relaunch = async (b, P, size, o) => { await sleep(200); await P.ctx.close(); const N = await open(b, size, { sim: P.sim, ...o }); await N.page.waitForSelector('#s-menu.on'); return N }
// Words on the screen that do not belong to the language.
const KEEP = /^(II|RB|CC|BY|SA|Wikimedia|Commons|Najm|Al|Sahra|English|Español|Esc|RT|LT|Back|Start|Auto|WASD)$/
const strange = (page, c) => page.evaluate(() => { const on = document.querySelector('.screen.on') || document.getElementById('app'); return on.innerText + ' ' + [...on.querySelectorAll('input')].map(i => i.placeholder).join(' ') + ' ' + (document.getElementById('cv').getAttribute('aria-label') || '') }).then(s => {
  if (c === 'ru' || c === 'ar') return [...new Set((s.match(/[A-Za-zÀ-ÿ]{2,}/g) || []).filter(w => !KEEP.test(w)))]
  if (c === 'es') return [...new Set((s.match(/\b(the|and|your|with|race|lap|points|you|of|friends|camel|track|room|team|play)\b/gi) || []))]
  return (s.match(/[áéíñ¿¡]/g) || []).filter(() => !/Español/.test(s))
})

// ---------- 2. play through in one language ----------
async function play(b, size, c) {
  let P = await open(b, size, { language: c, who: size + c }), { page } = P, N = `${c} ${size}`, bad = [], words = []
  const look = async name => { await sleep(150); const l = await layout(page), w = await strange(page, c); if (l.length) bad.push(name + ': ' + l.join('; ')); if (w.length) words.push(name + ': ' + w.join(' ')); await page.screenshot({ path: path.join(OUT, `${size}-${c}-${name}.png`) }) }
  const click = s => page.click(s)
  try {
    await page.waitForSelector('#s-lang.on'); await page.evaluate(() => document.fonts.ready); await look('01-language'); ok(`${N}: the first screen asks in this language and offers all five choices`, (await page.textContent('#s-lang h2')) === D[c].ui.langTitle && (await page.locator('#s-lang .btn').allTextContents()).join() === [D[c].ui.auto, 'English', 'Русский', 'العربية', 'Español'].join()); await click(`[data-lang=${c}]`); await page.waitForSelector('#s-age.on')
    ok(`${N}: lang and direction are set`, await page.evaluate(() => document.documentElement.lang + document.documentElement.dir) === c + (c === 'ar' ? 'rtl' : 'ltr'))
    await click('#bAge'); await look('02-age'); await page.selectOption('#dA', '9'); await click('#bAge'); await page.waitForSelector('#s-menu.on'); await page.evaluate(() => document.fonts.ready); await look('03-menu')
    await click('#bShop'); await look('04-upgrades'); await click('#s-shop [data-back]')
    await click('#bSet'); await click('[data-diff=easy]'); await look('05-settings'); await page.evaluate(() => { document.getElementById('s-set').scrollTop = 1e5 }); await look('05-settings-end'); await click('#bReset'); await look('06-reset'); await click('#bResetNo'); await click('#s-set [data-back]')
    await click('#bOnline'); await page.fill('#oCode', '12'); await click('#oJoin'); await look('07-online'); await click('#oBack')
    await click('#bTeam'); await look('08-team'); await click('#tMake'); await page.waitForSelector('#lStart:not(:disabled)'); await look('09-team-room'); await click('#lPhr .btn >> nth=5'); await look('10-team-phrase'); await click('#lLeave'); await click('#s-team [data-back]')
    await click('#bExplore'); await sleep(700); await look('11-explore'); await page.keyboard.down('KeyW'); await until(() => page.isVisible('#prompt'), 9000); await page.keyboard.up('KeyW'); await look('12-explore-place'); await click('#bPrompt'); ok(`${N}: the fact card shows its real photo with the credit`, await until(() => page.evaluate(() => { const i = [...document.querySelectorAll('#cardPic img')].filter(e => !e.hidden); return i.length === 1 && i[0].complete && i[0].naturalWidth === 880 && i[0].alt === document.getElementById('cardName').textContent })) && /CC BY/.test(await page.textContent('#cardBy'))); await look('13-card'); await click('#bCollect'); await look('14-card-collected'); await click('#bCardClose'); await click('#bPause'); await look('15-pause'); await click('#bQuit')
    await click('#bRace'); await click('[data-laps="3"]'); await click('[data-track=fort]'); await look('16-setup'); await click('[data-track=oval]'); await click('[data-laps="1"]'); await click('#bGo'); await sleep(400); await look('17-start')
    await page.keyboard.down('KeyW'); await page.waitForFunction(() => NajmGame.race.state === 'run' && document.getElementById('com').classList.contains('on'), null, { timeout: 30000 }); await look('18-race')
    await page.waitForSelector('#s-res.on', { timeout: 90000 }); await page.keyboard.up('KeyW'); await sleep(900); await look('19-results')
    const seen = await page.textContent('#resFact'); ok(`${N}: the results are in this language`, D[c].raceFacts.includes(seen) && (await page.locator('#phr .btn').allTextContents()).join() === D[c].phrases.join())
    await click('#bMenu2'); P = await relaunch(b, P, size, { who: size + c, language: c === 'en' ? 'ru' : 'en' }); const page2 = P.page; ok(`${N}: after a relaunch the chosen language is still there`, await page2.evaluate(() => document.documentElement.lang) === c && (await page2.textContent('#bRace span')) === D[c].ui.race)
  } catch (e) { ok(`${N}: run`, false, e.message.slice(0, 300)); await page.screenshot({ path: path.join(OUT, `${size}-${c}-error.png`) }) }
  ok(`${N}: nothing clipped or overlapping`, !bad.length, bad.join(' | ')); ok(`${N}: no words from another language`, !words.length, words.join(' | ')); ok(`${N}: no errors`, !P.errors.length, P.errors.join(' | ')); await P.ctx.close()
}

// ---------- 3. Auto, switching and IU's hook ----------
const lang = p => p.evaluate(() => document.documentElement.lang)
async function auto(b) {
  const first = async (o, want, name) => { const P = await open(b, 'desktop', o); await P.page.waitForSelector('#s-lang.on'); ok(name, await lang(P.page) === want && (await P.page.textContent('#s-lang h2')) === D[want].ui.langTitle, await lang(P.page)); await P.ctx.close() }
  await first({ language: 'ru', locale: 'es-ES' }, 'ru', 'Auto: IU\'s language comes before the browser\'s'); await first({ language: 'ar' }, 'ar', 'Auto: Arabic from IU'); await first({ sim: null, locale: 'es-MX' }, 'es', 'Auto outside IU: a regional browser language (es-MX) gives Spanish'); await first({ sim: null, locale: 'de-DE' }, 'en', 'Auto outside IU: an unknown language gives English')
  let P = await open(b, 'desktop', { language: 'ru', who: 'auto' }), { page, sim } = P; const again = async () => { P = await relaunch(b, P, 'desktop', { who: 'auto', language: 'ru' }); page = P.page }, store = k => sim.store('auto').store.get(k)
  await page.click('[data-lang=auto]'); await page.selectOption('#dA', '12'); await page.click('#bAge'); await page.waitForSelector('#s-menu.on'); await page.click('#s-menu [data-setlang=es]'); const before = store('progress.v1')
  ok('the choice is stored by itself, not in the progress', await until(() => JSON.parse(store('settings.v1')).lang === 'es') && !/"lang":"es"/.test(before)); await again(); ok('the choice wins over Auto after a relaunch', await lang(page) === 'es')
  await page.click('#s-menu [data-setlang=auto]'); ok('Auto clears the choice', await lang(page) === 'ru' && await until(() => JSON.parse(store('settings.v1')).lang === 'auto')); await again(); ok('and stays Auto after a relaunch', await lang(page) === 'ru' && await page.getAttribute('#s-menu [data-setlang=auto]', 'aria-pressed') === 'true'); await P.ctx.close()
  const old = JSON.stringify({ v: 1, lang: 'ar', ageSet: { a: 11, t: Date.now() - 1000 }, points: 345, up: { speed: 2 }, cards: ['oasis'] }), Q = await open(b, 'phone', { language: 'en', who: 'old', initial: { 'progress.v1': old } }); await Q.page.waitForSelector('#s-menu.on')
  ok('an older save keeps its language and progress', await lang(Q.page) === 'ar' && JSON.parse(await Q.page.evaluate(() => IUArenaTest.progress())).points === 345); await Q.ctx.close()
}
// What the marked labels say, as IU's checker sees them.
const marked = p => p.evaluate(() => [...document.querySelectorAll('[data-iu-i18n]')].filter(e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map(e => e.tagName === 'CANVAS' ? e.getAttribute('aria-label') : e.innerText.trim()))
async function hook(b, size, view) {
  const P = await open(b, size, { language: 'en', who: 'hook' + size + view }), { page, sim } = P, N = `setLanguage ${size} ${view}`, store = () => JSON.stringify([...sim.store('hook' + size + view).store])
  const four = async (name, want) => { const texts = [], bad = []; for (const c of ['en', 'es', 'ru', 'ar']) { const r = await page.evaluate(c => IUArenaTest.setLanguage(c), c), m = await marked(page); if (r !== c || await lang(page) !== c || await page.evaluate(() => document.documentElement.dir) !== (c === 'ar' ? 'rtl' : 'ltr')) bad.push(c + ' not set'); if (!m.length || m.some(t => new Set((t || '').match(/\p{L}{2,}/gu)).size < 2)) bad.push(c + ' labels ' + m.join('/')); texts.push(m.join('|')); const l = await layout(page); if (l.length) bad.push(c + ' ' + l.join(';')); await page.screenshot({ path: path.join(OUT, `hook-${size}-${view}-${name}-${c}.png`) }) }
    ok(`${N}: ${name}, en es ru ar in one session`, !bad.length && new Set(texts).size === 4 && await page.evaluate(() => NajmGame.cur) === want, bad.join(' | ') || await page.evaluate(() => NajmGame.cur)) }
  await page.click('[data-lang=auto]'); await four('before-age', 'age'); await page.selectOption('#dA', '12'); await page.click('#bAge'); await page.waitForSelector('#s-menu.on'); if (view === '3d') await page.click('#s-menu [data-view="3d"]'); await sleep(300)
  const s0 = store(); await four('menu', 'menu'); await page.click('#bExplore'); await sleep(900); const at = () => page.evaluate(() => [NajmGame.player.x, NajmGame.player.y].map(Math.round).join()), a0 = await at()
  await four('explore-pause', 'pause'); ok(`${N}: the game did not move or restart`, await at() === a0 && await page.evaluate(() => NajmGame.mode) === 'explore'); ok(`${N}: place names are announced as drawn`, await page.evaluate(d => { const e = document.getElementById('cv'), s = e.getAttribute('aria-label') || ''; return Object.values(d).some(p => s.includes(p[0])) }, D.ar.places), await page.getAttribute('#cv', 'aria-label'))
  await page.evaluate(() => IUArenaTest.setLanguage('en')); await page.click('#bQuit'); await page.click('#bRace'); await page.click('#bGo'); await sleep(1200); await four('race-pause', 'pause'); ok(`${N}: nothing was stored`, store() === s0)
  await page.click('#s-pause [data-setlang=ru]'); await page.click('#bResume'); ok(`${N}: a real switch during a race goes on playing`, await until(async () => (await page.textContent('#hLap')) === D.ru.ui.lapFmt.replace('{a}', 1).replace('{b}', 2) && await page.evaluate(() => NajmGame.mode + NajmGame.cur) === 'race')); ok(`${N}: no errors`, !P.errors.length, P.errors.join(' | ')); await P.ctx.close()
}
// Two friends in one room, each in their own language.
async function rooms(b) {
  const sim = new IUSim(), A = await open(b, 'desktop', { sim, who: 'ra', language: 'ru' }), B = await open(b, 'phone', { sim, who: 'rb', language: 'en' })
  for (const [P, l] of [[A, 'auto'], [B, 'es']]) { await P.page.click(`[data-lang=${l}]`); await P.page.selectOption('#dA', '10'); await P.page.click('#bAge'); await P.page.click('#bOnline') }
  await A.page.click('#oCreate'); await A.page.waitForSelector('#room:not([hidden])'); await B.page.fill('#oCode', await A.page.textContent('#roomCodeBig')); await B.page.click('#oJoin'); await B.page.waitForSelector('#room:not([hidden])')
  const other = P => P.page.evaluate(() => { const o = NajmGame.net.others[0]; return o && [o.name, o.bub && o.bub.txt].join('|') }); await until(async () => await other(A) && await other(B)); await B.page.click('#roomChip'); await B.page.click('#oPhr .btn >> nth=1')
  ok('room: a Spanish player\'s phrase arrives in Russian', await until(async () => (await other(A)) === D.ru.online.player + '|' + D.ru.roomPhrases[1]), await other(A)); ok('room: and a player without an IU nickname is "Jugador" there', (await other(B)).startsWith(D.es.online.player))
  await A.page.click('#bPause'); await A.page.click('#s-pause [data-setlang=ar]'); await A.page.click('#bResume'); ok('room: switching the language keeps the player in the room', (await other(A)).startsWith(D.ar.online.player) && (await A.page.textContent('#roomChip')).startsWith(D.ar.online.room) && !!await other(B)); ok('room: no errors', !A.errors.length && !B.errors.length, [...A.errors, ...B.errors].join()); await A.ctx.close(); await B.ctx.close()
}

(async () => {
  const only = process.argv[2], want = k => !only || only === k; if (want('dict')) dictionaries()
  const b = await chromium.launch(), safe = (n, f) => f().catch(e => ok(n, false, e.message.slice(0, 300)))
  if (want('play')) for (const size of ['desktop', 'phone']) await Promise.all(CODES.map(c => play(b, size, c)))
  if (want('switch')) { await Promise.all([safe('auto', () => auto(b)), safe('rooms', () => rooms(b)), safe('hook', () => hook(b, 'desktop', '2d')), safe('hook', () => hook(b, 'phone', '2d'))]); await safe('hook 3d', () => hook(b, 'desktop', '3d')) }
  await b.close(); const bad = results.filter(r => !r).length; console.log(`\n${results.length - bad}/${results.length} language checks passed. Pictures: tests/out/lang/`); process.exit(bad ? 1 : 0)
})()
