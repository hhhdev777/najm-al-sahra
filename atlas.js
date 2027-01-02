/* Najm Al Sahra – the Culture Atlas: short lessons about Omani and Arab customs, situations to practise, and useful Arabic words.
   All words are in lang/<code>-atlas.js. In every question the first answer is the right one; they are mixed here. Chapters open from the
   menu, from the Atlas button while exploring, and from people met in the world (SPOTS in game.js). */
{
const G = globalThis.NajmGame
if (G) {
const $ = i => document.getElementById(i), D = G.dict('atlas'), A = () => D[G.L_()], IDS = ['hands', 'kahwa', 'halwa', 'majlis', 'greet', 'camel', 'family', 'dress', 'fort']
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
const fmt = (s, v) => { for (const k in v) s = s.replace('{' + k + '}', () => v[k]); return s }
// the same phrases in Arabic letters for every language
const AR = ['السَّلامُ عَلَيْكُم', 'وَعَلَيْكُمُ السَّلام', 'هَلا!', 'كَيْفَ حالَك؟ / كَيْفَ حالِك؟', 'بِخَيْر، الحَمْدُ لِلّه', 'ما اسْمُك؟ / ما اسْمِك؟', 'اِسْمي…', 'مِنْ فَضْلَك / مِنْ فَضْلِك', 'شُكْرًا', 'عَفْوًا', 'سامِحْني', 'تَفَضَّل / تَفَضَّلي', 'نَعَم – لا', 'مَبْروك!', 'اللهُ يُبارِكُ فيك', 'مَعَ السَّلامَة']

/* ---------- pictures: real photos where there is one, otherwise a drawing ---------- */
const SKIN = '#a9703f', WHITE = '#fdfaf2', man = (x, s = 1, kumma = '#fff', robe = WHITE, smile = 1) => `<g transform="translate(${x} 90) scale(${s})"><path d="M-17 0C-18-26-12-36 0-36S18-26 17 0Z" fill="${robe}"/><path d="M0-35v13" stroke="#d4202c" stroke-width="1.6"/><circle cy="-45" r="10.5" fill="${SKIN}"/><path d="M-10-48q0-11 10-11t10 11z" fill="${kumma}"/><path d="M-10-49h20" stroke="#d4202c" stroke-width="1.6"/><circle cx="-3.600" cy="-44" r="1.200"/><circle cx="3.600" cy="-44" r="1.200"/><path d="M-4-39q4 ${smile ? 4 : -3} 8 0" stroke="#4a2413" fill="none" stroke-width="1.300" stroke-linecap="round"/></g>`
const lady = (x, s = 1, c = '#8e2f6b') => `<g transform="translate(${x} 90) scale(${s})"><path d="M-18 0C-19-26-13-37 0-37S19-26 18 0Z" fill="${c}"/><path d="M-13-43c0-19 26-19 26 0 0 9-5 14-13 14s-13-5-13-14z" fill="#f2a516"/><circle cy="-44" r="8.500" fill="${SKIN}"/><circle cx="-3" cy="-44" r="1.100"/><circle cx="3" cy="-44" r="1.100"/><path d="M-3.500-40q3.500 3.500 7 0" stroke="#4a2413" fill="none" stroke-width="1.200" stroke-linecap="round"/></g>`
const wrap = s => `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true"><rect width="160" height="90" fill="#f4d9a6"/><circle cx="132" cy="18" r="10" fill="#ffd25a"/><path d="M0 62Q40 44 80 60T160 54V90H0Z" fill="#e6b468"/>${s}</svg>`
const ART = {
  hands: wrap(`<g fill="${SKIN}"><path d="M0 50c18-4 34-3 47 3l16 3c5 1 5 7 0 7H47c-12 6-30 7-47 4z"/><path d="M160 34c-16-2-32 0-44 6l-17 5c-5 2-3 8 2 7l16-2c14 4 29 4 43 1z"/></g><path d="M0 46h14v24H0z" fill="${WHITE}"/><path d="M146 30h14v25h-14z" fill="${WHITE}"/><ellipse cx="80" cy="47" rx="9" ry="6" fill="#7a3416"/><ellipse cx="77" cy="45" rx="3" ry="1.500" fill="#c98050"/><path d="M62 24l6 6 11-13" stroke="#1f8a3b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  halwa: wrap(`<ellipse cx="80" cy="76" rx="50" ry="9" fill="rgba(90,50,20,.25)"/><path d="M34 50h92c-2 20-20 26-46 26S36 70 34 50z" fill="#b87333"/><ellipse cx="80" cy="50" rx="46" ry="11" fill="#8f5522"/><ellipse cx="80" cy="49" rx="40" ry="8.500" fill="#a3300f"/><path d="M52 47q12-6 26-2t30-1" stroke="#e0743a" stroke-width="2.500" fill="none"/><g fill="#f6e2b8"><ellipse cx="64" cy="50" rx="4" ry="2"/><ellipse cx="82" cy="46" rx="4" ry="2"/><ellipse cx="97" cy="51" rx="4" ry="2"/><ellipse cx="78" cy="53" rx="4" ry="2"/></g><path d="M118 20l-22 28" stroke="#cfd3d6" stroke-width="4" stroke-linecap="round"/>`),
  greet: wrap(man(48) + man(112, 1, '#fff', '#dfe9ec') + '<path d="M60 22h34a8 8 0 0 1 8 8v5a8 8 0 0 1-8 8H78l-8 7v-7H60a8 8 0 0 1-8-8v-5a8 8 0 0 1 8-8z" fill="#fff"/><text x="77" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7f86" font-family="\'Baloo Bhaijaan 2\',sans-serif">سلام</text>'),
  family: wrap(man(38, 1.06, '#fff', '#e3edf0') + lady(74, 1) + man(104, .7) + lady(130, .66, '#0e7f86'))
}
const PHOTOS = { kahwa: 'kahwa', majlis: 'majlis', camel: 'farm', dress: 'silver', fort: 'fort' }
function picture(id) { const box = el('div', 'apic'), ph = PHOTOS[id] && $('ph-' + PHOTOS[id]); if (ph) { const i = ph.cloneNode(); i.removeAttribute('id'); i.hidden = false; i.alt = ''; box.append(i); box.append(el('small', '', G.credit(PHOTOS[id]))) } else box.innerHTML = ART[id]; return box }

/* ---------- screens ---------- */
const st = el('style'); st.textContent = `
#s-atlas .panel,#s-chapter .panel{width:min(980px,100%)}
#aGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin:12px 0}
.acard{display:flex;flex-direction:column;text-align:start;background:#fff;color:var(--deep);border:3px solid #f0d6a8;border-radius:18px;padding:0 0 10px;overflow:hidden;cursor:pointer;font:inherit;position:relative}
.acard b{font-size:19px;line-height:1.15;padding:8px 12px 0}.acard span{font-size:14px;color:#6b3b2c;padding:2px 12px 0;line-height:1.3}
.acard em{position:absolute;top:8px;inset-inline-end:8px;font:800 13px 'Baloo Bhaijaan 2',system-ui,sans-serif;background:#1f8a3b;color:#fff;border-radius:999px;padding:3px 10px}.acard.ok{border-color:#1f8a3b}
.apic{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#f4d9a6}.apic img,.apic svg{width:100%;height:100%;object-fit:cover;display:block}.apic small{display:none}
#aBody .apic{border-radius:18px;max-height:38vh}#aBody .apic small{display:block;position:absolute;inset-inline:0;bottom:0;padding:12px 10px 4px;font-size:11px;line-height:1.2;color:#fff;background:linear-gradient(transparent,rgba(30,10,5,.75))}
#aBody h3{font-size:24px;color:var(--teal);margin:12px 0 4px}#aBody p{font-size:19px}#aBody .row{flex-wrap:wrap}#aBody .row .btn{flex:1 1 auto;min-width:min(100%,max-content)}
.dots{display:flex;gap:6px;justify-content:center;margin:12px 0}.dots i{width:11px;height:11px;border-radius:50%;background:#e0c08f}.dots i.on{background:var(--red)}
.ask{display:flex;gap:14px;align-items:flex-end;margin-bottom:12px}.ask svg{width:118px;height:118px;flex:none}.ask p{background:#fff;border:3px solid #f0d6a8;border-radius:18px;padding:12px 16px;font-weight:700;color:var(--deep);flex:1}
.ans{display:grid;gap:10px}.ans .btn{text-align:start;background:#fff;color:var(--deep);box-shadow:0 5px 0 #d8b88a;min-height:56px;font-size:19px}.ans .btn.good{background:#1f8a3b;color:#fff;box-shadow:0 5px 0 #125a26}.ans .btn.bad{background:#f3ded2;color:#a5523a;box-shadow:none}
#aSay{min-height:3.2em;font-weight:700;margin-top:12px}#aSay b{color:#1f8a3b}#aSay.no b{color:var(--red)}
#aWords{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;margin-top:10px}.word{background:#fff;border-radius:14px;border:3px solid #f0d6a8;padding:8px 12px;display:grid;grid-template-columns:1fr auto;align-items:center}
.word strong{font-size:24px;line-height:1.5;color:var(--deep);direction:rtl;unicode-bidi:isolate;text-align:start}.word i{font-style:normal;font-weight:800;color:var(--red);grid-column:1}.word span{font-size:15px;color:#6b3b2c;grid-column:1}.word button{grid-column:2;grid-row:1/4;width:44px;height:44px;border-radius:50%;border:0;background:var(--teal);color:#fff;font-size:19px;cursor:pointer}
#bAtlasHud{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 164px);inset-inline-end:14px;min-height:44px;border-radius:14px;border:3px solid var(--gold);background:#f2a516;color:var(--deep);font-weight:800;font-size:16px;padding:3px 14px;pointer-events:auto;cursor:pointer}#bAtlasHud[hidden]{display:none}#bAtlasHud kbd{font:inherit;background:#fff;border-radius:6px;padding:1px 7px;margin-inline-end:7px}.has-touch #bAtlasHud kbd{display:none}
@media(max-width:560px){#bAtlasHud{top:calc(max(12px,env(safe-area-inset-top)) + 146px);inset-inline-end:auto;inset-inline-start:14px;min-height:48px;padding:3px 11px;font-size:15px}.has-touch #prompt{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 216px)}#aGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.acard b{font-size:16px}.acard span{font-size:13px}#aBody p{font-size:17px}.ask svg{width:84px;height:84px}}`
document.head.append(st)
const mk = (id, html) => { const s = el('section', 'screen'); s.id = 's-' + id; s.innerHTML = html; $('app').append(s); G.screens.push(id); return s }
mk('atlas', `<div class="panel"><div class="hdr"><h2 id="aTitle" data-iu-i18n></h2><span class="pts" id="aDone"></span><button class="btn ghost" id="aBack"></button></div><p id="aIntro" data-iu-i18n></p><div id="aGrid"></div><h3 id="aWordsT" style="font-size:24px;color:var(--deep)"></h3><div id="aWords"></div><p class="ctl" id="aGentle" style="margin-top:12px"></p></div>`)
mk('chapter', `<div class="panel"><div class="hdr"><h2 id="aName"></h2><button class="btn ghost" id="aList"></button></div><div id="aBody"></div></div>`)
const hudB = el('button'); hudB.id = 'bAtlasHud'; $('hud').append(hudB)

let chap = null, step = 0, asking = false, mix = [], tries = 0, said = null, earned = false
const inGame = () => G.mode === 'explore'
function voice() { try { return speechSynthesis.getVoices().find(v => /^ar/i.test(v.lang) && v.localService) } catch (e) { return null } }      // only a voice on the device itself, nothing goes over the network
function list() {
  const a = A(), got = G.S.atlas; $('aTitle').textContent = a.title; $('aIntro').textContent = a.intro; $('aBack').textContent = inGame() ? G.t('resume') : G.t('back'); $('aDone').textContent = fmt(a.done, { a: G.num(got.length), b: G.num(IDS.length) }); $('aWordsT').textContent = a.words; $('aGentle').textContent = a.gentle
  const g = $('aGrid'); g.textContent = ''; for (const id of IDS) { const b = el('button', 'acard' + (got.includes(id) ? ' ok' : '')); b.dataset.ch = id; b.append(picture(id), el('b', '', a.ch[id].t), el('span', '', a.ch[id].s)); if (got.includes(id)) b.append(el('em', '', '✓ ' + a.stamp)); b.onclick = () => open(id); g.append(b) }
  const w = $('aWords'), v = voice(); w.textContent = ''; AR.forEach((ar, i) => { const d = el('div', 'word'), s = el('strong', '', ar); s.lang = 'ar'; d.append(s); if (a.say[i][0]) d.append(el('i', '', a.say[i][0])); d.append(el('span', '', a.say[i][1])); if (v) { const b = el('button', '', '♪'); b.setAttribute('aria-label', a.listen + ': ' + ar); b.onclick = () => { const u = new SpeechSynthesisUtterance(ar.replace(' / ', '، ').replace(' – ', '، ')); u.voice = v; u.lang = v.lang; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u) }; d.append(b) } w.append(d) })
}
const person = (id, ok) => `<svg viewBox="-29 -14 58 60" aria-hidden="true"><circle cx="0" cy="17" r="28" fill="#f4d9a6"/><g transform="translate(0 -44)">${['dress', 'family', 'halwa'].includes(id) ? lady(0, 1) : man(0, 1, '#fff', WHITE, ok)}</g></svg>`
function draw() {
  if (!chap) return; const a = A(), c = a.ch[chap], b = $('aBody'); $('aName').textContent = c.t; $('aList').textContent = a.list; b.textContent = ''
  const dots = (n, k) => { const d = el('div', 'dots'); for (let i = 0; i < n; i++) d.append(el('i', i === k ? 'on' : '')); return d }, row = (...x) => { const r = el('div', 'row'); r.style.marginTop = '14px'; r.append(...x); return r }, btn = (t, cls, f, id) => { const q = el('button', 'btn ' + cls, t); q.onclick = f; if (id) q.id = id; return q }
  if (!asking) {
    const [h, p] = c.p[step]; b.append(picture(chap), el('h3', '', h), el('p', '', p), dots(c.p.length, step)); const last = step === c.p.length - 1
    b.append(row(btn(a.prev, 'ghost', () => { if (step) { step--; draw() } else back() }), last ? btn(a.start, '', practise, 'aGo') : btn(a.next, 'alt', () => { step++; draw() }, 'aNext'))); return
  }
  if (step >= c.q.length) { const h = el('h3', '', a.finish); h.style.fontSize = '34px'; b.append(picture(chap), h); if (earned) b.append(el('p', 'earn', a.reward)); const nx = IDS[(IDS.indexOf(chap) + 1) % IDS.length]; b.append(row(btn(a.again, 'ghost', practise), btn(a.ch[nx].t + ' →', 'alt', () => open(nx)), btn(inGame() ? G.t('resume') : a.list, '', inGame() ? close : () => show('atlas'), 'aEnd'))); return }
  const [q, opt, why] = c.q[step], ask = el('div', 'ask'); ask.innerHTML = person(chap, said !== false); ask.append(el('p', '', q)); b.append(ask)
  const an = el('div', 'ans'); mix.forEach(i => { const x = btn(opt[i], said === true && i === 0 ? 'good' : tries & 1 << i ? 'bad' : '', () => answer(i)); x.dataset.a = i; x.disabled = said === true && i !== 0; an.append(x) }); b.append(an)
  const s = el('p'); s.id = 'aSay'; s.setAttribute('role', 'status'); if (said !== null) { s.className = said ? '' : 'no'; s.append(el('b', '', said ? a.right + ' ' : a.wrong)); if (said) s.append(document.createTextNode(why)) } b.append(s, dots(c.q.length, step)); if (said === true) b.append(row(btn(a.next, 'alt', () => { step++; ask1(); finish(); draw() }, 'aNext')))
}
function ask1() { said = null; tries = 0; mix = [...Array(3).keys()].map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]) }
function practise() { asking = true; step = 0; earned = false; ask1(); draw() }
function answer(i) { if (said === true) return; if (i === 0) { said = true; G.beep(740, .12) } else { said = false; tries |= 1 << i; G.beep(220, .12) } draw(); const n = $('aNext'); if (said && n && !G.isTouch) n.focus() }
function finish() { if (step < A().ch[chap].q.length) return; if (!G.S.atlas.includes(chap)) { G.S.atlas.push(chap); G.S.points += 20; G.save(); earned = true; G.beep(880, .2) } }
function show(name) { if (inGame()) G.pause(true); G.show(name); if (name === 'atlas') list(); else draw(); $('s-' + name).scrollTop = 0 }
function open(id) { chap = id; step = 0; asking = false; show('chapter') }
function close() { if (inGame()) { G.pause(false); G.show('') } else G.show('menu') }
const back = () => G.cur === 'chapter' ? show('atlas') : close()
$('aBack').onclick = close; $('aList').onclick = () => show('atlas'); $('bAtlas').onclick = hudB.onclick = () => { show('atlas'); hudB.blur() }
addEventListener('keydown', e => { if (e.code === 'KeyC' && !e.repeat && e.target.tagName !== 'INPUT' && inGame() && !G.cur && !G.lookout) show('atlas') })
function texts() { const a = A(); $('bAtlas').querySelector('span').textContent = a.title; $('bAtlas').querySelector('small').textContent = a.sub; hudB.textContent = ''; hudB.append(el('kbd', '', 'C'), a.title); if (G.cur === 'atlas') list(); if (G.cur === 'chapter') draw() }
{ const was = G.net.onLang; G.net.onLang = (...x) => { was?.(...x); texts() } }
globalThis.NajmAtlas = { IDS, AR, open, back, get state() { return { chap, step, asking, mix, said } } }
G.bootP.then(texts)
}
}
