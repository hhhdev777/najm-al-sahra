// Checks for the team race: with the computer, with friends and with random players. Not part of the game.
// Run from the project folder:  node tests/team-check.js   (needs: npm install in server/, and Playwright with Chromium)
// The website version runs on the real game server; the Arena build uses a LOCAL SIMULATION of IU rooms (tests/iu-sim.js).
'use strict'
const path = require('path'), fs = require('fs')
const { spawn } = require('child_process')
const { chromium } = require('playwright')
require('../tools/build-arena.js')
const { IUSim } = require('./iu-sim')
const WS = require(path.join(__dirname, '..', 'server', 'node_modules', 'ws'))
const ARENA = 'file://' + path.join(__dirname, '..', 'arena', 'index.html'), OUT = path.join(__dirname, 'out')
const PORT = 8900 + Math.floor(Math.random() * 100), WEB = `http://localhost:${PORT}/`
const results = []
const ok = (name, pass, info = '') => { results.push(!!pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 8000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(80) } }

async function enter(browser, url, o = {}) {
  const ctx = await browser.newContext({ viewport: o.vp || { width: 480, height: 300 }, hasTouch: !!o.touch, isMobile: !!o.touch }), page = await ctx.newPage(), errors = []
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  if (o.sim) await o.sim.attach(page, o.who)
  await page.goto(url); await page.click(`[data-lang=${o.lang || 'en'}]`); await page.selectOption('#dA', String(o.age || 12)); await page.click('#bAge'); await page.click('#bTeam')
  return { ctx, page, errors, held: null }
}
const T = (p, f, a) => p.page.evaluate(f, a)
const info = p => T(p, () => { const t = NajmGame.net.team, r = NajmGame.race; return { cur: NajmGame.cur, mode: NajmGame.mode, state: r.state, t: r.t, hold: r.hold, net: !!r.net, slot: t.slot, leading: t.leading, known: t.known, others: t.others, teams: [...t.lob.teams], racing: t.lob.racing, track: t.lob.track, laps: t.lob.laps, code: t.code, heard: t.heard } })
const camels = p => T(p, () => NajmGame.camels.map(c => ({ me: c.isP, slot: c.slot, team: c.team, rider: c.rider, remote: !!c.remote, x: c.x, y: c.y, v: c.v, prog: c.prog, fin: c.fin, top: c.st.top })))
// steer with the real keys towards the track ahead, like a player
async function drive(p) {
  const d = await T(p, () => { const G = NajmGame, c = G.player, s = G.near(c.x, c.y).s, q = G.ptAt(s + 160); let a = Math.atan2(q.y - c.y, q.x - c.x) - c.a; return Math.atan2(Math.sin(a), Math.cos(a)) })
  const want = d > .1 ? 'KeyD' : d < -.1 ? 'KeyA' : null; if (want === p.held) return
  if (p.held) await p.page.keyboard.up(p.held); if (want) await p.page.keyboard.down(want); p.held = want
}
async function ride(players, stop, ms) { for (const p of players) await p.page.keyboard.down('KeyW'); const end = Date.now() + ms; let done = false; while (Date.now() < end && !(done = await stop())) { await Promise.all(players.map(drive)); await sleep(50) } for (const p of players) { await p.page.keyboard.up('KeyW'); if (p.held) await p.page.keyboard.up(p.held); p.held = null } return done }
const shown = (p, id) => p.page.isVisible('#s-' + id + '.on')
const points = p => T(p, () => IUArenaTest.progress()).then(s => JSON.parse(s).points)
const PTS = [10, 8, 6, 5, 4, 3, 2, 1], UP = [100, 75, 50, 25, 10, 10, 10, 10]

