/* Najm Al Sahra: the trailer, for IU Arena's recorder. Does nothing unless IUArenaRecording is true before the page starts.
   It plays the real game (the same race, team race and world, rivals, speeds and both views) with a simulated player and film cameras,
   one picture at a time. No page clock, loop, network, saves or points. The shots are described in IU-VIDEO.md: change both together. */
{
const G = globalThis.NajmGame
if (G && G.REC && G.rec) {
const R = G.rec, TAU = Math.PI * 2, W = 1280, H = 720, FONT = "'Baloo Bhaijaan 2',system-ui,sans-serif", clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d', { alpha: false })
const BPM = 120

/* ---------- the simulated player ---------- */
const me = () => G.player, rivals = () => G.camels.filter(c => !c.isP)
const ride = (lane, more) => { const c = me(), p = G.ptAt(c.lastS + 150, lane); return { target: Math.atan2(p.y - c.y, p.x - c.x), ...more } }          // W held, steering along a lane
const go = (x, y, more) => { const c = me(); return { target: Math.atan2(y - c.y, x - c.x), ...more } }
const press = (t, dt, at) => t <= at && at < t + dt                                                                                                    // a button pressed once, at this second
// rivals on the track: [distance in front of the player, lane, speed, strength]
const pack = (s, list, lap = 0) => rivals().forEach((c, i) => { const [d, off, v, k] = list[i % list.length]; R.put(c, s + d - Math.floor(i / list.length) * 420, off, v, lap); c.skill = k })
const onTrack = (s, off, h) => { const p = G.ptAt(s, off); return [p.x, h, p.y] }
const noDates = () => G.DATES.forEach(d => { d.on = false; d.t = 99 })                                      // keeps the lens free
// a camera that travels with the player: [forwards, sideways, height] for where it is and where it looks
const travel = (from, at, fov) => { const s = me().lastS; return { from: onTrack(s + from[0], from[1], from[2]), at: onTrack(s + at[0], at[1], at[2]), fov } }

/* ---------- the shots ---------- */
const scenes = [
  { tag: 'yalla-pass', act: 0, beats: 4, action: 'The player shouts Yalla! and charges past rival camels at the grandstand', cues: [[1, 'boost'], [2, 'pass'], [3, 'pass']], hud: 1,
    set() { R.scene({ s: 11 }); R.go(20); noDates(); R.put(me(), 330, -52, 345); pack(330, [[48, 4, 325, .88], [95, 44, 325, .88], [135, 2, 322, .88], [-60, 20, 335, .93], [-95, 62, 335, .93], [30, 66, 325, .9], [-140, -20, 330, .93]]); for (const c of rivals()) c.stam = 10 },
    input: (t, dt) => ride(-54, { boost: press(t, dt, .5) }),
    cam: t => travel([mix(165, 128, ease(t / 2)), mix(-112, -128, t / 2), 50], [16, -22, 58], 50) },
  { tag: 'rock-valley', act: 0, beats: 4, action: 'Eight camels gallop side by side through the bends of Wadi Bends', cues: [[0, 'skid'], [2, 'pass']], hud: 0,
    set() { R.scene({ s: 23, track: 'wadi' }); R.go(20); noDates(); const s = 2650; R.put(me(), s, 20, 340); pack(s, [[70, -50, 325, 1], [30, 62, 330, 1], [-45, -15, 335, 1], [110, 15, 325, 1], [-90, 48, 335, 1], [150, -30, 325, 1], [-130, -40, 335, 1]]) },
    input: (t, dt) => ride(10, { boost: press(t, dt, .9) }),
    cam: t => travel([mix(40, 10, t / 2), -215, 88], [32, 10, 48], 52) },
  { tag: 'start-line', act: 1, beats: 4, action: 'One, Yalla! Eight camels leap off the start line', cues: [[0, 'ring'], [2, 'switch'], [2, 'boost']], hud: 1,
    set() { R.scene({ s: 5 }); G.race.cd = 1.6 },
    input: t => ride(20, { thr: t > .62 ? 1 : 0 }),
    cam: t => { const s = 700; return { from: onTrack(s + mix(165, 215, ease(t / 2)), mix(-70, -92, t / 2), mix(104, 92, t / 2)), at: onTrack(s - 90 + ease((t - 1) / 1) * 90, 0, 55), fov: 52 } } },
  { tag: 'dates-power', act: 1, beats: 6, action: 'The player steers over dates, the Yalla! meter fills, and the boost is ready', cues: [[2, 'ring'], [4, 'boost'], [5, 'pass']], hud: 1,
    set() { R.scene({ s: 31 }); R.go(20); const d = G.DATES[0], q = R.near(d.x, d.y, -1), s = q.s - 322; R.put(me(), s, q.off + 60, 318); me().stam = 18; pack(s, [[130, 58, 318, .93], [185, 20, 318, .93], [330, 50, 318, .93], [-120, 50, 320, .95], [-180, -50, 320, .95], [420, -20, 320, .95], [-240, 0, 320, .95]]); for (const c of rivals()) c.stam = 20 },
    input(t, dt) { const d = G.DATES[0]; return t < 1.02 ? go(d.x, d.y) : ride(mix(-50, -30, ease(t - 1)), { boost: press(t, dt, 2) }) }, cam: null },
  { tag: 'from-above', act: 1, beats: 4, action: 'The same race from the eagle view: the player weaves through the pack', cues: [[0, 'switch'], [1, 'boost'], [3, 'pass']], hud: 1,
    set() { R.scene({ s: 41, view: '2d' }); R.go(20); const s = 3050; R.put(me(), s, -20, 345); pack(s, [[75, -35, 325, .92], [120, 30, 322, .92], [180, -20, 322, .92], [-60, 45, 335, .95], [-110, -40, 335, .95], [245, 45, 325, .93], [-170, 10, 335, .95]]); R.cam.x = me().x - 110; R.cam.y = me().y },
    input: (t, dt) => ride(t < .7 ? 10 : t < 1.4 ? -4 : 8, { boost: press(t, dt, .5) }) },
  { tag: 'ride-to-the-fort', act: 1, beats: 4, action: 'In Explore the player rides towards a great Omani fort', cues: [[0, 'switch'], [2, 'lift']], hud: 2,
    set() { R.scene({ s: 3, explore: true }); const c = me(); Object.assign(c, { x: 2640, y: 1400, a: -2.35, v: 290, amp: 1 }) },
    input: () => go(2236, 1030),
    cam: t => { const c = me(), k = ease(t / 2); return { from: [c.x + mix(205, 165, k), mix(150, 92, k), c.y + mix(190, 210, k)], at: [mix(c.x - 130, 2225, .55), mix(120, 150, k), mix(c.y - 130, 850, .55)], fov: 58 } } },
  { tag: 'fact-card', act: 1, beats: 6, action: 'At the gate the player opens the fort\'s fact card', cues: [[1, 'ring']], hud: 2, card: 'fort',
    set() { R.scene({ s: 4, explore: true }); const c = me(); Object.assign(c, { x: 2262, y: 1092, a: -2.15, v: 60, amp: .4 }) },
    input: t => t < .3 ? go(2236, 1050, { thr: .2 }) : { thr: 0, brk: true },
    cam: t => ({ from: [2120 - t * 4, 78, 1245], at: [2392, 96, 1030], fov: 52 }) },
  { tag: 'fort-hairpin', act: 2, beats: 6, action: 'The pack brakes into the hairpin beside the fort, leans through the turn and races out', cues: [[1, 'skid'], [3, 'skid'], [5, 'boost']], hud: 1,
    set() { R.scene({ s: 61, track: 'fort' }); R.go(20); const s = R.near(60, 40, -1).s - 560; this.s = s; R.put(me(), s, 30, 320); pack(s, [[70, -30, 315, .95], [130, 30, 315, .95], [-60, -50, 320, .95], [200, -10, 315, .96], [-110, 40, 320, .95], [265, 40, 318, .97], [-170, -20, 320, .95]]) },
    input(t, dt) { const k = clamp(R.turnAhead(me().lastS, 60, 300), 0, 1.5); return ride(mix(20, -62, ease(t / 1.1)), { thr: k > .8 ? .82 : 1, boost: press(t, dt, 2.5) }) }, cam: null },
  { tag: 'team-draft', act: 2, beats: 6, action: 'Two teammates ride in line: the one behind fills Yalla! twice as fast, then both overtake the other team', cues: [[1, 'lift'], [3, 'boost'], [4, 'pass'], [5, 'pass']], hud: 1,
    set() { R.scene({ s: 71, team: 0 }); R.go(20); const s = 2900; R.put(me(), s, 8, 325); me().stam = 30; const A = rivals().filter(c => c.team === 0), B = rivals().filter(c => c.team === 1); this.mate = A[0]; R.put(A[0], s + 66, 8, 325); A[0].skill = 1; A[0].stam = 60
      ;[[190, 50], [245, 62], [330, 46], [-190, 30]].forEach(([d, o], i) => { R.put(B[i], s + d, o, 300); B[i].skill = .84; B[i].stam = 10 }); [[-250, 40], [-330, 20]].forEach(([d, o], i) => { R.put(A[i + 1], s + d, o, 320); A[i + 1].skill = .95 }) },
    input(t, dt) { const m = this.mate; if (press(t, dt, 1.5)) { m.boostT = m.st.bd; m.stam -= 40; G.bubble(m, () => G.PHRASES.en[0]) } m.lane = -2; return t < 1.5 ? go(m.x, m.y, { thr: .97 }) : ride(t < 2 ? 2 : -4, { boost: press(t, dt, 1.58) }) },
    cam: t => travel([mix(-150, -96, ease(t / 3)), mix(-118, -96, ease(t / 3)), mix(112, 92, ease(t / 3))], [92, 10, 44], 54) },
  { tag: 'sunset-dunes', act: 2, beats: 4, action: 'At sunset the player dives between two rivals on Dune Twister and jumps over the deep sand', cues: [[1, 'boost'], [2, 'pass'], [3, 'jump']], hud: 1,
    set() { R.scene({ s: 83, track: 'dunes', sun: true }); R.go(20); noDates(); const s = 1250; R.put(me(), s, 0, 345); pack(s, [[92, -38, 312, .86], [98, 38, 312, .86], [-230, 0, 330, .93], [-80, 40, 335, .95], [-120, -40, 335, .95], [-290, 30, 325, .93], [-180, 0, 335, .93]]); for (const c of rivals()) c.stam = 10 },
    input: (t, dt) => ride(0, { boost: press(t, dt, .5), jump: press(t, dt, 1.3) }),
    cam: t => travel([mix(300, 235, ease(t / 2)), mix(18, 6, t / 2), mix(84, 76, t / 2)], [20, 0, 54], 40) },
  { tag: 'last-straight', act: 3, beats: 4, action: 'Neck and neck on the last straight, the player saves one Yalla! for the end', cues: [[2, 'boost'], [3, 'pass']], hud: 1,
    set() { R.scene({ s: 97 }); R.go(60); const s = 5501 - 330; R.put(me(), s, -14, 350, 1); me().stam = 62; pack(s, [[26, 26, 346, 1.0], [70, 60, 340, .97], [-44, 54, 346, 1], [-90, 14, 340, .97], [-130, 50, 340, .97], [-190, 0, 340, .97], [-240, 40, 340, .97]], 1); for (const c of rivals()) c.stam = 15 },
    input: (t, dt) => ride(-22, { boost: press(t, dt, 1) }),
    cam: t => travel([mix(150, 120, t / 2), -150, 58], [14, 6, 56], 46) },
  { tag: 'first-home', act: 3, beats: 6, action: 'First across the line! The rider raises both arms and the crowd jumps', cues: [[1, 'finish'], [2, 'jump'], [4, 'ring']], hud: 1,
    set() { R.scene({ s: 101 }); R.go(60); noDates(); const s = 700 - 215; R.put(me(), s, -10, 430, 1); me().boostT = .8; me().stam = 30; pack(s, [[-70, 48, 345, .92], [-115, 22, 340, .9], [-160, 60, 335, .9], [-215, 34, 330, .9], [-265, 62, 330, .9], [-320, 20, 330, .9], [-370, 50, 330, .9]], 1); for (const c of rivals()) c.stam = 10 },
    input: () => ride(-24),
    cam: t => { const k = ease((t - .7) / 2), s = me().lastS, a = mix(0, .95, k); return { from: onTrack(s + mix(190, 122, k) * Math.cos(a), -12 - mix(70, 128, k) * Math.sin(a) - 30, mix(50, 66, k)), at: onTrack(s - 6, 6, mix(60, 68, k)), fov: mix(50, 46, k) } } }]

/* ---------- what the page shows around the picture, drawn on the picture ---------- */
const box = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() }
const text = (s, x, y, size, c, align = 'left', weight = 800) => { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = c; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); return g.measureText(s).width }
const DARK = 'rgba(58,20,16,.84)', GOLD = '#ffd25a'
function hud(sc) {
  const t = G.t, race = G.race, p = me()
  if (sc.hud === 1) {
    const ord = R.standings(), score = race.team ? R.teamScore(ord) : null; box(28, 24, 190, score ? 118 : 84, 20, DARK); text(t('posFmt', { p: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][ord.indexOf(p)], n: 8 }), 48, 52, 36, GOLD); text(t('lapFmt', { a: clamp(Math.floor(p.prog / R.P) + 1, 1, R.LAPS), b: R.LAPS }), 48, 86, 20, '#fff', 'left', 700)
    if (score) score.forEach((v, i) => { box(48 + i * 78, 102, 70, 28, 14, G.TEAMC[i]); text(G.TEAMMARK[i] + ' ' + v, 83 + i * 78, 117, 19, '#fff', 'center') })
  } else { box(28, 24, 200, 84, 20, DARK); text(t('exploreHud'), 48, 52, 36, GOLD); text(t('cardsHud', { a: 0, b: G.PLACES.length }), 48, 86, 20, '#fff', 'left', 700) }
  const mm = document.getElementById('mm'); box(W - 228, 24, 200, 125, 20, DARK); g.drawImage(mm, W - 228, 24, 200, 125)
  const mw = 400, mx = (W - mw) / 2, my = H - 84, k = clamp(p.stam / p.st.smax, 0, 1); box(mx, my, mw, 62, 20, DARK); g.font = `800 21px ${FONT}`; const a = t('yalla') + '  ', b = t('kmh', { n: Math.round(p.v * 40 / 300) }), wa = g.measureText(a).width, wb = g.measureText(b).width, x0 = W / 2 - (wa + wb) / 2; text(a, x0, my + 20, 21, '#fff'); text(b, x0 + wa, my + 20, 21, GOLD)
  box(mx + 16, my + 36, mw - 32, 16, 8, '#5d2a22'); if (k > .03) { const gr = g.createLinearGradient(mx, 0, mx + mw, 0); gr.addColorStop(0, p.boostT > 0 ? '#d4202c' : '#ff8a1f'); gr.addColorStop(1, p.boostT > 0 ? '#ff6b6b' : GOLD); box(mx + 16, my + 36, (mw - 32) * k, 16, 8, gr) }
  const say = (q, y, size, fg, line) => { if (!q) return; g.font = `800 ${size}px ${FONT}`; const w = g.measureText(q[0]).width + 56; g.globalAlpha = clamp(q[1] / .2, 0, 1); box(W / 2 - w / 2, y, w, size * 1.75, 20, 'rgba(58,20,16,.92)'); if (line) { g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke() } text(q[0], W / 2, y + size * .92, size, fg, 'center'); g.globalAlpha = 1 }
  const big = race.state === 'cd' || sc.tag === 'start-line' && race.t < .8
  if (!big) say(R.banner, 150, 34, '#fff', true); if (!big && !R.banner) say(R.toast, 168, 27, GOLD)
  if (big) { const s = race.state === 'cd' ? String(Math.max(1, Math.ceil(race.cd - .6))) : t('go'); g.font = `800 150px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d4202c'; g.fillText(s, W / 2, H / 2 - 172); g.fillStyle = '#fff'; g.fillText(s, W / 2, H / 2 - 180) }
}
let falcon = null, photo = null
function card(id, k) {                                    // the game's fact card, with the game's own text
  if (k <= 0) return; let y = 60; const e = ease(k), [name, fact] = G.PT.en[id], w = 560, x = W - 60 - w + (1 - e) * 120, ph = photo ? 250 : 0; g.globalAlpha = e
  box(x, y + 12, w, 372 + ph - 40, 26, 'rgba(58,20,16,.4)'); box(x, y, w, 372 + ph - 40, 26, '#fff6e3'); if (photo) { g.save(); g.beginPath(); g.roundRect(x + 20, y + 20, w - 40, ph - 20, 18); g.clip(); g.drawImage(photo, 0, 60, 880, 389, x + 20, y + 20, w - 40, ph - 20); g.restore() } const y0 = y; y = y0 + ph - 20
  if (falcon) g.drawImage(falcon, x + 26, y + 22, 92, 92); text(G.t('factCard'), x + 134, y + 48, 22, '#0e7f86', 'left', 700); text(name, x + 134, y + 86, 44, '#3a1410')
  g.font = `500 24px ${FONT}`; const lines = []; let l = ''; for (const word of fact.split(' ')) { if (g.measureText(l + ' ' + word).width > w - 60) { lines.push(l); l = word } else l = l ? l + ' ' + word : word } lines.push(l); lines.forEach((s, i) => text(s, x + 30, y + 144 + i * 32, 24, '#5b2f24', 'left', 500))
  box(x + 30, y + 272, w - 60, 54, 16, '#8d0f18'); box(x + 30, y + 267, w - 60, 54, 16, '#d4202c'); text(G.t('collectFmt'), x + w / 2, y + 296, 24, '#fff', 'center', 700); g.globalAlpha = 1
}

/* ---------- one picture at a time ---------- */
let ready = null, scene = -1, frame = -1
function prepare() {
  return ready ??= (async () => {
    await G.bootP; const S = globalThis.NajmSprites, loads = [500, 700, 800].map(w => document.fonts.load(`${w} 30px 'Baloo Bhaijaan 2'`, 'Yalla نجم'))
    const svg = new Image(); svg.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">' + document.getElementById('falc').innerHTML + '</svg>')
    const pics = Object.values(S).flatMap(d => [d.img, d.tint]).map(src => { const im = new Image(); im.src = src; return im.decode() }); const shot = new Image(); shot.src = document.getElementById('ph-fort').src; await Promise.all([...loads, svg.decode(), ...pics, shot.decode().then(() => { const c = document.createElement('canvas').getContext('2d'); c.drawImage(shot, 0, 0, 1, 1); c.getImageData(0, 0, 1, 1); photo = shot }).catch(() => {})]); falcon = svg   // the photo is used only if the browser lets the picture be recorded afterwards
    while (!Object.values(S).every(d => d.imgI && d.tintI)) await new Promise(r => setTimeout(r, 5))          // the game's own copies for the 2D view
  })()
}
function picture(sc, f) {
  const dt = 1 / 30, half = dt / 2, t = f * dt; G.gfx.v3.cine = sc.cam ? () => sc.cam(t) : null
  if (f) for (let i = 0; i < 2; i++) { const u = (f - 1) * dt + i * half; R.tick(half, sc.input(u, half)) }
  if (!f) R.render(0)                                     // what is near enough to draw depends on where the camera stood: start from this shot, not the last one
  R.render(f ? dt : 0); if (!document.getElementById('cv3').hidden) g.drawImage(document.getElementById('cv3'), 0, 0, W, H); g.drawImage(document.getElementById('cv'), 0, 0, W, H)
  if (sc.card) card(sc.card, (t - .5) / .3); if (sc.hud) hud(sc)
}
globalThis.IUArenaDemo = {
  bpm: BPM, music: 'Original instrumental, 120 BPM, D minor: frame drums and hand claps with oud and ney; bright hook, steady ride, tense middle, full-drum finish with one last hit',
  scenes: scenes.map(({ tag, act, beats, action, cues }) => ({ tag, act, beats, action, cues })),
  async draw(i, f, count) {
    await prepare(); const sc = scenes[i]; if (!sc || !Number.isInteger(f) || f < 0 || f >= count) throw Error('no such picture')
    if (i !== scene || f !== frame + 1) { sc.set(); scene = i; frame = -1; for (let k = 0; k < f; k++) picture(sc, k) }      // also right when asked out of order
    picture(sc, f); frame = f; return out
  }
}
}
}
