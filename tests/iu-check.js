// IU Arena build: online rooms and saves, using a LOCAL SIMULATION of IUArena (tests/iu-sim.js).
// Run from the project folder:  node tests/iu-check.js   (needs Playwright with Chromium). Not part of the game.
'use strict'
const path = require('path')
const { chromium } = require('playwright')
const { IUSim } = require('./iu-sim')
require('../tools/build-arena.js')
const ARENA = 'file://' + path.join(__dirname, '..', 'arena', 'index.html')
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 6000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(100) } }

async function open(browser, sim, account, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: !!opts.touch, isMobile: !!opts.touch })
  const page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await ctx.route(/^https?:/, r => { errors.push('external request ' + r.request().url()); return r.abort() })
  await sim.attach(page, account, opts.initial || {})
  await page.goto(ARENA)
  return { ctx, page, errors }
}
async function toMenu(p, age = 12) { await p.page.click('[data-lang=en]'); await p.page.selectOption('#dA', String(age)); await p.page.click('#bAge'); await p.page.waitForSelector('#s-menu.on') }
const others = p => p.page.evaluate(() => NajmGame.net.others.map(c => ({ x: c.x, y: c.y, name: c.name, bub: c.bub && c.bub.txt })))
const prog = p => p.page.evaluate(() => IUArenaTest.progress()).then(JSON.parse)
async function createRoom(p) { await p.page.click('#bOnline'); await p.page.click('#oCreate'); await p.page.waitForSelector('#room:not([hidden])'); return p.page.textContent('#roomCodeBig') }
async function joinRoom(p, code) { await p.page.click('#bOnline'); await p.page.fill('#oCode', code); await p.page.click('#oJoin') }
async function collectFalaj(p) {   // ride north from the start to the falaj and collect its card
  await p.page.click('#bExplore'); await p.page.keyboard.down('KeyW')
  await until(async () => (await p.page.isVisible('#prompt')) && /Falaj/.test(await p.page.textContent('#bPrompt')), 7000)
  await p.page.keyboard.up('KeyW'); await p.page.click('#bPrompt'); await p.page.click('#bCollect'); await p.page.click('#bCardClose')
}

// IU nicknames: two accounts, odd and missing names, a rename while playing and before reopening
async function nicknames(browser) {
  const sim = new IUSim(), odd = '<img src=x onerror=alert(1)> $& {n}'; sim.names = { n1: 'Salma 7', n2: odd }
  let A = await open(browser, sim, 'n1'); const B = await open(browser, sim, 'n2', { touch: true }), all = [B]
  try {
    await toMenu(A); await toMenu(B); await collectFalaj(A); await A.page.click('#bPause'); await A.page.click('#bQuit'); const points = (await prog(A)).points
    const code = await createRoom(A); await joinRoom(B, code); await B.page.waitForSelector('#room:not([hidden])'); await until(async () => (await others(A)).length === 1)
    const plain = odd.slice(0, 24).trim(), bare = s => s.replace(/[\u2068\u2069]/g, '')
    ok('nicknames: a name with HTML and signs is plain, short text everywhere', (await others(A))[0].name === plain && bare(await A.page.textContent('#toast')) === plain + ' joined' && await A.page.locator('#roster img, #toast img').count() === 0, await A.page.textContent('#toast'))
    await B.page.click('#roomChip'); ok('nicknames: the room list shows "You" with the own nickname and the friend\'s', /You – Salma 7/.test(bare(await A.page.textContent('#roster'))) && bare(await B.page.textContent('#roster')).includes('Salma 7'), bare(await B.page.textContent('#roster')))
    sim.names.n2 = 'Noor'; sim.roster(sim.member(A.page).room); ok('nicknames: a rename shows at once, same player', !!await until(async () => (await others(A))[0]?.name === 'Noor' && (await others(A)).length === 1))
    delete sim.names.n2; sim.roster(sim.member(A.page).room); ok('nicknames: without one the game says Player', !!await until(async () => (await others(A))[0]?.name === 'Player'))
    sim.names.n2 = '$& Omar'; sim.roster(sim.member(A.page).room); await until(async () => (await others(A))[0]?.name === '$& Omar'); await B.page.click('#leaveBtn'); ok('nicknames: a player who leaves is named correctly', !!await until(async () => bare(await A.page.textContent('#toast')) === '$& Omar left'), await A.page.textContent('#toast'))
    await A.page.click('#bPause'); await A.page.click('#bQuit'); await A.ctx.close(); ok('nicknames: none is ever saved', ![...sim.store('n1').store.values()].some(v => /Salma|Omar|Noor/.test(v)))
    sim.names.n1 = 'Salma Al Harthy'; A = await open(browser, sim, 'n1'); await A.page.waitForSelector('#s-menu.on'); const again = (await prog(A)).points; await createRoom(A); await A.page.click('#roomChip')
    ok('nicknames: renamed on the profile and reopened: new name, same progress', /Salma Al Harthy/.test(await A.page.textContent('#roster')) && again === points && points >= 20, points + ' then ' + again)
    await A.page.click('#leaveBtn'); await A.page.click('#bTeam'); await A.page.click('#tMake'); await A.page.waitForSelector('#lStart:not(:disabled)'); ok('nicknames: the team room shows it too', /You – Salma Al Harthy/.test(bare(await A.page.textContent('#lTeams'))))
    ok('nicknames: no errors', !A.errors.length && !B.errors.length, [...A.errors, ...B.errors].join(' | '))
  } finally { all.push(A); for (const p of all) await p.ctx.close().catch(() => {}) }
}