// ---------- 1. with the computer, in the Arena build ----------
async function solo(b) {
  const p = await enter(b, ARENA, { vp: { width: 640, height: 360 } }), q = p.page
  ok('Team race opens from the menu and explains the rules', await shown(p, 'team') && /10, 8, 6, 5, 4, 3, 2, 1/.test(await q.textContent('#s-team')))
  ok('without a connection the screen says friends are not available', /not available/.test(await q.textContent('#tNet')))
  await q.click('[data-team="1"]'); await q.click('#tSolo'); ok('the track, laps and time are chosen next', await shown(p, 'setup') && await q.textContent('#setupT') === 'Team race')
  await q.click('[data-laps="1"]'); await q.click('#bGo'); const c = await camels(p)
  ok('two teams of four, the player in the chosen team', c.filter(x => x.team === 0).length === 4 && c.filter(x => x.team === 1).length === 4 && c.find(x => x.me).team === 1)
  ok('the score is on screen during the race', await until(async () => { const n = (await q.textContent('#hTeam')).match(/\d+/g).map(Number); return n[0] + n[1] === 39 }))
  const m = await T(p, () => { const G = NajmGame, me = G.player, w = G.camels.find(c => c.team === me.team && !c.isP), o = G.camels.find(c => c.team !== me.team); return [w.team === me.team, G.tag(w)[0], G.tag(o)[0]] })
  ok('name labels carry the team mark', m[0] && m[1].startsWith('◆') && m[2].startsWith('★'), m.join(' '))
  await until(async () => (await info(p)).state === 'run'); await sleep(1500); await q.screenshot({ path: path.join(OUT, 'team-solo.png') })
  ok('solo team race: finished', await ride([p], () => shown(p, 'res'), 100000))
  const rows = await q.$$eval('#resBody tr', r => r.map(x => [x.children[1].textContent, +x.children[2].textContent, x.className])), score = [0, 1].map(t => rows.filter(r => r[0].startsWith('★◆'[t])).reduce((s, r) => s + r[1], 0)), shownScore = (await q.$$eval('#resTeams strong', e => e.map(x => +x.textContent)))
  ok('the team scores add up from the places', rows.map(r => r[1]).join() === PTS.join() && score.join() === shownScore.join() && score[0] + score[1] === 39, score.join(' : '))
  const place = rows.findIndex(r => r[2] === 'me'), won = score[1] > score[0]; ok('upgrade points: place points, +50 only for the winning team', await points(p) === UP[place] + (won ? 50 : 0), `place ${place + 1}, ${won ? 'won' : 'lost'}, ${await points(p)}`)
  ok('the title names the result', won ? /Your team won/.test(await q.textContent('#resTitle')) : /Team Falcon won this time/.test(await q.textContent('#resTitle'))); await q.screenshot({ path: path.join(OUT, 'team-result.png') })
  await q.click('#bAgain'); ok('Race again starts another team race', await T(p, () => NajmGame.race.team && NajmGame.cur === '')); await q.click('#bPause'); await q.click('#bQuit'); await q.click('#bRace'); await q.click('#bGo')
  ok('the normal race has no teams', await T(p, () => !NajmGame.race.team && NajmGame.camels.every(c => c.team == null)) && !await q.isVisible('#hTeam'))
  await q.reload(); ok('the chosen team is remembered', JSON.parse(await T(p, () => IUArenaTest.progress())).team === 1); ok('solo: no errors', !p.errors.length, p.errors.join(' | ')); await p.ctx.close()
}

