/* Najm Al Sahra: the optional 3D view, with the camera behind the camel.
   It only draws. The rules, speeds, points, saves and online rooms are those of game.js, so 2D and 3D are the same game.
   Game x,y become 3D x,z; y is height. About 25 units are 1 metre. Uses vendor/three.min.js (three.js, MIT). */
{
const G = globalThis.NajmGame, X = globalThis.THREE, A = globalThis.NajmActors, F = globalThis.NajmGfx   // A: the camels and riders of camel3d.js, F: surfaces, sky, water and picture effects of gfx3d.js
if (G && X && A && F) {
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
  A.mask(true); const f = F.surface   // the camels are marked in the picture, so that motion blur leaves them sharp
  M = { solid: f('solid'), leaf: f('solid', { side: X.DoubleSide }), rock: f('rock', { flatShading: true }), sand: f('sand'), sea: F.water(SEA), glow: F.squeeze(new X.MeshBasicMaterial({ vertexColors: true })), far: F.squeeze(new X.MeshBasicMaterial({ vertexColors: true, side: X.DoubleSide })) }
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
// an Omani in a dishdasha and kumma cap (1.75 m), placed when the world is ready
let folk = []
function person(m, x, y, z, ry, robe = '#fdfaf2', sit = false, cap = '#ffffff', band = '#d4202c') { folk.push([x, y, z, ry, robe, sit, band]) }
function people(g) { for (const [x, y, z, ry, robe, sit, band] of folk) { const q = new X.Mesh(A.geo(sit ? 'sitter' : 'person'), A.material(robe, band)); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(.86); q.castShadow = q.receiveShadow = true; g.add(q) } folk = [] }
function fort(m, x, z, open = false) {                             // after the great forts of Nizwa and Bahla: sloping mud-brick walls, round towers, one huge tower inside
  const H = G.FORT.h, R = G.FORT.t, MUD = '#cfa274', DARK = '#b98a5b', LIGHT = '#dcb588', WOOD = '#5a3420', GOLDEN = '#d9a441'
  // a stepped battlement tooth
  const tooth = (x, y, z, w, a = 0) => { m.box(x, y + 9, z, w, 18, w, LIGHT, a); m.box(x, y + 22, z, w * .55, 9, w * .55, LIGHT, a) }
  const ring = (x, y, z, r, n, w) => { for (let k = 0; k < n; k++) { const a = k / n * TAU; tooth(x + Math.cos(a) * r, y, z + Math.sin(a) * r, w, -a) } }
  const slits = (x, y, z, r, n, h, t = 0) => { for (let k = 0; k < n; k++) { const a = k / n * TAU + t; m.box(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 7, h, 9, WOOD, -a) } }
  const round = (x, z, top, foot, h, teeth) => {
    const wide = t => foot + (top - foot) * t
    m.cyl(x, h * .5, z, top, foot, h, DARK, 0, 0, 26); m.cyl(x, h * .62, z, wide(.62) + 2.5, wide(.6) + 2.5, 7, LIGHT, 0, 0, 26)
    m.cyl(x, h + 6, z, top + 8, top + 1, 14, LIGHT, 0, 0, 26); m.cyl(x, h + 14, z, top + 8, top + 8, 3, MUD, 0, 0, 26); ring(x, h + 15, z, top + 2, teeth, 15)
  }
  m.at(x, 0, z, 0, () => {
    m.box(0, .6, 0, 2 * H, 1.2, 2 * H, '#e8c99c')
    // walls, 150 high (five metres), thicker at the foot, with a walkway and battlements
    for (const [px, pz, w, d] of [[0, -H, 2 * H, 34], [-H, 0, 34, 2 * H], [H, 0, 34, 2 * H], [-H / 2 - 40, H, H - 80, 34], [H / 2 + 40, H, H - 80, 34]]) { m.box(px, 75, pz, w, 150, d, MUD); m.box(px, 17, pz, w + (w < d ? 12 : 0), 34, d + (w < d ? 0 : 12), DARK); m.box(px, 128, pz, w + (w < d ? 5 : 0), 6, d + (w < d ? 0 : 5), LIGHT) }
    for (let i = -H + 92; i <= H - 92; i += 32) for (const [px, pz] of [[i, -H], [i, H], [-H, i], [H, i]]) if (pz !== H || Math.abs(px) > 96) tooth(px + (pz ? 0 : Math.sign(px) * 9), 150, pz + (Math.abs(pz) === H && Math.abs(px) < H ? Math.sign(pz) * 9 : 0), 17)
    for (let i = -H + 110; i <= H - 110; i += 65) for (const s of [-1, 1]) { m.box(s * (H + 18), 92, i, 4, 26, 7, WOOD); m.box(i, 92, -H - 18, 7, 26, 4, WOOD); m.box(s * (H + 24), 120, i + 30, 22, 4, 4, WOOD) }
    for (const s of [-1, 1]) m.box(s * 132, 92, H + 18, 7, 26, 4, WOOD)
    // gatehouse. In the explore world the gate stands open and you can ride in; beside the track it is shut
    if (open) {
      const arch = x => 112 + Math.sqrt(Math.max(0, 46 * 46 - x * x))
      for (const s of [-1, 1]) { m.box(s * 68, 100, H, 44, 200, 68, MUD); m.box(s * 71, 20, H, 50, 40, 78, DARK); m.box(s * 49, 74, H - 54, 5, 148, 46, WOOD); for (const y of [20, 52, 84, 116]) { m.box(s * 46, y, H - 54, 3, 5, 46, '#8a5a2e'); for (const q of [-16, -5, 6, 17]) m.ell(s * 45, y + 15, H - 54 + q, 2.2, 2.6, 2.6, GOLDEN) } }
      for (let i = 0; i < 23; i++) { const q = -44 + i * 4, y = arch(q); m.box(q, (y + 200) / 2, H, 4.1, 200 - y, 68, MUD); m.box(q, y + 4, H + 35, 4.1, 8, 4, LIGHT) }
      m.box(0, .9, H, 92, 1.8, 84, '#d9b88c'); for (const k of [-24, 0, 24]) m.box(k, 176, H + 36, 9, 13, 4, WOOD)
    } else {
      m.box(0, 100, H, 180, 200, 68, MUD); m.box(0, 20, H, 192, 40, 78, DARK)
      m.box(0, 58, H + 36, 104, 116, 6, LIGHT); m.cyl(0, 116, H + 36, 52, 52, 6, LIGHT, Math.PI / 2, 0, 24); m.box(0, 54, H + 41, 84, 108, 5, WOOD); m.cyl(0, 108, H + 41, 42, 42, 5, WOOD, Math.PI / 2, 0, 24)
      for (const k of [-28, 0, 28]) m.box(k, 58, H + 45, 3, 112, 3, '#8a5a2e'); for (const k of [16, 40, 64, 88]) for (const q of [-35, -21, -7, 7, 21, 35]) m.ell(q, k, H + 45, 2.6, 2.6, 2.2, GOLDEN); for (const s of [-1, 1]) { m.box(s * 72, 96, H + 35, 8, 34, 4, WOOD); m.box(s * 30, 178, H + 36, 10, 16, 4, WOOD) }; m.box(0, 178, H + 36, 10, 16, 4, WOOD)
    }
    m.box(0, 184, H + 1, 186, 7, 72, LIGHT); for (let i = -78; i <= 78; i += 26) { tooth(i, 200, H + 26, 16); tooth(i, 200, H - 26, 16) }
    // corner towers
    for (const a of [-1, 1]) for (const b of [-1, 1]) { round(a * H, b * H, 58, R, 216, 14); slits(a * H, 168, b * H, 61, 10, 24, .2); slits(a * H, 92, b * H, 68, 8, 20) }
    // the great tower in the yard, with its door
    const kx = G.KEEP.x - G.FX, kz = G.KEEP.y - G.FY
    round(kx, kz, 84, 100, 310, 20); slits(kx, 262, kz, 86, 12, 30, .1); slits(kx, 180, kz, 91, 10, 24, .3); m.cyl(kx, 318, kz, 76, 76, 4, DARK, 0, 0, 24)
    m.box(kx + 20, 36, kz + 95, 42, 74, 12, LIGHT); m.box(kx + 20, 32, kz + 98, 30, 64, 10, WOOD); for (const y of [16, 34, 52]) for (const q of [-9, 0, 9]) m.ell(kx + 20 + q, y, kz + 103.5, 1.9, 1.9, 1.6, GOLDEN); m.box(kx + 20, 3, kz + 112, 50, 6, 18, DARK)
    // open rooms along the east wall: the date store and a majlis
    for (const q of [-218, -81, 60]) m.box(184, 54, q, 84, 108, 9, MUD); m.box(182, 112, -79, 92, 9, 292, LIGHT); for (let i = -214; i <= 56; i += 27) tooth(138, 116, i, 12)
    for (const [a, b] of [[-214, -85], [-77, 56]]) { const c = (a + b) / 2, w = (b - a) / 2 - 6; for (const q of [a + 3, b - 3, c]) m.box(143, 50, q, 11, 100, 9, LIGHT); for (const o of [-1, 1]) for (let i = 0; i < 9; i++) { const t = (i + .5) / 9 * 2 - 1, y = 72 + Math.sqrt(1 - t * t) * 28; m.box(143, (y + 108) / 2, c + o * w / 2 + t * w / 2, 11, 108 - y, w / 9 + .3, LIGHT) } }
    // dates: sacks on ridges, big jars for the syrup
    for (let i = 0; i < 9; i++) m.box(186, 2.2, -206 + i * 14, 76, 3, 7, '#c79a68')
    for (let i = 0; i < 9; i++) { const X = 168 + (i % 3) * 21, Z = -192 + Math.floor(i / 3) * 21; m.ell(X, 13, Z, 11, 12, 11, i % 2 ? '#b98f5c' : '#a67c4b'); m.cyl(X, 25, Z, 4, 6, 5, '#8a6238'); if (i % 3 === 0) m.ell(X, 24, Z, 7, 4, 7, '#6b3012') }
    for (const [X, Z, r] of [[164, -106, 13], [192, -104, 15], [212, -124, 11]]) { m.ell(X, r, Z, r, r * 1.2, r, '#b5653a'); m.cyl(X, r * 2.15, Z, r * .6, r * .45, r * .5, '#c97a4c'); m.cyl(X, r * 2.42, Z, r * .5, r * .5, 1, '#3a1408') }
    // majlis: carpet, cushions along the walls, coffee and dates, lanterns
    m.box(184, 1.6, -10, 74, 2, 124, '#8e1b24'); m.box(184, 2.2, -10, 62, 2, 110, '#c9393f'); for (let i = 0; i < 5; i++) m.box(178, 2.8, -52 + i * 21, 20, 2, 12, i % 2 ? '#f2a516' : '#1c1412', Math.PI / 4)
    for (let i = 0; i < 5; i++) { m.box(212, 9, -62 + i * 26, 20, 13, 24, '#0e7f86'); m.box(220, 24, -62 + i * 26, 8, 20, 23, i % 2 ? '#d4202c' : '#f2a516') }
    m.cyl(166, 6, -12, 14, 14, 3, '#d9a441', 0, 0, 20); dallah(m, 166, 8, -16); m.ell(171, 9, -6, 6, 3, 6, '#6b3012'); for (const q of [-7, -2]) m.cyl(160 + q * .5, 9.5, -6 + q, 2.3, 1.5, 3.6, '#ffffff')
    for (const q of [-44, 24]) { m.cyl(176, 100, q, .5, .5, 14, '#5a3420'); m.cyl(176, 88, q, 4, 5.5, 11, '#ffcf6a'); m.cyl(176, 95.5, q, 1, 6, 5, '#b8862e') }
    // the well, and stairs to the walls
    m.cyl(-128, 11, 138, 23, 25, 22, DARK, 0, 0, 20, true); m.cyl(-128, 21, 138, 25, 25, 5, LIGHT, 0, 0, 20, true); m.cyl(-128, 21, 138, 17, 17, 5, MUD, 0, 0, 20, true); m.disc(-128, 23.6, 138, 24, 24, LIGHT); m.disc(-128, 24, 138, 17, 17, '#1d5f74')
    for (const q of [-1, 1]) m.box(-128 + q * 27, 38, 138, 6, 76, 6, WOOD); m.bar([-158, 74, 138], [-98, 74, 138], 3.2, 3.2, WOOD); m.cyl(-128, 74, 138, 7, 7, 12, '#8a5a2e', 0, Math.PI / 2, 12); m.cyl(-122, 52, 138, .7, .7, 44, '#d9c199'); m.cyl(-122, 32, 138, 6, 5, 11, '#6b4a2c')
    for (let k = 0; k < 8; k++) m.box(92 + k * 15.5, (k + 1) * 9, 211, 15.6, (k + 1) * 18, 30, k % 2 ? LIGHT : MUD)
    // jars and a rug in the yard
    for (const [X, Z, r] of [[-212, 92, 11], [-206, 66, 8], [118, 78, 9]]) { m.ell(X, r, Z, r, r * 1.15, r, '#b5653a'); m.cyl(X, r * 2.1, Z, r * .6, r * .45, r * .5, '#c97a4c') }
    flag(m, kx, 318, kz - 62, 2.4, 150)
  })
}
const fortSolid = (x, z) => {   // where the camera may not go: walls, towers, gatehouse, rooms; the yard itself is free
  const H = G.FORT.h, r = G.FORT.t + 6, b = (x0, x1, z0, z1, h, lo = 0) => ({ x, z, a: 0, x0, x1, z0, z1, h, lo }), L = [b(-H - 17, H + 17, -H - 17, -H + 17, 180), b(-H - 17, -H + 17, -H, H, 180), b(H - 17, H + 17, -H, H, 180), b(-H, -52, H - 17, H + 17, 180), b(52, H, H - 17, H + 17, 180), b(-90, -52, H - 36, H + 36, 228), b(52, 90, H - 36, H + 36, 228), b(-60, 60, H - 36, H + 36, 228, 128), b(140, H, -H, 64, 130), b(-56, -40, H - 84, H - 28, 156), b(40, 56, H - 84, H - 28, 156)]
  for (const p of [-1, 1]) for (const q of [-1, 1]) L.push({ x: x + p * H, z: z + q * H, r, h: 255 }); L.push({ x: x + G.KEEP.x - G.FX, z: z + G.KEEP.y - G.FY, r: 104, h: 350 }); return L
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
  return m.mesh(M.far, false, false)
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
    const tx = bannerTex(), bm = F.squeeze(new X.MeshStandardMaterial({ map: tx, side: X.DoubleSide, roughness: .7 })), hold = new X.Group(); hold.position.set(p.x, 0, p.y); hold.rotation.y = -p.a
    for (const k of [-1, 1]) { const b = new X.Mesh(new X.PlaneGeometry(W + 40, 40), bm); b.position.set(k * 1.5, 140, 0); b.rotation.y = k * Math.PI / 2; b.castShadow = true; hold.add(b) } g.add(hold); g.userData.banner = tx }
  // grandstand with a crowd
  { const p = G.ptAt(S0, W / 2 + 125), st = new Mold()
    for (let k = 0; k < 6; k++) st.box(0, 6 + k * 5.5, 14 + k * 12, 1000, 12 + k * 11, 12.4, k % 2 ? '#e2d9c8' : '#efe8da')
    st.box(0, 48, 88, 1000, 96, 6, '#d8ccb6'); for (let i = 0; i < 20; i++) st.box(-475 + i * 50, 116, 48, 50, 4, 100, i % 2 ? '#d4202c' : '#ffffff', 0, 0, .1); for (let i = 0; i <= 5; i++) st.box(-496 + i * 198.4, 56, 6, 5, 112, 5, '#8a5a2e')
    flag(st, -540, 0, 0, 1.4, 150); flag(st, 516, 0, 0, 1.4, 150)
    const sm = st.mesh(M.solid); sm.position.set(p.x, 0, p.y); sm.rotation.y = -p.a; g.add(sm)
    const N = G.CROWD.length, crowd = new X.InstancedMesh(A.geo('crowd'), A.material('#ffffff', '#d4202c', true), N), mt = new X.Matrix4(), qt = new X.Quaternion(), up = new X.Vector3(0, 1, 0), sc = new X.Vector3()
    G.CROWD.forEach((c, i) => { const k = clamp(Math.floor((c.y - 20) / 11), 0, 5); mt.compose(new X.Vector3(c.x, 11 + k * 11, 14 + k * 12), qt.setFromAxisAngle(up, Math.PI / 2 + Math.sin(i * 7.3) * .5), sc.setScalar(.62 + (i * 37 % 10) * .012)); crowd.setMatrixAt(i, mt); crowd.setColorAt(i, col.set(c.c)) })
    crowd.receiveShadow = true; crowd.position.copy(sm.position); crowd.rotation.y = -p.a; g.add(crowd); g.userData.crowd = crowd
    solids.push({ x: p.x, z: p.y, a: p.a, x0: -505, x1: 505, z0: 0, z1: 100, h: 125 }) }
  // warning boards on sharp corners
  for (const o of T.corners) m.at(o.x, 0, o.y, -o.a, () => { m.box(0, 26, 0, 38, 20, 3, '#d4202c'); m.box(-14, 9, 0, 3, 18, 3, '#6b4a2c'); m.box(14, 9, 0, 3, 18, 3, '#6b4a2c'); for (const k of [-10, 6]) for (const f of [-1, 1]) { m.box(k + 3, 29.5, f * 2, 9, 3.4, 1, '#ffffff', 0, -.75); m.box(k + 3, 23.5, f * 2, 9, 3.4, 1, '#ffffff', 0, .75) } })
  const pl = []
  if (T.theme === 'oval') { for (const [r, h, y] of [[170, '#f8d68e', 1], [110, '#e9a184', 1.6]]) for (let k = 0; k < 2; k++) m.box(0, y - .4 + k * .1, 0, r * 1.4, 1, r * 1.4, h, k * Math.PI / 4); pl.push(...G.TPALMS) }
  if (T.fort) { fort(m, T.fort[0], T.fort[1]); solids.push(...fortSolid(T.fort[0], T.fort[1])) }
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
  fort(m, G.FX, G.FY, true); solids.push(...fortSolid(G.FX, G.FY)); for (const [x, y, a, robe, sit] of G.WHO) person(m, x, sit ? 4 : h(x, y), y, -a, robe, !!sit)
  // the halwa seller's copper pot and the trader's table
  m.cyl(2346, 12, 1272, 20, 13, 20, '#b87333', 0, 0, 20); m.cyl(2346, 22.5, 1272, 18, 18, 1.5, '#a3300f', 0, 0, 20); for (let k = 0; k < 7; k++) m.ell(2346 + Math.cos(k * 2.2) * 11, 23.6, 1272 + Math.sin(k * 2.2) * 11, 2, 1, 1.3, '#f6e2b8'); m.bar([2346, 23, 1272], [2358, 52, 1266], 1.4, 1.4, '#cfd3d6', 6)
  m.box(2490, 12, 1272, 44, 24, 22, '#8a5a2e'); m.box(2490, 25, 1272, 48, 2, 26, '#0e7f86'); dallah(m, 2478, 26, 1272); m.cyl(2496, 30, 1272, 5, 6, 8, '#cfd5da'); m.cyl(2506, 29, 1268, 3, 4, 6, '#d9a441')
  // the lost things
  const lost3 = { dallah: q => dallah(q, 0, -8, 0), khanjar: q => khanjar(q, 0, 0, 0, 1), coin: q => { q.cyl(0, 0, 0, 8, 8, 2, '#e2e6ea', Math.PI / 2, 0, 20); q.cyl(0, 0, 0, 5.5, 5.5, 2.6, '#b9c0c6', Math.PI / 2, 0, 20) }, burner: q => { q.box(0, -6, 0, 13, 4, 13, '#8a5a2e'); q.box(0, 0, 0, 9, 9, 9, '#d9a441'); q.cyl(0, 7, 0, 9, 6, 5, '#b98449', 0, 0, 4); q.ell(0, 9.5, 0, 4, 2, 4, '#ff8a1f') }, key: q => { q.cyl(-9, 0, 0, 6, 6, 2.4, '#7c8288', Math.PI / 2, 0, 16); q.cyl(-9, 0, 0, 3, 3, 3, '#3a3f44', Math.PI / 2, 0, 12); q.box(5, 0, 0, 20, 2.6, 2.6, '#7c8288'); q.box(13, -4, 0, 2.6, 7, 2.6, '#7c8288'); q.box(8, -3, 0, 2.6, 5, 2.6, '#7c8288') } }
  const finds = G.FINDS.map(f => { const q = new Mold(); lost3[f.id](q); const o = new X.Mesh(q.geometry(), M.solid); o.castShadow = true; o.position.set(f.x, 20, f.y); o.scale.setScalar(1.35); const r = new Mold(); r.disc(0, 0, 0, 20, 20, '#ffe08a'); const d = new X.Mesh(r.geometry(), M.glow); d.position.set(f.x, 1.8, f.y); g.add(o, d); return [f.id, o, d] })
  // souq
  const aw = [['#d4202c', '#ffffff'], ['#0e7f86', '#ffffff'], ['#f2a516', '#ffffff']], goods = ['#e0a030', '#8a5a2e', '#c0c0c0']
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 2150 + c * 120, z = 1310 + r * 95, [c1, c2] = aw[(r + c) % 3]; awning(m, x, z, 90, 62, 66, c1, c2); m.box(x + 45, 11, z + 52, 84, 22, 20, '#9b6a3a'); m.box(x + 45, 22.8, z + 52, 88, 2, 24, '#c48a52'); m.box(x + 45, 30, z + 4, 88, 60, 3, '#e9d2ab'); for (let k = 0; k < 6; k++) { const gx = x + 10 + k * 14, hx = goods[(r * 3 + c + (k >> 1)) % 3]; if (k % 2) m.cyl(gx, 29, z + 52, 4, 5.4, 11, hx); else m.ell(gx, 27, z + 52, 6.4, 5, 6.4, hx) } person(m, x + 30 + c * 12, 0, z + 28, -Math.PI / 2, ['#fdfaf2', '#d9e6ea', '#f0e2c6'][(r + c) % 3]) }
  solids.push({ x: 0, z: 0, a: 0, x0: 2145, x1: 2485, z0: 1305, z1: 1580, h: 80 })
  // majlis, with coffee
  blackTent(m, 1700, 1610, 220, 100, 78); m.box(1700, 1, 1650, 190, 2, 96, '#b4232c'); m.box(1700, 1.6, 1650, 172, 2, 80, '#c9393f'); m.box(1700, 6, 1590, 190, 12, 22, '#0e7f86'); for (const k of [-70, -25, 25, 70]) m.box(1700 + k, 14, 1582, 30, 14, 8, k % 50 ? '#f2a516' : '#d4202c')
  m.cyl(1700, 4, 1652, 16, 16, 4, '#d9a441'); dallah(m, 1700, 6, 1652); for (const k of [-9, 9]) m.cyl(1700 + k, 8, 1660, 2.4, 1.6, 4, '#ffffff'); person(m, 1660, 2, 1650, 0, '#fdfaf2', true); person(m, 1742, 2, 1648, Math.PI, '#e3edf0', true, '#fdf6e0', '#0e7f86'); person(m, 1704, 2, 1622, -Math.PI / 2, '#f3e7cf', true); solids.push({ x: 1700, z: 1610, a: 0, x0: -112, x1: 112, z0: -60, z1: 55, h: 84 })
  // falcon perch and falconer
  m.cyl(900, 17, 1650, 1.6, 2.6, 34, '#8a5a2e', 0, 0, 14); m.cyl(900, 36.5, 1650, 3, 1.7, 5, '#a8713f', 0, 0, 18); m.cyl(900, 40, 1650, 3.3, 3.1, 2.6, '#1f6b52', 0, 0, 18); m.cyl(900, 38.4, 1650, 3.5, 3.5, .7, '#d9a441', 0, 0, 18); m.disc(900, .8, 1650, 40, 40, '#d9b27c'); /* the falconer and the birds: see below */
  // camel farm: fence open to the south, shade and water
  for (const [x, z, w, d] of [[650, 590, 340, 4], [480, 720, 4, 260], [820, 720, 4, 260]]) { for (const y of [16, 30]) m.box(x, y, z, w, 4, d, '#a87443'); const L = Math.max(w, d), k = Math.round(L / 34); for (let i = 0; i <= k; i++) m.box(x + (w > d ? -w / 2 + i * w / k : 0), 18, z + (d > w ? -d / 2 + i * d / k : 0), 6, 36, 6, '#8a5a2e') }
  m.box(770, 8, 631, 62, 16, 24, '#9a9a9a'); fw.quad; m.box(770, 16.4, 631, 54, 1, 16, '#46c3dc'); awning(m, 500, 604, 120, 60, 74, '#e9d2ab', '#d9b98a', 4); for (const k of [0, 1, 2]) m.box(520 + k * 26, 9, 620, 22, 18, 16, '#d9b24a'); person(m, 700, 0, 640, .6, '#dfe9ec')
  // racetrack gate
  for (let i = 0; i < 40; i++) { const P = (k, r, q) => { const a = k / 40 * TAU; return [2700 + Math.cos(a) * r, .8, 2090 + Math.sin(a) * q] }; m.quad(P(i, 190, 100), P(i + 1, 190, 100), P(i + 1, 150, 60), P(i, 150, 60), '#f7dba6', true); const A = P(i, 194, 104), B = P(i + 1, 194, 104); m.bar([A[0], 14, A[2]], [B[0], 14, B[2]], 1.4, 1.4, '#ffffff', 5); m.box(A[0], 7, A[2], 2.4, 14, 2.4, '#8a5a2e') }
  for (const x of [2620, 2780]) { m.box(x, 66, 1990, 16, 132, 16, '#d4202c'); m.box(x, 5, 1990, 28, 10, 28, '#ffffff') } m.box(2700, 124, 1990, 210, 4, 12, '#ffffff'); flag(m, 2700, 146, 1990, 1.1, 50)
  { const tx = bannerTex(), bm = F.squeeze(new X.MeshStandardMaterial({ map: tx, roughness: .7 })); for (const k of [0, 1]) { const b = new X.Mesh(new X.PlaneGeometry(196, 30), bm); b.position.set(2700, 138, 1990 + (k ? -1 : 1) * 3); b.rotation.y = k * Math.PI; g.add(b) } m.box(2700, 138, 1990, 200, 32, 4, '#d4202c'); g.userData.banner = tx }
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
  const birds = []
  { const man = new X.Group(), robe = A.material('#fdfaf2', '#d4202c'); for (const k of ['falconer', 'glove']) { const q = new X.Mesh(A.geo(k), robe); q.castShadow = q.receiveShadow = true; man.add(q) } man.scale.setScalar(.95); man.position.set(852, 0, 1634); man.rotation.y = -.35
    const held = globalThis.NajmFalcon.make(3); held.scale.setScalar(.7); held.position.set(9.7, 36.5, 7); held.rotation.y = -1.15; man.add(held); g.add(man)
    const perched = globalThis.NajmFalcon.make(); perched.scale.setScalar(1); perched.position.set(900, 41.6, 1650); perched.rotation.y = -1.05; g.add(perched); birds.push(held, perched) }
  const fl = new Mold(); fl.cyl(0, 15, 0, .5, 9, 30, '#ff8a1f', 0, 0, 7); fl.cyl(2, 11, 1, .4, 6, 22, '#ffd25a', 0, 0, 7); const fire = new X.Mesh(fl.geometry(), M.glow); fire.position.set(1560, 4, 2560); g.add(fire)
  const pw = new Mold(); pw.cyl(0, 12, 0, 15, 15, 4, '#7a6a5a', 0, 0, 16); pw.cyl(0, 5, 0, 3, 3, 12, '#5a4a3a'); pw.ell(2, 21, 0, 7, 8, 7, '#c06a3c'); const wheel = new X.Mesh(pw.geometry(), M.solid); wheel.position.set(1808, 4, 1200); wheel.castShadow = true; g.add(wheel)
  people(g); g.add(palms(G.EPALMS, h), s.mesh(M.sand, false), m.mesh(M.leaf), rk.mesh(M.rock), horizon(1700, 1500, 5200, ['#e6ba7a', '#c79c80'], true))
  g.userData.solids = solids; g.userData.hAt = h; g.userData.wet = [seaM, wm]
  g.userData.tick = now => {
    for (const [id, o, d] of finds) { o.visible = d.visible = !G.S.finds.includes(id); o.rotation.y = now * 1.3; o.position.y = 20 + Math.sin(now * 2 + o.position.x) * 2.5 }
    F.waterU.uT.value = now % 2000; ships.forEach((q, i) => { q.position.y = -6 + Math.sin(now * 1.4 + i * 2) * 2.2; q.rotation.x = Math.sin(now * 1.1 + i) * .03 })
    G.BABY.forEach((b, i) => { const f = (now * .08 + b.o) % 1, x = 3480 + f * 300, z = b.y + Math.sin(now * 4 + b.o * 9) * 3; baby[i].position.set(x, Math.max(h(x, z), -9), z); baby[i].rotation.y = Math.sin(now * 9 + i) * .16 })
    { const near = Math.hypot(cam.position.x - 880, cam.position.z - 1640) < 1500; for (const b of birds) { b.visible = near; if (near) b.userData.move(now) } }   // far away nobody sees the feathers fire.scale.set(1, 1 + Math.sin(now * 13) * .16 + Math.sin(now * 7.3) * .1, 1); fire.rotation.y = now * 2; wheel.rotation.y = now * 3
  }
  return g
}

