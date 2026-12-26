/* Najm Al Sahra – online team race, for friends (room code) or random players. Shared by both versions:
   the website connects through net-ws.js, the IU Arena build through net-iu.js (IU rooms).
   Racing with computer camels only needs none of this; it is all in game.js.

   Who decides what: every player's game moves its own camel and reports it. One player's game, the "leader",
   also moves the computer camels and calls the final order. The leader is the room's host while the host is
   there and answering, otherwise the next player. A camel whose player leaves is ridden on by a robot jockey.
   Results are for fun: all camels are equally strong online, and the upgrade points are personal progress. */
{
const G = globalThis.NajmGame, NET = globalThis.NajmNet, R = globalThis.NajmRooms
if (G && NET && R) {
const $ = i => document.getElementById(i)
const now = () => performance.now() / 1000

/* ---------- text ---------- */
const TT = {
  en: {
    friends: 'Play with friends', make: 'Make a team room', joinT: 'Join a friend', code: 'Room code', join: 'Join',
    random: 'Play with random players', randomSub: 'Everyone talks with friendly phrases', fair: 'Online, every camel is equally strong. Teamwork wins!',
    connecting: 'Connecting…', room: 'Team room', pub: 'Random players', share: 'Give this code to your friends.', computer: 'Computer', you: 'You',
    joinTeam: 'Join this team', fullTeam: 'Team is full', start: 'Start the race', leave: 'Leave room',
    iStart: 'You start the race. Computer camels fill the empty places.', waitStart: 'Waiting for {n} to start the race.', waitMore: 'Waiting for more players. You can also start now.',
    go: 'The race starts in {n}…', racing: 'A race is on. You will be in the next one!', syncing: 'Getting the room ready…',
    joined: '{n} joined', left: '{n} left', robot: '{n} left. A robot jockey takes over!', lost: 'Connection lost. Trying again…', over: 'The race has finished.', say: 'Say:', back: 'You are back in the race!'
  },
  ar: {
    friends: 'العب مع أصدقائك', make: 'أنشئ غرفة فريق', joinT: 'انضم إلى صديق', code: 'رمز الغرفة', join: 'انضمام',
    random: 'العب مع لاعبين عشوائيين', randomSub: 'يتحدث الجميع بعبارات ودّية', fair: 'عبر الإنترنت كل الهجن بالقوة نفسها. التعاون هو سر الفوز!',
    connecting: 'جارٍ الاتصال…', room: 'غرفة الفريق', pub: 'لاعبون عشوائيون', share: 'أعطِ هذا الرمز لأصدقائك.', computer: 'الكمبيوتر', you: 'أنت',
    joinTeam: 'انضم إلى الفريق', fullTeam: 'الفريق مكتمل', start: 'ابدأ السباق', leave: 'مغادرة الغرفة',
    iStart: 'أنت من يبدأ السباق. هجن الكمبيوتر تكمل الأماكن الفارغة.', waitStart: 'ننتظر {n} ليبدأ السباق.', waitMore: 'ننتظر لاعبين آخرين. يمكنك أيضًا البدء الآن.',
    go: 'يبدأ السباق بعد {n}…', racing: 'يوجد سباق الآن. ستشارك في السباق القادم!', syncing: 'نجهّز الغرفة…',
    joined: 'انضم {n}', left: 'غادر {n}', robot: 'غادر {n}. راكب آلي يكمل السباق!', lost: 'انقطع الاتصال. نحاول مرة أخرى…', over: 'انتهى السباق.', say: 'قل:', back: 'عدت إلى السباق!'
  }
}
const tt = (k, v) => { let s = (TT[G.L_()] || TT.en)[k] ?? TT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Preset phrases: the first four are the same as on the results screen.
const phrases = () => [...G.PHRASES[G.L_()], ...(G.L_() === 'ar' ? ['هلا!', 'معًا يا فريق!'] : ['Hala! (Hi!)', 'Go team!'])]

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
.crow{display:flex;gap:8px}.crow input{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 20px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#tNet .btn{font-size:19px}
#lCode{font-size:28px;font-weight:800;letter-spacing:.1em;color:var(--red);direction:ltr;display:inline-block;text-transform:uppercase}
.tcols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.tcol{background:#fff;border-radius:18px;border:3px solid var(--tc);overflow:hidden;display:flex;flex-direction:column}
.tcol h3{margin:0;color:#fff;padding:6px 12px;font-size:19px}
.tcol ul{list-style:none;margin:0;padding:6px 12px;flex:1}.tcol li{padding:3px 0;font-weight:700;color:var(--deep)}.tcol li.cpu{font-weight:500;color:#7a5a4a}
.tcol .btn{margin:4px 10px 12px;min-height:46px;font-size:17px;padding:4px 10px;background:var(--tc);box-shadow:0 5px 0 var(--td)}
#lMsg{font-weight:800;font-size:19px;color:var(--teal);margin:14px 0 8px;text-align:center;min-height:1.4em}
#lFeed{min-height:1.4em;font-size:16px;margin-top:4px}
#lSet .seg .btn{min-height:44px;font-size:16px;padding:4px 8px}#lSet .seg{margin-top:8px}#lSet .btn:disabled{opacity:1}
#lSet .btn[aria-pressed=true]:disabled{background:var(--red);color:#fff;box-shadow:0 5px 0 #8d0f18}#lSet .btn[aria-pressed=false]:disabled{background:#f7ead2;color:#8a6a55;box-shadow:none}
@media(min-width:900px){#s-lobby .panel{width:min(980px,100%);padding:20px 28px}#lBody{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}}`
document.head.append(st)
$('tNet').innerHTML = `<div class="set-sec"><h3 data-tt="friends"></h3><button class="btn alt" id="tMake" style="width:100%" data-tt="make"></button>
<div class="crow" style="margin-top:12px"><input id="tCode" autocomplete="off" inputmode="numeric" dir="ltr" spellcheck="false"><button class="btn alt" id="tJoin" data-tt="join"></button></div></div>
<button class="btn alt" id="tQuick" style="width:100%;margin-top:18px"><span data-tt="random"></span><small data-tt="randomSub"></small></button>
<p class="err" id="tErr" role="status" style="margin-top:8px"></p><p class="ctl" data-tt="fair"></p>`
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-lobby'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 id="lTitle"></h2><button class="btn ghost" id="lLeave" data-tt="leave"></button></div>
<div id="lBody"><div><div id="lShare"><b id="lCode"></b><p data-tt="share" style="font-size:15px"></p></div><div class="tcols" id="lTeams"></div></div>
<div><div id="lSet"><div class="seg" id="lTrack"></div><div class="seg" id="lLaps"></div><div class="seg" id="lSun"></div></div>
<h3 data-tt="say" style="font-size:18px;color:var(--deep);margin:14px 0 6px"></h3><div class="phr" id="lPhr"></div><p id="lFeed" role="status"></p></div></div>
<p id="lMsg" role="status"></p><button class="btn" id="lStart" style="width:100%;min-height:60px;font-size:23px" data-tt="start"></button></div>`
$('app').append(scr)
G.screens.push('lobby')
document.querySelector('#s-menu [data-t="teamSub"]').dataset.tt = 'menuSub'
document.querySelector('#s-menu [data-t="teamSub"]').removeAttribute('data-t')
TT.en.menuSub = '4 against 4 · friends or computer'; TT.ar.menuSub = '٤ ضد ٤ – مع أصدقائك أو الكمبيوتر'

/* ---------- room state ---------- */
let inRoom = false, busy = false, pub = false, code = '', self = null, slot = 0, hostId = null, seq = 0
let known = false, hereT = 0, hereN = 0, meAway = false, lobT = 0, posT = 0, phT = 0, heardPhrases = 0, feedT = 0, endT = 0
let lastRid = 0, waitingBack = false, seen = ''
const others = new Map()       // id -> {id, slot, away, heard, lastN, said}
const newLob = () => ({ track: G.S.track, laps: G.S.laps, sun: G.S.sunset ? 1 : 0, teams: new Map(), racing: false, rid: 0, go: -1 })
let lob = { track: 'oval', laps: 2, sun: 0, teams: new Map(), racing: false, rid: 0, go: -1 }   // the player's own choices are filled in on joining, once the save has loaded
const send = m => NET.send({ ...m, n: ++seq })
const bySlot = s => [...others.values()].find(o => o.slot === s)
const inRace = () => inRoom && G.mode === 'race' && !!G.race.net
const live = () => inRace() && !G.race.shown
const mine = () => G.race.net.rid
const camelOf = s => G.camels.find(c => c.slot === s)
// During a race a player who has been silent for 4 seconds counts as gone until they are heard again.
const here = o => !o.away && (!live() || now() - o.heard < 4)
function leaderId() {
  const list = [{ id: self, slot, ok: !meAway }, ...[...others.values()].map(o => ({ id: o.id, slot: o.slot, ok: here(o) }))]
  list.sort((a, b) => (b.id === hostId) - (a.id === hostId) || a.slot - b.slot)
  return (list.find(p => p.ok) || list[0]).id
}
const leading = () => inRoom && known && !waitingBack && leaderId() === self && (!lob.racing || live())
const count = team => [...lob.teams.values()].filter(v => v === team).length

/* ---------- room events from the transport ---------- */
const handlers = {
  joined(j) {
    busy = false; inRoom = true; code = j.code; self = j.self; slot = j.slot; hostId = j.host ?? null
    others.clear(); for (const p of j.players) add(p)
    if (!j.again) { lob = newLob(); lastRid = 0; G.backdrop('lobby'); $('lFeed').textContent = '' }
    comeBack(); render()
  },
  player(p) { add(p); note(tt('joined', { n: R.nm(p.slot) })); if (G.cur === 'lobby') G.beep(740, .08); teams() },
  left(id) {
    const o = others.get(id); if (!o) return; others.delete(id)
    note(tt(live() && camelOf(o.slot) ? 'robot' : 'left', { n: R.nm(o.slot) })); teams()
  },
  reslot(s) { const t = lob.teams.get(slot); lob.teams.delete(slot); slot = s; if (t !== undefined) lob.teams.set(s, t); render() },
  host(id) { hostId = id; teams() },
  lost() {
    others.clear(); G.toast(tt('lost'))
    if (live()) { G.race.hold = true; document.documentElement.dataset.iuPlaying = 'false' }
    known = false; waitingBack = true; render()
  },
  error(key, fatal) {
    busy = false
    if (fatal) { leave(); G.toMenu(); G.toast(R.tt(key)); return }
    err(key)
  },
  msg(id, m) {
    const o = others.get(id); if (!o || !Number.isInteger(m.n) || m.n <= o.lastN) return   // unknown sender, repeated or out-of-date message
    o.lastN = m.n; const act = leading()                    // before this message changes anything
    o.heard = now()
    const f = MSG[m.t]; if (f) f(m, o, act)
  }
}
function add(p) {
  if (p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  others.set(p.id, { id: p.id, slot: p.slot, away: false, heard: now(), lastN: 0, said: -9 })
}
// After joining, a lost connection or returning to the page: ask the leader how things stand.
function comeBack() {
  waitingBack = true; known = false; hereT = 2.5; hereN = 0
  if (!others.size) return settle()
  send({ t: 'here', rid: live() ? mine() : 0 })
}
function settle() {                        // nobody else to ask: carry on with what we have
  known = true; waitingBack = false; hereN = 0
  if (live()) { G.race.hold = false; lob.racing = true; lob.rid = mine(); if (!G.cur) document.documentElement.dataset.iuPlaying = 'true' } else lob.racing = false
  teams(); render()
}

/* ---------- messages ---------- */
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
const fin = v => typeof v === 'number' && Number.isFinite(v)
const okRace = m => G.TRACK_IDS.includes(m.track) && int(m.laps, 1, 3) && int(m.sun, 0, 1)
const okCamel = (c, len) => Array.isArray(c) && c.length === len && c.every(fin) && int(c[0], 0, 7) && Math.abs(c[1]) < 2e4 && Math.abs(c[2]) < 2e4 && c[4] >= 0 && c[4] <= 1000
function moveTo(c, d) {                    // d: [index, x, y, angle, speed, boost, finish time]
  c.net = { x: d[1], y: d[2], a: d[3], v: d[4], f: d[6] > 0 ? d[6] : 0 }
  if (d[5] && !(c.boostT > 0)) { G.bubble(c, G.PHRASES[G.L_()][0]); c.boostT = 1.2 }
}
const MSG = {
  here(m, o, act) {
    if (act) { sendLobby(); if (live() && m.rid === mine() && camelOf(o.slot)) sendSync(o.slot) }
    o.away = false; if (act) teams()
  },
  away(m, o) { o.away = true; if (!live()) render() },
  pick(m, o, act) { if (act && !lob.racing && int(m.team, 0, 1)) setTeam(o.slot, m.team) },
  lobby(m, o) {
    if (known && !lob.racing && o.id !== leaderId()) return
    if (live() && !waitingBack) return                       // riders follow the race messages
    if (!okRace(m) || !Array.isArray(m.teams) || m.teams.length > 8 || !m.teams.every(e => Array.isArray(e) && int(e[0], 0, 7) && int(e[1], 0, 1)) || !int(m.go, -1, 60)) return
    if (waitingBack && live()) {
      if (m.racing && m.rid === mine()) return               // our race is still on: the "sync" message follows
      G.race.shown = true; G.backdrop('lobby'); G.toast(tt('over'))
    }
    known = true; waitingBack = false
    lob = { track: m.track, laps: m.laps, sun: m.sun, teams: new Map(m.teams), racing: !!m.racing, rid: m.rid, go: m.go, goAt: now() + m.go }
    render()
  },
  start(m, o) {
    if (o.id !== leaderId() && !waitingBack || !int(m.rid, 1, 1e9) || m.rid === lastRid || live() || !okRace(m)) return
    if (!Array.isArray(m.grid) || m.grid.length !== 8 || !m.grid.every(e => Array.isArray(e) && int(e[0], -1, 7) && int(e[1], 0, 1) && int(e[2], 0, 7))) return
    begin(m)
  },
  rp(m, o) {
    if (!live() || m.rid !== mine() || !okCamel(m.c, 7)) return
    const c = camelOf(o.slot); if (c && !c.isP) moveTo(c, m.c)
  },
  cpu(m, o) {
    if (!live() || m.rid !== mine() || o.id !== leaderId() || !Array.isArray(m.c) || m.c.length > 8) return
    for (const d of m.c) { if (!okCamel(d, 7)) continue; const c = G.camels[d[0]]; if (c && !c.isP && !ridden(c)) moveTo(c, d) }
  },
  sync(m) {
    if (!live() || !waitingBack || m.rid !== mine() || m.to !== slot || !fin(m.tm) || !Array.isArray(m.c) || m.c.length !== 8 || !m.c.every(c => okCamel(c, 9))) return
    for (const d of m.c) {
      const c = G.camels[d[0]]; c.x = d[1]; c.y = d[2]; c.a = d[3]; c.v = d[4]; c.net = null; c.ti = -1
      const s = G.near(c.x, c.y); c.ti = s.i; c.lastS = s.s; c.prog = d[7]; c.fin = d[6] > 0 ? d[6] : null; c.stam = Math.min(c.st.smax, Math.max(0, d[8]))
    }
    if (m.tm < 0) { G.race.state = 'cd'; G.race.cd = -m.tm } else { G.race.state = 'run'; G.race.t = m.tm; $('cd').textContent = '' }
    G.race.hold = false; known = true; waitingBack = false; lob.racing = true; lob.rid = mine()
    if (!G.cur) document.documentElement.dataset.iuPlaying = 'true'
    G.toast(tt('back'))
  },
  end(m, o) {
    if (!live() || m.rid !== mine() || G.race.order || o.id !== leaderId()) return
    if (!Array.isArray(m.order) || m.order.length !== 8 || new Set(m.order).size !== 8 || !m.order.every(i => int(i, 0, 7))) return
    finish(m.order)
  },
  phrase(m, o) {
    if (!int(m.i, 0, 5) || now() - o.said < .5) return
    o.said = now(); heardPhrases++; const txt = phrases()[m.i], n = R.nm(o.slot)
    if (G.cur === 'res' && G.race.net) G.chatMsg(n, txt, false)
    else if (live()) { const c = camelOf(o.slot); if (c) G.bubble(c, txt) }
    else feed(n + ': ' + txt)
  }
}

/* ---------- the leader's jobs ---------- */
function teams() {                          // give newcomers a team, forget players who left
  if (!leading() || lob.racing) return render()
  const here2 = new Set([slot, ...[...others.values()].map(o => o.slot)])
  for (const s of [...lob.teams.keys()]) if (!here2.has(s)) lob.teams.delete(s)
  for (const s of [...here2].sort()) if (!lob.teams.has(s)) { const pref = s === slot ? G.S.team : 0; lob.teams.set(s, count(pref) < count(1 - pref) || count(0) === count(1) ? pref : 1 - pref) }
  sendLobby(); render()
}
function setTeam(s, team) {
  if (lob.teams.get(s) === team || count(team) >= 4) return
  lob.teams.set(s, team); sendLobby(); render()
}
function sendLobby() {
  lobT = 2
  send({ t: 'lobby', track: lob.track, laps: lob.laps, sun: lob.sun, teams: [...lob.teams], racing: lob.racing ? 1 : 0, rid: lob.rid, go: lob.go < 0 ? -1 : Math.max(0, Math.ceil(lob.goAt - now())) })
}
const data = c => [G.camels.indexOf(c), Math.round(c.x), Math.round(c.y), Math.round(c.a * 100) / 100, Math.round(c.v), c.boostT > 0 ? 1 : 0, c.fin ? Math.round(c.fin * 1000) / 1000 : 0]
function sendSync(to) {
  const r = G.race; send({ t: 'sync', to, rid: mine(), tm: Math.round((r.state === 'cd' ? -Math.max(.01, r.cd) : r.t) * 1000) / 1000, c: G.camels.map(c => [...data(c), Math.round(c.prog), Math.round(c.stam)]) })
}
function startRace() {
  if (!leading() || lob.racing) return
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const ready = [slot, ...[...others.values()].filter(o => !o.away).map(o => o.slot)]
  const riders = [0, 1].map(t => mix(ready.filter(s => lob.teams.get(s) === t))), grid = G.TEAMGRID.map(t => [-1, t, 0])
  for (const t of [0, 1]) for (const i of mix(grid.map((g, i) => i).filter(i => grid[i][1] === t))) { const s = riders[t].pop(); if (s !== undefined) grid[i][0] = s }
  // computer camels never share a name with a player (two names are the same in Arabic)
  const names = mix([0, 1, 2, 3, 4, 5, 6, 7].filter(n => !(n === 3 && ready.includes(5)) && !(n === 4 && ready.includes(2))))
  for (const g of grid) if (g[0] < 0) g[2] = names.pop() ?? 0
  const m = { t: 'start', rid: 1 + Math.floor(Math.random() * 999999999), track: lob.track, laps: lob.laps, sun: lob.sun, grid }
  send(m); begin(m)
}

/* ---------- the race ---------- */
const ridden = c => { if (!(c.slot >= 0) || c.isP) return false; const o = bySlot(c.slot); return !!o && here(o) }
function begin(m) {
  lastRid = m.rid; lob.racing = true; lob.rid = m.rid; lob.go = -1; known = true; waitingBack = false; endT = 0; seen = ''
  const me = m.grid.findIndex(e => e[0] === slot)
  if (me < 0) return render()                                // joined too late: wait in the room
  for (const o of others.values()) o.heard = now() + 3       // everyone gets a moment to start
  G.startNetRace({ net: { rid: m.rid }, me, track: m.track, laps: m.laps, sun: m.sun, grid: m.grid.map(e => ({ slot: e[0], team: e[1], nameI: e[2] })) })
  names(); control()
}
function names() { if (inRace()) for (const c of G.camels) if (c.slot >= 0) c.name = R.nm(c.slot) }
// who moves which camel: players their own, the leader the computer camels and those without a player
function control() {
  const lead = leading()
  for (const c of G.camels) {
    if (c.isP) continue
    const rides = ridden(c); c.remote = rides || !lead
    if (c.slot >= 0) c.rider = rides ? 'human' : 'robot'
  }
  return lead
}
function finish(order) { G.race.order = order; lob.racing = false; lob.go = pub ? 25 : -1; lob.goAt = now() + 25 }
function raceFrame(dt) {
  const lead = control(), r = G.race; if (r.hold) return
  posT -= dt
  if (posT <= 0) {
    posT = .125
    send({ t: 'rp', rid: mine(), c: data(G.player) })
    if (lead) send({ t: 'cpu', rid: mine(), c: G.camels.filter(c => !c.isP && !c.remote).map(data) })
  }
  if (!lead || r.state !== 'run' || r.order) return
  // The race ends when every player is home, or 30 seconds after the first camel.
  const riders = G.camels.filter(c => c.isP || ridden(c)), first = Math.min(...G.camels.map(c => c.fin || Infinity))
  if (riders.every(c => c.fin)) endT += dt; else endT = 0
  if (endT < 1.2 && r.t - first < 30) return
  const done = c => c.fin || Infinity, order = G.camels.map((c, i) => i).sort((a, b) => { const x = G.camels[a], y = G.camels[b]; return done(x) === done(y) ? y.prog - x.prog : done(x) - done(y) })
  send({ t: 'end', rid: mine(), order }); finish(order); sendLobby()
}

/* ---------- the room screen ---------- */
const note = s => { if (G.cur === 'lobby') feed(s); else G.toast(s) }
function feed(s) { $('lFeed').textContent = s; feedT = 6 }
const btn = (label, on, dis, fn) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = label; if (on !== null) b.setAttribute('aria-pressed', String(on)); b.disabled = dis; b.onclick = fn; return b }
function render() {
  if (!inRoom) return
  message(); const lead = leading() && !lob.racing
  // rebuild the buttons only when something changed, so a tap is never lost
  const key = JSON.stringify([G.L_(), code, pub, lead, known, slot, [...lob.teams], lob.track, lob.laps, lob.sun, lob.racing, [...others.values()].map(o => [o.slot, o.away])])
  if (key === seen) return; seen = key
  $('lTitle').textContent = tt(pub ? 'pub' : 'room'); $('lShare').hidden = pub; $('lCode').textContent = NET.show(code)
  const box = $('lTeams'); box.textContent = ''
  for (const t of [0, 1]) {
    const col = document.createElement('div'), h = document.createElement('h3'), ul = document.createElement('ul'); col.className = 'tcol tm' + t
    h.textContent = G.TEAMMARK[t] + ' ' + G.t('tm' + t)
    const list = [...lob.teams].filter(e => e[1] === t).map(e => e[0]).sort()
    for (let i = 0; i < 4; i++) { const li = document.createElement('li'), s = list[i]; if (s === undefined) { li.className = 'cpu'; li.textContent = '\u{1F916} ' + tt('computer') } else li.textContent = '\u{1F42A} ' + (s === slot ? `${tt('you')} – ${R.nm(s)}` : R.nm(s)); ul.append(li) }
    col.append(h, ul)
    if (known && !lob.racing && lob.teams.get(slot) !== t) { const full = list.length >= 4, b = btn(tt(full ? 'fullTeam' : 'joinTeam'), null, full, () => leading() ? setTeam(slot, t) : send({ t: 'pick', team: t })); b.dataset.pick = t; col.append(b) }
    box.append(col)
  }
  const seg = (id, items, val, set) => { const e = $(id); e.textContent = ''; for (const [v, l] of items) e.append(btn(l, v === val, !lead, () => { if (!leading()) return; set(v); sendLobby(); render() })) }
  seg('lTrack', G.TRACK_IDS.map(i => [i, G.t('tr_' + i)]), lob.track, v => { lob.track = v })
  seg('lLaps', [1, 2, 3].map(n => [n, G.t('l' + n)]), lob.laps, v => { lob.laps = v })
  seg('lSun', [[0, G.t('dayTime')], [1, G.t('sunset')]], lob.sun, v => { lob.sun = v })
  $('lPhr').textContent = ''; phrases().forEach((p, i) => { const b = btn(p, null, false, () => { if (say(i)) feed(tt('you') + ': ' + p) }); b.className = 'btn ghost'; $('lPhr').append(b) })
  $('lStart').disabled = !lead
}
function message() {
  const left = lob.go >= 0 ? Math.max(0, Math.ceil(lob.goAt - now())) : -1, lead = leading()
  const id = leaderId(), o = others.get(id)
  $('lMsg').textContent = !known ? tt('syncing') : lob.racing ? tt('racing') : left >= 0 ? tt('go', { n: G.num(left) }) : lead ? tt(pub && !others.size ? 'waitMore' : 'iStart') : tt('waitStart', { n: o ? R.nm(o.slot) : '…' })
}
function say(i) {
  if (!inRoom || now() - phT < .7) return false
  phT = now(); send({ t: 'phrase', i }); return true
}

/* ---------- joining and leaving ---------- */
const err = k => { $('tErr').textContent = k ? R.tt(k, { n: G.num(NET.codeLen) }) : ''; buttons() }
function buttons() { const why = NET.ready(); for (const id of ['tMake', 'tJoin', 'tQuick']) $(id).disabled = !!why || busy; if (why) $('tErr').textContent = R.tt(why) }
function open(action) {
  const why = NET.ready(); if (why || busy) return
  busy = true; pub = action.t === 'quick'; $('tErr').textContent = tt('connecting'); buttons()
  NET.open({ ...action, kind: 'team' }, handlers)
}
function leave() {
  if (!inRoom && !busy) return
  inRoom = busy = false; known = waitingBack = false; NET.close(); others.clear(); seen = ''; $('tErr').textContent = ''
}
$('tMake').onclick = () => open({ t: 'create' })
$('tQuick').onclick = () => open({ t: 'quick' })
const join = () => { const c = NET.clean($('tCode').value); if (c.length !== NET.codeLen) return err('badCode'); open({ t: 'join', code: c }) }
$('tJoin').onclick = join
$('tCode').maxLength = NET.codeLen + 4
$('tCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('tCode').addEventListener('input', () => { const v = NET.clean($('tCode').value); if (v !== $('tCode').value.replace(/\s/g, '')) $('tCode').value = v })
$('lStart').onclick = startRace
$('lLeave').onclick = () => { leave(); G.backdrop('team') }
document.getElementById('bTeam').addEventListener('click', () => { err(''); buttons() })
// "Menu", "Quit" and Back during a connection leave the room
const chain = (k, f) => { const old = G.net[k]; G.net[k] = (...a) => { if (old) old(...a); f(...a) } }
chain('onMenu', leave)
G.net.again = () => { G.backdrop('lobby'); if (!known) comeBack(); teams(); seen = ''; render() }
G.net.say = say
function texts() {
  document.querySelectorAll('[data-tt]').forEach(e => { e.textContent = tt(e.dataset.tt) })
  $('tCode').placeholder = tt('code'); $('tCode').setAttribute('aria-label', tt('code')); names(); buttons(); render()
}
chain('onLang', texts)

/* ---------- when the page is hidden, browsers stop games: hand over, then come back ---------- */
document.addEventListener('visibilitychange', () => {
  if (!inRoom) return
  if (document.hidden) { meAway = true; if (live()) G.race.hold = true; send({ t: 'away' }) }
  else if (meAway) { meAway = false; for (const o of others.values()) o.heard = now(); comeBack() }
})

/* ---------- every frame ---------- */
chain('onFrame', dt => {
  if (busy && G.cur !== 'team') { leave(); return }            // pressed Back while connecting
  if (!inRoom) return
  if (feedT > 0 && (feedT -= dt) <= 0) $('lFeed').textContent = ''
  if (waitingBack && (hereT -= dt) <= 0) {                     // no answer yet: ask again, then carry on
    hereT = 2.5
    if (++hereN >= 3 || !others.size) { if (!others.size || leaderId() === self || live()) settle(); else hereN = 0 } else send({ t: 'here', rid: live() ? mine() : 0 })
  }
  if (live()) { raceFrame(dt); return }
  lobT -= dt
  if (leading()) {
    if (pub && !lob.racing) {                                  // random players: the race starts by itself
      if (!others.size) lob.go = -1; else if (lob.go < 0) { lob.go = 15; lob.goAt = now() + 15; sendLobby() }
      if (lob.go >= 0 && now() >= lob.goAt) { startRace(); return }
    }
    if (lobT <= 0) sendLobby()
  }
  if (G.cur === 'lobby') render()
})

G.net.team = { get lob() { return lob }, get slot() { return slot }, get leading() { return leading() }, get known() { return known }, get heard() { return heardPhrases }, get others() { return others.size }, get code() { return code } }   // for tests: read only
G.bootP.then(texts)
}
}