// ---------- 2. friends in a room: the same checks for both versions ----------
async function friends(b, name, url, sim) {
  const A = await enter(b, url, { sim, who: name + 'a', vp: { width: 1280, height: 720 } }), B = await enter(b, url, { sim, who: name + 'b', touch: true, vp: { width: 390, height: 844 }, lang: 'ar', age: 8 })
  await A.page.click('#tMake'); ok(name + ': a team room opens with a code', await until(async () => (await info(A)).known) && /^[1-9]\d{3}$/.test((await A.page.textContent('#lCode')).trim()), await A.page.textContent('#lCode'))
  const code = (await info(A)).code; await B.page.fill('#tCode', code); await B.page.tap('#tJoin')
  ok(name + ': a friend joins with the code', !!await until(async () => (await info(A)).others === 1 && (await info(B)).known && (await info(B)).others === 1))
  let a = await info(A), c = await info(B); ok(name + ': the two friends see the same teams, one leads', JSON.stringify(a.teams) === JSON.stringify(c.teams) && a.leading && !c.leading, JSON.stringify(a.teams))
  await A.page.screenshot({ path: path.join(OUT, `team-room-${name}.png`) }); await B.page.screenshot({ path: path.join(OUT, `team-room-${name}-phone.png`) })
  ok(name + ': only the leader can start and choose the track', await A.page.isEnabled('#lStart') && !await B.page.isEnabled('#lStart') && await B.page.locator('#lTrack .btn:disabled').count() === 4)
  const mateTeam = new Map(a.teams).get(a.slot), other = new Map(a.teams).get(c.slot) !== mateTeam
  if (other) await B.page.tap(`[data-pick="${mateTeam}"]`); ok(name + ': a friend can change team, both see it', !!await until(async () => { const x = new Map((await info(A)).teams), y = new Map((await info(B)).teams); return x.get(c.slot) === mateTeam && y.get(c.slot) === mateTeam }))
  await A.page.click('#lLaps .btn >> nth=0'); await A.page.click('#lTrack .btn >> nth=0'); ok(name + ': the track and laps reach the friend', !!await until(async () => (await info(B)).laps === 1))
  await B.page.tap('#lPhr .btn >> nth=0'); ok(name + ': friendly phrases arrive in the room', !!await until(async () => (await info(A)).heard === 1) && /Yalla/.test(await A.page.textContent('#lFeed')))
  await A.page.click('#lStart'); ok(name + ': the race starts for both', !!await until(async () => (await info(A)).mode === 'race' && (await info(B)).mode === 'race'))
  let ca = await camels(A), cb = await camels(B); const ia = ca.findIndex(x => x.me), ib = cb.findIndex(x => x.me)
  ok(name + ': same grid, teammates in one team, equally strong camels', ca.map(x => [x.team, x.slot]).join() === cb.map(x => [x.team, x.slot]).join() && ca[ia].team === ca[ib].team && new Set(ca.map(x => x.top)).size === 1)
  await until(async () => (await info(A)).state === 'run' && (await info(B)).state === 'run')
  ok(name + ': the leader moves the computer camels, everyone their own', (ca = await camels(A)).every((x, i) => x.remote === (i === ib)) && (cb = await camels(B)).every((x, i) => x.remote === (i !== ib)))
  await A.page.click('#bPause'); const t0 = (await info(A)).t; await sleep(600); ok(name + ': the race goes on for the others while one player looks at the pause screen', (await info(A)).t > t0 + .3); await A.page.click('#bResume')
  await ride([A, B], async () => (await camels(A))[ia].prog > 900, 30000); [ca, cb] = [await camels(A), await camels(B)]
  const far = Math.max(...ca.map((x, i) => Math.hypot(x.x - cb[i].x, x.y - cb[i].y))); ok(name + ': both see the camels in the same places', far < 260, 'largest difference ' + Math.round(far)); await A.page.screenshot({ path: path.join(OUT, `team-race-${name}.png`) })
  if (sim) {
    // a lost connection: a robot jockey rides on, then the player gets the camel back
    const off = sim.goOffline(B.page, 2500); ok(name + ': a robot jockey takes over when a player drops out', !!await until(async () => { const x = (await camels(A))[ib]; return x.rider === 'robot' && !x.remote }, 4000) && (await info(B)).hold)
    await off; ok(name + ': the player comes back into the same race', !!await until(async () => { const x = await info(B); return !x.hold && x.known && x.mode === 'race' }, 6000)); ok(name + ': and rides the own camel again', !!await until(async () => { const x = (await camels(A))[ib]; return x.rider === 'human' && x.remote }, 5000))
    ok(name + ': the race clock stays the same for both', Math.abs((await info(A)).t - (await info(B)).t) < 1.2)
  }
  if (!sim) {   // the friend locks the phone or opens another tab (SIMULATED: a headless browser never really hides a page)
    const hide = v => T(B, v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')) }, v)
    await hide(true); ok(name + ': page hidden: a robot jockey rides on', !!await until(async () => (await camels(A))[ib].rider === 'robot', 3000)); await sleep(800)
    await hide(false); ok(name + ': page back: the player rides on in the same race', !!await until(async () => { const x = await info(B); return !x.hold && x.known && (await camels(A))[ib].rider === 'human' }, 5000) && Math.abs((await info(A)).t - (await info(B)).t) < 1.2)
  }
  ok(name + ': the race ends for both', await ride([A, B], async () => await shown(A, 'res') && await shown(B, 'res'), 130000)); await sleep(200)
  const table = p => p.page.$$eval('#resTeams strong', e => e.map(x => x.textContent.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))).join(':')), order = p => T(p, () => NajmGame.race.order.join())
  ok(name + ': both see the same result', await table(A) === await table(B) && await order(A) === await order(B), await table(A)); await B.page.screenshot({ path: path.join(OUT, `team-result-${name}-phone.png`) })
  const pts = await points(B); ok(name + ': points are given once', pts > 0 && [100, 75, 50, 25, 10].some(x => pts === x || pts === x + 50), pts)
  ok(name + ': no typed messages in rooms, phrases reach the friend', !await A.page.isVisible('#freeRow') && (await A.page.click('#phr .btn >> nth=1'), !!await until(async () => /مبروك/.test(await B.page.textContent('#chatLog')))))
  await A.page.click('#bAgain'); await B.page.tap('#bAgain'); ok(name + ': back in the room together for another race', !!await until(async () => await shown(A, 'lobby') && await shown(B, 'lobby') && await A.page.isEnabled('#lStart')))
  // the leader leaves during a race: the friend's game takes over
  await A.page.click('#lStart'); await until(async () => (await info(B)).state === 'run' && (await info(B)).mode === 'race' && (await info(B)).net); await A.page.click('#bPause'); await A.page.click('#bQuit')
  ok(name + ': when the leader leaves, the friend\'s game moves the computer camels', !!await until(async () => { const x = await info(B), y = await camels(B); return x.leading && y.every(z => !z.remote) && y.filter(z => z.v > 60).length >= 5 }, 9000)); ok(name + ': the points did not change', await points(B) === pts)
  await B.page.tap('#bPause'); await B.page.tap('#bQuit'); ok(name + ': leaving goes back to the menu', await shown(B, 'menu') && await shown(A, 'menu')); ok(name + ': no errors', !A.errors.length && !B.errors.length, [...A.errors, ...B.errors].join(' | '))
  await A.ctx.close(); await B.ctx.close()
}

