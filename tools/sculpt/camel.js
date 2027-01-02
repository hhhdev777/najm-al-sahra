// The racing camel (a one-humped dromedary), sculpted from its anatomy. x = forwards, y = up, z = sideways; 1 unit is about 3.4 cm.
'use strict'
const C = require('./core'), { smooth, mix, clamp, fbm, noise, loft, ell, body, hex, mixc } = C
const B = { root: 0, body: 1, chest: 2, neck1: 3, neck2: 4, neck3: 5, head: 6, tail1: 7, tail2: 8, LF: 9, RF: 13, LH: 17, RH: 21, rider: 25, rchest: 26, rhead: 27, armL: 28, foreL: 29, armR: 30, foreR: 31, jaw: 32 }
// name, parent, position at rest
const LEG = { F: [[15, 47], [12.6, 37], [14, 20.5], [13.3, 5]], H: [[-18, 50], [-13.6, 37.5], [-24, 21.8], [-22.2, 5]] }, BONES = [[-1, 0, 0, 0], [0, -14, 50, 0], [1, 2, 50, 0], [2, 20, 47, 0], [3, 30.5, 47.6, 0], [4, 38.6, 55.6, 0], [5, 45, 71, 0], [1, -27, 50.5, 0], [7, -30, 41, 0]]
for (const [par, z, L] of [[2, 6, 'F'], [2, -6, 'F'], [1, 5.6, 'H'], [1, -5.6, 'H']]) LEG[L].forEach(([x, y], i) => BONES.push([i ? BONES.length - 1 : par, x, y, z]))
BONES.push([1, -15.5, 57.5, 0], [25, -15, 62.5, 0], [26, -13, 77, 0], [26, -14, 74.5, 5.4], [28, -12, 67.2, 8.6], [26, -14, 74.5, -5.4], [30, -12, 67.2, -8.6], [6, 47, 70.5, 0])

const trunkTop = [[-27.5, 47.5], [-25, 51.5], [-21, 55], [-15, 57.2], [-8, 58], [0, 58.2], [8, 57.8], [14, 56.8], [19, 54], [23.5, 49]], trunkBot = [[-27.5, 45.5], [-25, 42.5], [-21, 41.6], [-15, 43.2], [-8, 41.6], [0, 37.4], [8, 34], [14, 33.4], [19, 36.8], [23.5, 43.5]], wide = [2.6, 6.2, 8, 8.4, 8.9, 10, 10.2, 8.8, 6.8, 3]
const trunk = trunkTop.map(([x, t], i) => { const b = trunkBot[i][1], c = b + (t - b) * .5; return [x, c, 0, t - c, c - b, wide[i]] })
const front = z => [
  { f: loft([[9.5, 54, z - 2.6, 4, 4.4, 2.2], [14.5, 49, z - 1.2, 4.6, 4.8, 2.9], [17.6, 44, z - .2, 4, 4.4, 3.1], [14.6, 39.5, z, 3.6, 4, 3], [13, 36, z, 3, 3.4, 2.7]]), k: 5, g: 'F0' },
  { f: loft([[12.6, 38.5, z, 3.1, 3.9, 2.7], [13, 34, z - .1, 2.9, 3.3, 2.5], [13.4, 29, z - .3, 2.3, 2.5, 2.1], [13.7, 24.5, z - .5, 1.8, 1.9, 1.75], [14, 21.6, z - .6, 2.2, 1.9, 2.05], [14, 19.4, z - .7, 2.1, 1.8, 2], [13.7, 16.8, z - .8, 1.45, 1.6, 1.5], [13.5, 11, z - .9, 1.15, 1.45, 1.2], [13.35, 7.4, z - 1, 1.25, 1.55, 1.35], [13.3, 5.2, z - 1, 1.6, 1.8, 1.75], [14, 3.4, z - 1, 1.6, 1.8, 1.9], [15, 2, z - 1, 1.6, 1.7, 2.2]]), k: 2.2, g: 'F' },
  ...foot(15.4, z - 1, 'F')]
