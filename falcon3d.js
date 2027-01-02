/* Najm Al Sahra: the falcon. A hooded hunting falcon made of single overlapping feathers, after a photo from the author:
   streaked breast, long dark wings, leather hood with a plume, straps on the legs. Everything is made in code.
   It looks along +x; the feet stand at y = 0 on something about 5 wide. Used by view3d.js and by the picture tools. */
{
const X = globalThis.THREE
if (X) {
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), len = a => Math.hypot(a[0], a[1], a[2]), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const cat = (P, t) => { const n = P.length - 1, f = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; return b.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u * u * u)) }
const rgb = h => { const c = new X.Color(h); return [c.r, c.g, c.b] }

/* ---------- eight kinds of feather on one sheet, each 128 x 256, from the quill (top) to the tip (bottom) ---------- */
const KIND = { breast: 0, breast2: 1, covert: 2, covert2: 3, flight: 4, tail: 5, leg: 6, neck: 7 }
function sheets() {
  const W = 1024, H = 256, mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d', { willReadFrequently: true }) }, a = mk(), b = mk()
  const LOOK = [ // vane, edge, middle, width of the middle, shape: fullness, narrowness
    ['#efe7d6', '#fdfaf2', '#4a3a2e', .46, .78], ['#a5937b', '#efe6d4', '#3a2d24', .8, .84], ['#57483c', '#b9a585', '#33281f', .3, 1], ['#4a3d33', '#a08c70', '#2b211a', .3, 1],
    ['#3b3029', '#a8967a', '#231b16', .16, .74], ['#5c5045', '#cfc0a4', '#382e26', .12, .8], ['#eee5d2', '#fcf8ee', '#54422f', .34, .86], ['#f3ecdc', '#fffdf6', '#6a5642', .2, .8]]
  LOOK.forEach(([vane, edge, mid, mw, nar], k) => {
    const x0 = k * 128, cx = x0 + 64, long = k === 4 || k === 5, half = t => 58 * nar * (long ? Math.min(1, .5 + t * 1.6) * Math.sqrt(Math.max(0, 1 - Math.pow(clamp((t - .72) / .28, 0, 1), 2.2))) : Math.min(1, .45 + t * 1.5) * Math.sqrt(Math.max(0, 1 - Math.pow(clamp((t - .4) / .6, 0, 1), 2.4))))
    for (const g of [a, b]) { g.save(); g.beginPath(); g.rect(x0, 0, 128, H); g.clip(); g.lineCap = 'round' }
    // barbs: many fine hairs from the shaft to the edge, so that the rim is soft and split here and there
    const gap = [rnd() * .5 + .3, rnd() * .5 + .35]
    for (let i = 0; i < 900; i++) { const s = i % 2 ? 1 : -1, t = Math.pow(rnd(), .9) * 1.02 - .02, slope = long ? 34 : 46, e = t + slope / H * .8, h = half(clamp(e, 0, 1)), y0 = t * 250, x1 = cx + s * h * (k < 2 || k > 5 ? .72 + rnd() * .34 : .9 + rnd() * .12), y1 = Math.min(252, y0 + slope * h / 58 + 3), ends = h < 9, near = Math.abs(e - gap[s > 0 ? 0 : 1]) < .012 ? .6 : 1
      if (ends) continue; const g = a.createLinearGradient(cx, 0, cx + s * Math.max(4, h), 0), v = .86 + rnd() * .28, q = c => { const o = new X.Color(c).convertLinearToSRGB(); return `rgb(${clamp(o.r * 255 * v, 0, 255) | 0},${clamp(o.g * 255 * v, 0, 255) | 0},${clamp(o.b * 255 * v, 0, 255) | 0})` }, drop = k < 2 || k > 5 ? mw * (.35 + .65 * smooth(0, .5, e)) * (1 - smooth(.72, 1, e) * (k === 1 ? .35 : .7)) : mw
      g.addColorStop(0, q(mid)); g.addColorStop(clamp(drop * .82, .01, .9), q(mid)); g.addColorStop(clamp(drop * 1.12, .02, .95), q(vane)); g.addColorStop(.84, q(vane)); g.addColorStop(1, q(edge)); a.strokeStyle = g; a.lineWidth = 2.6; a.beginPath(); a.moveTo(cx, y0); a.quadraticCurveTo(cx + (x1 - cx) * .5, y0 + (y1 - y0) * .25, cx + (x1 - cx) * near, y1); a.stroke()
      const z = Math.round(70 + rnd() * 150); b.strokeStyle = `rgba(${z},${z},${z},.55)`; b.lineWidth = 1.6; b.beginPath(); b.moveTo(cx, y0); b.quadraticCurveTo(cx + (x1 - cx) * .5, y0 + (y1 - y0) * .25, x1, y1); b.stroke() }
    // pale bars on the tail and notches on the long wing feathers; a pale rim around the tip
    a.globalCompositeOperation = 'source-atop'
    if (k === 5) for (let y = 30; y < 236; y += 26) for (const s of [-1, 1]) { a.fillStyle = 'rgba(219,200,166,.72)'; a.beginPath(); a.ellipse(cx + s * 27, y + 9, 20, 6.5, s * .32, 0, TAU); a.fill() }
    if (k === 4) for (let y = 40; y < 190; y += 24) { a.fillStyle = 'rgba(196,174,138,.5)'; a.beginPath(); a.ellipse(cx - 32, y + 8, 15, 5, -.45, 0, TAU); a.fill() }
    if (k > 1 && k < 6) { a.strokeStyle = edge; a.globalAlpha = .62; a.lineWidth = 7; a.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, y = (.35 + .65 * t) * 250; a.lineTo(cx + half(.35 + .65 * t), y) } for (let i = 40; i >= 0; i--) { const t = i / 40; a.lineTo(cx - half(.35 + .65 * t), (.35 + .65 * t) * 250) } a.stroke(); a.globalAlpha = 1 }
    a.globalCompositeOperation = 'source-over'
    a.strokeStyle = k < 2 || k > 5 ? '#2e231c' : '#1d1613'; a.lineWidth = long ? 3.4 : 2; a.beginPath(); a.moveTo(cx, 0); a.lineTo(cx, long ? 226 : 200); a.stroke(); b.strokeStyle = '#fff'; b.lineWidth = 4; b.beginPath(); b.moveTo(cx, 0); b.lineTo(cx, 226); b.stroke()
    a.restore(); b.restore()
  })
  // colour under the clear parts, so that no dark line shows at the edges when the sheet is seen small
  const im = a.getImageData(0, 0, W, H), d = im.data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, e = rgb(LOOK[x >> 7][1]), o = new X.Color(...e).convertLinearToSRGB(), al = d[i + 3] / 255; d[i] = d[i] * al + o.r * 255 * (1 - al); d[i + 1] = d[i + 1] * al + o.g * 255 * (1 - al); d[i + 2] = d[i + 2] * al + o.b * 255 * (1 - al); d[i + 3] = Math.max(d[i + 3], 2) } a.putImageData(im, 0, 0)
  const t = new X.CanvasTexture(a.canvas), u = new X.CanvasTexture(b.canvas); t.colorSpace = X.SRGBColorSpace; for (const q of [t, u]) { q.flipY = false; q.anisotropy = 8 } return [t, u]
}
function grain() { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#888'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 1500; i++) { const x = rnd() * 128, y = rnd() * 128, r = 1 + rnd() * 3, z = Math.round(60 + rnd() * 150); g.strokeStyle = `rgba(${z},${z},${z},.35)`; g.lineWidth = .8; for (const ox of [0, 128, -128]) for (const oy of [0, 128, -128]) { g.beginPath(); g.arc(x + ox, y + oy, r, 0, TAU); g.stroke() } } const t = new X.CanvasTexture(c); t.wrapS = t.wrapT = X.RepeatWrapping; return t }

/* ---------- small mesh builder ---------- */
class Skin {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = [] }
  // a smooth sheet over f(u, v) -> point; col(u, v) -> colour
  grid(nu, nv, f, col, uv = (u, v) => [u, v], flip = false) {
    const o = this.p.length / 3, e = 1e-3
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv, p = f(u, v), a = sub(f(Math.min(1, u + e), v), f(Math.max(0, u - e), v)), b = sub(f(u, v + e), f(u, v - e)); let n = nrm(cross(a, b)); if (flip) n = n.map(q => -q); this.p.push(...p); this.n.push(...n); this.c.push(...col(u, v, p)); this.u.push(...uv(u, v)) }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = o + i * (nv + 1) + j, b = a + nv + 1; flip ? this.i.push(a, a + 1, b, b, a + 1, b + 1) : this.i.push(a, b, a + 1, b, b + 1, a + 1) }
  }
  // a tube along points; r(t) -> [radius across, radius up]
  tube(P, r, col, sides = 8, n = 10, up = [0, 1, 0]) {
    const at = t => { const p = cat(P, t), T = nrm(sub(cat(P, t + .01), cat(P, t - .01))), W = nrm(cross(T, Math.abs(T[1]) > .95 && up[1] ? [1, 0, 0] : up)), U = cross(W, T); return [p, U, W] }
    this.grid(n, sides, (u, v) => { const [p, U, W] = at(u), [a, b] = r(u), k = v * TAU; return add(add(p, W, Math.cos(k) * a), U, Math.sin(k) * b) }, col)
  }
  ball(c, r, col, seg = 12) { this.grid(seg >> 1, seg, (u, v) => { const a = clamp(u, .004, .996) * Math.PI, b = v * TAU; return [c[0] + Math.sin(a) * Math.cos(b) * r[0], c[1] + Math.cos(a) * r[1], c[2] + Math.sin(a) * Math.sin(b) * r[2]] }, () => col, undefined, true) }
  /* one feather lying on the surface S(u, v) -> [point, outward]. It starts at (u0, v0) and ends at (u1, v1); w is its width. */
  feather(S, u0, v0, u1, v1, w, kind, o = {}) {
    const base = this.p.length / 3, n = o.n || 3, lift = o.lift ?? .3, cup = o.cup ?? .12, tone = (o.tone ?? 1) * (.93 + rnd() * .14), turn = o.turn || 0
    for (let i = 0; i <= n; i++) { const t = i / n, u = mix(u0, u1, t), v = mix(v0, v1, t), [p, N] = S(u, v), T = nrm(sub(S(mix(u0, u1, t + .02), mix(v0, v1, t + .02))[0], S(mix(u0, u1, t - .02), mix(v0, v1, t - .02))[0])), W = nrm(cross(N, T)), h = (o.base ?? .03) + lift * t * (o.flat ? 1 : .5 + .5 * t)
      for (const s of [-1, 0, 1]) { const q = add(add(p, W, s * w / 2), N, h + cup * (1 - s * s) + s * turn), m = nrm(add(add(N, W, s * .3), T, .1)), a = tone * mix(o.dark ?? .62, 1, smooth(0, .55, t)); this.p.push(...q); this.n.push(...m); this.c.push(a, a, a); this.u.push((kind + .5 + s * .47) / 8, .01 + t * .98) } }
    for (let i = 0; i < n; i++) for (const s of [0, 1]) { const a = base + i * 3 + s, b = a + 3; this.i.push(a, a + 1, b, b, a + 1, b + 1) }
  }
  mesh(mat) { const g = new X.BufferGeometry(); for (const [k, a, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.u, 2]]) g.setAttribute(k, new X.BufferAttribute(new Float32Array(a), n)); g.setIndex(new X.BufferAttribute(new Uint16Array(this.i), 1)); const m = new X.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m }
}

