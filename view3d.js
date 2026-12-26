/* Najm Al Sahra: the optional 3D view, with the camera behind the camel.
   It only draws. The rules, speeds, points, saves and online rooms are those of game.js, so 2D and 3D are the same game.
   Game x,y become 3D x,z; y is height. About 25 units are 1 metre. Uses vendor/three.min.js (three.js, MIT). */
{
const G = globalThis.NajmGame, X = globalThis.THREE
if (G && X) {
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v
const angDiff = (t, a) => { let d = (t - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d }
const $ = i => document.getElementById(i), cv = $('cv'), cv3 = $('cv3')
const { W, SEA, EH } = G
let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647

/* ---------- building shapes: everything still is merged into a few coloured meshes ---------- */
const BOX = new X.BoxGeometry(1, 1, 1).toNonIndexed(), SPH = new X.SphereGeometry(1, 14, 10).toNonIndexed(), SPHMID = new X.SphereGeometry(1, 9, 6).toNonIndexed(), SPHLOW = new X.SphereGeometry(1, 7, 5).toNonIndexed()
const col = new X.Color(), v3 = new X.Vector3(), UV = 260
class Mold {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.m = new X.Matrix4(); this.st = [] }
  // everything built inside fn is placed at x,y,z and turned by ry
  at(x, y, z, ry, fn, s = 1) { this.st.push(this.m.clone()); this.m.multiply(new X.Matrix4().compose(new X.Vector3(x, y, z), new X.Quaternion().setFromEuler(new X.Euler(0, ry, 0)), new X.Vector3(s, s, s))); fn(); this.m = this.st.pop() }
  geo(geo, hex, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const m = this.m.clone().multiply(new X.Matrix4().compose(new X.Vector3(x, y, z), new X.Quaternion().setFromEuler(new X.Euler(rx, ry, rz)), new X.Vector3(sx, sy, sz)))
    const nm = m.clone().invert().transpose(), P = geo.attributes.position, N = geo.attributes.normal; col.set(hex)
    for (let i = 0; i < P.count; i++) {
      v3.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v3.x, v3.y, v3.z); this.u.push(v3.x / UV, v3.z / UV)
      v3.fromBufferAttribute(N, i).transformDirection(nm); this.n.push(v3.x, v3.y, v3.z); this.c.push(col.r, col.g, col.b)
    }
    return this
  }
  box(x, y, z, w, h, d, hex, ry = 0, rz = 0, rx = 0) { return this.geo(BOX, hex, x, y, z, w, h, d, rx, ry, rz) }     // x,y,z = centre
  ell(x, y, z, rx, ry, rz, hex, tz = 0, ty = 0) { return this.geo(Math.max(rx, ry, rz) < 3 ? SPHLOW : Math.max(rx, ry, rz) < 10 ? SPHMID : SPH, hex, x, y, z, rx, ry, rz, 0, ty, tz) }
  cyl(x, y, z, rt, rb, h, hex, rx = 0, rz = 0, seg = 10, open = false) { return this.geo(new X.CylinderGeometry(rt, rb, h, seg, 1, open).toNonIndexed(), hex, x, y, z, 1, 1, 1, rx, 0, rz) }
  // a limb between two points
  bar(a, b, ra, rb, hex, seg = 8) {
    const A = new X.Vector3(...a), B = new X.Vector3(...b), d = B.clone().sub(A), len = d.length() || 1, q = new X.Quaternion().setFromUnitVectors(new X.Vector3(0, 1, 0), d.normalize()), e = new X.Euler().setFromQuaternion(q), c = A.add(B).multiplyScalar(.5)
    return this.geo(new X.CylinderGeometry(rb, ra, len, seg).toNonIndexed(), hex, c.x, c.y, c.z, 1, 1, 1, e.x, e.y, e.z)
  }
  tri(a, b, c, hex, up = false) {
    const A = new X.Vector3(...a).applyMatrix4(this.m), B = new X.Vector3(...b).applyMatrix4(this.m), D = new X.Vector3(...c).applyMatrix4(this.m)
    const n = B.clone().sub(A).cross(D.clone().sub(A)).normalize(); let L = [A, B, D]; if (up && n.y < 0) { n.negate(); L = [A, D, B] }
    col.set(hex); for (const q of L) { this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(col.r, col.g, col.b); this.u.push(q.x / UV, q.z / UV) }
  }
  quad(a, b, c, d, hex, up = false) { this.tri(a, b, c, hex, up); this.tri(a, c, d, hex, up) }
  disc(x, y, z, rx, rz, hex, a = 0, seg = 28) { const ca = Math.cos(a), sa = Math.sin(a), pt = i => { const t = i / seg * TAU, px = Math.cos(t) * rx, pz = Math.sin(t) * rz; return [x + px * ca - pz * sa, y, z + px * sa + pz * ca] }; for (let i = 0; i < seg; i++) this.tri([x, y, z], pt(i), pt(i + 1), hex, true) }
  geometry() { const g = new X.BufferGeometry(); for (const [k, a, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.u, 2]]) g.setAttribute(k, new X.BufferAttribute(new Float32Array(a), n)); return g }
  mesh(mat, cast = true, receive = true) { const m = new X.Mesh(this.geometry(), mat); m.castShadow = cast; m.receiveShadow = receive; m.matrixAutoUpdate = true; return m }
}

/* ---------- materials and drawn textures (no image files) ---------- */
let M = null
function texture(w, h, paint, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new X.CanvasTexture(c); t.colorSpace = X.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = X.RepeatWrapping; t.anisotropy = 4; return t }
function materials() {
  const sand = texture(256, 256, (c, w, h) => {
    c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.5)' : 'rgba(150,120,90,.16)'; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6) }
    for (let k = 0; k < 8; k++) for (const [dy, s] of [[0, 'rgba(150,100,50,.20)'], [3, 'rgba(255,255,255,.5)']]) { c.strokeStyle = s; c.lineWidth = 2.5; c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = k * 32 + 12 + dy + Math.sin(x / w * TAU * 2 + k * 1.7) * 6; x ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke() }
  }, true)
  const water = texture(256, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? 'rgba(20,90,130,.16)' : 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(20 + rnd() * (w - 60), rnd() * h, 10 + rnd() * 20, 2 + rnd() * 2, 0, 0, TAU); c.fill() } for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(30,110,150,.2)'; c.beginPath(); c.ellipse(20 + rnd() * (w - 40), rnd() * h, 14, 5, 0, 0, TAU); c.fill() } }, true)
  const L = o => new X.MeshLambertMaterial(Object.assign({ vertexColors: true }, o))
  M = { solid: L({}), leaf: L({ side: X.DoubleSide }), rock: L({ flatShading: true }), sand: L({ map: sand }), sea: L({ map: water }), inst: new X.MeshLambertMaterial({}), glow: new X.MeshBasicMaterial({ vertexColors: true }) }
}