/* ---------- renderer, light and sky ---------- */
let R = null, scene, cam, sun, hemi, sky, world = null, worldKey = '', explore = null, lost = false
const actors = new Map()
function start() {
  if (R) return !lost
  try {
    const gl = cv3.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) return false
    R = new X.WebGLRenderer({ canvas: cv3, context: gl, antialias: true }); R.info.autoReset = false; R.toneMapping = X.NoToneMapping; R.shadowMap.enabled = true; if (G.REC) R.setOpaqueSort((a, b) => a.renderOrder - b.renderOrder || a.z - b.z), R.setTransparentSort((a, b) => a.renderOrder - b.renderOrder || b.z - a.z)   // not by age, so that recordings are the same in any order
    R.shadowMap.type = X.PCFShadowMap
    cv3.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true }); cv3.addEventListener('webglcontextrestored', () => { lost = false })
    materials(); scene = new X.Scene(); cam = new X.PerspectiveCamera(60, 1, 5, 16000)
    hemi = new X.HemisphereLight('#cfe8ff', '#d9a566', .4); sun = new X.DirectionalLight('#fff3dc', 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 1.3
    const s = sun.shadow.camera; s.left = s.bottom = -620; s.right = s.top = 620; s.near = 100; s.far = 2600; sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; scene.add(hemi, sun, sun.target)
    scene.add(F.skyMesh, F.puffs, F.grains, F.air); scene.fog = new X.Fog('#f3dcb0', 1500, 9000)
    document.fonts?.load?.("800 70px 'Baloo Bhaijaan 2'", 'نجم Najm').then(() => { for (const w of [world, explore]) redrawBanner(w) }).catch(() => {})
    return true
  } catch (e) { console.warn('3D view could not start: ' + e.message); R = null; return false }
}
function redrawBanner(w) { const t = w && w.userData.banner; if (t && t.image._again) { t.image._again(); t.needsUpdate = true } }
function light(sunset) {
  sky = F.sky(R, sunset ? 'sunset' : 'day'); const q = sky.set, u = F.skyMesh.material.uniforms; u.map.value = sky.map; u.sd.value.copy(sky.dir); u.sunC.value.set(q.sun); scene.environment = sky.env; scene.environmentIntensity = q.env
  sun.color.set(q.lightCol); sun.intensity = q.light; hemi.color.set(q.mid); hemi.groundColor.set(q.earth); hemi.intensity = q.hemi; scene.fog.color.set(q.fog); sunDir.copy(sky.lightDir); M.far.color.set(sunset ? '#c98f86' : '#e9e6e6')
  const w = F.waterU; w.uSky.value = sky.map; w.sd.value.copy(sky.dir); w.sunC.value.set(q.sun); w.fogC.value.set(q.fog); F.pu.lit.value.set(q.lightCol).multiplyScalar(sunset ? .95 : 1.15)
}
const sunDir = new X.Vector3(0, 1, 0); let lightKey = null
const keep = new Set()
function dropWorld(w) { scene.remove(w); w.traverse(o => { if (o.geometry && o.geometry !== palmGeo && !o.geometry.attributes.aC) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material && o.material.map && o.material.map === w.userData.banner) { o.material.map.dispose(); o.material.dispose() } }) }
function useWorld() {
  const ex = G.mode === 'explore', key = ex ? 'explore' : G.T.id
  if (key !== worldKey) {
    if (world) { if (world === explore) scene.remove(world); else dropWorld(world) }
    sd = 7; if (ex) world = explore = explore || buildExplore(); else world = buildRace(G.T)
    scene.add(world); worldKey = key; view.fresh = true; F.cut(); redrawBanner(world)
  }
  const lk = G.mode === 'race' && G.sunNow(); if (lk !== lightKey) { light(lk); lightKey = lk }
}