/* ---------- the bird ---------- */
// along the body from the tail root (0) to under the hood (1): x, y, depth front, depth back, half width
const BODY = [[-3.9, 2.2, 1, .9, 1.1], [-2.7, 4.4, 2.7, 1.9, 2.7], [-1.5, 7.4, 4, 2.9, 4], [-.4, 10.6, 4.7, 3.5, 4.7], [.5, 13.8, 4.6, 3.6, 4.7], [1.2, 16.6, 3.8, 3.2, 4], [1.7, 18.8, 2.9, 2.6, 3], [2.1, 20.6, 2.6, 2.4, 2.6]]
const onBody = (t, a) => { const q = cat(BODY, t), b = cat(BODY, t + .02), c = cat(BODY, t - .02), T = nrm([b[0] - c[0], b[1] - c[1], 0]), F = [T[1], -T[0], 0], ca = Math.cos(a), sa = Math.sin(a), d = ca > 0 ? q[2] : q[3]; return [[q[0] + F[0] * ca * d, q[1] + F[1] * ca * d, sa * q[4]], nrm([F[0] * ca / d, F[1] * ca / d, sa / q[4]])] }
const onLeg = s => (t, a) => { const y = mix(7.2, 3.7, t), r = mix(2.7, 1.12, Math.pow(t, .8)), c = [mix(.1, .75, t), y, s * mix(2.5, 2.05, t)]; return [[c[0] + Math.cos(a) * r, y, c[2] + Math.sin(a) * r * .9], nrm([Math.cos(a), .2, Math.sin(a)])] }
// the folded wing: a sheet between its front edge and its edge on the back
const W0 = [[2.9, 17.3, 3.5], [2.5, 14.6, 5.1], [.9, 10.2, 5.7], [-1.9, 4.6, 4.9], [-4.8, -1.4, 3.3], [-7.6, -7.4, 1.7]], W1 = [[-.9, 18.3, 1.6], [-2.9, 15.4, 1.9], [-4.5, 10.8, 1.5], [-5.6, 5, 1.1], [-7, -1, .9], [-8.5, -7.8, .8]]
const wing = s => (u, v) => { const P = (u, v) => { const a = cat(W0, u), b = cat(W1, u), k = Math.sin(clamp(v, 0, 1) * Math.PI) * mix(1.9, .25, clamp(u, 0, 1)); return [mix(a[0], b[0], v) - k * .5, mix(a[1], b[1], v) + k * .12, mix(a[2], b[2], v) + k * .9] }, p = P(u, v), e = .02; let n = nrm(cross(sub(P(u + e, v), P(u - e, v)), sub(P(u, v + e), P(u, v - e)))); if (n[2] < 0 && n[0] > 0 || n[2] < -.2) n = n.map(q => -q); return [[p[0], p[1], p[2] * s], [n[0], n[1], n[2] * s]] }
const tail = (u, v) => { const z = mix(-1, 1, v) * mix(1.5, 2.7, u), k = z * z * .1; return [[mix(-3.8, -7.3, u) + k, mix(4.4, -13.6, u), z], nrm([-1, -.2, z * .22])] }