/* ---------- things found in both worlds ---------- */
let palmGeo = null
function palms(list, hAt = () => 0) {
  if (!palmGeo) {
    const m = new Mold(); let y = 0, x = 0
    for (let i = 0; i < 8; i++) { const nx = x + 1 + i * .55; m.bar([x, y, 0], [nx, y + 22, 0], 8 - i * .4, 6.6 - i * .35, i % 2 ? '#8a5a2e' : '#9b6a3a', 7); x = nx; y += 21 }
    for (let k = 0; k < 11; k++) {
      const a = k / 11 * TAU + .2, ca = Math.cos(a), sa = Math.sin(a), hex = k % 2 ? '#2f8a3a' : '#43a94e', up = k % 2 ? 26 : 14
      const P = [0, .25, .5, .75, 1].map(t => [t * 82, y + up * Math.sin(t * 2.2) - t * t * 44, 13 * Math.sin(Math.min(1, t * 1.25 + .12) * Math.PI) + .6])
      const at = (r, h, o) => [x + ca * r - sa * o, h, sa * r + ca * o]
      for (let j = 0; j < 4; j++) { const [r0, h0, w0] = P[j], [r1, h1, w1] = P[j + 1]; for (const s of [-1, 1]) m.quad(at(r0, h0, 0), at(r1, h1, 0), at(r1, h1 - w1 * .45, s * w1), at(r0, h0 - w0 * .45, s * w0), hex, true) }
    }
    for (let k = 0; k < 6; k++) m.ell(x + Math.cos(k * 1.05) * 9, y - 7, Math.sin(k * 1.05) * 9, 4, 6.5, 4, k % 2 ? '#b5561e' : '#e0a030')
    palmGeo = m.geometry()
  }
  const im = new X.InstancedMesh(palmGeo, M.leaf, list.length), q = new X.Quaternion()
  list.forEach(([px, py, s], i) => im.setMatrixAt(i, new X.Matrix4().compose(new X.Vector3(px, hAt(px, py) - 2, py), q.setFromEuler(new X.Euler(0, i * 2.4, 0)), new X.Vector3(s, s * (.92 + (i % 5) * .04), s))))
  im.castShadow = true; im.receiveShadow = true; return im
}
function flag(m, x, y, z, s = 1, h = 95) {            // Omani flag colours, as in the 2D view
  m.cyl(x, y + h / 2, z, 1.6 * s, 2 * s, h, '#6b4a2c'); const w = 46 * s, t = y + h
  m.box(x + w / 2, t - 4.5 * s, z, w, 9 * s, 1.4, '#ffffff'); m.box(x + w / 2, t - 14 * s, z, w, 10 * s, 1.4, '#d4202c'); m.box(x + w / 2, t - 23.5 * s, z, w, 9 * s, 1.4, '#1f8a3b')
  m.box(x + 6.5 * s, t - 14 * s, z, 13 * s, 28 * s, 2, '#d4202c'); m.ell(x + 6.5 * s, t - 5 * s, z, 2.6 * s, 2.6 * s, 1.6, '#ffffff')
}
// an Omani in a dishdasha and kumma cap (1.75 m)
function person(m, x, y, z, ry, robe = '#fdfaf2', sit = false, cap = '#ffffff', band = '#d4202c') {
  m.at(x, y, z, ry, () => {
    const b = sit ? 6 : 0
    if (sit) { m.ell(3, 5, 0, 11, 5, 10, robe); m.cyl(0, 16, 0, 5, 7.5, 18, robe) } else m.cyl(0, 17, 0, 5, 7.5, 34, robe)
    const t = sit ? 25 : 34; m.bar([0, t - 1, -5], [5, t - 14, -7.5], 2.4, 2, robe, 6); m.bar([0, t - 1, 5], [5, t - 14, 7.5], 2.4, 2, robe, 6)
    m.ell(.4, t + 5 + b * .1, 0, 4.4, 5, 4.2, '#a9713f'); m.cyl(0, t + 9.4, 0, 4.1, 4.5, 4.4, cap); m.cyl(0, t + 8.2, 0, 4.7, 4.7, 1.2, band)
  })
}
function fort(m, x, z) {
  m.at(x, 0, z, 0, () => {
    m.box(0, .6, 0, 300, 1.2, 300, '#e8c99c')
    for (const [px, pz, w, d] of [[0, -140, 300, 22], [-140, 0, 22, 300], [140, 0, 22, 300], [-92, 140, 116, 22], [92, 140, 116, 22]]) m.box(px, 42, pz, w, 84, d, '#cfa274')
    m.box(0, 74, 140, 70, 26, 26, '#c4966a'); m.box(0, 31, 143, 62, 62, 8, '#5a3420'); for (const k of [-18, 0, 18]) m.box(k, 31, 148, 2.4, 58, 2, '#8a5a2e'); for (const k of [14, 30, 46]) m.box(0, k, 148, 58, 2.4, 2, '#d9a441')
    for (let i = -132; i <= 132; i += 24) for (const [px, pz] of [[i, -140], [i, 140], [-140, i], [140, i]]) m.box(px, 90, pz, 12, 14, 12, '#cfa274')
    for (const [px, pz] of [[-150, -150], [150, -150], [-150, 150], [150, 150]]) {
      m.cyl(px, 62, pz, 42, 50, 124, '#c08f60', 0, 0, 18); m.cyl(px, 125, pz, 47, 43, 10, '#d9b083', 0, 0, 18)
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; m.box(px + Math.cos(a) * 42, 136, pz + Math.sin(a) * 42, 11, 14, 11, '#d9b083', -a) }
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + .3; m.box(px + Math.cos(a) * 45.5, 78, pz + Math.sin(a) * 45.5, 4, 16, 6, '#5a3420', -a) }
    }
    m.box(-20, 74, -20, 130, 148, 120, '#d9b083'); m.box(-20, 151, -20, 138, 8, 128, '#c4966a'); for (let i = -72; i <= 40; i += 28) { m.box(i, 100, 41, 12, 24, 3, '#5a3420'); m.box(i, 62, 41, 10, 18, 3, '#5a3420') }
    flag(m, -20, 150, -20, 1.5, 110)
  })
}
function rockAt(m, x, z, s, r, tone = ['#a58d79', '#97806c']) {
  for (const [ox, oz, k, h] of [[0, 0, 1, 1], [26, 14, .55, .7], [-24, 18, .5, .6]]) { const g = SPHLOW.clone(), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), j = 1 + .2 * Math.sin(a * 7 + b * 5 + r) * Math.cos(c * 6 + r); P.setXYZ(i, a * j, b * j, c * j) } m.geo(g, tone[k === 1 ? 0 : 1], x + ox * s, 6 * s * h, z + oz * s, 40 * s * k, 38 * s * h, 32 * s * k, 0, r + ox, 0) }
}
function horizon(cx, cz, rad, hexes, skipSea) {        // far-away dunes and mountains
  const m = new Mold(), n = 120
  for (let L = 0; L < hexes.length; L++) {
    const R = rad + L * 900, H = i => (130 + L * 170) * (1 + .55 * Math.sin(i / n * TAU * 7 + L * 2) + .4 * Math.sin(i / n * TAU * 17 + L) + .25 * Math.sin(i / n * TAU * 31))
    for (let i = 0; i < n; i++) { const P = k => { const a = k / n * TAU; return [cx + Math.cos(a) * R, cz + Math.sin(a) * R] }, [ax, az] = P(i), [bx, bz] = P(i + 1); if (skipSea && Math.max(ax, bx) > SEA) continue; m.quad([ax, -40, az], [bx, -40, bz], [bx, Math.max(20, H((i + 1) % n)), bz], [ax, Math.max(20, H(i)), az], hexes[L]) }
  }
  const h = m.mesh(M.leaf, false, false); return h
}
function bannerTex() {
  return texture(1024, 160, (c, w, h) => { const p = () => { c.fillStyle = '#d4202c'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(0, 0, w, 12); c.fillStyle = '#1f8a3b'; c.fillRect(0, h - 12, w, 12); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = "800 70px 'Baloo Bhaijaan 2',system-ui,sans-serif"; c.fillText('نجم الصحراء', w * .25, h / 2 + 4); c.fillText('Najm Al Sahra', w * .74, h / 2 + 4) }; p(); c.canvas._again = p })
}