async function rooms(browser) {
  const sim = new IUSim(), all = []; sim.names = { a: 'Salma 7', b: 'فهد', c: 'Zed' }
  const A = await open(browser, sim, 'a'), B = await open(browser, sim, 'b'); all.push(A, B)
  try {
    await toMenu(A); await toMenu(B)
    const code = await createRoom(A)
    ok('Arena: a new room gets a 4-digit number', /^[1-9]\d{3}$/.test(code), code)
    await joinRoom(B, code === '1234' ? '4321' : '1234'); ok('Arena: a wrong number says there is no such room', !!await until(async () => (await B.page.textContent('#oErr')).trim().length > 5) && !await B.page.isVisible('#room') && sim.log.length > 0); await B.page.keyboard.press('Escape'); if (!await B.page.isVisible('#s-menu.on')) await B.page.click('#s-online button:has-text("Back")')
    ok('Arena: in a room the game is in explore mode and counts as playing', await A.page.evaluate(() => NajmGame.mode + '/' + document.documentElement.dataset.iuPlaying) === 'explore/true')
    await joinRoom(B, code.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])); ok('Arena: Arabic numerals work in the code box', (await B.page.inputValue('#oCode')).length === 4); await B.page.waitForSelector('#room:not([hidden])')
    ok('Arena: a friend joins by typing the code', !!await until(async () => (await others(A)).length === 1 && (await others(B)).length === 1))
    ok('Arena: friends see each other\'s IU nickname', (await others(B))[0]?.name === 'Salma 7' && (await others(A))[0]?.name === 'فهد')
    const before = (await others(B))[0]
    await A.page.keyboard.down('KeyW'); await sleep(1200); await A.page.keyboard.up('KeyW'); await sleep(500)
    const after = (await others(B))[0], moved = Math.hypot(after.x - before.x, after.y - before.y)
    ok('Arena: camel movement reaches the friend', moved > 60, Math.round(moved) + ' px')
    await B.page.click('#roomChip'); await B.page.click('#oPhr button >> nth=1')
    ok('Arena: a preset phrase shows over the camel for the friend', !!await until(async () => (await others(A)).some(o => o.bub === 'Follow me!')))
    const heard1 = await A.page.evaluate(() => IUArenaTest.received())
    await sim.repeatLastPhrase(B.page, A.page); await sleep(300)
    ok('Arena: a repeated message is ignored', heard1 === 1 && await A.page.evaluate(() => IUArenaTest.received()) === 1, `${heard1} then ${await A.page.evaluate(() => IUArenaTest.received())}`)
    // a different room stays separate
    const C = await open(browser, sim, 'c'); all.push(C); await toMenu(C)
    const code2 = await createRoom(C); await sleep(800)
    ok('Arena: rooms with different codes are separate', code2 !== code && (await others(C)).length === 0 && (await others(A)).length === 1)
    await C.page.click('#roomChip'); await C.page.click('#leaveBtn'); await C.page.waitForSelector('#s-menu.on')
    // numbers below 5500 are all in use, half of those rooms full: a new room must land on a free number
    for (let n = 1000; n < 5500; n++) if (!sim.rooms.has('explore-' + n + '|public')) sim.rooms.set('explore-' + n + '|public', { mode: 'explore-' + n, limit: 8, list: Array.from({ length: n % 2 ? 8 : 2 }, (_, i) => ({ id: 'x' + n + '-' + i, page: null })) })
    const made = []; for (let i = 0; i < 5; i++) { made.push(await createRoom(C)); await C.page.click('#roomChip'); await C.page.click('#leaveBtn'); await C.page.waitForSelector('#s-menu.on') }
    ok('Arena: a new room never lands in somebody else\'s room', made.every(c => +c >= 5500), made.join())
    for (const [k, r] of sim.rooms) if (!r.list.some(m => m.page)) sim.rooms.delete(k)
    // full room
    sim.addPhantoms(A.page, 6)
    const D = await open(browser, sim, 'd'); all.push(D); await toMenu(D)
    await joinRoom(D, code)
    ok('Arena: a 9th player is told the room is full', !!await until(async () => /full/.test(await D.page.textContent('#oErr'))))
    ok('Arena: players who never said hello are not shown', (await others(A)).length === 1)
    // connection drop and IU reconnecting
    const drop = sim.goOffline(A.page, 800); await sleep(300)
    ok('Arena: a dropped connection pauses the game', await A.page.evaluate(() => NajmGame.cur + '/' + document.documentElement.dataset.iuPlaying) === 'pause/false')
    await drop; await A.page.click('#bResume')
    ok('Arena: after a dropped connection the player is back in the same room', !!await until(async () => (await others(A)).length === 1 && (await A.page.textContent('#roomCodeBig')) === code && await A.page.evaluate(() => NajmGame.mode) === 'explore', 8000))
    ok('Arena: the friend sees the player come back with the same name', !!await until(async () => (await others(B)).length === 1 && (await others(B))[0].name === 'Salma 7'))
    // leaving
    await B.page.click('#leaveBtn')
    ok('Arena: Leave room goes back to the menu', await B.page.isVisible('#s-menu.on') && await B.page.evaluate(() => document.documentElement.dataset.iuPlaying) === 'false')
    ok('Arena: the others see the player leave', !!await until(async () => (await others(A)).length === 0))
    for (const [n, p] of [['A', A], ['B', B], ['C', C], ['D', D]]) ok(`Arena rooms, window ${n}: no errors`, p.errors.length === 0, p.errors.join(' | '))
  } finally { for (const p of all) await p.ctx.close() }
}