let parts = null
function build() {
  sd = 5; const [map, bump] = sheets(), squeeze = globalThis.NajmGfx ? globalThis.NajmGfx.squeeze : m => m, skin = grain()
  const plume = squeeze(new X.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.1, vertexColors: true, alphaTest: .42, roughness: .74, side: X.DoubleSide })), leather = squeeze(new X.MeshStandardMaterial({ vertexColors: true, roughness: .4, bumpMap: skin, bumpScale: .5 })), horn = squeeze(new X.MeshStandardMaterial({ vertexColors: true, roughness: .34 }))
  const f = new Skin(), hard = new Skin(), lea = new Skin(), K = KIND
  // the body under the feathers, in the same colours, so that nothing shows through
  hard.grid(20, 24, (u, v) => onBody(mix(.0, 1, u), v * TAU)[0].map((q, i, P) => q), (u, v) => { const c = Math.cos(v * TAU), k = u > .8 ? .8 : c > -.2 ? .42 : .13; return [k, k * .88, k * .74] })
  for (const s of [-1, 1]) hard.grid(8, 12, (u, v) => { const [p, N] = onLeg(s)(mix(.3, 1, u), v * TAU); return add(p, N, mix(-.9, -.12, smooth(0, .5, u))) }, () => [.4, .33, .26], undefined, true)
  // tail, outer feathers first, the middle pair on top
  for (const k of [5, 4, 3, 2, 1, 0]) for (const s of k ? [-1, 1] : [0]) f.feather(tail, 0, .5 + s * k * .075, 1 - k * .018, .5 + s * k * .088, 2, K.tail, { n: 6, lift: .06, base: .5 - k * .09, flat: 1, cup: .1, dark: .8 })
  for (let r = 0; r < 4; r++) for (let j = 0; j < 5; j++) f.feather(tail, .02 + r * .07, .5 + (j - 2 + (r % 2) * .5) * .18, .2 + r * .07, .5 + (j - 2 + (r % 2) * .5) * .2, 1.7, r % 2 ? K.covert : K.covert2, { base: .95 - r * .08, lift: .12 })
  // body, from the tail up to the neck, every row covering the one below
  const rows = 25; for (let r = 0; r < rows; r++) { const t = .07 + r / (rows - 1) * .93, q = cat(BODY, t), around = TAU * (q[2] + q[3] + 2 * q[4]) / 4, l = mix(3.5, 1.7, smooth(.4, 1, t)), w = mix(1.55, .9, smooth(.4, .98, t)), n = Math.round(around / (w * .62))
    for (let j = 0; j < n; j++) { const a = (j + (r % 2) * .5 + (rnd() - .5) * .8) / n * TAU, back = Math.cos(a) < -.35, side = Math.abs(Math.sin(a)), neck = t > .86 + rnd() * .06, kind = back ? (t > .9 ? K.neck : rnd() < .5 ? K.covert : K.covert2) : neck ? K.neck : t < .2 ? K.leg : rnd() < .56 ? K.breast : K.breast2
      f.feather(onBody, t, a, t - l / 22 * (.75 + rnd() * .5), a + (rnd() - .5) * .22, w * (.8 + rnd() * .5), kind, { lift: .26 + rnd() * .3, turn: (rnd() - .5) * .12, tone: back ? (t > .9 ? .5 : .9) : mix(1, .66, smooth(.75, 1, side) * (1 - smooth(.7, .85, t))) * mix(.8, 1, smooth(0, .3, t)) }) } }
  // feathered legs
  for (const s of [-1, 1]) for (let r = 0; r < 9; r++) { const t = .86 - r * .1, n = Math.round(mix(15, 9, t)); for (let j = 0; j < n; j++) { const a = (j + (r % 2) * .5 + rnd() * .2) / n * TAU; f.feather(onLeg(s), t, a, t + .42, a + (rnd() - .5) * .2, mix(1.35, .85, t), rnd() < .25 ? K.breast : K.leg, { lift: .26, tone: .95, base: t < .3 ? -.7 : .03 }) } }
  // wings: long feathers first, then shorter and shorter rows towards the shoulder
  for (const s of [-1, 1]) { const S = wing(s), L = (...a) => f.feather(S, ...a)
    for (let k = 0; k < 9; k++) L(.38 + k * .006, .1 + k * .085, 1 - k * .042, mix(.3, .62, k / 8), 1.75, K.flight, { n: 8, lift: .03, base: .12 + k * .055, flat: 1, cup: .1, dark: .85 })
    for (let k = 0; k < 8; k++) L(.34, .2 + k * .1, .74 - Math.abs(k - 3) * .022, .26 + k * .095, 2, K.flight, { n: 6, lift: .05, base: .62 + k * .03, flat: 1, dark: .8, tone: 1.12 })
    for (let r = 0; r < 11; r++) { const u = .5 - r * .05, l = mix(.17, .075, r / 10), n = Math.round(mix(8, 9, r / 10)), w = mix(1.75, 1.05, r / 10); for (let j = 0; j < n; j++) { const v = clamp((j + (r % 2) * .5 + (rnd() - .5) * .25) / (n - .5), 0, 1); L(Math.max(-.02, u - l * .5), v, u + l * .62, v + .01, w, rnd() < .55 ? K.covert : K.covert2, { base: .74 - r * .035, lift: .2, tone: 1 + .12 * rnd() }) } }
  }
  // feet: pale scaled legs, three toes in front, one behind, black claws
  const pale = rgb('#cfd3c6'), dim = rgb('#a9ae9f'), claw = rgb('#17171a'), TAN = rgb('#8c4034'), DARK = rgb('#241b18'), BRASS = rgb('#c9a24a')
  for (const s of [-1, 1]) { const z = s * 2.05; hard.tube([[.75, 4, z], [.72, 2.2, z], [.7, .62, z]], t => { const r = .58 + .05 * Math.sin(t * 40); return [r, r] }, t => Math.sin(t * 40) > 0 ? pale : dim, 10, 20)
    for (const [dx, dz, L] of [[1, 0, 2.5], [.82, .62 * 1, 2.1], [.82, -.62, 2.1], [-1, .1, 1.5]]) { const P = [[.7, .5, z], [.7 + dx * L * .4, .62, z + dz * L * .4], [.7 + dx * L * .8, .2, z + dz * L * .8], [.7 + dx * L, -.62, z + dz * L]], e = P[3]; hard.tube(P, t => { const r = mix(.48, .32, t) + .07 * Math.sin(t * 22); return [r, r] }, t => Math.sin(t * 22) > -.2 ? pale : dim, 8, 18); hard.tube([[e[0] - dx * .1, e[1] + .1, e[2]], [e[0] + dx * .22, e[1] - .5, e[2] + dz * .2], [e[0] + dx * .05, e[1] - 1.15, e[2] + dz * .05]], t => [.27 * (1 - t) + .02, .27 * (1 - t) + .02], () => claw, 6, 6) }
    // anklet with its brass ring and the two straps
    lea.tube([[.74, 2.75, z], [.72, 1.35, z]], t => { const r = .88 + (t < .12 || t > .88 ? .09 : 0); return [r, r] }, t => t < .12 || t > .88 ? TAN.map(q => q * .55) : TAN, 12, 10); lea.tube([[-.05, 1.7, z], [-1.1, 1.2, z + s * .2], [-1.5, -.9, z + s * .4], [-1.2, -4.6, z + s * .2]], () => [.34, .07], () => TAN, 6, 12, [0, 0, 1])
    hard.tube(Array.from({ length: 9 }, (_, i) => [-.2 + .46 * Math.sin(i / 8 * TAU), 1.75 + .46 * Math.cos(i / 8 * TAU), z + s * .95]), () => [.12, .12], () => BRASS, 6, 20) }
  const body = new X.Group(); body.add(f.mesh(plume), hard.mesh(horn), lea.mesh(leather))

  // the head turns by itself. Everything here is measured from the middle of the head
  const H = [2.4, 21.3, 0], h = new Skin(), b = new Skin(), pf = new Skin(), pod = s => nrm([.62, .16, s * .77])
  const hoodR = d => { let r = 2.72 + .1 * d[1]; for (const s of [-1, 1]) { const p = pod(s), c = d[0] * p[0] + d[1] * p[1] + d[2] * p[2], g = Math.acos(clamp(c, -1, 1)); r += .92 * Math.exp(-Math.pow(g / .6, 2.6)); r += .1 * Math.exp(-Math.pow((g - .78) / .05, 2)) } const m = Math.abs(d[2]); return r + .1 * Math.exp(-Math.pow(m / .05, 2)) * smooth(-.1, .2, d[1]) + .1 * smooth(-.62, -.74, d[1]) }
  const dir = (u, v) => { const a = clamp(u, .003, 1) * 2.42, k = v * TAU; return [Math.sin(a) * Math.cos(k), Math.cos(a), Math.sin(a) * Math.sin(k)] }
  const hoodC = (u, v) => { const d = dir(u, v), g = Math.max(...[-1, 1].map(s => { const p = pod(s); return d[0] * p[0] + d[1] * p[1] + d[2] * p[2] })), a = Math.acos(clamp(g, -1, 1)), seam = Math.exp(-Math.pow((a - .78) / .045, 2)), k = a < .74 ? rgb('#4a3d30') : DARK; return k.map(q => q * (1 - seam * .55) * (.92 + .16 * d[1])) }
  h.grid(30, 48, (u, v) => { const d = dir(u, v), r = hoodR(d); return d.map(q => q * r) }, hoodC, (u, v) => [v * 7, u * 4], true)
  // rolled edge at the neck and around the opening for the beak
  const ringAt = (c, A, B, ra, rb, t) => Array.from({ length: 17 }, (_, i) => { const a = i / 16 * TAU; return add(add(c, A, Math.cos(a) * ra), B, Math.sin(a) * rb) })
  h.tube(ringAt([0, -2.02, 0], [1, 0, 0], [0, 0, 1], 1.96, 1.9), () => [.2, .2], () => DARK.map(q => q * 1.5), 7, 40)
  const face = [2.3, -.95, 0], out = nrm([.93, -.36, 0]), upF = nrm([.36, .93, 0]); h.tube(ringAt(add(face, out, .42), upF, [0, 0, 1], 1.28, 1.12), () => [.17, .17], () => DARK.map(q => q * 1.5), 7, 32)
  b.ball(add(face, out, -.35), [1.16, 1.16, 1.06], rgb('#e9e0cd'), 16)
  // beak: pale skin at the root, blue-grey horn, black hook
  const horny = (t, k) => t < .26 ? rgb('#cfcaa6') : rgb('#7f8d99').map((q, i) => mix(q, [.02, .02, .025][i], smooth(.55, .95, t)))
  b.tube([[2.5, -.55, 0], [3.5, -.62, 0], [4.25, -1.15, 0], [4.45, -1.95, 0], [4.18, -2.5, 0]], t => [mix(.86, .05, Math.pow(t, 1.3)), mix(.84, .06, Math.pow(t, 1.1))], t => horny(t), 14, 22)
  b.tube([[2.5, -1.5, 0], [3.4, -1.66, 0], [3.9, -1.9, 0]], t => [mix(.72, .12, t), mix(.34, .1, t)], t => rgb('#6d7881').map(q => q * mix(1, .5, t)), 10, 8); for (const s of [-1, 1]) b.ball([3.12, -.45, s * .74], [.15, .15, .1], claw, 8)
  // crown of the hood: leather knot, beads, and the plume
  h.tube([[-.1, 2.5, 0], [-.1, 3.1, 0]], t => [.72 - t * .1, .72 - t * .1], () => DARK.map(q => q * 1.3), 12, 4); b.ball([-.1, 3.34, 0], [.62, .36, .62], rgb('#efe9da'), 14); b.ball([-.1, 3.86, 0], [.5, .32, .5], rgb('#e7dfcb'), 14); b.ball([-.1, 4.36, 0], [.4, .3, .4], rgb('#a5835a'), 12)
  for (let k = 0; k < 13; k++) { const a = k * 2.4, r = .35 + (k % 4) * .34, c = [Math.cos(a) * r, 0, Math.sin(a) * r], q = k % 3 ? rgb('#8a5a33') : rgb('#d9b98a'); b.tube([[-.1, 4.5, 0], [-.1 + c[0] * .5, 5.3, c[2] * .5], [-.1 + c[0] * 1.3, 6.05, c[2] * 1.3], [-.1 + c[0] * 2.1, 6.1 - r * .22, c[2] * 2.1]], t => [.09 * (1 - t) + .03, .09 * (1 - t) + .03], t => q.map(e => e * mix(.6, 1.1, t)), 5, 9) }
  // the leather laces that close the hood behind
  for (const s of [-1, 1]) { h.tube([[-1.9, -1, s * 1.4], [-3, -.7, s * 2.8], [-4.1, -.45, s * 4.4], [-4.5, -.55, s * 5.6]], t => [.24 - t * .04, .08], () => DARK.map(q => q * 1.4), 6, 10); h.ball([-3.1, -.68, s * 2.95], [.3, .3, .3], DARK.map(q => q * 1.5), 8); h.tube([[-1.8, -1.3, s * 1.5], [-2.8, -2.2, s * 3.3], [-3.5, -4, s * 5.1], [-3.8, -5.8, s * 6.1]], t => [.24 - t * .06, .07], () => DARK.map(q => q * 1.4), 6, 12) }
  const head = new X.Group(); head.position.set(...H); head.scale.setScalar(.87); head.add(h.mesh(leather), b.mesh(horn)); return [body, head]
}
// a new bird; all birds share one model. move(now) lets it breathe and turn its head, as a hooded falcon does when it listens
function make(phase = 0) {
  parts ||= build(); const g = new X.Group(), body = parts[0].clone(), head = parts[1].clone(); g.add(body, head)
  g.userData.move = now => { const t = now + phase, a = Math.sin(t * .5) + Math.sin(t * .31 + 1.3), q = Math.sign(a) * smooth(.3, 1.1, Math.abs(a)); head.rotation.y = q * .55; head.rotation.z = Math.sin(t * .83) * .05; head.rotation.x = Math.sin(t * .41 + 2) * .07; const br = Math.sin(t * 2.3) * .006; body.scale.set(1 + br, 1, 1 + br) }
  g.userData.move(0); return g
}
globalThis.NajmFalcon = { make }
}
}
