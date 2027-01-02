// The trailer mode for IU Arena's recorder (demo.js), on the Arena package with a LOCAL SIMULATION of IUArena.
// Run: node tests/demo-check.js      Full recordings are compared with tools/render-demo.js (it prints a fingerprint per shot).
'use strict'
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), { IUSim } = require('./iu-sim')
require('../tools/build-arena.js')
const ROOT = path.join(__dirname, '..'), ARENA = 'file://' + path.join(ROOT, 'arena', 'index.html'), results = []
const ok = (name, pass, info = '') => { results.push(!!pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const SAVE = { 'progress.v1': JSON.stringify({ v: 1, ageSet: { a: 11, t: Date.now() - 1000 }, points: 345, up: { speed: 2 }, cards: ['oasis'], view: '2d', rev: 7 }), 'settings.v1': '{"v":1,"lang":"ar"}' }
async function open(b, rec) {
  const ctx = await b.newContext({ viewport: { width: 900, height: 600 }, reducedMotion: 'reduce' }), page = await ctx.newPage(), sim = new IUSim(), errors = []   // the recorder's window may have any size and settings
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text())); await ctx.route(/^https?:/, r => { errors.push('external'); return r.abort() })
  await sim.attach(page, 'a', SAVE); if (rec) await page.addInitScript(() => { globalThis.IUArenaRecording = true }); await page.goto(ARENA); return { ctx, page, sim, errors }
}
// draws the first pictures of the shots, one after another, and returns a fingerprint of each; also checks size and opacity
const draw = (page, order, n) => page.evaluate(async ([order, n]) => {
  const S = IUArenaDemo.scenes, edge = i => Math.round(S.slice(0, i).reduce((a, s) => a + s.beats, 0) * 1800 / IUArenaDemo.bpm), out = {}, small = {}, bad = []
  for (const i of order) { const count = edge(i + 1) - edge(i), h = []; for (let f = 0; f < n; f++) { const c = await IUArenaDemo.draw(i, f, count); if (!(c instanceof HTMLCanvasElement) || c.width !== 1280 || c.height !== 720) bad.push(i + ' size')
    const k = document.createElement('canvas'); k.width = 1280; k.height = 720; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, 1280, 720).data; let a = 2166136261, colours = new Set(), clear = 0; for (let q = 0; q < d.length; q += 4) { a = Math.imul(a ^ (d[q] | d[q + 1] << 8 | d[q + 2] << 16), 16777619); if (d[q + 3] !== 255) clear++; if (q % 4004 === 0) colours.add(d[q] >> 3 | d[q + 1] >> 3 << 5 | d[q + 2] >> 3 << 10) } if (clear) bad.push(i + ' see-through'); if (colours.size < 25) bad.push(i + ' empty'); h.push(a >>> 0); k.width = 160; k.height = 90; const y = k.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, 160, 90); small[i + '/' + f] = [...y.getImageData(0, 0, 160, 90).data].filter((_, q) => q % 4 < 3) } out[i] = h.join() }
  return { out, small, bad }
}, [order, n])

;(async () => {
  const b = await chromium.launch()
  try {
    const N = await open(b, false); await N.page.waitForSelector('#s-menu.on'); ok('normal play: no recorder, no demo, nothing extra on the menu', await N.page.evaluate(() => !('IUArenaDemo' in globalThis) && !NajmGame.rec && !NajmGame.REC)); const prog = JSON.parse(await N.page.evaluate(() => IUArenaTest.progress())); ok('normal play: the saved game is there', prog.points === 345 && await N.page.evaluate(() => document.documentElement.lang) === 'ar'); await N.ctx.close()
    const A = await open(b, true), B = await open(b, true), t0 = Date.now(); await A.page.waitForFunction(() => globalThis.IUArenaDemo, null, { timeout: 5000 }); ok('recording: the demo registers within 5 seconds', true, Date.now() - t0 + ' ms'); await B.page.waitForFunction(() => globalThis.IUArenaDemo)
    const D = await A.page.evaluate(() => ({ bpm: IUArenaDemo.bpm, music: IUArenaDemo.music, scenes: IUArenaDemo.scenes })), S = D.scenes, FX = ['engine', 'pass', 'boost', 'switch', 'ring', 'jump', 'hit', 'finish', 'skid', 'lift', 'block', 'bridge', 'blade'], sec = S.reduce((a, s) => a + s.beats, 0) * 60 / D.bpm
    ok('format: tempo, music and 5 to 32 shots', Number.isInteger(D.bpm) && D.bpm >= 96 && D.bpm <= 182 && D.music.length > 10 && S.length >= 5 && S.length <= 32, `${D.bpm} BPM, ${S.length} shots`); ok('format: 25 to 30 seconds', sec >= 25 && sec <= 30, sec + ' s')
    ok('format: every shot has a tag, act, beats, action and cues', S.every(s => /^[a-z0-9-]{1,28}$/.test(s.tag) && Number.isInteger(s.beats) && s.beats >= 1 && s.beats <= 24 && s.action.length > 10 && s.cues.length <= 15 && s.cues.every(([t, e]) => t >= 0 && t < s.beats && FX.includes(e)))); ok('format: all four acts in order', S.every((s, i) => s.act === (i ? Math.max(s.act, S[i - 1].act) : 0)) && [0, 1, 2, 3].every(a => S.some(s => s.act === a))); ok('format: no two shots share a tag', new Set(S.map(s => s.tag)).size === S.length)
    const plan = fs.readFileSync(path.join(ROOT, 'IU-VIDEO.md'), 'utf8'); ok('IU-VIDEO.md describes the same shots', S.every(s => plan.includes('`' + s.tag + '`')), S.filter(s => !plan.includes('`' + s.tag + '`')).map(s => s.tag).join())
    const order = S.map((_, i) => i), [x, y] = await Promise.all([draw(A.page, order, 5), draw(B.page, [...order].reverse(), 5)]), diff = order.filter(i => [0, 1, 2, 3, 4].some(f => x.small[i + '/' + f].some((v, q) => Math.abs(v - y.small[i + '/' + f][q]) > 1)))   // graphics drivers may round a few dots one step differently
    ok('pictures: 1280x720, opaque and not empty', !x.bad.length && !y.bad.length, [...x.bad, ...y.bad].join()); ok('pictures: two recordings are identical, in any order', !diff.length, diff.map(i => S[i].tag).join()); ok('pictures: they move', order.every(i => new Set(x.out[i].split(',')).size >= 4))
    const same = await A.page.evaluate(async () => { const px = c => c.toDataURL('image/png').length + c.toDataURL('image/png').slice(-400), a = []; for (let f = 0; f < 4; f++) a.push(px(await IUArenaDemo.draw(4, f, 60))); await IUArenaDemo.draw(5, 0, 60); return px(await IUArenaDemo.draw(4, 3, 60)) === a[3] }); ok('pictures: a single picture asked again is the same', same)
    for (const [n, P] of [['first', A], ['second', B]]) ok(`recording: saves, points and rooms untouched (${n})`, JSON.stringify([...P.sim.store('a').store]) === JSON.stringify(Object.entries(SAVE)) && !P.sim.log.length && !P.errors.length, P.errors.join(' | ')); await A.ctx.close(); await B.ctx.close()
  } catch (e) { ok('test run', false, e.message.slice(0, 400)) } finally { await b.close() }
  const bad = results.filter(r => !r).length; console.log(`\n${results.length - bad}/${results.length} demo checks passed (simulated IUArena)`); process.exit(bad ? 1 : 0)
})()
