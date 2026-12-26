/* Najm Al Sahra – online "explore with friends". Shared by both versions:
   the website connects through net-ws.js (the game's own server), the IU Arena build through net-iu.js (IU rooms).
   Players only see preset names and preset phrases; there is no free chat or voice in rooms. */
{
const G = globalThis.NajmGame, NET = globalThis.NajmNet
if (G && NET) {
const $ = i => document.getElementById(i)
const TAU = Math.PI * 2
const angDiff = (t, a) => { let d = (t - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d }

/* ---------- text ---------- */
const OT = {
  en: {
    onlineSub: 'Explore with friends', title: 'Play with friends', back: 'Back',
    intro: 'Make a room and give its code to your friends, or type a friend\'s code. Then explore the desert together.',
    create: 'Make a room', joinT: 'Join a friend', codePh: 'Room code', join: 'Join',
    connecting: 'Connecting…', noServer: 'Online play needs the game server, and this website doesn\'t have one yet.',
    failed: 'Couldn\'t reach the game server. Try again later.', noroom: 'There is no open room with that code. Check the numbers. The room may also be full.', full: 'That room is full (8 players).',
    badCode: 'A room code has {n} numbers.', wait: 'Too many wrong codes. Wait a minute and try again.', lost: 'Connection lost. Trying again…',
    chatNote: 'In rooms, everyone talks with friendly phrases.',
    room: 'Room', share: 'Give this code to your friends.', you: 'You', leave: 'Leave room',
    joined: '{n} joined', left: '{n} left', say: 'Say:', inRoom: 'You are in a room with your friends',
    proto: 'Prototype: online races are team races only, and recorded voices are not built yet. Progress is saved on this device.'
  },
  ar: {
    onlineSub: 'استكشف مع أصدقائك', title: 'العب مع أصدقائك', back: 'رجوع',
    intro: 'أنشئ غرفة وأعطِ رمزها لأصدقائك، أو اكتب رمز غرفة صديقك. ثم استكشفوا الصحراء معًا.',
    create: 'أنشئ غرفة', joinT: 'انضم إلى صديق', codePh: 'رمز الغرفة', join: 'انضمام',
    connecting: 'جارٍ الاتصال…', noServer: 'اللعب عبر الإنترنت يحتاج إلى خادم اللعبة، وهذا الموقع ليس فيه خادم بعد.',
    failed: 'تعذّر الوصول إلى خادم اللعبة. حاول لاحقًا.', noroom: 'لا توجد غرفة مفتوحة بهذا الرمز. تأكّد من الأرقام، وقد تكون الغرفة ممتلئة.', full: 'هذه الغرفة ممتلئة (٨ لاعبين).',
    badCode: 'رمز الغرفة من {n} أرقام.', wait: 'رموز خاطئة كثيرة. انتظر دقيقة ثم حاول مرة أخرى.', lost: 'انقطع الاتصال. نحاول مرة أخرى…',
    chatNote: 'في الغرف يتحدث الجميع بعبارات ودّية.',
    room: 'غرفة', share: 'أعطِ هذا الرمز لأصدقائك.', you: 'أنت', leave: 'مغادرة الغرفة',
    joined: 'انضم {n}', left: 'غادر {n}', say: 'قل:', inRoom: 'أنت في غرفة مع أصدقائك',
    proto: 'نموذج أولي: السباق عبر الإنترنت للفرق فقط، والأصوات المسجّلة لم تُبنَ بعد. يُحفظ تقدّمك على هذا الجهاز.'
  }
}
const tt = (k, v) => { let s = (OT[G.L_()] || OT.en)[k] ?? OT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Riders get preset names, so nobody shares a real name.
const NAMES = { en: ['Falcon', 'Oryx', 'Gazelle', 'Sail', 'Palm', 'Star', 'Dune', 'Pearl'], ar: ['صقر', 'مها', 'غزال', 'شراع', 'نخلة', 'نجمة', 'كثيب', 'لؤلؤة'] }
const PH = { en: ['Hala! (Hi!)', 'Follow me!', 'Yalla!', 'Wait for me!', 'Look here!', 'Mabrook!'], ar: ['هلا!', 'اتبعني!', 'يلا!', 'انتظرني!', 'شوف هنا!', 'مبروك!'] }
const nm = slot => NAMES[G.L_()][slot % 8]

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
#oCodeRow{display:flex;gap:8px}#oCode{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 22px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#oCode:focus{outline:3px solid var(--teal)}
#room{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 84px);inset-inline-start:14px;z-index:5;max-width:min(320px,calc(100vw - 28px))}
#room[hidden],#roomPanel[hidden]{display:none}
.has-touch #room{top:calc(max(12px,env(safe-area-inset-top)) + 150px)}
#roomChip{border:0;border-radius:999px;background:rgba(58,20,16,.88);color:#fff;font:800 16px 'Baloo Bhaijaan 2',system-ui,sans-serif;padding:6px 14px;cursor:pointer;min-height:40px}
#roomPanel{margin-top:8px;background:var(--paper);color:var(--ink);border-radius:18px;padding:12px 14px;max-height:min(62vh,520px);overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.25)}
#roomPanel h3{margin:4px 0 6px;font-size:16px}
#roomCodeBig{font-size:24px;font-weight:800;letter-spacing:.1em;color:var(--red);direction:ltr;display:inline-block;text-transform:uppercase}
#roster{list-style:none;margin:6px 0 10px;padding:0}
#roster li{display:flex;align-items:center;gap:8px;padding:4px 0;font-weight:700}
#roster li i{width:14px;height:14px;border-radius:50%;flex:none}
#roomPanel .btn{font-size:17px;min-height:46px;padding:6px 14px}
#oPhr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}#oPhr .btn{flex:1 1 40%;min-height:40px;font-size:15px}`
document.head.append(st)

const app = $('app')
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-online'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 data-ot="title"></h2><button class="btn ghost" id="oBack" data-ot="back"></button></div>
<p id="oInfo"></p>
<div class="set-sec"><button class="btn" id="oCreate" style="width:100%" data-ot="create"></button></div>
<div class="set-sec"><h3 data-ot="joinT"></h3><div id="oCodeRow"><input id="oCode" autocomplete="off" inputmode="numeric" dir="ltr" spellcheck="false" aria-label=""><button class="btn alt" id="oJoin" data-ot="join"></button></div></div>
<p class="err" id="oErr" role="status"></p><p class="note" data-ot="chatNote"></p></div>`
app.append(scr)
G.screens.push('online')

const roomEl = document.createElement('div')
roomEl.id = 'room'; roomEl.hidden = true
roomEl.innerHTML = `<button id="roomChip" aria-expanded="false" aria-controls="roomPanel"></button>
<div id="roomPanel" hidden><div><span data-ot="codePh"></span><br><b id="roomCodeBig"></b><p id="roomShare" data-ot="share" style="font-size:14px;margin:2px 0 0"></p></div>
<ul id="roster"></ul><h3 data-ot="say"></h3><div id="oPhr"></div><button class="btn ghost" id="leaveBtn" style="width:100%" data-ot="leave"></button></div>`
app.append(roomEl)

// The menu note no longer says online play is missing.
const protoNote = document.querySelector('#s-menu [data-t="proto"]')
if (protoNote) { protoNote.removeAttribute('data-t'); protoNote.dataset.ot = 'proto' }
// The menu's "Online" button was "Coming soon"; it now opens this screen.
const menuBtn = document.querySelector('#s-menu [data-t="online"]')?.closest('button')
if (menuBtn) {
  menuBtn.disabled = false; menuBtn.id = 'bOnline'
  const sm = menuBtn.querySelector('small'); if (sm) { sm.removeAttribute('data-t'); sm.dataset.ot = 'onlineSub' }
  menuBtn.onclick = openScreen
}

/* ---------- state ---------- */
let room = null, busy = false, self = null, slot = 0, sendT = 0, heard = 0, seq = 0   // seq numbers our messages so repeats are ignored
const others = new Map()      // id -> {id, slot, camel, tx, ty, ta, tv, seen}
const syncOthers = () => { G.net.others.length = 0; for (const o of others.values()) G.net.others.push(o.camel) }

function applyTexts() {
  document.querySelectorAll('[data-ot]').forEach(e => { e.textContent = tt(e.dataset.ot) })
  $('oCode').placeholder = tt('codePh'); $('oCode').setAttribute('aria-label', tt('codePh'))
  for (const o of others.values()) o.camel.name = nm(o.slot)
  if (G.cur === 'online') renderScreen()
  renderRoom()
}
G.net.onLang = applyTexts

function renderScreen() {
  const why = NET.ready()
  $('oInfo').textContent = why ? tt(why) : tt('intro')
  $('oCreate').disabled = $('oJoin').disabled = !!why || busy
}
function openScreen() { $('oErr').textContent = ''; G.show('online'); renderScreen() }
const err = k => { $('oErr').textContent = k ? tt(k, { n: G.num(NET.codeLen) }) : '' }

/* ---------- room events from the transport ---------- */
const handlers = {
  joined(j) {
    busy = false; room = j.code; self = j.self; slot = j.slot
    others.clear(); for (const p of j.players) addOther(p)
    if (!j.again) {
      G.startExplore()
      const pl = G.player; pl.x += (slot % 4) * 130 - 195; pl.y += (slot >> 2) * 110
      G.toast(tt('inRoom'))
    }
    if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]
    syncOthers(); renderRoom()
  },
  player(p) { addOther(p); syncOthers(); renderRoom(); G.toast(tt('joined', { n: nm(p.slot) })); G.beep(740, .08) },
  left(id) { const o = others.get(id); if (!o) return; others.delete(id); syncOthers(); renderRoom(); G.toast(tt('left', { n: nm(o.slot) })) },
  reslot(s) { slot = s; if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]; renderRoom() },
  lost() {
    others.clear(); syncOthers(); renderRoom(); G.toast(tt('lost'))
    const pb = document.getElementById('bPause')   // pause while the connection is down (the normal pause screen)
    if (G.mode === 'explore' && !G.cur && pb && pb.checkVisibility()) pb.click()
  },
  error(key, fatal) {
    busy = false
    if (fatal) { leaveRoom(); G.toMenu(); G.toast(tt(key)); return }
    err(key); renderScreen()
  },
  msg(id, m) {
    const o = others.get(id); if (!o) return
    if (!Number.isInteger(m.n) || m.n <= o.lastN) return          // repeated or out-of-date message
    o.lastN = m.n
    if (m.t === 'pos') {
      for (const k of ['x', 'y', 'a', 'v']) if (typeof m[k] !== 'number' || !Number.isFinite(m[k])) return
      const x = Math.min(10000, Math.max(0, m.x)), y = Math.min(10000, Math.max(0, m.y)), v = Math.min(1000, Math.max(0, m.v))
      if (!o.seen) { o.camel.x = x; o.camel.y = y; o.camel.a = m.a; o.seen = true }
      o.tx = x; o.ty = y; o.ta = m.a; o.tv = v
    } else if (m.t === 'phrase' && Number.isInteger(m.i) && m.i >= 0 && m.i < PH.en.length) {
      o.camel.bub = { txt: PH[G.L_()][m.i], t: 2.5 }; heard++
    }
  }
}
function addOther(p) {
  if (p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  const lv = { speed: 0, start: 0, turning: 0, stamina: 0, recovery: 0, yalla: 0, sand: 0, draft: 0 }
  const camel = G.makeCamel({ color: G.COLORS[p.slot % G.COLORS.length], rider: 'human', lv, x: 1305 + (p.slot % 4) * 130, y: 1330 + (p.slot >> 2) * 110, a: -Math.PI / 2 })
  camel.name = nm(p.slot)
  others.set(p.id, { id: p.id, slot: p.slot, camel, tx: camel.x, ty: camel.y, ta: camel.a, tv: 0, seen: false, lastN: 0 })
}
function openRoom(action) {
  const why = NET.ready(); if (why) return err(why)
  busy = true; $('oErr').textContent = tt('connecting'); renderScreen()
  NET.open(action, handlers)
}
function leaveRoom() {
  if (room === null && !busy) return
  room = null; busy = false; NET.close()
  others.clear(); syncOthers(); roomEl.hidden = true; $('roomPanel').hidden = true; $('roomChip').setAttribute('aria-expanded', 'false')
}
G.net.onMenu = leaveRoom

/* ---------- room panel ---------- */
function renderRoom() {
  if (room === null) return
  $('roomChip').textContent = `${tt('room')} · \u{1F465} ${G.num(others.size + 1)}`
  $('roomCodeBig').textContent = NET.show(room)
  $('oPhr').innerHTML = ''
  PH[G.L_()].forEach((txt, i) => { const b = document.createElement('button'); b.className = 'btn ghost'; b.textContent = txt; b.onclick = () => sayPhrase(i); $('oPhr').append(b) })
  const ul = $('roster'); ul.innerHTML = ''
  const row = (color, label) => {
    const li = document.createElement('li'), dot = document.createElement('i'), sp = document.createElement('span')
    dot.style.background = color; sp.textContent = label; li.append(dot, sp); ul.append(li)
  }
  row(G.COLORS[slot % G.COLORS.length], `${tt('you')} – ${nm(slot)}`)
  for (const o of [...others.values()].sort((a, b) => a.slot - b.slot)) row(o.camel.color, nm(o.slot))
}
function sayPhrase(i) {
  if (room === null) return false
  NET.send({ t: 'phrase', i, n: ++seq })
  if (G.player) G.player.bub = { txt: PH[G.L_()][i], t: 2.5 }
  return true
}

/* ---------- controls ---------- */
$('oBack').onclick = () => G.show('menu')
$('oCreate').onclick = () => { err(''); openRoom({ t: 'create' }) }
const join = () => {
  const code = NET.clean($('oCode').value)
  if (code.length !== NET.codeLen) return err('badCode')
  err(''); openRoom({ t: 'join', code })
}
$('oJoin').onclick = join
$('oCode').maxLength = NET.codeLen + 4
$('oCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('oCode').addEventListener('input', () => { const v = NET.clean($('oCode').value); if (v !== $('oCode').value.replace(/\s/g, '')) $('oCode').value = v })
$('roomChip').onclick = () => { const p = $('roomPanel'); p.hidden = !p.hidden; $('roomChip').setAttribute('aria-expanded', String(!p.hidden)) }
$('leaveBtn').onclick = () => G.toMenu()

/* ---------- every frame ---------- */
G.net.onFrame = dt => {
  if (room === null) return
  if (G.mode !== 'explore') { leaveRoom(); return }        // e.g. "Race now" from the racetrack card
  const k = Math.min(1, dt * 10)
  for (const o of others.values()) {
    const c = o.camel
    c.x += (o.tx - c.x) * k; c.y += (o.ty - c.y) * k; c.a += angDiff(o.ta, c.a) * k; c.v = o.tv
    c.amp = Math.min(1, c.v / 140); c.ph += c.v * dt * .055
    if (c.bub) { c.bub.t -= dt; if (c.bub.t <= 0) c.bub = null }
  }
  sendT -= dt
  if (sendT <= 0 && G.player) { sendT = .1; const p = G.player; NET.send({ t: 'pos', x: Math.round(p.x), y: Math.round(p.y), a: Math.round(p.a * 100) / 100, v: Math.round(p.v), n: ++seq }) }
  const show = !G.cur
  if (roomEl.hidden === show) roomEl.hidden = !show
}

/* ---------- multiplayer test hooks for IU Arena's checks (they use the real room logic) ---------- */
const T = globalThis.IUArenaTest
if (T) {
  // join(code): joins the room with that code; without a code, the shared public test pool (IU rooms) or a new room (own server).
  T.join = async code => {
    await G.bootP
    if (room !== null) return 'joined'
    if (G.cur === 'blocked') return 'blocked by age'   // a player who entered an age under 7 stays blocked
    // From a fresh start (IU runs its room check right after the solo start), fill in the real
    // language and age screens the way a player would: English, age 10. Nothing is skipped.
    const click = sel => { const e = document.querySelector(sel); if (e) e.click() }
    if (G.cur === 'lang') click('[data-lang="en"]')
    if (G.cur === 'age') { const a = document.getElementById('dA'); a.value = '10'; a.dispatchEvent(new Event('change', { bubbles: true })); click('#bAge') }
    if (G.cur !== 'menu') return 'age screen not finished'
    if (G.cur !== 'menu' && G.cur !== 'online') G.toMenu()
    const c = NET.pool && /^[0-9a-f]{12}$/.test(code) ? code : code ? NET.clean(code) : ''   // IU's checker may use one of IU's own 12-character codes
    openRoom(c ? { t: 'join', code: c } : NET.pool ? { t: 'join', code: '' } : { t: 'create' })
    const end = Date.now() + 8000
    while (room === null && Date.now() < end) await new Promise(r => setTimeout(r, 100))
    return room === null ? 'not joined' : 'joined'
  }
  T.send = async () => sayPhrase(0) ? 'sent' : 'not in a room'   // a preset phrase, a normal player action
  T.received = async () => heard                                // phrases from other players handled here
}

globalThis.NajmRooms = { tt, nm }   // texts and preset names, shared with team.js
G.bootP.then(applyTexts)   // after the save has loaded (the language comes from it)
}
}
