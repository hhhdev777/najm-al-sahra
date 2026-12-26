// Sculpting tools: smooth shapes are described by distance functions, turned into a mesh, simplified and packed.
'use strict'
const { MeshoptSimplifier } = require(require.resolve('meshoptimizer', { paths: [process.env.SCULPT_MODULES || '.', __dirname] }))
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25 }
const smax = (a, b, k) => -smin(-a, -b, k)
const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295 }
function noise(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z), L = (a, b, t) => a + (b - a) * t
  return L(L(L(hash(X, Y, Z), hash(X + 1, Y, Z), u), L(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), u), v), L(L(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), u), L(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), u), v), w) }
const fbm = (x, y, z, o = 3) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += noise(x, y, z) * a; n += a; a *= .5; x *= 2.03; y *= 2.03; z *= 2.03 } return s / n }

const cat = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t)
function spline(P, n) { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) o.push(b.map((_, m) => cat(a[m], b[m], c[m], d[m], j / n))) } o.push(P[P.length - 1].slice()); return o }

/* A tube along a curve with a changing oval section. Points: [x, y, z, up radius, down radius, half width].
   "up" is the curve direction turned by 90 degrees in the x,y plane, or the given vector. */
function loft(P, o = {}) {
  const Q = spline(P, o.n || 5), S = [], cap = o.cap ?? 1; let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (const q of Q) { const r = Math.max(q[3], q[4], q[5]); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], q[i] - r); hi[i] = Math.max(hi[i], q[i] + r) } }
  for (let i = 0; i < Q.length - 1; i++) {
    const a = Q[i], b = Q[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1e-6, T = d.map(v => v / L)
    let U = o.up ? o.up.slice() : [-T[1], T[0], 0]; if (!o.up && Math.hypot(U[0], U[1]) < .1) U = [0, 1, 0]
    const k = U[0] * T[0] + U[1] * T[1] + U[2] * T[2]; U = U.map((v, m) => v - T[m] * k); const n = Math.hypot(...U); U = U.map(v => v / n)
    S.push({ a, b, L, T, U, W: [T[1] * U[2] - T[2] * U[1], T[2] * U[0] - T[0] * U[2], T[0] * U[1] - T[1] * U[0]], i })
  }
  const N = S.length, f = (x, y, z) => {
    let best = 1e9, bt = 0
    for (const s of S) {
      const a = s.a, px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * s.T[0] + py * s.T[1] + pz * s.T[2]) / s.L), h = t * s.L
      const ox = px - s.T[0] * h, oy = py - s.T[1] * h, oz = pz - s.T[2] * h, b = s.b, u = ox * s.U[0] + oy * s.U[1] + oz * s.U[2], w = ox * s.W[0] + oy * s.W[1] + oz * s.W[2], e = ox * s.T[0] + oy * s.T[1] + oz * s.T[2]
      const ru = u > 0 ? mix(a[3], b[3], t) : mix(a[4], b[4], t), rw = mix(a[5], b[5], t), re = Math.min(ru, rw) * (s.i === 0 && t <= 0 || s.i === N - 1 && t >= 1 ? cap : 1), k = Math.sqrt((e / re) ** 2 + (u / ru) ** 2 + (w / rw) ** 2), l = Math.sqrt(ox * ox + oy * oy + oz * oz)
      const d = k < .05 ? -Math.min(ru, rw) : l * (1 - 1 / k); if (d < best) { best = d; bt = (s.i + t) / N }
    }
    f.t = bt; return best
  }
  f.lo = lo; f.hi = hi; return f
}
function ell(cx, cy, cz, rx, ry, rz, az = 0, ay = 0, ax = 0) {
  const c1 = Math.cos(-az), s1 = Math.sin(-az), c2 = Math.cos(-ay), s2 = Math.sin(-ay), c3 = Math.cos(-ax), s3 = Math.sin(-ax), r = Math.max(rx, ry, rz)
  const f = (x, y, z) => { x -= cx; y -= cy; z -= cz; let a = x * c1 - y * s1, b = x * s1 + y * c1, c = z, d; d = a * c2 + c * s2; c = -a * s2 + c * c2; a = d; d = b * c3 - c * s3; c = b * s3 + c * c3; b = d
    const k = Math.sqrt((a / rx) ** 2 + (b / ry) ** 2 + (c / rz) ** 2); return k < .05 ? -Math.min(rx, ry, rz) : Math.sqrt(a * a + b * b + c * c) * (1 - 1 / k) }
  f.lo = [cx - r, cy - r, cz - r]; f.hi = [cx + r, cy + r, cz + r]; return f
}
// rounded box with half sizes and corner radius
function rbox(cx, cy, cz, hx, hy, hz, r, az = 0, ay = 0) {
  const c1 = Math.cos(-az), s1 = Math.sin(-az), c2 = Math.cos(-ay), s2 = Math.sin(-ay), m = Math.hypot(hx, hy, hz)
  const f = (x, y, z) => { x -= cx; y -= cy; z -= cz; let a = x * c1 - y * s1, b = x * s1 + y * c1, d = a * c2 + z * s2; z = -a * s2 + z * c2; a = d; const qx = Math.abs(a) - hx + r, qy = Math.abs(b) - hy + r, qz = Math.abs(z) - hz + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r }
  f.lo = [cx - m, cy - m, cz - m]; f.hi = [cx + m, cy + m, cz + m]; return f
}
/* A body: parts are blended one after another. part = { f, k: blend width, g: group, sub: carve instead of add } */
function body(parts, disp) {
  const far = (p, x, y, z) => { const f = p.f, dx = Math.max(f.lo[0] - x, 0, x - f.hi[0]), dy = Math.max(f.lo[1] - y, 0, y - f.hi[1]), dz = Math.max(f.lo[2] - z, 0, z - f.hi[2]); return Math.sqrt(dx * dx + dy * dy + dz * dz) }
  const F = (x, y, z) => { let d = 1e3; for (const p of parts) { const b = far(p, x, y, z); if (p.sub) { if (b > p.k + 1) continue; d = smax(d, -p.f(x, y, z), p.k) } else { if (b > d + p.k) continue; d = smin(d, b > 14 ? b : p.f(x, y, z), p.k) } } return disp && d < 3 ? d - disp(x, y, z) : d }
  F.groups = (x, y, z) => { const o = {}; for (const p of parts) if (!p.sub && p.g) { const d = p.f(x, y, z); if (!(p.g in o) || d < o[p.g].d) o[p.g] = { d, t: p.f.t } } return o }
  F.lo = [0, 1, 2].map(i => Math.min(...parts.filter(p => !p.sub).map(p => p.f.lo[i])) - 1); F.hi = [0, 1, 2].map(i => Math.max(...parts.filter(p => !p.sub).map(p => p.f.hi[i])) + 1); return F
}
// surface nets, looking only near the surface
function surface(F, h, lo = F.lo, hi = F.hi) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 2), B = 8, V = new Float32Array(n[0] * n[1] * n[2]).fill(NaN), at = (i, j, k) => { const q = (k * n[1] + j) * n[0] + i; let v = V[q]; if (v !== v) v = V[q] = F(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h); return v }
  const id = new Int32Array(V.length).fill(-1), pos = [], cells = [], R = B * h * .87
  for (let k = 0; k < n[2] - 1; k += B) for (let j = 0; j < n[1] - 1; j += B) for (let i = 0; i < n[0] - 1; i += B) {
    if (Math.abs(F(lo[0] + (i + B / 2) * h, lo[1] + (j + B / 2) * h, lo[2] + (k + B / 2) * h)) > R * 2.2) continue
    for (let c = k; c < Math.min(k + B, n[2] - 1); c++) for (let b = j; b < Math.min(j + B, n[1] - 1); b++) for (let a = i; a < Math.min(i + B, n[0] - 1); a++) {
      let s = 0; const v = []; for (let q = 0; q < 8; q++) { const e = at(a + (q & 1), b + (q >> 1 & 1), c + (q >> 2)); v.push(e); if (e < 0) s++ } if (!s || s === 8) continue
      let x = 0, y = 0, z = 0, m = 0; for (let q = 0; q < 8; q++) for (const w of [1, 2, 4]) { if (q & w) continue; const e = v[q], g = v[q | w]; if ((e < 0) === (g < 0)) continue; const t = e / (e - g); x += (q & 1) + (w === 1 ? t : 0); y += (q >> 1 & 1) + (w === 2 ? t : 0); z += (q >> 2) + (w === 4 ? t : 0); m++ }
      id[(c * n[1] + b) * n[0] + a] = pos.length / 3; pos.push(lo[0] + (a + x / m) * h, lo[1] + (b + y / m) * h, lo[2] + (c + z / m) * h); cells.push([a, b, c])
    }
  }
  const idx = [], I = (a, b, c) => id[(c * n[1] + b) * n[0] + a]
  for (const [a, b, c] of cells) for (const [dx, dy, dz, ux, uy, uz, wx, wy, wz] of [[1, 0, 0, 0, 1, 0, 0, 0, 1], [0, 1, 0, 0, 0, 1, 1, 0, 0], [0, 0, 1, 1, 0, 0, 0, 1, 0]]) {
    if (a < ux + wx || b < uy + wy || c < uz + wz) continue; const p = at(a, b, c), q = at(a + dx, b + dy, c + dz); if ((p < 0) === (q < 0)) continue
    const A = I(a, b, c), D = I(a - ux, b - uy, c - uz), C = I(a - ux - wx, b - uy - wy, c - uz - wz), E = I(a - wx, b - wy, c - wz); if (A < 0 || D < 0 || C < 0 || E < 0) continue
    if (p < 0) idx.push(A, D, C, A, C, E); else idx.push(A, C, D, A, E, C)
  }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) }
}
function grad(F, x, y, z, e = .12) { const a = F(x + e, y, z) - F(x - e, y, z), b = F(x, y + e, z) - F(x, y - e, z), c = F(x, y, z + e) - F(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l, l / (2 * e)] }
/* Mesh a body. paint(p, n, F) returns {c:[r,g,b], coat, tint, fur, flow, gloss, uv}; bones(p, groups) returns [[bone, weight], ...] */
async function sculpt(F, o) {
  await MeshoptSimplifier.ready
  const m = surface(F, o.h), N = m.pos.length / 3, at = new Float32Array(N * 6)
  for (let i = 0; i < N; i++) { const p = m.pos, g = grad(F, p[i * 3], p[i * 3 + 1], p[i * 3 + 2]), d = F(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]) / Math.max(.4, g[3]); for (let a = 0; a < 3; a++) p[i * 3 + a] -= g[a] * clamp(d, -o.h, o.h); const c = o.paint([p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], g).c; at.set([g[0], g[1], g[2], ...c], i * 6) }
  return o.tris.map(t => {
    const target = Math.min(m.idx.length, t * 3), [ix] = target < m.idx.length ? MeshoptSimplifier.simplifyWithAttributes(m.idx, m.pos, 3, at, 6, [.5, .5, .5, o.cw ?? .5, o.cw ?? .5, o.cw ?? .5], null, target, 1, []) : [m.idx]
    const map = new Map(), out = part(); for (const v of ix) { let k = map.get(v); if (k == null) { k = map.size; map.set(v, k); const p = [m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]], n = grad(F, ...p, o.ne || .15), rel = relief(F, p, n, o.rel || 1); vert(out, p, n, o.paint(p, n), o.bones(p, F.groups(...p)), (o.ao === 0 ? 1 : ao(o.occ || F, p, n, o.ao || 1)) * rel) } out.i.push(k) }
    return out
  })
}
// raised parts a little lighter, hollows and creases darker: shows muscles, bones and folds
function relief(F, p, n, s) { const a = Math.abs(n[1]) < .9 ? [0, 1, 0] : [1, 0, 0], t = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], l = Math.hypot(...t), T = t.map(v => v / l), U = [n[1] * T[2] - n[2] * T[1], n[2] * T[0] - n[0] * T[2], n[0] * T[1] - n[1] * T[0]]; let o = 0
  for (const [e, w] of [[.55, .55], [1.5, .5]]) { let q = 0; for (const D of [T, U]) for (const g of [e, -e]) q += F(p[0] + D[0] * g, p[1] + D[1] * g, p[2] + D[2] * g); o += w * q / 4 / e } return clamp(1 + (o - .1) * .75 * s, .62, 1.16) }