/* ---------- picture quality follows the speed of the device (the same rule everywhere) ---------- */
const Q = { lvl: G.isTouch && !G.REC ? 1 : 0, t: 0, n: 0, last: 0, slow: 0, steps: [2, 1.4, 1, .75] }
function quality(now) {
  if (G.REC) return                                  // a recording always has the finest picture
  const d = now - Q.last; Q.last = now; if (d > 0 && d < 400) { Q.t += d; Q.n++ }
  Q.slow = d > 140 && d < 8000 ? Q.slow + 1 : 0; if (Q.slow > 3) { if (Q.lvl < 3) { Q.lvl = Math.min(3, Q.lvl + 2); view.w = 0 } Q.slow = Q.t = Q.n = 0 }   // a very slow device: don't make the player wait
  if (Q.n >= 50 || Q.t > 2500 && Q.n > 7) { if (Q.t / Q.n > 31 && Q.lvl < 3) { Q.lvl++; view.w = 0 } Q.t = Q.n = 0 }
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
function inside(s, x, z, y) { if (y > s.h || y < (s.lo || 0)) return false; const dx = x - s.x, dz = z - s.z; if (s.r) return dx * dx + dz * dz < s.r * s.r; const c = Math.cos(s.a), n = Math.sin(s.a), u = dx * c + dz * n, v = -dx * n + dz * c; return u > s.x0 - 8 && u < s.x1 + 8 && v > s.z0 - 8 && v < s.z1 + 8 }
function moveCamera(dt, now) {
  const p = G.player, hAt = world.userData.hAt, portrait = cam.aspect < 1; let tx, tz, ty, h, pitch, D
  if (G.mode === 'attract' || !p) {                       // menu: circle around the leader
    const l = G.camels.reduce((a, b) => b.prog > a.prog ? b : a); tx = l.x; tz = l.y; ty = 40; view.spin += G.calm ? 0 : dt * .16; h = view.spin + .6; pitch = .34; D = 330; view.yaw = l.a
  } else {
    const spd = Math.min(1, p.v / 420); if (view.fresh) { view.yaw = p.a; view.ox = view.oy = 0; view.fresh = false; view.d = 1; F.cut() }
    view.yaw += angDiff(p.a, view.yaw) * (1 - Math.exp(-dt * (p.v > 20 ? 4.2 : 2.4)))
    if (G.gp.rx || G.gp.ry) look(G.gp.rx * dt * 2.6, G.gp.ry * dt * 1.6)
    view.idle += dt; if (view.idle > 1.4 && p.v > 40 && !drag) { const k = Math.exp(-dt * 2.6); view.ox = angDiff(view.ox, 0) * k; view.oy *= k }
    let extra = 0; if (!G.calm && G.mode === 'race') { if (G.race.state === 'cd') extra = Math.max(0, (G.race.cd - 1.5) / 2.1) ** 2 * 2.7; else if (p.fin != null) extra = Math.min(2.6, G.race.fin * .9) }
    h = view.yaw + view.ox + extra; pitch = .4 + view.oy; D = (portrait ? 190 : 160) + (G.calm ? 0 : spd * 26); tx = p.x; tz = p.y; ty = (actors.get(p)?.y ?? hAt(p.x, p.y)) + (p.h || 0) * .4
    const f = 60 + (G.calm ? 0 : spd * 7 + (p.boostT > 0 ? 6 : 0)); view.fov += (f - view.fov) * Math.min(1, dt * 4)
  }
  const ca = Math.cos(h), sa = Math.sin(h), cp = Math.cos(pitch), sp = Math.sin(pitch), at = t => [tx - ca * cp * D * t, ty + 56 + sp * D * t, tz - sa * cp * D * t]
  let far = 1; for (let t = .15; t <= 1.001; t += .05) { const [x, y, z] = at(t); if (world.userData.solids.some(s => inside(s, x, z, y))) { far = Math.max(.2, t - .1); break } }
  view.d = far < view.d ? far : view.d + (far - view.d) * Math.min(1, dt * 3)
  const [x, y, z] = at(view.d); cam.position.set(x, Math.max(y, hAt(x, z) + 16), z); cam.lookAt(tx + ca * 46, ty + 58, tz + sa * 46)
  const fov = G.mode === 'attract' ? 52 : view.fov, vf = portrait ? clamp(2 * Math.atan(Math.tan(fov / 2 * Math.PI / 180) * .62 / cam.aspect) * 180 / Math.PI, fov, 84) : fov; if (Math.abs(cam.fov - vf) > .05) { cam.fov = vf; cam.updateProjectionMatrix() }
  if (G.lookout && G.mode === 'explore') { const e = .1 + view.oy * .8, k = G.KEEP; cam.position.set(k.x + ca * 58, 382, k.y + sa * 58); cam.lookAt(k.x + ca * 358, 382 - Math.tan(e) * 300, k.y + sa * 358); tx = k.x + ca * 250; tz = k.y + sa * 250 }   // on top of the great tower
  api.yaw = view.yaw + view.ox
  if (api.cine) { const q = api.cine(hAt); cam.position.set(...q.from); cam.lookAt(...q.at); tx = q.at[0]; tz = q.at[2]; if (Math.abs(cam.fov - q.fov) > .01) { cam.fov = q.fov; cam.updateProjectionMatrix() } }   // demo.js: a film camera
  sun.target.position.set(tx + ca * 230, ty, tz + sa * 230); sun.position.copy(sun.target.position).addScaledVector(sunDir, 1200); F.skyMesh.position.copy(cam.position)
}

/* ---------- each frame ---------- */
function drawCamels(dt, now) {
  const hAt = world.userData.hAt, list = [...G.camels, ...G.net.others]; if (G.mode === 'explore') list.push(...G.farm); const seen = new Set(list)
  for (const [c, a] of actors) if (!seen.has(c) || a.color !== c.color || a.rider !== c.rider) { scene.remove(a.root); actors.delete(c) }
  for (const c of list) {
    let a = actors.get(c); if (!a) { a = A.makeActor(c, c.isP ? 0 : (c.nameI ?? (Math.abs(Math.round(c.x)) || 0)) % A.COATS.length); actors.set(c, a); scene.add(a.root) }
    const y = hAt(c.x, c.y), ca = Math.cos(c.a), sa = Math.sin(c.a), pit = Math.atan2(hAt(c.x + ca * 18, c.y + sa * 18) - hAt(c.x - ca * 18, c.y - sa * 18), 36), k = Math.min(1, dt * 12)
    a.y = a.y == null || Math.abs(a.y - y) > 60 ? y : a.y + (y - a.y) * k; a.pitch += (pit - a.pitch) * k; const turn = dt > 0 ? clamp(angDiff(c.a, a.a) / dt, -3, 3) : 0; a.a = c.a; const v = c.rider ? c.v : 0; a.lean += (turn * Math.min(1, v / 300) - a.lean) * Math.min(1, dt * 6)
    a.root.position.set(c.x, a.y + (c.h || 0), c.y); a.root.rotation.set(a.lean * .09, -c.a, a.pitch + (c.h > 0 ? clamp(c.vh / 172, -1, 1) * .2 : 0))
    const d = Math.hypot(c.x - cam.position.x, c.y - cam.position.z), vis = d < 2600; a.root.visible = vis; if (!vis) continue
    a.s += v * dt / A.stride(v) * (c.h > 0 ? .22 : 1); a.whip += ((c.boostT > 0 && c.fin == null ? 1 : 0) - a.whip) * Math.min(1, dt * 9)
    A.pose(a, a.s, v, a.lean, G.calm ? 0 : now, c.fin != null && c.rider === 'human' && G.mode === 'race')
    a.d = c.isP ? -1 : d
  }
  // the closest camels get the finest models; how many depends on the speed of the device
  const L = [...actors.values()].filter(a => a.root.visible).sort((a, b) => a.d - b.d), fine = [4, 3, 1, 1][Q.lvl]
  L.forEach((a, i) => { a.detail(i < fine && a.d < 480, Q.lvl > 1) })
}
// the water nearest to the camera is mirrored, if it can be seen
const box = new X.Sphere(), fr = new X.Frustum(), pm = new X.Matrix4()
function mirrored() {
  if (!world.userData.wet) return null; const p = cam.position, hAt = world.userData.hAt; fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let best = null, bd = 1e9
  for (const [x, z, r, y] of [[1300, 1060, 130, 1.6], [2865, 690, 64, hAt(2865, 690) + 4], [1560, 640, 170, 3], [Math.max(SEA + 300, p.x), p.z, 900, -7]]) { const d = Math.max(0, Math.hypot(p.x - x, p.z - z) - r); box.center.set(x, y, z); box.radius = r; if (d < 1300 && d < bd && fr.intersectsSphere(box)) { bd = d; best = y } }
  return best
}
const pv = new X.Vector3()
function project(x, h, z) { pv.set(x, h, z).applyMatrix4(cam.matrixWorldInverse); const d = -pv.z; if (d < 20) return null; pv.applyMatrix4(cam.projectionMatrix); const [VW, VH] = G.size, sx = (pv.x + 1) / 2 * VW, sy = (1 - pv.y) / 2 * VH; return sx < -60 || sx > VW + 60 || sy < -30 || sy > VH + 30 ? null : [sx, sy, d] }
function labels() {
  const g = G.g, hAt = world.userData.hAt, used = [], free = (x, y) => { const edge = document.documentElement.dir === 'rtl' ? x : G.size[0] - x; if (y < 150 && edge < 290 || y < 215 && edge < 170   // keep clear of the map and the view button
    || used.some(([a, b]) => Math.abs(a - x) < 84 && Math.abs(b - y) < 27)) return false; used.push([x, y]); return true }
  if (G.mode === 'attract') return
  const all = G.mode === 'race' ? G.camels : G.net.others
  const L = all.filter(c => !c.isP).map(c => [c, project(c.x, (actors.get(c)?.y ?? 0) + (c.h || 0) + 116, c.y)]).filter(q => q[1]).sort((a, b) => a[1][2] - b[1][2])
  for (const [c, [x, y, d]] of L) { if (d < (G.mode === 'race' ? 900 : 2600) && free(x, y)) { const [tx, bg] = G.mode === 'race' ? G.tag(c) : [c.name, c.color]; G.pill(x, y, G.short(tx), bg, '#fff', 13) }; if (c.bub && d < 1200) G.pill(x, y - 28, c.bub.txt, '#fff', '#d4202c', 17) }
  const p = G.player; if (p && p.bub) { const q = project(p.x, (actors.get(p)?.y ?? 0) + (p.h || 0) + 122, p.y); if (q) G.pill(q[0], q[1], p.bub.txt, '#fff', '#d4202c', 19) }
  if (G.mode === 'explore' && !G.lookout) for (const o of G.SPOTS) { const q = project(o.x, hAt(o.x, o.y) + 100, o.y); if (q && q[2] < 520 && Math.hypot(p.x - o.x, p.y - o.y) > o.r && free(q[0], q[1])) G.pill(q[0], q[1], o.ch ? '\u2026' : '!', '#fff', '#d4202c', 17) }
  if (G.mode === 'explore') { const PL = G.PLACES.map(o => [o, project(o.x, hAt(o.x, o.y) + (o.h || 150), o.y)]).filter(q => q[1] && q[1][2] < 1900).sort((a, b) => a[1][2] - b[1][2]); for (const [o, [x, y, d]] of PL) { if (!free(x, y)) continue; const got = G.S.cards.includes(o.id); g.globalAlpha = clamp((1900 - d) / 500, .15, 1); G.pill(x, y, (got ? '\u2605 ' : '') + G.PT[G.L_()][o.id][0], got ? 'rgba(14,127,134,.92)' : 'rgba(58,20,16,.85)', '#fff', 15); g.globalAlpha = 1 } }
}
function draw(dt) {
  if (!R || lost) return false
  const ms = G.clock(), now = ms / 1000, [VW, VH, dpr] = G.size; quality(ms)
  if (view.w !== VW || view.h !== VH) { view.w = VW; view.h = VH; R.setPixelRatio(Math.min(dpr, Q.steps[Q.lvl])); R.setSize(VW, VH, false); cam.aspect = VW / Math.max(1, VH); cam.updateProjectionMatrix() }
  if (G.cur) unlock()
  useWorld(); if (G.player !== view.who) { view.who = G.player; view.fresh = true }
  const still = ['pause', 'card', 'atlas', 'chapter'].includes(G.cur), step = still ? 0 : dt
  drawCamels(step, now); moveCamera(step, now)
  const u = world.userData; if (u.tick) u.tick(G.calm ? 0 : now)
  if (u.cars) { G.cars.forEach((c, i) => { const p = G.ptAt(c.s, W / 2 + 50 + (c.k % 2) * 30); u.cars[i].position.set(p.x, .8, p.y); u.cars[i].rotation.y = -p.a }); G.DATES.forEach((d, i) => { const k = u.dates[i]; if (!k) return; k.visible = d.on; k.position.set(d.x, 12 + Math.sin(now * 3 + d.x) * 2.5, d.y); k.rotation.y = now * 1.6 }); u.crowd.position.y = G.calm ? 0 : Math.abs(Math.sin(now * (G.race.won ? 9 : 3))) * (G.race.won ? 5 : 1.2) }
  cam.updateMatrixWorld(); R.info.reset(); F.particles(G.parts, u.hAt, cam, G.calm ? 0 : now, R.domElement.height, F.LEVEL[Q.lvl].some)
  F.render(R, { scene, cam, sun, lvl: Q.lvl, sky, dt: step, calm: G.calm, waterY: mirrored(), hide: [...(u.wet || []), F.puffs, F.grains, F.air] }); labels(); return true
}
const api = { start, draw, look, stop: unlock, yaw: 0, cine: null, reset() { F.cut(); Object.assign(view, { yaw: 0, ox: 0, oy: 0, idle: 9, d: 1, fresh: true, fov: 60, spin: 0 }); for (const [c, a] of actors) { scene.remove(a.root); actors.delete(c) } }, get info() { return { calls: R?.info.render.calls, triangles: R?.info.render.triangles, quality: Q.lvl, camels: actors.size, ox: view.ox, oy: view.oy, camera: cam && cam.position.toArray(), locked: document.pointerLockElement === cv } } }
G.gfx.register(api)
}
}