const hind = z => [
  { f: loft([[-21, 51.5, z - 2.6, 5, 6, 3], [-18.6, 46.5, z - .9, 6.4, 6.6, 3.7], [-15.8, 41, z, 5, 6, 3.5], [-14.6, 37, z + .1, 3.6, 4.4, 3]]), k: 3.6, g: 'H0' },
  { f: loft([[-14.2, 39, z + .1, 3.3, 4.2, 2.9], [-15.2, 35, z, 3.2, 3.7, 2.7], [-18, 30, z - .2, 2.6, 2.9, 2.2], [-21.4, 25.4, z - .4, 1.8, 1.9, 1.7], [-23.6, 21.8, z - .5, 2, 1.9, 1.75], [-23.5, 18.6, z - .6, 1.6, 1.7, 1.5], [-23, 13, z - .7, 1.2, 1.4, 1.2], [-22.4, 7.6, z - .8, 1.25, 1.5, 1.35], [-22.2, 5.2, z - .8, 1.6, 1.8, 1.7], [-21.6, 3.4, z - .8, 1.6, 1.8, 1.85], [-20.8, 2, z - .8, 1.5, 1.6, 2.1]]), k: 2.2, g: 'H' },
  { f: loft([[-23.4, 21, z - .5, 1.1, 1.1, 1], [-24.9, 23.7, z - .5, .9, 1, .9], [-22.6, 26.8, z - .4, .8, .8, .8], [-19.4, 31.5, z - .2, .9, .9, 1]]), k: 2.4, g: 'H' },   // hock and tendon
  ...foot(-20.4, z - .8, 'H')]
function foot(x, z, g) { return [   // two broad toes on a soft pad, with nails
  { f: ell(x - .5, 1.35, z, 3.5, 1.35, 2.9), k: 1.6, g }, { f: ell(x + 1.5, 1.5, z + 1.35, 2.7, 1.45, 1.6, -.12, -.14), k: 1, g }, { f: ell(x + 1.5, 1.5, z - 1.35, 2.7, 1.45, 1.6, -.12, .14), k: 1, g },
  { f: ell(x + 4.4, 1.25, z, 2.2, 2.6, .3), k: .6, sub: true }, { f: ell(x + 3.8, 1.35, z + 1.5, .95, .85, .85, -.4, -.14), k: .25, g }, { f: ell(x + 3.8, 1.35, z - 1.5, .95, .85, .85, -.4, .14), k: .25, g }] }