/* ---------- the race world ---------- */
function buildRace(T) {
  const g = new X.Group(), S0 = G.S0, m = new Mold(), s = new Mold(), rk = new Mold(), solids = [], n = T.n
  const base = { oval: '#efc172', wadi: '#e6bd80', dunes: '#f0b866', fort: '#efc172' }[T.theme], infield = { oval: '#ebb965', wadi: '#dcb27a', dunes: '#eeb060', fort: '#e9be72' }[T.theme]
  const cx = (T.x0 + T.x1) / 2, cz = (T.y0 + T.y1) / 2
  s.quad([cx - 7000, 0, cz - 7000], [cx + 7000, 0, cz - 7000], [cx + 7000, 0, cz + 7000], [cx - 7000, 0, cz + 7000], base, true)
  const at = (i, o, y) => { i = (i + n) % n; return [T.xs[i] - Math.sin(T.as[i]) * o, y, T.ys[i] + Math.cos(T.as[i]) * o] }
  const band = (mm, o0, o1, y, hex, from = 0, to = n, step = 2) => { for (let i = from; i < to; i += step) { const j = Math.min(i + step, to); mm.quad(at(i, o0, y), at(j, o0, y), at(j, o1, y), at(i, o1, y), hex, true) } }
  // infield
  { const pts = []; for (let i = 0; i < n; i += 3) { const p = at(i, -W / 2 - 10, 0); pts.push(new X.Vector2(p[0], p[2])) } for (const [a, b, c] of X.ShapeUtils.triangulateShape(pts, [])) s.tri([pts[a].x, .5, pts[a].y], [pts[b].x, .5, pts[b].y], [pts[c].x, .5, pts[c].y], infield, true) }
  band(m, W / 2 + 35, W / 2 + 109, .7, '#a39484'); for (let i = 0; i < n; i += 5) band(m, W / 2 + 70.5, W / 2 + 73.5, 1.3, '#f3efe8', i, Math.min(n, i + 2), 1)
  band(s, -W / 2 - 13, W / 2 + 13, 1.1, '#c98f4a'); band(s, -W / 2, W / 2, 1.8, '#f7dba6'); for (const o of [-90, -60, -30, 30, 60, 90]) band(s, o - 1.2, o + 1.2, 2.3, '#e8c386')
  for (const o of G.SAND) { s.disc(o.x, 2.7, o.y, o.rx, o.ry, '#dca45a', o.a); s.disc(o.x, 3.2, o.y, o.rx * .72, o.ry * .66, '#e6b26c', o.a) }
  // rails: posts and two bars on both sides
  for (const o of [W / 2 + 4, -W / 2 - 4]) {
    for (let i = 0; i < n; i += 2) { const j = i + 2; for (const [y0, y1] of [[13, 16.5], [24, 28.5]]) { m.quad(at(i, o - 1.4, y0), at(j, o - 1.4, y0), at(j, o - 1.4, y1), at(i, o - 1.4, y1), '#ffffff'); m.quad(at(j, o + 1.4, y0), at(i, o + 1.4, y0), at(i, o + 1.4, y1), at(j, o + 1.4, y1), '#ffffff'); m.quad(at(i, o - 1.4, y1), at(j, o - 1.4, y1), at(j, o + 1.4, y1), at(i, o + 1.4, y1), '#ffffff', true) } }
    for (let i = 0; i < n; i += 4) { const p = at(i, o, 0); m.box(p[0], 15, p[2], 4, 30, 4, '#8a5a2e', -T.as[i]) }
  }
  // start and finish: chequered line and an arch
  { const p = G.ptAt(S0, 0); m.at(p.x, 0, p.y, -p.a, () => {
    for (let z = -W / 2, i = 0; z < W / 2; z += 14, i++) { m.quad([-8, 2.9, z], [0, 2.9, z], [0, 2.9, z + 14], [-8, 2.9, z + 14], i % 2 ? '#222222' : '#ffffff', true); m.quad([0, 2.9, z], [8, 2.9, z], [8, 2.9, z + 14], [0, 2.9, z + 14], i % 2 ? '#ffffff' : '#222222', true) }
    for (const k of [-1, 1]) { m.box(0, 82, k * (W / 2 + 20), 12, 164, 12, '#d4202c'); m.box(0, 5, k * (W / 2 + 20), 24, 10, 24, '#ffffff'); m.ell(0, 168, k * (W / 2 + 20), 8, 8, 8, '#f2a516') } })
    const tx = bannerTex(), bm = new X.MeshLambertMaterial({ map: tx, side: X.DoubleSide }), hold = new X.Group(); hold.position.set(p.x, 0, p.y); hold.rotation.y = -p.a
    for (const k of [-1, 1]) { const b = new X.Mesh(new X.PlaneGeometry(W + 40, 40), bm); b.position.set(k * 1.5, 140, 0); b.rotation.y = k * Math.PI / 2; b.castShadow = true; hold.add(b) } g.add(hold); g.userData.banner = tx }
  // grandstand with a crowd
  { const p = G.ptAt(S0, W / 2 + 125), st = new Mold()
    for (let k = 0; k < 6; k++) st.box(0, 6 + k * 5.5, 14 + k * 12, 1000, 12 + k * 11, 12.4, k % 2 ? '#e2d9c8' : '#efe8da')
    st.box(0, 48, 88, 1000, 96, 6, '#d8ccb6'); for (let i = 0; i < 20; i++) st.box(-475 + i * 50, 116, 48, 50, 4, 100, i % 2 ? '#d4202c' : '#ffffff', 0, 0, .1); for (let i = 0; i <= 5; i++) st.box(-496 + i * 198.4, 56, 6, 5, 112, 5, '#8a5a2e')
    flag(st, -540, 0, 0, 1.4, 150); flag(st, 516, 0, 0, 1.4, 150)
    const sm = st.mesh(M.solid); sm.position.set(p.x, 0, p.y); sm.rotation.y = -p.a; g.add(sm)
    const bm = new Mold(); bm.cyl(0, 9, 0, 4.6, 6.4, 20, '#ffffff'); const hm = new Mold(); hm.ell(0, 24, 0, 4, 4.8, 4, '#a9713f'); hm.cyl(0, 28.4, 0, 3.8, 4.2, 4, '#ffffff')
    const N = G.CROWD.length, body = new X.InstancedMesh(bm.geometry(), M.solid, N), head = new X.InstancedMesh(hm.geometry(), M.solid, N), mt = new X.Matrix4()
    G.CROWD.forEach((c, i) => { const k = clamp(Math.floor((c.y - 20) / 11), 0, 5); mt.makeTranslation(c.x, 11 + k * 11, 14 + k * 12); body.setMatrixAt(i, mt); head.setMatrixAt(i, mt); body.setColorAt(i, col.set(c.c)) })
    const crowd = new X.Group(); crowd.add(body, head); crowd.position.copy(sm.position); crowd.rotation.y = -p.a; g.add(crowd); g.userData.crowd = crowd
    solids.push({ x: p.x, z: p.y, a: p.a, x0: -505, x1: 505, z0: 0, z1: 100, h: 125 }) }
  // warning boards on sharp corners
  for (const o of T.corners) m.at(o.x, 0, o.y, -o.a, () => { m.box(0, 26, 0, 38, 20, 3, '#d4202c'); m.box(-14, 9, 0, 3, 18, 3, '#6b4a2c'); m.box(14, 9, 0, 3, 18, 3, '#6b4a2c'); for (const k of [-10, 6]) for (const f of [-1, 1]) { m.box(k + 3, 29.5, f * 2, 9, 3.4, 1, '#ffffff', 0, -.75); m.box(k + 3, 23.5, f * 2, 9, 3.4, 1, '#ffffff', 0, .75) } })
  const pl = []
  if (T.theme === 'oval') { for (const [r, h, y] of [[170, '#f8d68e', 1], [110, '#e9a184', 1.6]]) for (let k = 0; k < 2; k++) m.box(0, y - .4 + k * .1, 0, r * 1.4, 1, r * 1.4, h, k * Math.PI / 4); pl.push(...G.TPALMS) }
  if (T.fort) { fort(m, T.fort[0], T.fort[1]); solids.push({ x: T.fort[0], z: T.fort[1], a: 0, x0: -200, x1: 200, z0: -200, z1: 200, h: 140 }) }
  for (const o of T.deco) { if (o.k === 'palm') pl.push([o.x, o.y, o.s]); else if (o.k === 'rock') { rockAt(rk, o.x, o.y, o.s * 1.7, o.r); solids.push({ x: o.x, z: o.y, r: 60 * o.s, h: 70 * o.s }) } else { s.geo(SPH, '#f0c27a', o.x, -4, o.y, 150 * o.s, 58 * o.s, 95 * o.s, 0, -o.r, 0); solids.push({ x: o.x, z: o.y, r: 95 * o.s, h: 50 * o.s }) } }
  if (pl.length) g.add(palms(pl))
  g.add(s.mesh(M.sand, false), m.mesh(M.solid)); if (rk.p.length) g.add(rk.mesh(M.rock))
  g.add(horizon(cx, cz, 4600, T.theme === 'wadi' ? ['#c9a27c', '#b08a72'] : ['#e8bd7c', '#cfa184']))
  // the owners' cars, and dates on the track
  const c = new Mold(); c.box(0, 13, 0, 50, 13, 24, '#fdfdfb'); c.box(-4, 24, 0, 32, 11, 21, '#fdfdfb'); c.box(12.5, 23.5, 0, 1.5, 9, 18, '#38424a'); c.box(-20.4, 23.5, 0, 1.5, 9, 18, '#38424a'); for (const z of [-10.7, 10.7]) { c.box(-4, 24, z, 26, 7, .8, '#38424a'); c.box(0, 13, z * 1.13, 48, 3, .8, '#d4202c') } for (const x of [-15, 15]) for (const z of [-11, 11]) c.cyl(x, 6.5, z, 6.5, 6.5, 5, '#2b2b2b', Math.PI / 2, 0, 14); for (const z of [-8, 8]) c.box(25, 15, z, 1.4, 4, 5, '#ffe9a8')
  const cg = c.geometry(); g.userData.cars = [0, 1, 2].map(() => { const k = new X.Mesh(cg, M.solid); k.castShadow = true; g.add(k); return k })
  const d = new Mold(); for (let k = 0; k < 7; k++) d.ell(Math.cos(k * .9) * 6, 2 + (k % 3) * 6, Math.sin(k * .9) * 6, 4.4, 6.4, 4.4, k % 2 ? '#7a3516' : '#9b4a1e'); d.cyl(0, 21, 0, 1.2, 1.6, 14, '#3fa34a'); for (const a of [0, 2.1, 4.2]) d.geo(SPH, '#3fa34a', Math.cos(a) * 9, 26, Math.sin(a) * 9, 10, 1.6, 4, 0, -a, 0)
  const dg = d.geometry(); g.userData.dates = G.DATES.map(o => { const k = new X.Mesh(dg, M.solid); k.castShadow = true; k.position.set(o.x, 14, o.y); g.add(k); return k })
  g.userData.solids = solids; g.userData.hAt = () => 1.8; return g
}