function ao(F, p, n, s) { let o = 0; for (const [h, w] of [[.7, .5], [1.8, .3], [4, .14], [8, .06]]) o += w * clamp((h - F(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h, 0, 1.4); return clamp(1 - o * .85 * s, .25, 1) }
const part = () => ({ p: [], n: [], c: [], m: [], u: [], b: [], w: [], i: [] })
function vert(o, p, n, q, bones, a = 1) {
  o.p.push(p[0], p[1], p[2]); o.n.push(n[0], n[1], n[2]); o.c.push(q.c[0] * a, q.c[1] * a, q.c[2] * a, q.coat || 0); o.m.push(q.fur ?? 0, q.flow || 0, q.gloss || 0, q.tint || 0); o.u.push(...(q.uv || [.98, .98]))
  const B = bones.filter(b => b[1] > .004).sort((x, y) => y[1] - x[1]).slice(0, 4), s = B.reduce((x, b) => x + b[1], 0); while (B.length < 4) B.push([0, 0]); o.b.push(...B.map(b => b[0])); o.w.push(...B.map(b => b[1] / s)); return o.p.length / 3 - 1
}
function join(...L) { const o = part(); for (const q of L) { const s = o.p.length / 3; for (const k of ['p', 'n', 'c', 'm', 'u', 'b', 'w']) for (const v of q[k]) o[k].push(v); for (const v of q.i) o.i.push(v + s) } return o }
// packed as small whole numbers: position 16 bit, the rest 8 bit, uv 16 bit
function pack(o) {
  const N = o.p.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < o.p.length; i++) { lo[i % 3] = Math.min(lo[i % 3], o.p[i]); hi[i % 3] = Math.max(hi[i % 3], o.p[i]) }
  const s = Math.max(...hi.map((h, i) => h - lo[i])) / 65535, B = Buffer.alloc(N * 30 + o.i.length * 2); let q = 0
  for (let i = 0; i < N * 3; i++) { B.writeUInt16LE(Math.round((o.p[i] - lo[i % 3]) / s), q); q += 2 }
  for (let i = 0; i < N * 2; i++) { B.writeUInt16LE(Math.round(clamp(o.u[i]) * 65535), q); q += 2 }
  for (let i = 0; i < o.i.length; i++) { B.writeUInt16LE(o.i[i], q); q += 2 }
  for (let i = 0; i < N * 3; i++) B.writeInt8(Math.round(clamp(o.n[i], -1, 1) * 127), q++)
  for (const k of ['c', 'm', 'w']) for (let i = 0; i < N * 4; i++) B.writeUInt8(Math.round(clamp(o[k][i]) * 255), q++)
  for (let i = 0; i < N * 4; i++) B.writeUInt8(o.b[i], q++)
  return { n: N, i: o.i.length, lo: lo.map(v => +v.toFixed(4)), s, d: B.subarray(0, q).toString('base64') }
}
// a sphere or egg whose rings run around the direction d; paint gets 0 at the pole to 1 at the equator and beyond
function ball(c, r, d, paint, bones, seg = 12, rings = 8) {
  const q = part(), l = Math.hypot(...d), T = d.map(v => v / l); let U = Math.abs(T[1]) < .9 ? [0, 1, 0] : [1, 0, 0]; const k = U[0] * T[0] + U[1] * T[1] + U[2] * T[2]; U = U.map((v, i) => v - T[i] * k); const ul = Math.hypot(...U); U = U.map(v => v / ul); const W = [T[1] * U[2] - T[2] * U[1], T[2] * U[0] - T[0] * U[2], T[0] * U[1] - T[1] * U[0]]
  for (let i = 0; i <= rings; i++) { const a = i / rings * Math.PI * .999 + .0005; for (let j = 0; j < seg; j++) { const b = j / seg * Math.PI * 2, n = [0, 1, 2].map(m => T[m] * Math.cos(a) + (U[m] * Math.cos(b) + W[m] * Math.sin(b)) * Math.sin(a)), p = n.map((v, m) => c[m] + v * r[m]); vert(q, p, n.map((v, m) => v / r[m] * Math.min(...r)), paint(a / (Math.PI / 2), n), bones(p)) } }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; q.i.push(a, a + seg, b, b, a + seg, b + seg) } return q
}
function tube(P, r, paint, bones, sides = 6, n = 5) {
  const Q = spline(P, n), q = part(); let U = [0, 1, 0]
  Q.forEach((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], T = [0, 1, 2].map(k => b[k] - a[k]), l = Math.hypot(...T); T.forEach((v, k) => T[k] = v / l); let k = U.reduce((s, v, m) => s + v * T[m], 0); if (Math.abs(k) > .97) { U = [1, 0, 0]; k = T[0] } U = U.map((v, m) => v - T[m] * k); const ul = Math.hypot(...U); U = U.map(v => v / ul); const W = [T[1] * U[2] - T[2] * U[1], T[2] * U[0] - T[0] * U[2], T[0] * U[1] - T[1] * U[0]], t = i / (Q.length - 1), rr = typeof r === 'function' ? r(t) : r
    for (let s = 0; s < sides; s++) { const e = s / sides * Math.PI * 2, d = [0, 1, 2].map(m => U[m] * Math.cos(e) + W[m] * Math.sin(e)); vert(q, [0, 1, 2].map(m => p[m] + d[m] * rr), d, paint(t, p), bones(t, p)) } })
  for (let i = 0; i < Q.length - 1; i++) for (let s = 0; s < sides; s++) { const a = i * sides + s, b = i * sides + (s + 1) % sides; q.i.push(a, a + sides, b, b, a + sides, b + sides) } return q
}
const skin = (F, p) => { const g = grad(F, ...p, .3), d = F(...p); return p.map((v, i) => v - g[i] * (d - .25)) }      // moves a point onto the surface
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mixc = (a, b, t) => a.map((v, i) => mix(v, b[i], t))
module.exports = { clamp, mix, smooth, smin, smax, noise, fbm, spline, loft, ell, rbox, body, surface, grad, sculpt, part, vert, join, ball, tube, skin, pack, ao, hex, mixc }