// ---------- 3. random players, late joiners and bad messages ----------
async function random(b, name, url, sim) {
  const P = []; for (const w of ['x', 'y']) P.push(await enter(b, url, { sim, who: name + w })); const [X, Y] = P
  await X.page.click('#tQuick'); await until(async () => (await info(X)).known); ok(name + ': alone among random players you wait or start yourself', /Waiting for more players/.test(await X.page.textContent('#lMsg')) && await X.page.isEnabled('#lStart') && !await X.page.isVisible('#lShare'))
  await Y.page.click('#tQuick'); ok(name + ': two random players meet', !!await until(async () => (await info(X)).others === 1 && (await info(Y)).known)); ok(name + ': the race counts down by itself', !!await until(async () => /starts in \d+/.test(await Y.page.textContent('#lMsg')), 4000))
  ok(name + ': random players land in different teams', new Set((await info(X)).teams.map(e => e[1])).size === 2)
  ok(name + ': the race starts without anyone pressing Start', !!await until(async () => (await info(X)).net && (await info(Y)).net, 20000))
  const Z = await enter(b, url, { sim, who: name + 'z' }); await Z.page.click('#tQuick'); ok(name + ': a late player waits for the next race', !!await until(async () => /next one/.test(await Z.page.textContent('#lMsg'))) && !await Z.page.isEnabled('#lStart')); P.push(Z)
  ok(name + ': the running race is not disturbed', (await info(X)).net && (await info(Y)).net && (await camels(X)).filter(c => c.rider === 'human').length === 2)
  if (!sim) {   // a cheating program in the same room
    const w = new WS(`ws://localhost:${PORT}/ws`), inbox = []; w.on('message', d => inbox.push(JSON.parse(d))); await new Promise(r => w.on('open', r)); w.send(JSON.stringify({ t: 'quick', kind: 'team' })); await until(() => inbox.find(m => m.t === 'cpu')); const cpu = inbox.find(m => m.t === 'cpu'); let n = 1
    for (const m of [{ t: 'end', rid: cpu.rid, order: [7, 6, 5, 4, 3, 2, 1, 0] }, { t: 'start', rid: 5, track: 'oval', laps: 1, sun: 0, grid: Array(8).fill([-1, 0, 0]) }, { t: 'cpu', rid: cpu.rid, c: [[0, 0, 0, 0, 0, 0, 1]] }, { t: 'rp', rid: cpu.rid, c: [0, 0, 0, 0, 0, 0, 1] }]) w.send(JSON.stringify({ ...m, n: n++ }))
    await sleep(600); ok(name + ': a stranger cannot end the race, restart it or move camels', (await T(X, () => !NajmGame.race.order && NajmGame.race.state !== 'done' && NajmGame.camels.every(c => !c.fin))) && (await T(Y, () => !NajmGame.race.order && NajmGame.camels.every(c => !c.fin))) && (await info(Y)).net)
    w.close()
  }
  ok(name + ': no errors', P.every(p => !p.errors.length), P.flatMap(p => p.errors).join(' | ')); for (const p of P) await p.ctx.close()
}