/* ---------- the explore world: ground height first ---------- */
const segD = (px, py, L) => { let b = 1e9; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); b = Math.min(b, Math.hypot(px - ax - dx * t, py - ay - dy * t)) } return b }
const bump = (x, y, [cx, cy, r, a]) => { const dx = x - cx, dy = y - cy, ca = Math.cos(a), sa = Math.sin(a), u = (dx * ca + dy * sa) / (r * 1.35), v = (-dx * sa + dy * ca) / (r * 1.05), q = u * u + v * v; return q < 1 ? r * .34 * (1 - q) * (1 - q) : 0 }
const GX0 = -500, GY0 = -1100, GS = 25, GNX = 172, GNY = 172; let HG = null
function rawH(x, y) {
  let h = 0; for (const d of G.DUNES) h = Math.max(h, bump(x, y, d)); for (const d of G.RED) h = Math.max(h, bump(x, y, d))
  const w = segD(x, y, G.WADI); if (w < 70 && y > 290) h -= 12 * (1 - (w / 70) ** 2)
  if (x > SEA - 80) h -= (x - SEA + 80) * .16
  const e = 235 + 35 * Math.sin(x / 210) + 20 * Math.sin(x / 83); if (y < e) { const t = e - y; h += t * .5 + Math.min(1, t / 160) * (90 * Math.abs(Math.sin(x / 170 + y / 260)) + 70 * Math.abs(Math.sin(x / 97 - y / 130)) + 40 * Math.abs(Math.sin(x / 41 + y / 59))) * Math.min(3, 1 + t / 400) }
  return x > SEA + 40 && y < e ? h * Math.max(0, 1 - (x - SEA - 40) / 250) - 20 : h
}
function ground(x, y) {
  const fx = clamp((x - GX0) / GS, 0, GNX - 1.001), fy = clamp((y - GY0) / GS, 0, GNY - 1.001), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, k = j * GNX + i, a = HG[k], b = HG[k + 1], c = HG[k + GNX], d = HG[k + GNX + 1]
  return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v)          // same two triangles as the mesh
}
function khanjar(m, x, y, z, s) { m.at(x, y, z, 0, () => { m.box(0, 7, 0, 5, 7, 2.4, '#e6e9ec'); m.box(0, 11, 0, 8, 2.4, 3, '#f2b632'); m.box(0, 2.6, 0, 8, 2.2, 3, '#f2b632'); m.bar([0, 2, 0], [1, -6, 0], 2.6, 2.4, '#e6e9ec', 6); m.bar([1, -6, 0], [6, -11, 0], 2.4, 1.6, '#dfe3e7', 6); m.bar([6, -11, 0], [12, -11, 0], 1.6, .8, '#f2b632', 6) }, s) }
function awning(m, x, z, w, d, h, c1, c2, n = 6) { for (let k = 0; k < n; k++) { const x0 = x + k * w / n, x1 = x0 + w / n, hx = k % 2 ? c2 : c1; m.quad([x0, h + 12, z], [x1, h + 12, z], [x1, h, z + d], [x0, h, z + d], hx, true); m.quad([x0, h, z + d], [x1, h, z + d], [x1, h - 8, z + d], [x0, h - 8, z + d], hx) } for (const [a, b, t] of [[0, 0, 12], [w, 0, 12], [0, d, 0], [w, d, 0]]) m.box(x + a, (h + t) / 2, z + b, 3, h + t, 3, '#6b4a2c') }
function blackTent(m, x, z, w, d, h) {
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, n = Math.round(w / 16)
  m.quad([x0, h * .62, z0], [x1, h * .62, z0], [x1, h, z], [x0, h, z], '#2b211d', true); m.quad([x0, h, z], [x1, h, z], [x1, h * .78, z1], [x0, h * .78, z1], '#352923', true)
  m.quad([x0, 0, z0 - 6], [x1, 0, z0 - 6], [x1, h * .62, z0], [x0, h * .62, z0], '#241b17'); for (const xx of [x0, x1]) { m.quad([xx, 0, z0 - 6], [xx, 0, z], [xx, h, z], [xx, h * .62, z0], '#2b211d') }
  for (let k = 0; k < n; k++) m.quad([x0 + k * w / n, h * .78, z1 + .5], [x0 + (k + 1) * w / n, h * .78, z1 + .5], [x0 + (k + 1) * w / n, h * .78 - 9, z1 + .5], [x0 + k * w / n, h * .78 - 9, z1 + .5], k % 2 ? '#d4202c' : '#ffffff')
  for (const xx of [x0 + 3, x, x1 - 3]) { m.box(xx, h * .39, z1 - 1, 3, h * .78, 3, '#8a5a2e'); m.bar([xx, h * .78, z1], [xx, 0, z1 + 26], .7, .7, '#8a5a2e', 5) }
}
const dallah = (m, x, y, z) => { m.cyl(x, y + 4, z, 3, 5, 8, '#e0b050'); m.cyl(x, y + 10, z, 3.6, 2.4, 5, '#e0b050'); m.cyl(x, y + 15, z, .4, 3.4, 6, '#c99a30'); m.bar([x + 3, y + 7, z], [x + 10, y + 12, z], 1.4, .8, '#c99a30', 6) }
function dhow() {
  const m = new Mold(), S = [-84, -60, -20, 25, 62, 92], wd = [15, 22, 25, 22, 13, 1], tp = [34, 24, 19, 19, 25, 40], n = S.length
  for (let i = 0; i < n - 1; i++) for (const k of [-1, 1]) { m.quad([S[i], tp[i], k * wd[i]], [S[i + 1], tp[i + 1], k * wd[i + 1]], [S[i + 1], -8, k * wd[i + 1] * .35], [S[i], -8, k * wd[i] * .35], '#8a5328'); m.quad([S[i], tp[i] + .4, k * wd[i] * 1.03], [S[i + 1], tp[i + 1] + .4, k * wd[i + 1] * 1.03], [S[i + 1], tp[i + 1] - 5, k * wd[i + 1] * 1.05], [S[i], tp[i] - 5, k * wd[i] * 1.05], '#e8dcc0') }
  for (let i = 0; i < n - 1; i++) m.quad([S[i], tp[i] - 6, -wd[i]], [S[i + 1], tp[i + 1] - 6, -wd[i + 1]], [S[i + 1], tp[i + 1] - 6, wd[i + 1]], [S[i], tp[i] - 6, wd[i]], '#c48a52', true)
  m.quad([-84, 34, -15], [-84, 34, 15], [-84, -8, 5], [-84, -8, -5], '#6f4220'); m.cyl(8, 82, 0, 2.4, 3.4, 140, '#6b4a2c')
  m.bar([72, 62, 0], [-46, 168, 0], 1.8, 1.4, '#6b4a2c', 6); for (let i = 0; i < 8; i++) { const P = t => [72 - 118 * t, 62 + 106 * t], [ax, ay] = P(i / 8), [bx, by] = P((i + 1) / 8), f = t => Math.sin(t * Math.PI) * 14, E = [-52, 40]; m.tri([ax, ay, f(i / 8)], [bx, by, f((i + 1) / 8)], [E[0], E[1], 6], '#fdf8ec') }
  return m.geometry()
}
function turtleGeo(s) { const m = new Mold(); m.ell(0, 6, 0, 18, 9, 14, '#6b5a2e'); m.ell(0, 9, 0, 13, 8, 10, '#8a7740'); m.ell(22, 6, 0, 6.5, 5, 5, '#4f7a3a'); for (const [x, z, a] of [[12, 15, -.7], [12, -15, .7], [-13, 11, .7], [-13, -11, -.7]]) m.ell(x, 3, z, 10, 1.8, 4.6, '#4f7a3a', 0, a); for (const z of [-3.4, 3.4]) m.ell(25, 8, z, 1.1, 1.1, 1.1, '#1c1c1c'); const g = m.geometry(); g.scale(s, s, s); return g }
function buildExplore() {
  HG = new Float32Array(GNX * GNY); for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) HG[j * GNX + i] = rawH(GX0 + i * GS, GY0 + j * GS)
  const g = new X.Group(), s = new Mold(), m = new Mold(), h = ground, solids = []
  // ground mesh, coloured by place
  { const pos = new Float32Array(GNX * GNY * 3), cl = new Float32Array(GNX * GNY * 3), uv = new Float32Array(GNX * GNY * 2), ix = [], A = new X.Color(), B = new X.Color()
    for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) {
      const k = j * GNX + i, x = GX0 + i * GS, y = GY0 + j * GS, H = HG[k]; pos.set([x, H, y], k * 3); uv.set([x / UV, y / UV], k * 2); A.set('#efc172')
      let d = 0; for (const q of G.DUNES) d = Math.max(d, bump(x, y, q) / (q[2] * .34)); if (d > 0) A.lerp(B.set('#f8d999'), d); d = 0; for (const q of G.RED) d = Math.max(d, Math.sqrt(bump(x, y, q) / (q[2] * .34))); if (d > 0) A.lerp(B.set('#e0874c'), Math.min(1, d * 1.2))
      const w = segD(x, y, G.WADI); if (w < 60 && y > 290) A.lerp(B.set('#cfa36a'), 1 - w / 60)
      const o = Math.hypot((x - 1300) / 175, (y - 1060) / 125); if (o < 1.15) A.lerp(B.set('#8cc764'), clamp((1.15 - o) * 5, 0, 1)); if (x > SEA - 260) A.lerp(B.set('#f9e8bb'), clamp((x - SEA + 260) / 200, 0, 1))
      if (H > 18 && y < 300) A.lerp(B.set((i * 7 + j * 13) % 5 < 2 ? '#94765c' : '#a98a6d'), clamp((H - 18) / 40, 0, 1)); cl.set([A.r, A.g, A.b], k * 3)
      if (i < GNX - 1 && j < GNY - 1) ix.push(k, k + GNX, k + 1, k + 1, k + GNX, k + GNX + 1)
    }
    const q = new X.BufferGeometry(); q.setAttribute('position', new X.BufferAttribute(pos, 3)); q.setAttribute('color', new X.BufferAttribute(cl, 3)); q.setAttribute('uv', new X.BufferAttribute(uv, 2)); q.setIndex(new X.BufferAttribute(new Uint32Array(ix), 1)); q.computeVertexNormals()
    const e = new X.Mesh(q, M.sand); e.receiveShadow = true; g.add(e) }
  const X0 = GX0 + 12, X1 = GX0 + (GNX - 1) * GS, Y1 = GY0 + (GNY - 1) * GS; for (const [a, b, c, d] of [[-9000, -9000, X0, 12000], [X0, Y1 - 12, SEA, 12000]]) s.quad([a, -.6, b], [c, -.6, b], [c, -.6, d], [a, -.6, d], '#efc172', true)
  // sea
  const sea = new Mold(); sea.quad([SEA - 60, -7, -9000], [SEA + 9000, -7, -9000], [SEA + 9000, -7, 12000], [SEA - 60, -7, 12000], '#3fb0cf', true); const seaM = sea.mesh(M.sea, false); g.add(seaM)
  // ribbons on the ground: falaj channel
  const ribbon = (mm, L, w, dy, hex) => { const P = []; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], c = Math.ceil(Math.hypot(bx - ax, by - ay) / 20); for (let k = 0; k < c + (i === L.length - 1 ? 1 : 0); k++) P.push([ax + (bx - ax) * k / c, ay + (by - ay) * k / c]) } for (let i = 0; i < P.length - 1; i++) { const N = k => { const a = P[Math.max(0, k - 1)], b = P[Math.min(P.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }, n0 = N(i), n1 = N(i + 1), pt = (p, n, o) => { const x = p[0] + n[0] * o, y = p[1] + n[1] * o; return [x, h(p[0], p[1]) + dy, y] }, o0 = w[0], o1 = w[1]; mm.quad(pt(P[i], n0, o0), pt(P[i + 1], n1, o0), pt(P[i + 1], n1, o1), pt(P[i], n0, o1), hex, true) } }
  ribbon(m, G.FALAJ, [-15, -7], 5, '#cdb99d'); ribbon(m, G.FALAJ, [7, 15], 5, '#cdb99d'); ribbon(m, G.FALAJ, [-19, -15], 2.4, '#a8937a'); ribbon(m, G.FALAJ, [15, 19], 2.4, '#a8937a')
  const fw = new Mold(); ribbon(fw, G.FALAJ, [-7, 7], 2.2, '#46c3dc')
  // oasis pool, wadi pool, stones and reeds
  fw.disc(1300, 1.6, 1060, 125, 85, '#38b3d2', 0, 40); m.disc(1300, .9, 1060, 133, 92, '#b9a48a', 0, 40)
  { const y = h(2865, 690) + 4; fw.disc(2865, y, 690, 62, 36, '#2bb3a0', .3); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = 2865 + Math.cos(a) * 66, z = 690 + Math.sin(a) * 42; for (const o of [-3, 0, 3]) m.bar([x + o, h(x, z), z], [x + o * 2.4, h(x, z) + 24 + o * 2, z + o], 1, .3, '#3f8a3a', 4) } }
  const rk = new Mold(); for (let i = 0; i < 60; i++) { const k = i / 60 * (G.WADI.length - 1), a = G.WADI[Math.floor(k)], b = G.WADI[Math.min(G.WADI.length - 1, Math.floor(k) + 1)], f = k % 1, x = a[0] + (b[0] - a[0]) * f + Math.sin(i * 7) * 34, z = a[1] + (b[1] - a[1]) * f + Math.cos(i * 5) * 16, r = 4 + (i % 4) * 2; rk.geo(SPHLOW, i % 3 ? '#a99a8a' : '#94867a', x, h(x, z) + r * .3, z, r * 1.3, r * .8, r, 0, i, 0) }
  for (const [x, z, k] of [[2720, 420, .8], [3010, 520, .7], [2560, 1180, .6], [3020, 980, .6]]) rockAt(rk, x, z, k, x)
  const wm = fw.mesh(M.sea, false); g.add(wm)
  fort(m, 2200, 700); solids.push({ x: 2200, z: 700, a: 0, x0: -200, x1: 200, z0: -200, z1: 200, h: 140 })
  // souq
  const aw = [['#d4202c', '#ffffff'], ['#0e7f86', '#ffffff'], ['#f2a516', '#ffffff']], goods = ['#e0a030', '#8a5a2e', '#c0c0c0']
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 2150 + c * 120, z = 1310 + r * 95, [c1, c2] = aw[(r + c) % 3]; awning(m, x, z, 90, 62, 66, c1, c2); m.box(x + 45, 11, z + 52, 84, 22, 20, '#9b6a3a'); m.box(x + 45, 22.8, z + 52, 88, 2, 24, '#c48a52'); m.box(x + 45, 30, z + 4, 88, 60, 3, '#e9d2ab'); for (let k = 0; k < 6; k++) { const gx = x + 10 + k * 14, hx = goods[(r * 3 + c + (k >> 1)) % 3]; if (k % 2) m.cyl(gx, 29, z + 52, 4, 5.4, 11, hx); else m.ell(gx, 27, z + 52, 6.4, 5, 6.4, hx) } person(m, x + 30 + c * 12, 0, z + 28, -Math.PI / 2, ['#fdfaf2', '#d9e6ea', '#f0e2c6'][(r + c) % 3]) }
  solids.push({ x: 0, z: 0, a: 0, x0: 2145, x1: 2485, z0: 1305, z1: 1580, h: 80 })
  // majlis, with coffee
  blackTent(m, 1700, 1610, 220, 100, 78); m.box(1700, 1, 1650, 190, 2, 96, '#b4232c'); m.box(1700, 1.6, 1650, 172, 2, 80, '#c9393f'); m.box(1700, 6, 1590, 190, 12, 22, '#0e7f86'); for (const k of [-70, -25, 25, 70]) m.box(1700 + k, 14, 1582, 30, 14, 8, k % 50 ? '#f2a516' : '#d4202c')
  m.cyl(1700, 4, 1652, 16, 16, 4, '#d9a441'); dallah(m, 1700, 6, 1652); for (const k of [-9, 9]) m.cyl(1700 + k, 8, 1660, 2.4, 1.6, 4, '#ffffff'); person(m, 1660, 2, 1650, 0, '#fdfaf2', true); person(m, 1742, 2, 1648, Math.PI, '#e3edf0', true, '#fdf6e0', '#0e7f86'); person(m, 1704, 2, 1622, -Math.PI / 2, '#f3e7cf', true); solids.push({ x: 1700, z: 1610, a: 0, x0: -112, x1: 112, z0: -60, z1: 55, h: 84 })
  // falcon perch and falconer
  m.cyl(900, 18, 1650, 4, 6, 36, '#8a5a2e'); m.cyl(900, 38, 1650, 11, 7, 6, '#d9a066'); m.disc(900, .8, 1650, 40, 40, '#d9b27c'); person(m, 858, 0, 1628, -.4)
  // camel farm: fence open to the south, shade and water
  for (const [x, z, w, d] of [[650, 590, 340, 4], [480, 720, 4, 260], [820, 720, 4, 260]]) { for (const y of [16, 30]) m.box(x, y, z, w, 4, d, '#a87443'); const L = Math.max(w, d), k = Math.round(L / 34); for (let i = 0; i <= k; i++) m.box(x + (w > d ? -w / 2 + i * w / k : 0), 18, z + (d > w ? -d / 2 + i * d / k : 0), 6, 36, 6, '#8a5a2e') }
  m.box(770, 8, 631, 62, 16, 24, '#9a9a9a'); fw.quad; m.box(770, 16.4, 631, 54, 1, 16, '#46c3dc'); awning(m, 500, 604, 120, 60, 74, '#e9d2ab', '#d9b98a', 4); for (const k of [0, 1, 2]) m.box(520 + k * 26, 9, 620, 22, 18, 16, '#d9b24a'); person(m, 700, 0, 640, .6, '#dfe9ec')
  // racetrack gate
  for (let i = 0; i < 40; i++) { const P = (k, r, q) => { const a = k / 40 * TAU; return [2700 + Math.cos(a) * r, .8, 2090 + Math.sin(a) * q] }; m.quad(P(i, 190, 100), P(i + 1, 190, 100), P(i + 1, 150, 60), P(i, 150, 60), '#f7dba6', true); const A = P(i, 194, 104), B = P(i + 1, 194, 104); m.bar([A[0], 14, A[2]], [B[0], 14, B[2]], 1.4, 1.4, '#ffffff', 5); m.box(A[0], 7, A[2], 2.4, 14, 2.4, '#8a5a2e') }
  for (const x of [2620, 2780]) { m.box(x, 66, 1990, 16, 132, 16, '#d4202c'); m.box(x, 5, 1990, 28, 10, 28, '#ffffff') } m.box(2700, 124, 1990, 210, 4, 12, '#ffffff'); flag(m, 2700, 146, 1990, 1.1, 50)
  { const tx = bannerTex(), bm = new X.MeshLambertMaterial({ map: tx }); for (const k of [0, 1]) { const b = new X.Mesh(new X.PlaneGeometry(196, 30), bm); b.position.set(2700, 138, 1990 + (k ? -1 : 1) * 3); b.rotation.y = k * Math.PI; g.add(b) } m.box(2700, 138, 1990, 200, 32, 4, '#d4202c'); g.userData.banner = tx }
  // rose terraces on the mountainside
  for (let i = 0; i < 5; i++) { const z = 296 - i * 40, x0 = 600 + i * 12, w = 460 - i * 24, y = 8 + i * 26; m.box(x0 + w / 2, y / 2 + 1, z - 10, w, y + 2, 44, '#a88866'); m.box(x0 + w / 2, y + 3, z - 10, w - 6, 3, 38, i % 2 ? '#6a9c43' : '#7cae4f'); for (let k = 0; k < 14; k++) { const x = x0 + 18 + k * (w - 36) / 13, q = z - 10 + Math.sin(k * 3 + i) * 9; m.ell(x, y + 9, q, 9, 8, 8, '#4f8f3a'); for (const [a, b, e] of [[-4, 4, 4], [4, 6, -2], [0, 8, 3]]) m.ell(x + a, y + 9 + b, q + e, 2.8, 2.6, 2.8, k % 3 ? '#ff6fa3' : '#ff9cc0') } }
  person(m, 1000, 0, 345, 2.4, '#f0e2c6')
  // frankincense trees
  for (const [x, z, k] of G.FRANK) m.at(x, h(x, z), z, x, () => { for (let i = 0; i < 5; i++) { const a = i * 1.3, q = [Math.cos(a) * 14, 34, Math.sin(a) * 14], e = [Math.cos(a) * 36, 58 + (i % 3) * 9, Math.sin(a) * 36]; m.bar([Math.cos(a) * 3, 0, Math.sin(a) * 3], q, 5, 3.6, '#b5a89a', 7); m.bar(q, e, 3.6, 1.6, '#a99b8d', 6); for (let j = 0; j < 4; j++) m.ell(e[0] + Math.cos(j * 1.7) * 9, e[1] + 4 + (j % 2) * 5, e[2] + Math.sin(j * 1.7) * 9, 11, 6, 11, j % 2 ? '#5f9a3c' : '#74ad4c') } m.ell(4, 20, 4, 2, 3, 2, '#fff2cf'); m.ell(-6, 27, 4, 1.8, 2.6, 1.8, '#fff2cf') }, k * 1.35)
  // pottery workshop
  m.box(1850, 2, 1205, 180, 4, 110, '#c98f4a'); awning(m, 1764, 1156, 110, 80, 72, '#e9d2ab', '#d9b98a', 4); m.ell(1905, 6, 1165, 32, 40, 32, '#8a5a2e'); m.cyl(1905, 46, 1165, 7, 11, 16, '#6f4522'); m.box(1905, 12, 1196, 18, 22, 8, '#3a1f12'); person(m, 1782, 4, 1200, 0, '#e8dcc4', true)
  const pot = (x, y, z, r) => { m.ell(x, y + r, z, r, r * 1.05, r, '#b5653a'); m.cyl(x, y + r * 2.1, z, r * .55, r * .42, r * .5, '#c97a4c'); m.cyl(x, y + r * 2.36, z, r * .5, r * .5, .6, '#5a2a14') }; for (const [x, z, r] of [[1850, 1235, 12], [1878, 1240, 9], [1832, 1172, 11], [1928, 1232, 14], [1900, 1226, 10], [1814, 1240, 9]]) pot(x, 4, z, r); solids.push({ x: 1905, z: 1165, r: 34, h: 50 })
  // silversmith
  awning(m, 3080, 1440, 140, 70, 74, '#0e7f86', '#ffffff', 7); m.box(3150, 13, 1505, 124, 26, 24, '#5a3420'); m.box(3150, 34, 1444, 138, 68, 3, '#e9e2d4'); for (const x of [3110, 3150, 3190]) khanjar(m, x, 40, 1506, 1.2); for (const x of [3130, 3170]) m.cyl(x, 29, 1506, 5, 6, 5, '#cfd5da'); person(m, 3150, 0, 1470, -Math.PI / 2, '#fdfaf2'); solids.push({ x: 3150, z: 1480, a: 0, x0: -72, x1: 72, z0: -42, z1: 40, h: 88 })
  // Bedouin camp
  blackTent(m, 1420, 2560, 150, 90, 66); blackTent(m, 1620, 2640, 120, 74, 58); m.box(1495, 1, 2670, 110, 2, 60, '#b4232c'); m.box(1495, 1.6, 2670, 94, 2, 44, '#d98a2b'); m.box(1495, 2.2, 2670, 80, 2, 32, '#b4232c')
  for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; rk.geo(SPHLOW, '#7d6f62', 1560 + Math.cos(a) * 18, 3, 2560 + Math.sin(a) * 18, 6, 5, 6, 0, k, 0) } for (const a of [0, 1.05, 2.1]) m.bar([1560 - Math.cos(a) * 12, 3, 2560 - Math.sin(a) * 12], [1560 + Math.cos(a) * 12, 6, 2560 + Math.sin(a) * 12], 2.4, 2.4, '#5a3420', 6); person(m, 1524, 0, 2540, .4, '#e3d3b4', true); person(m, 1592, 0, 2578, 3.6, '#fdfaf2', true); person(m, 1560, 0, 2604, 1.57, '#d9e6ea', true); dallah(m, 1582, 0, 2546)
  // harbour and turtle nests
  m.box(3730, 2, 895, 420, 4, 30, '#9a6a3a'); for (let x = 3524; x < 3940; x += 14) m.box(x, 4.2, 895, 11, 1, 30, x % 28 ? '#a87443' : '#9a6a3a'); for (let x = 3640; x < 3940; x += 60) for (const z of [880, 910]) m.cyl(x, 4, z, 3.4, 3.4, 34, '#6b4a2c'); person(m, 3560, 3, 860, .5, '#d9e6ea'); for (const [x, z] of [[3500, 940], [3520, 950], [3508, 958]]) m.box(x, 8, z, 16, 16, 14, '#b98449')
  for (const [x, z] of [[3450, 2330], [3420, 2470], [3500, 2560]]) { m.disc(x, h(x, z) + .8, z, 24, 24, '#e2c485'); for (let k = 0; k < 4; k++) m.ell(x - 6 + (k % 2) * 12, h(x, z) + 3, z - 5 + (k >> 1) * 10, 4, 4.4, 4, '#fffbe8') }
  const big = turtleGeo(2); for (const [x, z, a] of [[3600, 2280, -.2], [3560, 2520, .3]]) { const q = new X.Mesh(big, M.solid); q.position.set(x, h(x, z), z); q.rotation.y = -a; q.castShadow = true; g.add(q) }
  const sg = turtleGeo(.8), baby = G.BABY.map(() => { const q = new X.Mesh(sg, M.solid); q.castShadow = true; g.add(q); return q })
  const dg = dhow(), ships = [[3830, 805, .1], [3890, 1005, -.08], [4030, 900, .05]].map(([x, z, a]) => { const q = new X.Mesh(dg, M.leaf); q.position.set(x, -6, z); q.rotation.y = -a; q.castShadow = true; g.add(q); return q })
  // moving parts: falcon, camp fire, potter's wheel
  const fb = new Mold(); fb.ell(0, 12, 0, 6, 11, 6, '#6a4426', -.25); fb.ell(3, 11, 0, 4.6, 9, 4.6, '#f3e3c3', -.25); fb.ell(3, 25, 0, 5, 5, 5, '#6a4426'); fb.bar([7, 25, 0], [11, 23, 0], 1.8, .4, '#f2b632', 6); for (const z of [-3, 3]) fb.ell(6, 26.5, z, 1.2, 1.4, 1.2, '#24150c'); fb.bar([-3, 4, 0], [-12, -6, 0], 4, 2.6, '#5a3820', 6)
  const falcon = new X.Group(), wg = new Mold(); wg.quad([5, 18, 0], [-7, 17, 0], [-12, 15, 26], [2, 19, 22], '#7b5230'); wg.quad([2, 19, 22], [-12, 15, 26], [-16, 10, 46], [-6, 14, 42], '#5a3820'); const w1 = new X.Mesh(wg.geometry(), M.leaf), w2 = new X.Mesh(w1.geometry, M.leaf); w2.scale.z = -1; falcon.add(new X.Mesh(fb.geometry(), M.solid), w1, w2); falcon.children[0].castShadow = true; falcon.position.set(900, 41, 1650); falcon.rotation.y = .6; g.add(falcon)
  const fl = new Mold(); fl.cyl(0, 15, 0, .5, 9, 30, '#ff8a1f', 0, 0, 7); fl.cyl(2, 11, 1, .4, 6, 22, '#ffd25a', 0, 0, 7); const fire = new X.Mesh(fl.geometry(), M.glow); fire.position.set(1560, 4, 2560); g.add(fire)
  const pw = new Mold(); pw.cyl(0, 12, 0, 15, 15, 4, '#7a6a5a', 0, 0, 16); pw.cyl(0, 5, 0, 3, 3, 12, '#5a4a3a'); pw.ell(2, 21, 0, 7, 8, 7, '#c06a3c'); const wheel = new X.Mesh(pw.geometry(), M.solid); wheel.position.set(1808, 4, 1200); wheel.castShadow = true; g.add(wheel)
  g.add(palms(G.EPALMS, h), s.mesh(M.sand, false), m.mesh(M.leaf), rk.mesh(M.rock), horizon(1700, 1500, 5200, ['#e6ba7a', '#c79c80'], true))
  g.userData.solids = solids; g.userData.hAt = h
  g.userData.tick = now => {
    M.sea.map.offset.set(now * .012, now * .03); ships.forEach((q, i) => { q.position.y = -6 + Math.sin(now * 1.4 + i * 2) * 2.2; q.rotation.x = Math.sin(now * 1.1 + i) * .03 })
    G.BABY.forEach((b, i) => { const f = (now * .08 + b.o) % 1, x = 3480 + f * 300, z = b.y + Math.sin(now * 4 + b.o * 9) * 3; baby[i].position.set(x, Math.max(h(x, z), -9), z); baby[i].rotation.y = Math.sin(now * 9 + i) * .16 })
    w1.rotation.x = -.25 + Math.sin(now * 3.4) * .35; w2.rotation.x = -w1.rotation.x; fire.scale.set(1, 1 + Math.sin(now * 13) * .16 + Math.sin(now * 7.3) * .1, 1); fire.rotation.y = now * 2; wheel.rotation.y = now * 3
  }
  return g
}