async function hooks(browser) {
  const sim = new IUSim()
  const E = await open(browser, sim, 'e'), F = await open(browser, sim, 'f', { touch: true })
  try {
    // IU runs its room check from the state after its solo start: start control clicked, no age chosen yet.
    await E.page.click('[data-iu-start]'); await F.page.click('[data-iu-start]')
    ok('test hooks start from the age screen, like IU\'s check', await E.page.evaluate(() => NajmGame.cur) === 'age')
    const s0 = await E.page.evaluate(() => IUArenaTest.state())
    ok('test hooks: join() connects both windows', await E.page.evaluate(() => IUArenaTest.join()) === 'joined' && await F.page.evaluate(() => IUArenaTest.join()) === 'joined')
    ok('test hooks: state() changes after joining', await E.page.evaluate(() => IUArenaTest.state()) !== s0)
    ok('test hooks: join() twice stays in one room', await E.page.evaluate(() => IUArenaTest.join()) === 'joined' && sim.rooms.size === 1)
    await until(async () => (await others(F)).length === 1)
    ok('test hooks: send() sends a phrase', await E.page.evaluate(() => IUArenaTest.send()) === 'sent')
    ok('test hooks: received() counts it on the other window', !!await until(async () => await F.page.evaluate(() => IUArenaTest.received()) === 1))
    ok('test hooks: join() went through the real age screen (age 10)', (await prog(E)).age === 10 && await E.page.evaluate(() => NajmGame.mode) === 'explore')
    const K = await open(browser, sim, 'kid'); await K.page.click('[data-lang=en]'); await K.page.selectOption('#dA', '5'); await K.page.click('#bAge')
    ok('test hooks: join() never lets a player blocked as under 7 in', await K.page.evaluate(() => IUArenaTest.join()) === 'blocked by age' && await K.page.evaluate(() => NajmGame.cur) === 'blocked')
    await K.ctx.close()
    ok('test hooks: no errors', E.errors.length === 0 && F.errors.length === 0, [...E.errors, ...F.errors].join(' | '))
  } finally { await E.ctx.close(); await F.ctx.close() }
}