// ---------- 4. the server on its own ----------
async function server() {
  const open = async first => { const w = new WS(`ws://localhost:${PORT}/ws`), inbox = []; w.on('message', d => inbox.push(JSON.parse(d))); await new Promise(r => w.on('open', r)); const c = { w, inbox, send: m => w.send(JSON.stringify(m)), wait: t => until(() => inbox.find(m => m.t === t), 2000) }; c.send(first); return c }
  const a = await open({ t: 'create', kind: 'team' }), j = await a.wait('joined'), wrong = await open({ t: 'join', code: j.code }), b = await open({ t: 'join', code: j.code, kind: 'team' })
  ok('server: an explore player cannot enter a team room by mistake', (await wrong.wait('error'))?.e === 'noroom'); ok('server: a friend enters it', (await b.wait('joined'))?.host === j.self)
  const bad = [{ t: 'end', rid: 1, order: [0, 0, 1, 2, 3, 4, 5, 6] }, { t: 'start', rid: 1, track: 'moon', laps: 1, sun: 0, grid: [] }, { t: 'lobby', teams: 'x' }, { t: 'rp', rid: 1, c: [0, 'x', 0, 0, 0, 0, 0] }, { t: 'pick', team: 7 }, { t: 'phrase', i: 9 }, { t: 'chat', text: 'hello' }, { t: 'sync', rid: 1, to: 0, tm: 0, c: [] }]
  bad.forEach((m, i) => a.send({ ...m, n: i + 1 })); a.send({ t: 'pick', team: 1, n: 50, text: 'secret' }); const got = await b.wait('pick'); ok('server: bad race messages are dropped, extra fields removed', got && !('text' in got) && b.inbox.every(m => ['joined', 'pick'].includes(m.t)), b.inbox.map(m => m.t).join())
  a.w.close(); ok('server: the next player becomes host', (await b.wait('host'))?.id === b.inbox[0].self); for (const c of [wrong, b]) c.w.close()
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'server.js')], { env: { ...process.env, PORT: String(PORT) } }); await new Promise(r => srv.stdout.once('data', r))
  const b = await chromium.launch(), run = (n, f) => f().catch(e => ok(n + ' run', false, e.message.slice(0, 300))), only = process.argv[2]
  const jobs = { solo: () => solo(b), server, iu: () => friends(b, 'IU', ARENA, new IUSim()), web: () => friends(b, 'web', WEB), iurandom: () => random(b, 'IU random', ARENA, new IUSim()), webrandom: () => random(b, 'web random', WEB) }
  const groups = only ? [only.split(',')] : [['solo', 'server', 'iu'], ['web', 'iurandom', 'webrandom']]
  for (const g of groups) await Promise.all(g.map(n => run(n, jobs[n])))
  await b.close(); srv.kill(); const bad = results.filter(r => !r).length
  console.log(`\n${results.length - bad}/${results.length} team race checks passed`); process.exit(bad ? 1 : 0)
})()