/* ---------- camels ---------- */
const partGeo = {}
const COATS = [['#cf9f63', '#b9854c'], ['#d9b27c', '#c2965c'], ['#b98449', '#a06f38'], ['#e3c393', '#c9a26c']]
function camelParts(color, rider, coat) {
  const key = color + '|' + rider + '|' + coat; if (partGeo[key]) return partGeo[key]
  const [c1, c2] = COATS[coat], b = new Mold()
  b.ell(0, 44, 0, 25, 12.5, 10.5, c1); b.ell(13, 43, 0, 12, 13.5, 10, c1); b.ell(-14, 45, 0, 12, 12, 10, c1); b.ell(-3, 56, 0, 13, 11, 8, c1); b.ell(-2, 65, 0, 5.5, 5, 4.4, c2); b.ell(2, 38, 0, 18, 8, 8.6, '#dcb988')
  if (color) {
    b.box(-8, 50, 0, 24, 16, 22.4, color); b.box(-8, 59, 0, 21, 5, 17.6, color); for (const x of [-13, -3]) b.box(x, 50, 0, 2.6, 16.2, 22.9, '#ffffff'); for (const z of [-11.5, 11.5]) for (let x = -19; x <= 3; x += 4.4) b.ell(x, 41, z, 1.7, 2.6, 1.5, '#ffd25a')
    b.box(14, 43, 0, 3, 24, 21.6, '#ffffff'); b.box(14, 43, 0, 1.6, 24.4, 22, color)
  }
  if (rider === 'human') {
    b.at(-9, 60, 0, 0, () => {
      const w = '#fdfaf2'; b.cyl(0, 11, 0, 5, 7.6, 22, w); b.ell(0, 2, 0, 9, 5, 9, w); for (const z of [-1, 1]) { b.bar([1, 3, z * 6], [13, -5, z * 10.5], 4.4, 3.4, w); b.bar([13, -5, z * 10.5], [10, -20, z * 12], 3, 2.2, '#a9713f'); b.ell(13, -21, z * 12, 4.4, 2, 2.4, '#5a3420'); b.bar([0, 20, z * 5.4], [8, 12, z * 8], 2.6, 2.2, w); b.bar([8, 12, z * 8], [17, 14, z * 2.4], 2, 1.6, '#a9713f') }
      b.ell(1, 28, 0, 5, 5.8, 4.8, '#a9713f'); b.cyl(.4, 33, 0, 4.6, 5.1, 5, '#ffffff'); b.cyl(.4, 31.4, 0, 5.3, 5.3, 1.5, color); for (const z of [-1.7, 1.7]) b.ell(5.4, 28.6, z, .7, .9, .7, '#24150c')
      b.box(5.4, 6, 0, 1.6, 3.2, 12, '#8a5a2e'); b.box(-.2, 6, 0, 12.6, 2.4, 12.6, '#8a5a2e')
    })
  } else if (rider === 'robot') {
    b.at(-9, 60, 0, 0, () => { b.box(0, 4, 0, 13, 8, 12, '#596570'); b.box(0, 14, 0, 10, 13, 12, color); b.box(5.2, 15, 0, 1, 6, 7, '#ffd25a'); b.box(0, 25, 0, 8, 8, 8, '#596570'); b.box(4.2, 26, 0, .8, 3.4, 6, '#7ff0ff'); b.cyl(-1, 34, 2, .5, .6, 11, '#3a444c'); b.ell(-1, 40, 2, 1.8, 1.8, 1.8, '#ffd25a'); b.bar([2, 17, 6], [13, 11, 5], 1.8, 1.4, '#3a444c', 6); b.bar([2, 17, -6], [13, 11, -5], 1.8, 1.4, '#3a444c', 6) })
  }
  const N = new Mold(), P = [[16, 45], [24, 40], [33, 42], [40, 51], [44, 62], [46, 68]], R = [8.4, 6.8, 5.6, 4.8, 4.3, 4.2]   // origin at the neck base (16,45)
  for (let i = 0; i < 5; i++) { N.bar([P[i][0] - 16, P[i][1] - 45, 0], [P[i + 1][0] - 16, P[i + 1][1] - 45, 0], R[i], R[i + 1], c1, 10); N.ell(P[i + 1][0] - 16, P[i + 1][1] - 45, 0, R[i + 1], R[i + 1], R[i + 1], c1) }
  N.ell(35, 25.5, 0, 8.6, 5, 4.4, c1, -.18); N.ell(42.5, 23, 0, 5.4, 3.8, 3.7, c2, -.18); N.ell(45.6, 22, 0, 2.6, 2.4, 2.8, '#8f5f33'); for (const z of [-1, 1]) { N.ell(36, 28.2, z * 4, 1.3, 1.5, .9, '#24150c'); N.ell(36.4, 29.6, z * 4, 2, .7, 1.1, '#8f5f33'); N.ell(29.5, 31, z * 3.4, 1.6, 3, 1, c2, .4); N.ell(46.8, 23.4, z * 1.2, .5, .7, .5, '#4a2b16') }
  if (color) { N.cyl(39, 24.4, 0, 4.9, 4.9, 1.6, color, 0, 1.4, 12); N.cyl(29.5, 25.5, 0, 5.2, 5.2, 1.6, color, 0, 1.4, 12); for (const z of [-1, 1]) N.bar([38, 23, z * 4.6], [7, 24, z * 3], .5, .5, '#5a3420', 5); for (let k = 0; k < 5; k++) N.ell(6 + k * 4, -8 - Math.sin(k * .8) * 2.4, 0, 1.6, 2.4, 1.6, k % 2 ? '#ffd25a' : color) }
  const U = new Mold(); U.bar([0, 2, 0], [0, -17, 0], 5.4, 2.9, c1); U.ell(0, -17, 0, 3.4, 3.2, 3, c2)
  const L = new Mold(); L.bar([0, 0, 0], [0, -17, 0], 2.7, 1.9, c2); L.ell(1.6, -18.4, 0, 4.6, 2, 3.7, '#8f5f33')
  const Q = new Mold(); Q.bar([0, 0, 0], [-6, -13, 0], 1.9, 1, c1, 6); Q.ell(-7, -16, 0, 1.8, 4, 1.8, '#6b4423')
  return partGeo[key] = [b, N, U, L, Q].map(m => m.geometry())
}
function makeCamel(c) {
  const coat = c.isP ? 0 : (c.nameI ?? (Math.abs(Math.round(c.x)) || 0)) % COATS.length, [b, N, U, L, Q] = camelParts(c.color, c.rider || '', coat)
  const mesh = g => { const k = new X.Mesh(g, M.solid); k.castShadow = true; return k }, root = new X.Group(), body = new X.Group(); root.rotation.order = 'YZX'; root.add(body); body.add(mesh(b))
  const neck = mesh(N); neck.position.set(16, 45, 0); const tail = mesh(Q); tail.position.set(-25, 47, 0); body.add(neck, tail)
  const legs = [[14, 7, 0], [14, -7, Math.PI], [-15, 7, .5], [-15, -7, Math.PI + .5]].map(([x, z, p]) => { const up = mesh(U), lo = mesh(L); up.position.set(x, 37, z); lo.position.y = -17; up.add(lo); root.add(up); return { up, lo, p } })
  return { root, body, neck, tail, legs, color: c.color, rider: c.rider, a: c.a, lean: 0, y: null, pitch: 0 }
}

