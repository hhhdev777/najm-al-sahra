/* Najm Al Sahra – online "explore with friends", with live voice chat for players aged 10 and up.
   Loaded only by the website version (index.html). The IU Arena build (arena/) leaves this file out.
   Needs the game server in server/. Voice audio goes directly between players (WebRTC);
   the server only passes on the setup messages, and nothing is recorded. */
{
const G = globalThis.NajmGame
if (G) {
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
    failed: 'Couldn\'t reach the game server. Try again later.', noroom: 'There is no room with that code.', full: 'That room is full (8 players).',
    badCode: 'A room code has 6 letters and numbers.', wait: 'Too many wrong codes. Wait a minute and try again.', lost: 'Connection lost. Trying again…',
    voiceOn: 'Voice chat: you can talk with players aged 10 and up in your room.',
    voiceKid: 'Voice chat is for players aged 10 and up. You can still play and send friendly phrases.',
    room: 'Room', share: 'Give this code to your friends.', you: 'You',
    micOn: 'Turn on my mic', micOff: 'Turn off my mic', micInfo: 'Turn on your mic to talk. Only players aged 10 and up can hear you.',
    holdV: 'Hold V to talk', holdVpad: 'Hold V or LB to talk', holdTouch: 'Hold the Talk button to talk', talk: 'Talk',
    micDenied: 'The microphone is blocked. Allow it in the browser settings.', micNone: 'No microphone found.',
    micHere: 'Voice chat isn\'t available on this website.', mute: 'Mute', unmute: 'Unmute', leave: 'Leave room',
    joined: '{n} joined', left: '{n} left', say: 'Say:', inRoom: 'You are in room {c}',
    proto: 'Prototype: online racing, team races and recorded voices are not built yet. Progress is saved on this device.'
  },
  ar: {
    onlineSub: 'استكشف مع أصدقائك', title: 'العب مع أصدقائك', back: 'رجوع',
    intro: 'أنشئ غرفة وأعطِ رمزها لأصدقائك، أو اكتب رمز غرفة صديقك. ثم استكشفوا الصحراء معًا.',
    create: 'أنشئ غرفة', joinT: 'انضم إلى صديق', codePh: 'رمز الغرفة', join: 'انضمام',
    connecting: 'جارٍ الاتصال…', noServer: 'اللعب عبر الإنترنت يحتاج إلى خادم اللعبة، وهذا الموقع ليس فيه خادم بعد.',
    failed: 'تعذّر الوصول إلى خادم اللعبة. حاول لاحقًا.', noroom: 'لا توجد غرفة بهذا الرمز.', full: 'هذه الغرفة ممتلئة (٨ لاعبين).',
    badCode: 'رمز الغرفة ٦ حروف وأرقام.', wait: 'رموز خاطئة كثيرة. انتظر دقيقة ثم حاول مرة أخرى.', lost: 'انقطع الاتصال. نحاول مرة أخرى…',
    voiceOn: 'الدردشة الصوتية: يمكنك التحدث مع اللاعبين من عمر ١٠ سنوات فما فوق في غرفتك.',
    voiceKid: 'الدردشة الصوتية للاعبين من عمر ١٠ سنوات فما فوق. يمكنك اللعب وإرسال العبارات الودّية.',
    room: 'غرفة', share: 'أعطِ هذا الرمز لأصدقائك.', you: 'أنت',
    micOn: 'شغّل الميكروفون', micOff: 'أطفئ الميكروفون', micInfo: 'شغّل الميكروفون لتتحدث. لا يسمعك إلا اللاعبون من عمر ١٠ سنوات فما فوق.',
    holdV: 'اضغط مطوّلًا على V لتتحدث', holdVpad: 'اضغط مطوّلًا على V أو LB لتتحدث', holdTouch: 'اضغط مطوّلًا على زر «تكلّم» لتتحدث', talk: 'تكلّم',
    micDenied: 'الميكروفون محظور. اسمح به من إعدادات المتصفح.', micNone: 'لم يُعثر على ميكروفون.',
    micHere: 'الدردشة الصوتية غير متاحة في هذا الموقع.', mute: 'كتم', unmute: 'إلغاء الكتم', leave: 'مغادرة الغرفة',
    joined: 'انضم {n}', left: 'غادر {n}', say: 'قل:', inRoom: 'أنت في الغرفة {c}',
    proto: 'نموذج أولي: السباق عبر الإنترنت وسباقات الفرق والأصوات المسجّلة لم تُبنَ بعد. يُحفظ تقدّمك على هذا الجهاز.'
  }
}
const tt = (k, v) => { let s = (OT[G.L_()] || OT.en)[k] ?? OT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Riders get preset names, so nobody shares a real name.
const NAMES = { en: ['Falcon', 'Oryx', 'Gazelle', 'Sail', 'Palm', 'Star', 'Dune', 'Pearl'], ar: ['صقر', 'مها', 'غزال', 'شراع', 'نخلة', 'نجمة', 'كثيب', 'لؤلؤة'] }
const PH = { en: ['Hala! (Hi!)', 'Follow me!', 'Yalla!', 'Wait for me!', 'Look here!', 'Mabrook!'], ar: ['هلا!', 'اتبعني!', 'يلا!', 'انتظرني!', 'شوف هنا!', 'مبروك!'] }
const nm = slot => NAMES[G.L_()][slot % 8]

/* ---------- where the server is ---------- */
// The page can name a server with <meta name="najm-server" content="wss://example.org/ws">.
// Otherwise, when the page itself comes from the game server, it uses the same address.
function serverUrl() {
  const m = document.querySelector('meta[name="najm-server"]'), v = m && m.content.trim()
  if (v) return /^wss?:\/\//.test(v) ? v : ''
  if (!/^https?:$/.test(location.protocol) || /\.github\.io$/i.test(location.hostname)) return ''
  return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'
}

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
#oCodeRow{display:flex;gap:8px}#oCode{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 24px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#oCode:focus{outline:3px solid var(--teal)}
#room{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 84px);inset-inline-start:14px;z-index:5;max-width:min(320px,calc(100vw - 28px))}
#room[hidden],#roomPanel[hidden],#tTalk[hidden]{display:none}
.has-touch #room{top:calc(max(12px,env(safe-area-inset-top)) + 150px)}
#roomChip{border:0;border-radius:999px;background:rgba(58,20,16,.88);color:#fff;font:800 16px 'Baloo Bhaijaan 2',system-ui,sans-serif;padding:6px 14px;cursor:pointer;min-height:40px}
#roomChip.talking{box-shadow:0 0 0 4px var(--gold)}
#roomPanel{margin-top:8px;background:var(--paper);color:var(--ink);border-radius:18px;padding:12px 14px;max-height:min(62vh,520px);overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.25)}
#roomPanel h3{margin:4px 0 6px;font-size:16px}
#roomCodeBig{font-size:26px;font-weight:800;letter-spacing:.14em;color:var(--red);direction:ltr;display:inline-block}
#roster{list-style:none;margin:6px 0 10px;padding:0}
#roster li{display:flex;align-items:center;gap:8px;padding:4px 0;font-weight:700}
#roster li i{width:14px;height:14px;border-radius:50%;flex:none}
#roster li.talking span{color:var(--teal)}#roster li.talking span::after{content:' \\1F50A'}
#roster li button{margin-inline-start:auto;min-height:36px;font-size:15px;padding:2px 12px}
#roomPanel .btn{font-size:17px;min-height:46px;padding:6px 14px}
#oPhr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}#oPhr .btn{flex:1 1 40%;min-height:40px;font-size:15px}
#micBtn{width:100%}#talkHint,#voiceKid{font-size:14px;margin:6px 0 10px}
#tTalk{position:absolute;right:130px;bottom:max(34px,env(safe-area-inset-bottom));width:80px;height:80px;border-radius:50%;border:0;background:var(--gold);color:var(--deep);font:800 17px 'Baloo Bhaijaan 2',system-ui,sans-serif;box-shadow:0 5px 0 #b8901c;touch-action:none;z-index:5}
#tTalk.on{background:var(--teal);color:#fff;box-shadow:0 0 0 6px rgba(255,210,90,.8)}`
document.head.append(st)

const app = $('app')
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-online'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 data-ot="title"></h2><button class="btn ghost" id="oBack" data-ot="back"></button></div>
<p id="oInfo"></p>
<div class="set-sec"><button class="btn" id="oCreate" style="width:100%" data-ot="create"></button></div>
<div class="set-sec"><h3 data-ot="joinT"></h3><div id="oCodeRow"><input id="oCode" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label=""><button class="btn alt" id="oJoin" data-ot="join"></button></div></div>
<p class="err" id="oErr" role="status"></p><p class="note" id="oVoice"></p></div>`
app.append(scr)
G.screens.push('online')

const roomEl = document.createElement('div')
roomEl.id = 'room'; roomEl.hidden = true
roomEl.innerHTML = `<button id="roomChip" aria-expanded="false" aria-controls="roomPanel"></button>
<div id="roomPanel" hidden><div><span id="roomCodeLbl"></span><br><b id="roomCodeBig"></b><p id="roomShare" style="font-size:14px;margin:2px 0 0"></p></div>
<ul id="roster"></ul><div id="voiceBox"><button class="btn alt" id="micBtn"></button><p id="talkHint"></p></div><p id="voiceKid"></p>
<h3 data-ot="say"></h3><div id="oPhr"></div><button class="btn ghost" id="leaveBtn" style="width:100%" data-ot="leave"></button></div>`
app.append(roomEl)
const tTalk = document.createElement('button')
tTalk.id = 'tTalk'; tTalk.hidden = true
app.append(tTalk)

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
let ws = null, room = null, self = 0, slot = 0, voiceOK = false, ice = [], retry = 0, rejoining = false, sendT = 0, padTalk = false, padSeen = false
const others = new Map()      // id -> {id, slot, voice, camel, tx, ty, ta, tv}
const peers = new Map()       // id -> {pc, tr, q, audio, muted}
let mic = null, talking = false

const sendMsg = m => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)) }
const syncOthers = () => { G.net.others.length = 0; for (const o of others.values()) G.net.others.push(o.camel) }

function applyTexts() {
  document.querySelectorAll('[data-ot]').forEach(e => { e.textContent = tt(e.dataset.ot) })
  $('oCode').placeholder = tt('codePh'); $('oCode').setAttribute('aria-label', tt('codePh')); tTalk.textContent = '\u{1F399} ' + tt('talk')
  for (const o of others.values()) o.camel.name = nm(o.slot)
  if (G.cur === 'online') renderScreen()
  renderRoom()
}
G.net.onLang = applyTexts

function renderScreen() {
  const url = serverUrl()
  $('oInfo').textContent = url ? tt('intro') : tt('noServer')
  $('oCreate').disabled = $('oJoin').disabled = !url || !!ws
  $('oVoice').textContent = url ? (G.age() >= 10 ? tt('voiceOn') : tt('voiceKid')) : ''
}
function openScreen() { $('oErr').textContent = ''; G.show('online'); renderScreen() }
const err = k => { $('oErr').textContent = k ? tt(k) : '' }

/* ---------- connecting ---------- */
function connect(first) {
  const url = serverUrl(); if (!url) return err('noServer')
  voiceOK = G.age() >= 10
  let w; try { w = new WebSocket(url) } catch (e) { return err('failed') }
  ws = w; if (!rejoining) { $('oErr').textContent = tt('connecting'); renderScreen() }
  w.onopen = () => w.send(JSON.stringify(first))
  w.onmessage = e => { let m; try { m = JSON.parse(e.data) } catch { return } if (ws === w && m && typeof m.t === 'string') onMsg(m) }
  w.onclose = () => { if (ws !== w) return; ws = null; if (room) lost(); else { err('failed'); renderScreen() } }
}
function lost() {
  const code = room
  closeAllPeers(); others.clear(); syncOthers(); setTalk(false)
  if (retry >= 3) { leaveRoom(); G.toMenu(); G.toast(tt('failed')); return }
  retry++; G.toast(tt('lost'))
  setTimeout(() => { if (room === code && !ws) { rejoining = true; connect({ t: 'join', code, voice: G.age() >= 10 }) } }, 1500 * retry)
}

function onMsg(m) {
  switch (m.t) {
    case 'joined': {
      if (typeof m.code !== 'string' || !Number.isInteger(m.self) || !Number.isInteger(m.slot) || !Array.isArray(m.players)) return
      const again = rejoining; rejoining = false; retry = 0
      room = m.code; self = m.self; slot = m.slot; ice = Array.isArray(m.ice) ? m.ice : []
      others.clear(); for (const p of m.players) addOther(p)
      if (!again) {
        G.startExplore()
        const pl = G.player; pl.x += (slot % 4) * 130 - 195; pl.y += (slot >> 2) * 110
        G.toast(tt('inRoom', { c: room }))
      }
      if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]
      syncOthers(); renderRoom()
      if (voiceOK) for (const o of others.values()) if (o.voice) callPeer(o.id)   // the newcomer starts each voice link
      return
    }
    case 'error':
      if (rejoining) { rejoining = false; leaveRoom(); G.toMenu(); G.toast(tt('failed')); return }
      { const w = ws; ws = null; if (w) w.close() }
      err(m.e === 'full' ? 'full' : m.e === 'wait' ? 'wait' : 'noroom'); renderScreen(); return
    case 'player':
      if (!m.p || !Number.isInteger(m.p.id)) return
      addOther(m.p); syncOthers(); renderRoom(); G.toast(tt('joined', { n: nm(m.p.slot) })); G.beep(740, .08); return
    case 'left': {
      const o = others.get(m.id); if (!o) return
      closePeer(m.id); others.delete(m.id); syncOthers(); renderRoom(); G.toast(tt('left', { n: nm(o.slot) })); return
    }
    case 'pos': {
      const o = others.get(m.id); if (!o) return
      for (const k of ['x', 'y', 'a', 'v']) if (typeof m[k] !== 'number' || !Number.isFinite(m[k])) return
      if (!o.seen) { o.camel.x = m.x; o.camel.y = m.y; o.camel.a = m.a; o.seen = true }
      o.tx = m.x; o.ty = m.y; o.ta = m.a; o.tv = m.v; return
    }
    case 'phrase': {
      const o = others.get(m.id); if (!o || !Number.isInteger(m.i) || m.i < 0 || m.i >= PH.en.length) return
      o.camel.bub = { txt: PH[G.L_()][m.i], t: 2.5 }; return
    }
    case 'talk': {
      const o = others.get(m.id); if (!o || !voiceOK) return
      o.camel.talk = m.on === true; renderRoster(); return
    }
    case 'sig': if (voiceOK && m.d && typeof m.d === 'object') onSig(m.from, m.d); return
  }
}
function addOther(p) {
  if (!Number.isInteger(p.id) || p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  const lv = { speed: 0, start: 0, turning: 0, stamina: 0, recovery: 0, yalla: 0, sand: 0, draft: 0 }
  const camel = G.makeCamel({ color: G.COLORS[p.slot % G.COLORS.length], rider: 'human', lv, x: 1305 + (p.slot % 4) * 130, y: 1330 + (p.slot >> 2) * 110, a: -Math.PI / 2 })
  camel.name = nm(p.slot); camel.talk = false
  others.set(p.id, { id: p.id, slot: p.slot, voice: p.voice === true, camel, tx: camel.x, ty: camel.y, ta: camel.a, tv: 0, seen: false })
}
function leaveRoom() {
  const w = ws; ws = null; room = null; rejoining = false; retry = 0
  if (w) { try { w.send(JSON.stringify({ t: 'leave' })) } catch {} w.close() }
  closeAllPeers(); if (mic) stopMic(); setTalk(false)
  others.clear(); syncOthers(); roomEl.hidden = true; tTalk.hidden = true; $('roomPanel').hidden = true; $('roomChip').setAttribute('aria-expanded', 'false')
}
G.net.onMenu = leaveRoom

/* ---------- voice (WebRTC, players aged 10+ only) ---------- */
function newPeer(id) {
  const pc = new RTCPeerConnection({ iceServers: ice })
  const p = { pc, tr: null, q: [], audio: new Audio(), muted: false }
  p.audio.autoplay = true
  pc.onicecandidate = e => { if (e.candidate) sendMsg({ t: 'sig', to: id, d: { c: e.candidate.toJSON() } }) }
  pc.ontrack = e => { p.audio.srcObject = e.streams && e.streams[0] ? e.streams[0] : new MediaStream([e.track]); p.audio.muted = p.muted; p.audio.play().catch(() => {}) }
  peers.set(id, p); return p
}
function closePeer(id) { const p = peers.get(id); if (!p) return; peers.delete(id); try { p.pc.close() } catch {} p.audio.srcObject = null }
function closeAllPeers() { for (const id of [...peers.keys()]) closePeer(id) }
const micTrack = () => mic ? mic.getAudioTracks()[0] : null
async function callPeer(id) {
  try {
    closePeer(id); const p = newPeer(id)
    p.tr = p.pc.addTransceiver('audio', { direction: 'sendrecv' })
    if (mic) await p.tr.sender.replaceTrack(micTrack())
    const o = await p.pc.createOffer(); await p.pc.setLocalDescription(o)
    sendMsg({ t: 'sig', to: id, d: { sdp: { type: 'offer', sdp: p.pc.localDescription.sdp } } })
  } catch (e) { closePeer(id) }
}
async function onSig(from, d) {
  const o = others.get(from); if (!o || !o.voice) return
  let p = peers.get(from)
  try {
    if (d.sdp && typeof d.sdp.sdp === 'string' && d.sdp.sdp.length < 4000) {
      if (d.sdp.type === 'offer') {
        closePeer(from); p = newPeer(from)
        await p.pc.setRemoteDescription({ type: 'offer', sdp: d.sdp.sdp })
        p.tr = p.pc.getTransceivers()[0] || null
        if (p.tr) { p.tr.direction = 'sendrecv'; if (mic) await p.tr.sender.replaceTrack(micTrack()) }
        const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a)
        sendMsg({ t: 'sig', to: from, d: { sdp: { type: 'answer', sdp: p.pc.localDescription.sdp } } })
      } else if (d.sdp.type === 'answer' && p && p.pc.signalingState === 'have-local-offer') {
        await p.pc.setRemoteDescription({ type: 'answer', sdp: d.sdp.sdp })
      } else return
      for (const c of p.q.splice(0)) await p.pc.addIceCandidate(c).catch(() => {})
    } else if (d.c && typeof d.c === 'object' && p) {
      if (p.pc.remoteDescription) await p.pc.addIceCandidate(d.c).catch(() => {}); else if (p.q.length < 50) p.q.push(d.c)
    }
  } catch (e) { /* a broken link only affects this pair of players */ }
}
async function toggleMic() {
  if (!voiceOK) return
  if (mic) { stopMic(); return }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { G.toast(tt('micHere')); return }
  try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }) }
  catch (e) { const n = e && e.name; $('talkHint').textContent = n === 'NotAllowedError' ? tt('micDenied') : n === 'NotFoundError' ? tt('micNone') : tt('micHere'); return }
  if (!room) { stopMic(); return }
  const tr = micTrack(); if (tr) tr.enabled = false        // push to talk: silent until V / LB / Talk is held
  for (const p of peers.values()) if (p.tr) p.tr.sender.replaceTrack(tr).catch(() => {})
  renderRoom()
}
function stopMic() {
  setTalk(false)
  for (const p of peers.values()) if (p.tr) p.tr.sender.replaceTrack(null).catch(() => {})
  if (mic) mic.getTracks().forEach(t => t.stop()); mic = null; renderRoom()
}
function setTalk(on) {
  on = !!on && !!mic && !!room
  if (on === talking) return
  talking = on; const tr = micTrack(); if (tr) tr.enabled = on
  sendMsg({ t: 'talk', on }); tTalk.classList.toggle('on', on); $('roomChip').classList.toggle('talking', on); renderRoster()
}

/* ---------- room panel ---------- */
function renderRoom() {
  if (!room) return
  const n = others.size + 1
  $('roomChip').textContent = `${tt('room')} ${room} · \u{1F465} ${G.num(n)}`
  $('roomCodeLbl').textContent = tt('codePh'); $('roomCodeBig').textContent = room; $('roomShare').textContent = tt('share')
  $('voiceBox').hidden = !voiceOK; $('voiceKid').hidden = voiceOK; $('voiceKid').textContent = tt('voiceKid')
  $('micBtn').textContent = mic ? tt('micOff') : tt('micOn')
  $('talkHint').textContent = !mic ? tt('micInfo') : G.isTouch ? tt('holdTouch') : padSeen ? tt('holdVpad') : tt('holdV')
  $('oPhr').innerHTML = ''
  PH[G.L_()].forEach((txt, i) => { const b = document.createElement('button'); b.className = 'btn ghost'; b.textContent = txt; b.onclick = () => sayPhrase(i); $('oPhr').append(b) })
  renderRoster()
}
function renderRoster() {
  const ul = $('roster'); if (!room) return
  ul.innerHTML = ''
  const row = (color, label, isTalking, id) => {
    const li = document.createElement('li'); if (isTalking) li.className = 'talking'
    const dot = document.createElement('i'); dot.style.background = color
    const sp = document.createElement('span'); sp.textContent = label
    li.append(dot, sp)
    const p = id != null && peers.get(id)
    if (p) { const b = document.createElement('button'); b.className = 'btn ghost'; b.textContent = p.muted ? tt('unmute') : tt('mute'); b.onclick = () => { p.muted = !p.muted; p.audio.muted = p.muted; renderRoster() }; li.append(b) }
    ul.append(li)
  }
  row(G.COLORS[slot % G.COLORS.length], `${tt('you')} – ${nm(slot)}`, talking, null)
  for (const o of [...others.values()].sort((a, b) => a.slot - b.slot)) row(o.camel.color, nm(o.slot), voiceOK && o.camel.talk, voiceOK && o.voice ? o.id : null)
}
function sayPhrase(i) {
  if (!room) return
  sendMsg({ t: 'phrase', i })
  if (G.player) G.player.bub = { txt: PH[G.L_()][i], t: 2.5 }
}

/* ---------- controls ---------- */
$('oBack').onclick = () => G.show('menu')
$('oCreate').onclick = () => { err(''); connect({ t: 'create', voice: G.age() >= 10 }) }
const join = () => {
  const code = $('oCode').value.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (code.length !== 6) return err('badCode')
  err(''); connect({ t: 'join', code, voice: G.age() >= 10 })
}
$('oJoin').onclick = join
$('oCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('oCode').addEventListener('input', () => { const v = $('oCode').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); if (v !== $('oCode').value) $('oCode').value = v })
$('roomChip').onclick = () => { const p = $('roomPanel'); p.hidden = !p.hidden; $('roomChip').setAttribute('aria-expanded', String(!p.hidden)) }
$('micBtn').onclick = toggleMic
$('leaveBtn').onclick = () => G.toMenu()
addEventListener('keydown', e => { if (e.code === 'KeyV' && !e.repeat && e.target.tagName !== 'INPUT' && room && !G.cur) setTalk(true) })
addEventListener('keyup', e => { if (e.code === 'KeyV' && !padTalk) setTalk(false) })
addEventListener('blur', () => setTalk(false))
tTalk.addEventListener('pointerdown', e => { e.preventDefault(); tTalk.setPointerCapture(e.pointerId); setTalk(true) })
for (const ev of ['pointerup', 'pointercancel']) tTalk.addEventListener(ev, () => setTalk(false))
tTalk.addEventListener('contextmenu', e => e.preventDefault())

/* ---------- every frame ---------- */
G.net.onFrame = dt => {
  if (!room) return
  if (G.mode !== 'explore') { leaveRoom(); return }        // e.g. "Race now" from the racetrack card
  const k = Math.min(1, dt * 10)
  for (const o of others.values()) {
    const c = o.camel
    c.x += (o.tx - c.x) * k; c.y += (o.ty - c.y) * k; c.a += angDiff(o.ta, c.a) * k; c.v = o.tv
    c.amp = Math.min(1, c.v / 140); c.ph += c.v * dt * .055
    if (c.bub) { c.bub.t -= dt; if (c.bub.t <= 0) c.bub = null }
  }
  sendT -= dt
  if (sendT <= 0 && G.player) { sendT = .1; const p = G.player; sendMsg({ t: 'pos', x: Math.round(p.x), y: Math.round(p.y), a: Math.round(p.a * 100) / 100, v: Math.round(p.v) }) }
  // LB on a controller is push-to-talk
  let lb = false
  try { for (const gp of (navigator.getGamepads ? navigator.getGamepads() : []) || []) if (gp) { if (!padSeen) { padSeen = true; renderRoom() } lb = lb || !!(gp.buttons[4] && gp.buttons[4].pressed) } } catch (e) {}
  if (lb !== padTalk) { padTalk = lb; setTalk(lb && !G.cur) }
  const playing = !G.cur
  if (roomEl.hidden === playing) roomEl.hidden = !playing
  const showTalk = playing && G.isTouch && voiceOK && !!mic
  if (tTalk.hidden === showTalk) tTalk.hidden = !showTalk
}

applyTexts()
}
}