const nk = [[14, 50, 0, 6.6, 9, 5.4], [20, 48.4, 0, 6.2, 8, 4.9], [25.5, 47.2, 0, 5, 6.8, 4.2], [31, 48.8, 0, 4.2, 5.6, 3.6], [35.8, 52.8, 0, 3.8, 4.9, 3.2], [39.6, 58.4, 0, 3.4, 4.3, 3], [42.4, 64, 0, 3.1, 3.8, 2.8], [44.2, 68.4, 0, 2.9, 3.6, 2.7], [45.6, 71.6, 0, 2.8, 3.4, 2.7]]
const eye = [49.6, 74.5, 2.55]
const parts = [
  { f: loft(trunk, { cap: .7 }), k: 0, g: 'T' },
  { f: loft([[-10.5, 56, 0, 3, 3, 4.6], [-6.5, 60, 0, 4, 4, 4.9], [-2.4, 62.2, 0, 4.7, 4, 4.7], [1.6, 60.8, 0, 4.4, 4, 4.8], [6, 56.6, 0, 3.4, 3, 4.8]]), k: 7, g: 'T' },   // hump
  { f: ell(13.2, 33.4, 0, 3.8, 1.9, 3.1, .06), k: 2, g: 'T' },                       // chest pad
  { f: ell(-23, 50, 4.4, 5, 4.6, 3.2, .5), k: 4, g: 'T' }, { f: ell(-15.5, 54.6, 5.2, 2.6, 2, 1.6), k: 3.4, g: 'T' },   // rump and hip bone
  { f: ell(-11.5, 45.6, 9.6, 4.6, 3.6, 2, .5), k: 3.4, sub: true },                  // flank hollow
  { f: loft(nk, { cap: .6 }), k: 5.5, g: 'N' },
  ...front(6.2), ...hind(5.8),
  { f: ell(20.5, 42.5, 2.6, 3.6, 4.4, 3.2, -.3), k: 3, g: 'T' },                     // breast muscle
  // head
  { f: loft([[44.2, 72.6, 0, 2.9, 3, 2.5], [46.6, 73.8, 0, 2.9, 3.7, 2.95], [49.4, 73.9, 0, 2.6, 3.6, 2.85], [52.4, 72.8, 0, 2.05, 2.9, 2.15], [55.4, 71.5, 0, 1.75, 2.2, 1.75], [58, 70.5, 0, 1.95, 1.9, 1.75], [60.2, 69.5, 0, 1.95, 1.9, 1.8], [61.6, 68.4, 0, 1.4, 1.5, 1.45]], { cap: .8 }), k: 2, g: 'H_' },
  { f: loft([[46.6, 71.2, 0, 2, 2.4, 2.3], [49.6, 70, 0, 1.6, 1.9, 2], [53, 69, 0, 1.4, 1.45, 1.65], [56.6, 67.9, 0, 1.35, 1.25, 1.45], [59, 67.25, 0, 1.35, 1.3, 1.5], [60.6, 66.75, 0, .95, 1.15, 1.1]], { cap: .8 }), k: 1.5, g: 'J' },
  { f: ell(47.8, 71, 2.1, 2.5, 2.3, 1.1, -.4), k: 1.5, g: 'H_' },                     // cheek
  { f: loft([[47.6, 76.1, 1.7, .6, .6, .8], [49.6, 76.3, 2.15, .75, .7, .9], [51.8, 75.7, 1.85, .5, .5, .6]]), k: 1, g: 'H_' },   // brow bone
  { f: ell(eye[0], eye[1], eye[2], 1.5, 1.12, 1.15, -.12), k: .5, sub: true },
  { f: loft([[47.9, 74.2, 2.55, .4, .4, .4], [48.6, 75.1, 2.92, .5, .45, .52], [49.7, 75.5, 3.06, .52, .45, .55], [50.8, 75.2, 2.82, .42, .4, .46], [51.5, 74.3, 2.3, .3, .3, .36]], { up: [0, 1, 0] }), k: .3, g: 'H_' },   // upper lid
  { f: loft([[48, 74.2, 2.6, .3, .3, .36], [48.9, 73.35, 2.88, .34, .34, .42], [50, 73.2, 2.85, .34, .34, .42], [51.3, 74, 2.3, .28, .28, .34]], { up: [0, 1, 0] }), k: .3, g: 'H_' },
  { f: loft([[59.2, 70.9, 1.35, .3, .3, .36], [60.2, 70.35, 1.3, .36, .34, .4], [60.95, 69.6, 1.05, .28, .28, .34]], { up: [0, 1, 0] }), k: .5, g: 'H_' },
  { f: loft([[59, 70.35, 1.55, .16, .2, .5], [59.9, 69.95, 1.5, .24, .24, .6], [60.7, 69.35, 1.2, .16, .16, .5]], { up: [0, 1, 0] }), k: .22, sub: true },   // nostril slit
  { f: ell(62.4, 68.6, 0, 1, 1.5, .12), k: .45, sub: true },                           // split upper lip
  { f: loft([[45.2, 74.6, 2.1, .7, .7, .7], [44.3, 75.7, 2.8, .85, .85, .62], [43.4, 76.7, 3.3, .75, .75, .48], [42.8, 77.4, 3.5, .34, .34, .3]]), k: .7, g: 'H_' },   // ear
  { f: loft([[44.9, 75.5, 3.25, .36, .32, .4], [44, 76.4, 3.65, .4, .4, .46], [43.4, 77, 3.75, .2, .2, .3]]), k: .35, sub: true },
  { f: ell(45, 76, 0, 1.9, 1.1, 1.6, .2), k: 1.5, g: 'H_' },                          // wool on the crown
  // tail
  { f: loft([[-25, 51.5, 0, 1.6, 1.8, 1.6], [-28.2, 50, 0, 1.2, 1.3, 1.25], [-30, 46, 0, .95, 1, 1], [-30.6, 41, 0, .8, .85, .85], [-30.8, 37, 0, 1.05, 1.1, 1.1], [-30.9, 32, 0, 1.35, 1.35, 1.35], [-31, 28, 0, 1.1, 1.1, 1.1], [-31, 25, 0, .3, .3, .3]]), k: 1.6, g: 'Q' }]
const sym = parts.map(p => { const f = p.f, g = (x, y, z) => { const d = f(x, y, Math.abs(z)); g.t = f.t; return d }; g.lo = [f.lo[0], f.lo[1], f.lo[2] < 0 ? Math.min(f.lo[2], -f.hi[2]) : -f.hi[2]]; g.hi = [f.hi[0], f.hi[1], Math.max(f.hi[2], -f.lo[2])]; return { ...p, f: g } })