/* ---------- renderer, light and sky ---------- */
let R = null, scene, cam, sun, hemi, sky, dustP, world = null, worldKey = '', explore = null, lost = false
const actors = new Map(), DUST = 360
function start() {
  if (R) return !lost
  try {
    const gl = cv3.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) return false
    R = new X.WebGLRenderer({ canvas: cv3, context: gl, antialias: true }); R.shadowMap.enabled = true; R.shadowMap.type = X.PCFShadowMap
    cv3.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true }); cv3.addEventListener('webglcontextrestored', () => { lost = false })
    materials(); scene = new X.Scene(); cam = new X.PerspectiveCamera(60, 1, 5, 16000)
    hemi = new X.HemisphereLight('#cfe8ff', '#d9a566', 1.7); sun = new X.DirectionalLight('#fff3dc', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
    const s = sun.shadow.camera; s.left = s.bottom = -620; s.right = s.top = 620; s.near = 100; s.far = 2600; sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; scene.add(hemi, sun, sun.target)
    sky = new X.Mesh(new X.SphereGeometry(1, 32, 20), new X.ShaderMaterial({ side: X.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { top: { value: new X.Color() }, low: { value: new X.Color() }, sd: { value: new X.Vector3() }, sc: { value: new X.Color() } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 top,low,sc,sd;void main(){vec3 n=normalize(d);float h=pow(clamp(n.y,0.,1.),.5);float s=max(dot(n,normalize(sd)),0.);vec3 c=mix(low,top,h)+sc*(pow(s,18.)*.28+smoothstep(.9972,.9985,s)*.9);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }))
    sky.scale.setScalar(9000); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky); scene.fog = new X.Fog('#f3dcb0', 1800, 8200)
    const dg = new X.BufferGeometry(); dg.setAttribute('position', new X.BufferAttribute(new Float32Array(DUST * 3), 3).setUsage(X.DynamicDrawUsage)); dg.setAttribute('sa', new X.BufferAttribute(new Float32Array(DUST * 2), 2).setUsage(X.DynamicDrawUsage))
    dustP = new X.Points(dg, new X.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 }, col: { value: new X.Color('#d9ab6c') } }, vertexShader: 'attribute vec2 sa;varying float a;uniform float k;void main(){a=sa.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,sa.x*k/max(1.,-p.z));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float a;uniform vec3 col;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col,a*smoothstep(1.,.15,d));\n#include <colorspace_fragment>\n}' })); dustP.frustumCulled = false; scene.add(dustP)
    document.fonts?.load?.("800 70px 'Baloo Bhaijaan 2'", 'نجم Najm').then(() => { for (const w of [world, explore]) redrawBanner(w) }).catch(() => {})
    return true
  } catch (e) { console.warn('3D view could not start: ' + e.message); R = null; return false }
}
function redrawBanner(w) { const t = w && w.userData.banner; if (t && t.image._again) { t.image._again(); t.needsUpdate = true } }
function light(sunset) {
  const u = sky.material.uniforms
  if (sunset) { u.top.value.set('#5b4a86'); u.low.value.set('#ff9e5e'); u.sc.value.set('#ffb066'); u.sd.value.set(-.8, .16, -.5); sun.color.set('#ffb277'); sun.intensity = 2.5; hemi.color.set('#d9a0b0'); hemi.groundColor.set('#b9744e'); hemi.intensity = 1.35; scene.fog.color.set('#f0a070') }
  else { u.top.value.set('#1f86dc'); u.low.value.set('#dcebea'); u.sc.value.set('#fff2c8'); u.sd.value.set(-.5, .8, -.45); sun.color.set('#fff3dc'); sun.intensity = 2.6; hemi.color.set('#cfe8ff'); hemi.groundColor.set('#d9a566'); hemi.intensity = 1.7; scene.fog.color.set('#ecdfc0') }
  sunDir.copy(u.sd.value).normalize(); if (sunset) sunDir.y = .42; sunDir.normalize()
}
const sunDir = new X.Vector3(0, 1, 0); let lightKey = null
const keep = new Set()
function dropWorld(w) { scene.remove(w); w.traverse(o => { if (o.geometry && o.geometry !== palmGeo) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material && o.material.map && o.material.map === w.userData.banner) { o.material.map.dispose(); o.material.dispose() } }) }
function useWorld() {
  const ex = G.mode === 'explore', key = ex ? 'explore' : G.T.id
  if (key !== worldKey) {
    if (world) { if (world === explore) scene.remove(world); else dropWorld(world) }
    if (ex) world = explore = explore || buildExplore(); else world = buildRace(G.T)
    scene.add(world); worldKey = key; view.fresh = true; redrawBanner(world)
  }
  const lk = G.mode === 'race' && G.sunNow(); if (lk !== lightKey) { light(lk); lightKey = lk }
}