async function saves(browser) {
  const sim = new IUSim()
  // two accounts
  const P1 = await open(browser, sim, 's1'); await toMenu(P1)
  await P1.page.click('#bSet'); await P1.page.click('[data-diff=pro]'); await P1.page.evaluate(() => IUArenaTest.save())
  const P2 = await open(browser, sim, 's2')
  const p2 = await prog(P2)
  ok('saves: a second account sees only its own progress', p2.diff === 'normal' && await P2.page.isVisible('#s-lang.on') && (await prog(P1)).diff === 'pro')
  await P2.ctx.close()
  // the same account on another device, and after an update
  const P1b = await open(browser, sim, 's1')
  ok('saves: the same player resumes on another device', (await prog(P1b)).diff === 'pro' && await P1b.page.evaluate(() => IUArenaTest.state()) === 'screen:menu;mode:attract')
  await P1.ctx.close(); await P1b.ctx.close()
  const old = JSON.stringify({ v: 1, lang: 'en', ageSet: { a: 11, t: Date.now() - 1000 }, points: 345, up: { speed: 2 }, cards: ['oasis'], diff: 'easy' })
  const O = await open(browser, sim, 'old', { initial: { 'progress.v1': old } })
  const po = await prog(O)
  ok('saves: a save from an older version loads without losing progress', po.points === 345 && po.cards === 'oasis' && po.up.startsWith('2.') && po.diff === 'easy', JSON.stringify(po))
  await O.ctx.close()
  // stale tab: two windows of one player both collect the same card
  const X = await open(browser, sim, 'st'); await toMenu(X)
  const Y = await open(browser, sim, 'st')   // second window of the same player, opened now and left open
  try {
    await Y.page.waitForSelector('#s-menu.on')
    await Y.page.click('#bSet'); await Y.page.click('[data-diff=pro]'); await Y.page.click('#s-set [data-back]')
    await collectFalaj(X); await sleep(300)
    ok('saves: first window collects the falaj card (+20)', (await prog(X)).points === 20)
    await collectFalaj(Y); await sleep(300)
    const Z = await open(browser, sim, 'st'), pz = await prog(Z)
    ok('saves: an older window cannot overwrite the newer save', pz.cards === 'falaj' && pz.diff === 'pro', JSON.stringify(pz))
    ok('saves: the same card reward is not collected twice', pz.points === 20, pz.points + ' points')
    for (const [n, p] of [['X', X], ['Y', Y], ['Z', Z]]) ok(`saves, window ${n}: no errors`, p.errors.length === 0, p.errors.join(' | '))
    await Z.ctx.close()
  } finally { await X.ctx.close(); await Y.ctx.close() }
}

(async () => {
  const browser = await chromium.launch()
  const timed = (p, ms, n) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(Error(n + ' timed out')), ms))])
  try {
    await Promise.all([timed(rooms(browser), 120000, 'rooms'), timed(nicknames(browser), 90000, 'nicknames')])
    await timed(hooks(browser), 60000, 'hooks')
    await timed(saves(browser), 120000, 'saves')
  } catch (e) { ok('test run', false, e.message) }
  finally { await browser.close() }
  const failed = results.filter(r => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} IU checks passed (simulated IUArena)`)
  process.exit(failed.length ? 1 : 0)
})()