const wool = (x, y, z) => smooth(63, 67, y) * smooth(7, 2, Math.abs(x + 2)) * smooth(75, 60, y) + smooth(1.6, .3, Math.hypot(x - 45, y - 76.6)) * .6 + smooth(38, 34, y) * smooth(-28, -30, x)
const neckLow = (x, y) => smooth(20, 28, x) * smooth(66, 58, y) * smooth(0, 2.4, 44 + (x > 29 ? (x - 29) * 1.55 : 0) - y)
function detail(x, y, z) {
  const a = Math.abs(z); let d = 0
  d += (fbm(x * .35, y * .35, z * .35) - .5) * .16                                                                   // living surface
  const w = wool(x, y, z); if (w > .02) d += w * ((fbm(x * 1.1 + 9, y * .55, z * 1.1) - .5) * 1.5)                    // curls
  const nl = neckLow(x, y); if (nl > .02) d += nl * (fbm(x * 1.3, y * .4, z * 1.3) - .5) * .9
  if (x > -9 && x < 9 && y > 37 && y < 53) d += Math.sin((x + (y - 45) * .22) * 2.15) * .13 * smooth(6, 9, a) * smooth(-9, -4, x) * smooth(9, 4, x) * smooth(37, 41, y) * smooth(53, 48, y)   // ribs
  if (x > 22 && x < 46 && y > 40 && y < 70 && a < 4) d -= .22 * smooth(1.1, .2, Math.abs(a - 2.1)) * smooth(24, 30, x) * smooth(69, 62, y)                                                    // groove of the neck
  if (y < 18 && y > 6) d -= .2 * smooth(.5, .1, Math.abs((x > 0 ? x - 13.1 : x + 23.5 - (y - 12) * -.1))) * smooth(6, 9, y) * smooth(18, 15, y)                                             // tendon
  if (y < 48 && y > 38 && x > -26 && x < -9 && a > 6) d -= .3 * smooth(.9, .1, Math.abs(x + 20.5 + (y - 44) * .35)) * smooth(38, 41, y) * smooth(48, 45, y)
  return d
}
const F = body(sym, detail)
// where long dark hair hangs: the front of the chest, the elbows, and a little under the throat
const shag = (x, y, a) => smooth(4.6, 2, Math.hypot((x - 19) * .8, (y - 40.5) * .7, Math.max(0, a - 4) * .8)) + smooth(3.4, 1.6, Math.hypot((x - 14.6) * .8, (y - 38) * .6, a - 7.4)) * .8
const near = (p, q, r0, r1) => smooth(r1, r0, Math.hypot(p[0] - q[0], p[1] - q[1], Math.abs(p[2]) - q[2]))
const HOOF = hex('#5b4632'), CREAM = hex('#efdcb4'), SHAG = hex('#4a3626'), PAD = hex('#8d7255'), DARK = hex('#2a1a12'), NAIL = hex('#3b2c22'), LIP = hex('#8a6a52'), INNER = hex('#b88a6c')
function paint(p, n) {
  const [x, y, z] = p, a = Math.abs(z); let c = [.9, .9, .9], coat = 1, fur = 1, gloss = 0
  const mul = (t, r, g = r, b = r) => { c = [c[0] * mix(1, r, t), c[1] * mix(1, g, t), c[2] * mix(1, b, t)] }, put = (t, q, f = 0) => { if (t <= 0) return; c = mixc(c, q, t); coat *= 1 - t; fur = mix(fur, f, t) }
  const m = fbm(x * .16 + 3, y * .16, z * .16); mul(1, .93 + m * .14)
  mul(smooth(.55, .95, n[1]) * smooth(40, 52, y) * (x < 24 ? 1 : 0), .9, .87, .84)                                   // back a little darker
  mul(smooth(60, 67.5, y) * smooth(9, 4, Math.abs(x + 2)), .66, .58, .52)                                            // hump crest
  mul(smooth(-.2, -.9, n[1]) * (y > 28 ? 1 : 0), 1.14, 1.15, 1.17); put(smooth(36, 20, y) * (x > -28 ? 1 : 0) * .62, CREAM, 1)                 // pale legs
  if (x > 19) { mul(smooth(.2, .85, x > 38 ? -n[0] : n[1]) * smooth(70, 64, y) * smooth(1.8, .2, a), .84, .78, .72); mul(neckLow(x, y) * .8, .82, .76, .7) }
  if (x < -26.5) mul(smooth(40, 35, y), .5, .4, .36)
  if (x > 42 && y > 65) {
    mul(smooth(75.6, 77, y) * smooth(48, 46, x) * smooth(2.4, 1.4, a), .74, .66, .6)
    put(smooth(51, 58, x) * .5, CREAM, .8); put(near(p, [60, 69.9, 1.5], .25, .85) * .85, DARK); 
    put(smooth(58.6, 60.6, x) * smooth(69.4, 68.2, y) * .55, LIP, .2); put(near(p, [44, 76.3, 3.7], .3, .8) * .7, INNER, .3)
    const e = Math.hypot((x - eye[0]) / 1.9, (y - eye[1]) / 1.35, (a - eye[2]) / 1.6); mul(smooth(1.5, .8, e), .6, .5, .44); put(smooth(1, .78, e) * .9, DARK) }
  put(shag(x, y, a) * .6, SHAG, 1)
  const cal = (q, r0, r1, s = .85) => put(near(p, q, r0, r1) * s, PAD, .25)
  cal([13.2, 31.6, 0], 2, 3.6); cal([16, 20.8, 5.5], .6, 2, .7); cal([12.4, 35.4, 8.6], .5, 1.8, .5); cal([-11.4, 37.4, 6.4], .8, 2.4, .7)
  if (y < 4) { put(smooth(2.7, .9, y) * .8, HOOF, .2); const fx = x > 0 ? 15.4 : -20.4; put(smooth(3.2, 3.7, x - fx) * smooth(2.2, 1.8, y), NAIL); if (smooth(3.2, 3.7, x - fx) > .5) gloss = .35 }
  return { c, coat, fur, flow: clamp(smooth(36, 30, y) + (x > 36 && y < 72 ? smooth(36, 41, x) : 0) + (x < -27 ? 1 : 0)), gloss }
}
function bones(p, G) {
  const [x, y, z] = p, s = z >= 0 ? 0 : 4, o = {}; let min = 1e9; for (const k in G) min = Math.min(min, G[k].d)
  const add = (b, w) => { o[b] = (o[b] || 0) + w }
  for (const k in G) {
    const w = Math.exp(-Math.max(0, G[k].d - min) / (k === 'F0' || k === 'H0' || k === 'T' || k === 'N' ? 1.7 : .5)); if (w < .003) continue
    if (k === 'T') { const c = smooth(-12, 6, x); add(B.body, w * (1 - c)); add(B.chest, w * c) }
    else if (k === 'N') { const a = smooth(16, 24.5, x), b = smooth(26, 34, x + (y - 48) * .3), c = smooth(51, 60, y + (x - 38) * .3) * (x > 30 ? 1 : 0), d = smooth(67.5, 72, y); add(B.chest, w * (1 - a)); add(B.neck1, w * a * (1 - b)); add(B.neck2, w * b * (1 - c)); add(B.neck3, w * c * (1 - d)); add(B.head, w * d) }
    else if (k === 'H_') add(B.head, w); else if (k === 'J') { const t = smooth(48, 51, x); add(B.jaw, w * t); add(B.head, w * (1 - t)) }
    else if (k === 'Q') { const t = smooth(44, 38, y), u = smooth(-25.5, -28, x); add(B.body, w * (1 - u)); add(B.tail1, w * u * (1 - t)); add(B.tail2, w * u * t) }
    else { const q = (k[0] === 'F' ? B.LF : B.LH) + s, J = k[0] === 'F' ? [40, 34, 22.6, 18.6, 6.6, 3.8] : [40.5, 34.5, 23.8, 19.8, 6.6, 3.8], a = smooth(J[0], J[1], y), b = smooth(J[2], J[3], y), c = smooth(J[4], J[5], y); add(q, w * (1 - a)); add(q + 1, w * a * (1 - b)); add(q + 2, w * a * b * (1 - c)); add(q + 3, w * a * b * c) }
  }
  return Object.entries(o).map(([b, w]) => [+b, w])
}
// the eyeball: dark, large and shining, with long lashes above it
function face(lo) {
  const L = []; for (const s of [1, -1]) {
    L.push(C.ball([eye[0], eye[1] - .02, (eye[2] - .5) * s], [1.28, 1.28, 1.28], [.12, -.08, s], a => ({ c: a < .42 ? hex('#050302') : mixc(hex('#2c170c'), hex('#0e0705'), smooth(.42, .9, a)), gloss: 1 }), () => [[B.head, 1]], lo ? 7 : 16, lo ? 3 : 8))
    if (!lo) L.push(C.ball([eye[0] + .42, eye[1] + .46, (eye[2] + .66) * s], [.17, .17, .08], [0, 0, s], () => ({ c: [1, 1, 1], gloss: 1 }), () => [[B.head, 1]], 8, 4))
    if (!lo) for (let i = 0; i < 13; i++) { const t = i / 12, a = [mix(48.1, 51.2, t), 74.4 + Math.sin(t * Math.PI) * .8 - t * .05, (2.95 + Math.sin(t * Math.PI) * .42 - t * .45) * s], d = [(t - .45) * 1.3, -.2, 1.35 * s], b = [a[0] + d[0], a[1] + d[1], a[2] + d[2]], q = C.part(), w = .085; const v = [[a[0] - w, a[1], a[2]], [a[0] + w, a[1], a[2]], [(a[0] + b[0]) / 2, a[1] - .24, (a[2] + b[2]) / 2], b]; for (const p of v) C.vert(q, p, [0, .8, .6 * s], { c: hex('#1c110b') }, [[B.head, 1]]); q.i.push(0, 1, 2, 1, 0, 2, 0, 2, 3, 2, 0, 3, 1, 3, 2, 3, 1, 2); L.push(q) } }
  // the closed mouth: one clean line on each side, curving up at the corner
  if (!lo) for (const s of [1, -1]) L.push(C.tube([[52, 70.5, 2.2], [53.4, 69.8, 2], [55.6, 69.15, 1.9], [58, 68.5, 1.9], [59.8, 67.95, 1.7], [60.9, 67.7, 1.15]].map(([x, y, z]) => { const p = C.skin(F, C.skin(F, [x, y, z * s])); return [p[0], p[1], p[2] - .22 * s] }), t => .16 * Math.sin(Math.PI * Math.min(1, .15 + t * 1.6) * .5), () => ({ c: hex('#24140d'), fur: 0 }), () => [[B.head, 1]], 5, 4))
  return C.join(...L)
}
function tufts(lo) {
  let sd = 77; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, L = []
  const lock = (p, len, r, c, out) => { const q = C.skin(F, C.skin(F, p)), g = C.grad(F, ...q, .3), b = bones(q, F.groups(...q)), k = (rnd() - .5) * 1.4; L.push(C.tube([q.map((v, i) => v - g[i] * .5), [q[0] + g[0] * out + k * .3, q[1] - len * .4, q[2] + g[2] * out], [q[0] + g[0] * out * .9 + k, q[1] - len, q[2] + g[2] * out * .7]], t => r * mix(1, .12, t) * (t < .05 ? .6 : 1), t => ({ c: c.map(v => v * mix(.8, 1.35, t)), fur: 1, flow: 1 }), () => b, 3, lo ? 1 : 2)) }
  const n = lo ? 16 : 74, brown = () => mixc(hex('#33241a'), hex('#6d5238'), rnd())
  for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, t = rnd(); if (i % 5 < 3) lock([mix(22.5, 15.5, t) + rnd() * 1.5, mix(43.5, 34.5, t) + rnd() * 2, s * rnd() * 6], 3 + rnd() * 3, .62 + rnd() * .35, brown(), .9); else lock([13 + rnd() * 4, 35 + rnd() * 6.5, s * (7.5 + rnd() * 2)], 2.6 + rnd() * 2.8, .5 + rnd() * .35, brown(), .7) }
  for (let i = 0; i < (lo ? 6 : 30); i++) { const t = rnd(); lock([mix(27, 42.5, t), mix(40.5, 62, t * t * .7 + t * .3), (rnd() - .5) * 4], 1.6 + rnd() * 2, .42 + rnd() * .25, mixc(hex('#5a4430'), hex('#8d7150'), rnd()), .5) }
  return C.join(...L)
}
module.exports = { tufts, face, F, paint, bones, B, BONES, eye }