/* ---------- picture quality follows the speed of the device (the same rule everywhere) ---------- */
const Q = { lvl: 0, t: 0, n: 0, last: 0, steps: [2, 1.4, 1, .75] }
function quality(now) {
  const d = now - Q.last; Q.last = now; if (d > 0 && d < 400) { Q.t += d; Q.n++ }
  if (Q.n >= 50) { if (Q.t / Q.n > 31 && Q.lvl < 3) { Q.lvl++; view.w = 0 } Q.t = Q.n = 0 }
  const s = Q.lvl < 3; if (sun.castShadow !== s) sun.castShadow = s
}

/* ---------- camera: behind the camel, with looking around ---------- */
const view = { yaw: 0, ox: 0, oy: 0, idle: 9, d: 1, fresh: true, w: 0, h: 0, fov: 60, spin: 0 }
const playing = () => (G.mode === 'race' || G.mode === 'explore') && !G.cur
const active = () => !cv3.hidden
function look(dx, dy) { view.ox = view.ox + dx; view.oy = clamp(view.oy + dy, -.34, .75); view.idle = 0 }
let drag = null, told = false
cv.addEventListener('pointerdown', e => {
  if (!active() || !playing()) return
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
  if (e.pointerType === 'mouse' && document.pointerLockElement !== cv && cv.requestPointerLock) { try { const r = cv.requestPointerLock(); if (r && r.catch) r.catch(() => {}) } catch (err) {} }   // refused: dragging still works
})
addEventListener('pointermove', e => {
  if (!active() || !playing()) return
  const ok = (x, y) => Math.abs(x) < 240 && Math.abs(y) < 240        // browsers can report a sudden jump when the mouse is captured
  if (document.pointerLockElement === cv) { if (ok(e.movementX, e.movementY)) look(e.movementX * .0028, e.movementY * .0022); return }
  if (drag && drag.id === e.pointerId) { const x = e.clientX - drag.x, y = e.clientY - drag.y; if (ok(x, y)) look(x * .0062, y * .0045); drag.x = e.clientX; drag.y = e.clientY }
})
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (drag && drag.id === e.pointerId) drag = null })
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement === cv && !told) { told = true; G.toast(G.t('look3d')) } })
function unlock() { if (document.pointerLockElement === cv) document.exitPointerLock() }
function inside(s, x, z, y) { if (y > s.h) return false; const dx = x - s.x, dz = z - s.z; if (s.r) return dx * dx + dz * dz < s.r * s.r; const c = Math.cos(s.a), n = Math.sin(s.a), u = dx * c + dz * n, v = -dx * n + dz * c; return u > s.x0 - 8 && u < s.x1 + 8 && v > s.z0 - 8 && v < s.z1 + 8 }
function moveCamera(dt, now) {
  const p = G.player, hAt = world.userData.hAt, portrait = cam.aspect < 1; let tx, tz, ty, h, pitch, D
  if (G.mode === 'attract' || !p) {                       // menu: circle around the leader
    const l = G.camels.reduce((a, b) => b.prog > a.prog ? b : a); tx = l.x; tz = l.y; ty = 40; view.spin += G.calm ? 0 : dt * .16; h = view.spin + .6; pitch = .34; D = 330; view.yaw = l.a
  } else {
    const spd = Math.min(1, p.v / 420); if (view.fresh) { view.yaw = p.a; view.ox = view.oy = 0; view.fresh = false; view.d = 1 }
    view.yaw += angDiff(p.a, view.yaw) * (1 - Math.exp(-dt * (p.v > 20 ? 4.2 : 2.4)))
    if (G.gp.rx || G.gp.ry) look(G.gp.rx * dt * 2.6, G.gp.ry * dt * 1.6)
    view.idle += dt; if (view.idle > 1.4 && p.v > 40 && !drag) { const k = Math.exp(-dt * 2.6); view.ox = angDiff(view.ox, 0) * k; view.oy *= k }
    let extra = 0; if (!G.calm && G.mode === 'race') { if (G.race.state === 'cd') extra = Math.max(0, (G.race.cd - 1.5) / 2.1) ** 2 * 2.7; else if (p.fin != null) extra = Math.min(2.6, G.race.fin * .9) }
    h = view.yaw + view.ox + extra; pitch = .4 + view.oy; D = (portrait ? 190 : 160) + (G.calm ? 0 : spd * 26); tx = p.x; tz = p.y; ty = actors.get(p)?.y ?? hAt(p.x, p.y)
    const f = 60 + (G.calm ? 0 : spd * 7 + (p.boostT > 0 ? 6 : 0)); view.fov += (f - view.fov) * Math.min(1, dt * 4)
  }
  const ca = Math.cos(h), sa = Math.sin(h), cp = Math.cos(pitch), sp = Math.sin(pitch), at = t => [tx - ca * cp * D * t, ty + 56 + sp * D * t, tz - sa * cp * D * t]
  let far = 1; for (let t = .15; t <= 1.001; t += .05) { const [x, y, z] = at(t); if (world.userData.solids.some(s => inside(s, x, z, y))) { far = Math.max(.2, t - .1); break } }
  view.d = far < view.d ? far : view.d + (far - view.d) * Math.min(1, dt * 3)
  const [x, y, z] = at(view.d); cam.position.set(x, Math.max(y, hAt(x, z) + 16), z); cam.lookAt(tx + ca * 46, ty + 58, tz + sa * 46)
  const fov = G.mode === 'attract' ? 52 : view.fov, vf = portrait ? clamp(2 * Math.atan(Math.tan(fov / 2 * Math.PI / 180) * .62 / cam.aspect) * 180 / Math.PI, fov, 84) : fov; if (Math.abs(cam.fov - vf) > .05) { cam.fov = vf; cam.updateProjectionMatrix() }
  api.yaw = view.yaw + view.ox
  sun.target.position.set(tx + ca * 230, ty, tz + sa * 230); sun.position.copy(sun.target.position).addScaledVector(sunDir, 1200); sky.position.copy(cam.position)
}

/* ---------- each frame ---------- */
function drawCamels(dt, now) {
  const hAt = world.userData.hAt, list = [...G.camels, ...G.net.others]; if (G.mode === 'explore') list.push(...G.farm); const seen = new Set(list)
  for (const [c, a] of actors) if (!seen.has(c) || a.color !== c.color || a.rider !== c.rider) { scene.remove(a.root); actors.delete(c) }
  for (const c of list) {
    let a = actors.get(c); if (!a) { a = makeCamel(c); actors.set(c, a); scene.add(a.root) }
    const y = hAt(c.x, c.y), ca = Math.cos(c.a), sa = Math.sin(c.a), pit = Math.atan2(hAt(c.x + ca * 18, c.y + sa * 18) - hAt(c.x - ca * 18, c.y - sa * 18), 36), k = Math.min(1, dt * 12)
    a.y = a.y == null || Math.abs(a.y - y) > 60 ? y : a.y + (y - a.y) * k; a.pitch += (pit - a.pitch) * k; const turn = dt > 0 ? clamp(angDiff(c.a, a.a) / dt, -3, 3) : 0; a.a = c.a; a.lean += (turn * Math.min(1, c.v / 300) * .09 - a.lean) * Math.min(1, dt * 6)
    const amp = c.rider ? c.amp : 0, ph = c.ph, s2 = Math.sin(ph * 2)
    a.root.position.set(c.x, a.y + (amp ? (s2 + 1) * 1.6 * amp : 0), c.y); a.root.rotation.set(a.lean, -c.a, a.pitch)
    a.body.rotation.z = Math.sin(ph * 2 + .8) * .035 * amp; a.neck.rotation.z = (amp ? -Math.sin(ph * 2 + .4) * .09 * amp - .1 * amp : Math.sin(now * .9 + c.x) * .05); a.neck.rotation.y = amp ? 0 : Math.sin(now * .5 + c.y) * .22; a.tail.rotation.z = -.5 * amp + Math.sin(now * 3 + c.x) * .12; a.tail.rotation.x = Math.sin(now * 2.2 + c.y) * .3
    for (const l of a.legs) { const q = ph + l.p; l.up.rotation.z = Math.sin(q) * .62 * amp; l.lo.rotation.z = -Math.max(0, Math.cos(q)) * 1.05 * amp - .04 }
  }
}
function drawDust() {
  const P = G.parts, g = dustP.geometry, pos = g.attributes.position, sa = g.attributes.sa, n = Math.min(DUST, P.length), hAt = world.userData.hAt
  for (let i = 0; i < n; i++) { const p = P[i], t = p.l / p.m; pos.setXYZ(i, p.x, hAt(p.x, p.y) + 5 + t * 16, p.y); sa.setXY(i, p.r * 2.6, (1 - t) * .42) }
  g.setDrawRange(0, n); pos.needsUpdate = sa.needsUpdate = true; dustP.material.uniforms.k.value = R.domElement.height / 2 / Math.tan(cam.fov * Math.PI / 360)
}
const pv = new X.Vector3()
function project(x, h, z) { pv.set(x, h, z).applyMatrix4(cam.matrixWorldInverse); const d = -pv.z; if (d < 20) return null; pv.applyMatrix4(cam.projectionMatrix); const [VW, VH] = G.size, sx = (pv.x + 1) / 2 * VW, sy = (1 - pv.y) / 2 * VH; return sx < -60 || sx > VW + 60 || sy < -30 || sy > VH + 30 ? null : [sx, sy, d] }
function labels() {
  const g = G.g, hAt = world.userData.hAt, used = [], free = (x, y) => { const edge = document.documentElement.dir === 'rtl' ? x : G.size[0] - x; if (y < 150 && edge < 290 || y < 215 && edge < 170   // keep clear of the map and the view button
    || used.some(([a, b]) => Math.abs(a - x) < 84 && Math.abs(b - y) < 27)) return false; used.push([x, y]); return true }
  if (G.mode === 'attract') return
  const all = G.mode === 'race' ? G.camels : G.net.others
  const L = all.filter(c => !c.isP).map(c => [c, project(c.x, (actors.get(c)?.y ?? 0) + 116, c.y)]).filter(q => q[1]).sort((a, b) => a[1][2] - b[1][2])
  for (const [c, [x, y, d]] of L) { if (d < (G.mode === 'race' ? 900 : 2600) && free(x, y)) { const [tx, bg] = G.mode === 'race' ? G.tag(c) : [c.name, c.color]; G.pill(x, y, tx, bg, '#fff', 13) }; if (c.bub && d < 1200) G.pill(x, y - 28, c.bub.txt, '#fff', '#d4202c', 17) }
  const p = G.player; if (p && p.bub) { const q = project(p.x, (actors.get(p)?.y ?? 0) + 122, p.y); if (q) G.pill(q[0], q[1], p.bub.txt, '#fff', '#d4202c', 19) }
  if (G.mode === 'explore') { const PL = G.PLACES.map(o => [o, project(o.x, hAt(o.x, o.y) + 150, o.y)]).filter(q => q[1] && q[1][2] < 1900).sort((a, b) => a[1][2] - b[1][2]); for (const [o, [x, y, d]] of PL) { if (!free(x, y)) continue; const got = G.S.cards.includes(o.id); g.globalAlpha = clamp((1900 - d) / 500, .15, 1); G.pill(x, y, (got ? '\u2605 ' : '') + G.PT[G.L_()][o.id][0], got ? 'rgba(14,127,134,.92)' : 'rgba(58,20,16,.85)', '#fff', 15); g.globalAlpha = 1 } }
}
function draw(dt) {
  if (!R || lost) return false
  const ms = performance.now(), now = ms / 1000, [VW, VH, dpr] = G.size; quality(ms)
  if (view.w !== VW || view.h !== VH) { view.w = VW; view.h = VH; R.setPixelRatio(Math.min(dpr, Q.steps[Q.lvl])); R.setSize(VW, VH, false); cam.aspect = VW / Math.max(1, VH); cam.updateProjectionMatrix() }
  if (G.cur) unlock()
  useWorld(); if (G.player !== view.who) { view.who = G.player; view.fresh = true }
  const still = G.cur === 'pause' || G.cur === 'card', step = still ? 0 : dt
  drawCamels(step, now); moveCamera(step, now); drawDust()
  const u = world.userData; if (u.tick) u.tick(G.calm ? 0 : now)
  if (u.cars) { G.cars.forEach((c, i) => { const p = G.ptAt(c.s, W / 2 + 50 + (c.k % 2) * 30); u.cars[i].position.set(p.x, .8, p.y); u.cars[i].rotation.y = -p.a }); G.DATES.forEach((d, i) => { const k = u.dates[i]; if (!k) return; k.visible = d.on; k.position.set(d.x, 12 + Math.sin(now * 3 + d.x) * 2.5, d.y); k.rotation.y = now * 1.6 }); u.crowd.position.y = G.calm ? 0 : Math.abs(Math.sin(now * (G.race.won ? 9 : 3))) * (G.race.won ? 5 : 1.2) }
  cam.updateMatrixWorld(); R.render(scene, cam); labels(); return true
}
const api = { start, draw, stop: unlock, yaw: 0, get info() { return { calls: R?.info.render.calls, triangles: R?.info.render.triangles, quality: Q.lvl, camels: actors.size, ox: view.ox, oy: view.oy, camera: cam && cam.position.toArray(), locked: document.pointerLockElement === cv } } }
G.gfx.register(api)
}
}
