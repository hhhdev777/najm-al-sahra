// The saddle blanket, bridle and reins, the Omani rider and the robot jockey, all fitted to the sculpted camel.
'use strict'
const C = require('./core'), { smooth, mix, clamp, fbm, loft, ell, rbox, body, hex, mixc, part, vert, join, tube, skin } = C, camel = require('./camel'), { B } = camel
const PLAIN = [.93, .93], GOLD = hex('#e0a638'), LEATHER = hex('#6d4124'), SILVER = hex('#cfd3d6'), ROPE = hex('#d9c9a4'), BLACK = hex('#1d1715'), ORANGE = hex('#c9642c'), IVORY = hex('#efe6d2')
const fixed = b => () => [[b, 1]]
const uvBand = (u, v) => [u, (386 + v * 60) / 512]
const cbones = p => camel.bones(p, camel.F.groups(...p))
const occ = (p, n) => C.ao(camel.F, p, n, 1)

/* ---------- strips and ropes ---------- */
// a closed band around F, in the plane through c with axes U, V
function band(F, c, U, V, w, o = {}) {
  const N = o.n || 32, W = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], q = part(), R = o.r || 16, off = o.off ?? .22, rep = o.rep || 1, rows = [[-w / 2, -.25, 0], [-w / 2, off, .02], [0, off * 1.35, .5], [w / 2, off, .98], [w / 2, -.25, 1]]
  const hit = (a, s) => { const ca = Math.cos(a), sa = Math.sin(a), d = [0, 1, 2].map(i => U[i] * ca + V[i] * sa); let r = R; for (let k = 0; k < 90; k++) { const e = F(...[0, 1, 2].map(i => c[i] + W[i] * s + d[i] * r)); if (e < .02) break; r -= Math.max(.02, e * .7) } return [r, d] }
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; for (const [s, h, v] of rows) { const [r, d] = hit(a, s), p = [0, 1, 2].map(k => c[k] + W[k] * s + d[k] * (r + h)), n = C.grad(F, ...p, .3).slice(0, 3); vert(q, p, n, { c: [1, 1, 1], tint: o.plain ? (o.tint ?? 1) : 1, fur: .25, gloss: o.gloss || 0, ...(o.plain ? { c: o.plain, uv: PLAIN } : { uv: uvBand(i / N * rep, v) }) }, (o.bones || cbones)(p)) } }
  const m = rows.length; for (let i = 0; i < N; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; q.i.push(a, b, a + 1, a + 1, b, b + 1) } return q
}
function tassel(p, len, r, c, bones, tint = 0) { return tube([p, [p[0], p[1] - len * .22, p[2]], [p[0], p[1] - len * .3, p[2]], [p[0], p[1] - len, p[2]]], t => t < .02 ? r * .4 : t < .4 ? r * .95 : t < .7 ? r * .55 : r * mix(.7, 1.15, (t - .4) / .6), t => ({ c: t > .4 && t < .7 ? GOLD : c.map(v => v * mix(1, .8, t)), tint: t > .4 && t < .7 ? 0 : tint, fur: .8, flow: 1, uv: PLAIN }), bones, 4, 1) }

/* ---------- blanket, girths, bridle ---------- */
function blanket(nx, ns) {
  const x0 = -24.5, x1 = 6.5, F = camel.F, q = part(), L = 26, rim = [], edge = x => 43.4 + smooth(-8, -24, x) * 2.2 + smooth(0, 6.5, x) * .6
  const line = (x, s) => { const P = []; for (let a = 0; a < 2.6; a += .03) { const dy = Math.cos(a), dz = Math.sin(a) * s; let r = 30; for (let k = 0; k < 80; k++) { const e = F(x, 47 + dy * r, dz * r); if (e < .03) break; r -= Math.max(.03, e * .7) } const y = 47 + dy * r; if (P.length && y < edge(x)) { const b = P[P.length - 1], t = (b[0] - edge(x)) / (b[0] - y || 1); P.push([edge(x), mix(b[1], dz * r, t)]); break } P.push([y, dz * r]) } for (let k = 1; k < P.length; k++) if (Math.abs(P[k][1]) < Math.abs(P[k - 1][1])) P[k][1] = P[k - 1][1]; return P }   // cloth hangs straight down from the widest place
  const cols = []; for (let i = 0; i <= nx; i++) { const x = mix(x0, x1, i / nx), h = [1, -1].map(s => { const P = line(x, s), A = [0]; for (let k = 1; k < P.length; k++) A.push(A[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); const T = A[A.length - 1]; return { T, at: d => { let k = 1; while (k < A.length - 1 && A[k] < d) k++; const t = clamp((d - A[k - 1]) / (A[k] - A[k - 1] || 1)); return [mix(P[k - 1][0], P[k][0], t), mix(P[k - 1][1], P[k][1], t)] } } }); const col = []
    for (let j = -ns; j <= ns; j++) { const s = j < 0 ? 1 : 0, H = h[s], d = Math.abs(j) / ns * H.T, [y, z] = H.at(d); col.push({ x, y, z, e: H.T - d }) } cols.push(col) }
  const M = 2 * ns + 1, nrm = cols.map((col, i) => col.map((c, j) => { const a = cols[Math.max(0, i - 1)][j], b = cols[Math.min(nx, i + 1)][j], u = col[Math.max(0, j - 1)], v = col[Math.min(M - 1, j + 1)], p = [b.x - a.x, b.y - a.y, b.z - a.z], r = [v.x - u.x, v.y - u.y, v.z - u.z], n = [p[2] * r[1] - p[1] * r[2], p[0] * r[2] - p[2] * r[0], p[1] * r[0] - p[0] * r[1]], l = Math.hypot(...n); const o = n.map(v => v / l); return o[1] * (c.y - 46) + o[2] * c.z < 0 ? o.map(v => -v) : o }))
  const P = (i, j, h) => { const c = cols[i][j], n = nrm[i][j], f = .3 * Math.sin(c.x * 1.25 + Math.sign(c.z)) * smooth(9, 0, c.e) * (h > 0 ? 1 : 0); return [c.x + n[0] * (h + f), c.y + n[1] * (h + f), c.z + n[2] * (h + f)] }
  const V = (i, j, h, n2) => { const c = cols[i][j], p = P(i, j, h), n = n2 || nrm[i][j].map((v, k) => v + (k === 0 ? -.34 * Math.cos(c.x * 1.25 + Math.sign(c.z)) * smooth(9, 0, c.e) : 0)), sh = mix(.8, 1, smooth(-.2, .5, n[1])) ; return vert(q, p, n, { c: [1, 1, 1], tint: 1, fur: .38, uv: [(c.x + 60) / 34.7 % 8 / 8 * 8 % 1 === 0 ? 0 : 0, 0] }, cbones([c.x, c.y, 0]), sh) }
  // uv: rows are measured from the hanging edge, so the borders run level
  const uvOf = (i, j) => [(cols[i][j].x - x0) / 34.7 * .84, clamp((372 + 11 - cols[i][j].e / L * 383) / 512, .004, .746)]
  const put = (i, j, h, n) => { const v = V(i, j, h, n), u = uvOf(i, j); q.u[v * 2] = u[0]; q.u[v * 2 + 1] = u[1]; return v }
  const top = cols.map((_, i) => cols[i].map((__, j) => put(i, j, .75)))
  for (let i = 0; i < nx; i++) for (let j = 0; j < M - 1; j++) { const a = top[i][j], b = top[i + 1][j], c = top[i][j + 1], d = top[i + 1][j + 1]; q.i.push(a, c, b, b, c, d) }
  const side = (L2, n) => { const a = L2.map(([i, j]) => put(i, j, .75, n(i, j))), b = L2.map(([i, j]) => put(i, j, -.6, n(i, j))); for (let k = 0; k < L2.length - 1; k++) q.i.push(a[k], b[k], a[k + 1], a[k + 1], b[k], b[k + 1], a[k], a[k + 1], b[k], a[k + 1], b[k + 1], b[k]) }
  const I = [...Array(nx + 1).keys()], J = [...Array(M).keys()]; side(I.map(i => [i, 0]), () => [0, -1, 0]); side(I.map(i => [i, M - 1]), () => [0, -1, 0]); side(J.map(j => [0, j]), () => [-1, 0, 0]); side(J.map(j => [nx, j]), () => [1, 0, 0])
  // make every triangle face outwards
  for (let k = 0; k < top.length ? 1 : 0; k++) for (let t = 0; t < q.i.length; t += 3) { const [a, b, c] = [q.i[t], q.i[t + 1], q.i[t + 2]], g = (v, m) => q.p[v * 3 + m], e1 = [0, 1, 2].map(m => g(b, m) - g(a, m)), e2 = [0, 1, 2].map(m => g(c, m) - g(a, m)), n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; if (n[0] * q.n[a * 3] + n[1] * q.n[a * 3 + 1] + n[2] * q.n[a * 3 + 2] < 0) { q.i[t + 1] = c; q.i[t + 2] = b } }
  const hang = []; for (const s of [0, M - 1]) for (let x = x0 + .8; x < x1; x += 1.72) { const f = (x - x0) / (x1 - x0) * nx, i = Math.min(nx - 1, Math.floor(f)), a = P(i, s, .5), b = P(i + 1, s, .5), t = f - i, p = a.map((v, k) => mix(v, b[k], t)); const k = Math.round((x - x0) / 1.72) % 4, [c, tn] = [[[1, 1, 1], 1], [BLACK, 0], [IVORY, 0], [ORANGE, 0]][k]; hang.push(tassel([p[0], p[1] + .3, p[2]], 4.6 + (k % 2) * 1.5 + Math.abs(Math.sin(x * 3)) * 1.2, .52, c, () => cbones([p[0], p[1], 0]), tn)) }
  return { cloth: q, hang: join(...hang) }
}
// the woven saddlebag in front of the rider's leg, one on each side, with a long fringe
function bags(lo) {
  const F = camel.F, L = [], nx = lo ? 3 : 9, ny = lo ? 4 : 13, X0 = -3.4, X1 = 8.2, Y0 = 52.5, Y1 = 35.5
  for (const s of [1, -1]) {
    const q = part(), raw = []; let zmax = []
    for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) { const x = mix(X0, X1, i / nx), y = mix(Y0, Y1, j / ny); let z = 20; for (let k = 0; k < 90; k++) { const e = F(x, y, z * s); if (e < .03 || z < 2) break; z -= Math.max(.03, e * .7) } zmax[i] = Math.max(zmax[i] || 0, z); row.push([x, y, zmax[i]]) } raw.push(row) }
    const puff = (i, j) => { const u = i / nx, v = j / ny, r = Math.min(1, 4.5 * u * (1 - u) + .12) * Math.min(1, 4.2 * (1 - v) * v + .2); return .9 + 1.7 * Math.sqrt(r) * mix(.55, 1, v) + (fbm(u * 3, v * 3 + 7, s * 2) - .5) * .5 }
    const pos = raw.map((row, j) => row.map(([x, y, z], i) => [x, y, (z + puff(i, j)) * s])), at = (i, j) => pos[clamp(j, 0, ny)][clamp(i, 0, nx)]
    const nr = (i, j) => { const a = at(i - 1, j), b = at(i + 1, j), c = at(i, j - 1), d = at(i, j + 1), u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - c[k]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) * Math.sign(n[2] * s || 1); return n.map(v => v / l) }
    const V = (i, j, p, n) => vert(q, p, n, { c: [1, 1, 1], tint: 1, fur: .38, uv: [(394 + (s > 0 ? i / nx : 1 - i / nx) * 112) / 512, (4 + j / ny * 246) / 512] }, cbones([p[0], Math.max(40, p[1]), 0]))
    const id = pos.map((row, j) => row.map((p, i) => V(i, j, p, nr(i, j)))), tri = (a, b, c) => s > 0 ? q.i.push(a, b, c) : q.i.push(a, c, b)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = id[j][i], b = id[j][i + 1], c = id[j + 1][i], d = id[j + 1][i + 1]; tri(a, c, b); tri(b, c, d) }
    const ring = [...Array(nx).keys()].map(i => [i, 0]).concat([...Array(ny).keys()].map(j => [nx, j]), [...Array(nx).keys()].map(i => [nx - i, ny]), [...Array(ny).keys()].map(j => [0, ny - j])), N = ring.length
    const e = ring.map(([i, j]) => { const p = at(i, j), n = [i === 0 ? -1 : i === nx ? 1 : 0, j === 0 ? 1 : j === ny ? -1 : 0, .2 * s]; return [V(i, j, p, n), V(i, j, [p[0], p[1], p[2] - 2.2 * s], n)] })
    for (let k = 0; k < N; k++) { const [a, b] = e[k], [c, d] = e[(k + 1) % N]; tri(a, c, b); tri(b, c, d) }
    L.push(q)
    const m = lo ? 5 : 12; for (let k = 0; k < m; k++) for (const back of lo ? [0] : [0, 1]) { const u = (k + .5 + back * .5) / (m + .5), i = u * nx, a = at(Math.floor(i), ny), b = at(Math.ceil(i), ny), p = a.map((v, h) => mix(v, b[h], i - Math.floor(i))), [c, tn] = [[IVORY, 0], [[1, 1, 1], 1], [BLACK, 0], [ORANGE, 0], [[1, 1, 1], 1]][(k * 2 + back) % 5]; const len = 9 + Math.abs(Math.sin(k * 2.3 + back)) * 4.5, a0 = [p[0], p[1] + .4, p[2] - (.5 + back * 1) * s], w = lo ? .75 : .55, lean = Math.sin(k * 1.7 + back) * .7; L.push(tube([a0, [a0[0] + lean * .3, a0[1] - len * .5, a0[2]], [a0[0] + lean, a0[1] - len, a0[2] - .6 * s]], t => w * (t < .1 ? .8 : mix(.6, 1.2, t)), t => { const ring = Math.abs(t - .25) < .1; return { c: (ring ? BLACK : c).map(v => v * mix(1, .8, t)), tint: ring ? 0 : tn, fur: .8, flow: 1, uv: PLAIN } }, () => cbones([p[0], 42, 0]), 4, lo ? 2 : 3)) }
  }
  return join(...L)
}
function bridle(lo) {
  const F = camel.F, n = lo ? 12 : 26, ax = (a) => [[-Math.sin(a), Math.cos(a), 0], [0, 0, 1]], L = []
  L.push(band(F, [55.7, 70.4, 0], ...ax(-.42), 1.25, { n, r: 7, rep: 1, off: .2 }), band(F, [46.6, 72.4, 0], ...ax(.32), 1.2, { n, r: 9, rep: 1, off: .2 }))
  for (const s of [1, -1]) { L.push(tube([[55.5, 70.6, 1.9 * s], [52, 71.6, 2.4 * s], [48.8, 71.9, 3 * s], [46.6, 72.6, 2.9 * s]].map(p => skin(F, p)), .34, () => ({ c: [1, 1, 1], tint: 1, uv: PLAIN, fur: .3 }), (t, p) => cbones(p), lo ? 4 : 6, 3)); if (!lo) { const p = skin(F, [46.6, 71.6, 3 * s]); L.push(tassel([p[0], p[1], p[2] + .3 * s], 4.4, .62, [1, 1, 1], () => [[B.head, 1]], 1), tassel([p[0] + 1.1, p[1] - .3, p[2] + .3 * s], 3.4, .5, GOLD, () => [[B.head, 1]])) } }
  // black and coloured pompoms hang all round the headstall and from a cord behind the jaw
  const pom = (p, c, tn, r, b) => { L.push(C.ball(p, [r, r * 1.05, r], [0, 1, 0], a => ({ c: c.map(v => v * mix(1.1, .7, a)), tint: tn, fur: 1, uv: PLAIN }), b, lo ? 5 : 9, lo ? 3 : 6)) }
  const cord = (c, a, r, from, to, n, drop, sz) => { const [U, W] = ax(a); for (let k = 0; k < n; k++) { const t = mix(from, to, n > 1 ? k / (n - 1) : 0), d = [0, 1, 2].map(i => U[i] * Math.cos(t) + W[i] * Math.sin(t)); let h = r; while (F(c[0] + d[0] * h, c[1] + d[1] * h, d[2] * h) > .05 && h > .5) h -= .05; const q = [c[0] + d[0] * (h + .45), c[1] + d[1] * (h + .45), d[2] * (h + .45)], b = cbones([c[0], c[1], 0]), K = k % 3, [col, tn] = K === 1 ? [[1, 1, 1], 1] : [BLACK, 0], len = drop * (K === 1 ? 1.15 : .8); L.push(tube([q, [q[0] + .2, q[1] - len, q[2] * 1.06]], .12, () => ({ c: BLACK, fur: .5, uv: PLAIN }), () => b, 3, 1)); pom([q[0] + .2, q[1] - len - sz * .6, q[2] * 1.06], col, tn, sz, () => b) } }
  L.push(band(F, [43.6, 67.4, 0], ...ax(.42), 1, { n, r: 9, rep: 1, off: .25 }))
  cord([46.6, 72.4, 0], .32, 9, .75, Math.PI - .5, lo ? 2 : 5, 1.5, .85); cord([46.6, 72.4, 0], .32, 9, -.75, -Math.PI + .5, lo ? 2 : 5, 1.5, .85)
  cord([43.6, 67.4, 0], .42, 9, .5, Math.PI * 2 - .5, lo ? 5 : 15, 1.9, 1.02); if (!lo) cord([55.7, 70.4, 0], -.42, 7, Math.PI - .9, Math.PI + .9, 3, 1, .6)
  // pale ropes from the saddle to the front of the chest, then girths
  for (const s of [1, -1]) L.push(tube([[4, 59, 5.6 * s], [9, 54.5, 8.4 * s], [14.5, 50, 7.2 * s], [20, 45.6, 5.4 * s], [23.4, 42.4, 2.6 * s], [24.2, 41.4, 0]].map(p => { const q = skin(F, skin(F, p)), g = C.grad(F, ...q, .3); return q.map((v, i) => v + g[i] * .22) }), .27, () => ({ c: ROPE, fur: .6, uv: PLAIN }), (t, p) => cbones(p), lo ? 4 : 6, lo ? 2 : 5))
  const trunk = body([{ f: (() => { const f = (x, y, z) => camel.F(x, y, z); f.lo = camel.F.lo; f.hi = camel.F.hi; return f })(), k: 0 }]), tb = p => cbones([p[0], p[1], 0])
  L.push(band(trunk, [4.6, 46, 0], [0, 1, 0], [0, 0, 1], 1.7, { n: lo ? 18 : 40, r: 24, off: .25, plain: LEATHER, tint: 0, bones: tb }), band(trunk, [-9.5, 48, 0], [0, 1, 0], [0, 0, 1], 1.5, { n: lo ? 18 : 40, r: 24, off: .25, plain: LEATHER, tint: 0, bones: tb }))
  return join(...L)
}
// the sheepskin the rider sits on
const fleece = body([{ f: loft([[-24.4, 55.4, 0, 1.6, 2.4, 6.6], [-20, 58, 0, 1.9, 2.6, 7.8], [-15, 59, 0, 1.8, 2.8, 8], [-10.6, 60.6, 0, 1.6, 2.8, 7.2], [-8.4, 62, 0, 1.1, 2, 5.8]], { cap: .9 }), k: 0, g: 'a' }, { f: ell(-15.6, 55.4, 7.6, 6.6, 4.4, 2.2, .1, 0, -.35), k: 3, g: 'a' }, { f: ell(-15.6, 55.4, -7.6, 6.6, 4.4, 2.2, .1, 0, .35), k: 3, g: 'a' }], (x, y, z) => (fbm(x * 1.05, y * 1.05, z * 1.05, 2) - .5) * 1.15)
const fleecePaint = (p, n) => { const t = fbm(p[0] * 1.05, p[1] * 1.05, p[2] * 1.05, 2); return { c: mixc(hex('#1b1512'), hex('#4b3a2e'), smooth(.3, .6, t)), fur: 1, uv: PLAIN } }

function reins(z0, sides) {
  const q = []; for (const s of [1, -1]) q.push(tube([[56, 69.8, 2.2 * s], [51, 69.4, 3.5 * s], [45, 68.4, 4 * s], [32, 65.6, 3.9 * s], [14, 66.2, 3.4 * s], [z0[0] + 1, z0[1], z0[2] * s], [z0[0] - 1.6, z0[1] - 1.4, z0[2] * s]], .2, () => ({ c: ROPE, fur: .6, uv: PLAIN }), (t) => { const k = smooth(.12, .84, t), a = s > 0 ? B.foreL : B.foreR; return [[B.head, 1 - k], [a, k]] }, sides, 4)); return q
}

/* ---------- the rider: white dishdasha, kumma cap, khanjar ---------- */
const mirror = L => L.map(p => { const f = p.f, g = (x, y, z) => f(x, y, Math.abs(z)); g.lo = [f.lo[0], f.lo[1], -f.hi[2]]; g.hi = f.hi; return { ...p, f: g } })
const torso = [
  { f: loft([[-15.8, 59.6, 0, 3.6, 3.4, 5.2], [-15.5, 63, 0, 3.1, 3, 4.5], [-14.7, 67.5, 0, 3.3, 3.2, 4.7], [-13.8, 72, 0, 3.3, 3.2, 5.1], [-13.3, 75, 0, 2.7, 2.6, 4.2], [-13, 76.9, 0, 1.75, 1.75, 1.9]], { cap: .6 }), k: 0, g: 'torso' },
  { f: ell(-13.7, 74.1, 4.5, 2.3, 2, 2.2), k: 2, g: 'torso' },
  { f: ell(-17.4, 59.8, 0, 5.4, 2.6, 7), k: 2.6, g: 'hip' }]
const robeParts = [...torso,
  { f: loft([[-13.9, 74.2, 5.2, 2.1, 2.1, 2.1], [-13.1, 70.6, 7.3, 1.85, 1.9, 1.85], [-12, 67.3, 8.5, 1.8, 1.9, 1.8], [-9.2, 67.4, 6.6, 1.75, 1.95, 1.75], [-7, 68.4, 4.4, 1.7, 2.1, 1.75]], { cap: .35 }), k: 1.5, g: 'arm' },
  { f: loft([[-15.5, 60.4, 3.6, 3.3, 3.3, 3.3], [-10.5, 60.8, 8.4, 3, 3, 2.9], [-5.8, 58.6, 11.4, 2.6, 2.6, 2.5], [-6.2, 54, 12.8, 2.4, 2.7, 2.2], [-7.8, 49.6, 13, 2.5, 3.1, 2.1], [-8.6, 46.8, 13, 2.7, 3.6, 2.2]], { cap: .12, up: [1, .2, 0] }), k: 2.4, g: 'leg' }]
const folds = (x, y, z) => {
  const a = Math.abs(z), w = (fbm(x * .22 + 5, y * .1, z * .22, 2) - .5) * 9, n = fbm(x * .3, y * .3, z * .3 + 9, 2) - .5; let d = n * .35
  const arm = smooth(4.8, 6.4, a) * smooth(64.6, 66, y), leg = smooth(8, 10.5, a) * smooth(62, 58, y), body = (1 - arm) * (1 - leg)
  d += body * .13 * Math.sin(Math.atan2(a, x + 14.6) * 7 + w + y * .12) * smooth(77, 73, y)
  d += body * .22 * Math.max(0, Math.sin(y * 1.9 + x * .5 + w)) * smooth(67, 65.4, y) * smooth(61, 63, y)              // gathered above the belt
  d += arm * .2 * Math.sin(y * 1.5 + a * 1.3 - x * .7 + w * .8) * smooth(.9, .2, Math.abs(n) * 2)
  d += leg * (.24 * Math.sin(x * 1.45 + y * .2 + w * .35) + .08 * Math.sin(x * 2.9 - y * .3 + w)) * mix(.1, 1.1, smooth(58, 47, y)) + leg * .07 * Math.sin((a - x) * .6 + w * .25) * smooth(56, 59, y)
  return d
}
const robe = body(mirror(robeParts), folds), robeT = body(mirror(torso), folds)
const human = {
  skin: body(mirror([   // neck, hands, feet
    { f: loft([[-13.2, 75, 0, 1.55, 1.5, 1.5], [-12.9, 78, 0, 1.5, 1.4, 1.4], [-12.6, 80, 0, 1.5, 1.4, 1.4]]), k: 0, g: 'neck' },
    { f: loft([[-8, 68, 5, 1, 1, .8], [-6.4, 68.9, 3.8, .85, .9, .7], [-5.2, 69.3, 3.1, 1.15, 1.25, .62]], { up: [0, 1, 0] }), k: .3, g: 'hand' },
    ...[0, 1, 2, 3].map(i => ({ f: loft([[-4.5 + i * .02, 70.2 - i * .56, 3.3, .3, .3, .3], [-3.5, 70.3 - i * .56, 3, .32, .32, .32], [-3.3, 70.1 - i * .56, 2.3, .29, .29, .29], [-4.2, 69.9 - i * .54, 2.1, .25, .25, .25]]), k: .16, g: 'hand' })), { f: loft([[-5.4, 70.1, 2.8, .4, .4, .36], [-4.5, 70.9, 2.5, .34, .34, .34], [-3.7, 70.8, 2.3, .27, .27, .27]]), k: .25, g: 'hand' },
    { f: loft([[-8.2, 48.5, 13, 1.3, 1.5, 1.2], [-9, 45, 13, 1, 1.1, .95], [-9.2, 43, 13, .95, 1.2, .95]]), k: 0, g: 'foot' },
    { f: loft([[-10.2, 42.2, 13, .9, .7, .95], [-8.2, 42.3, 13.05, 1.15, .7, 1], [-5.8, 41.8, 13.2, .72, .62, 1.2], [-4.4, 41.55, 13.25, .45, .45, 1.05]], { cap: .8 }), k: .9, g: 'foot' }, ...[0, 1, 2, 3, 4].map(i => ({ f: ell(-4.2 - i * .24, 41.5, 12.4 + i * .42, .62 - i * .04, .36, i ? .23 : .34), k: .14, g: 'foot' }))]))
}
const eyeH = [-10.72, 81.75, 1.14]
const head = body(mirror([
  { f: ell(-13.1, 82.3, 0, 3.2, 3.1, 2.58), k: 0, g: 'h' }, { f: loft([[-12.7, 80.6, 0, 1.9, 1.9, 2.35], [-11.7, 79.4, 0, 1.5, 1.3, 1.85], [-10.75, 78.6, 0, .8, .7, .95]], { up: [0, 1, 0] }), k: 1.6, g: 'h' },
  { f: ell(-11, 80.7, 1.25, 1, .8, .75), k: .9, g: 'h' }, { f: loft([[-10.35, 82.7, .35, .4, .4, .5], [-10.4, 82.75, 1.2, .38, .38, .5], [-11, 82.5, 2, .34, .34, .4]], { up: [1, 0, 0] }), k: .7, g: 'h' },
  { f: ell(-10.05, 81.75, 1.18, .55, .52, .72), k: .55, sub: true },
  { f: loft([[-10.35, 81.75, .48, .13, .13, .13], [-10.02, 82.1, .85, .17, .17, .2], [-10, 82.14, 1.35, .17, .17, .2], [-10.45, 81.8, 1.86, .13, .13, .14]], { up: [0, 1, 0] }), k: .1, g: 'h' }, { f: loft([[-10.35, 81.75, .48, .1, .1, .1], [-10.05, 81.4, .9, .12, .12, .14], [-10.05, 81.42, 1.4, .12, .12, .14], [-10.45, 81.8, 1.86, .1, .1, .1]], { up: [0, 1, 0] }), k: .12, g: 'h' },
  { f: loft([[-10.35, 82.5, 0, .38, .4, .42], [-9.8, 81.7, 0, .42, .42, .4], [-9.3, 80.95, 0, .48, .5, .46], [-9.75, 80.5, 0, .4, .4, .5]]), k: .5, g: 'h' }, { f: ell(-9.85, 80.72, .48, .44, .34, .3), k: .22, g: 'h' }, { f: ell(-9.65, 80.32, .3, .2, .16, .16), k: .1, sub: true },
  { f: loft([[-9.92, 79.72, 0, .24, .24, .3], [-10, 79.75, .4, .24, .22, .3], [-10.45, 79.62, .95, .12, .12, .2]], { up: [0, 1, 0] }), k: .2, g: 'h' }, { f: loft([[-10, 79.18, 0, .28, .26, .3], [-10.1, 79.2, .42, .24, .22, .3], [-10.45, 79.45, .9, .1, .1, .2]], { up: [0, 1, 0] }), k: .22, g: 'h' }, { f: loft([[-9.7, 79.48, 0, .05, .05, .3], [-9.85, 79.48, .5, .05, .05, .3], [-10.25, 79.54, 1, .05, .05, .3]], { up: [0, 1, 0] }), k: .09, sub: true },
  { f: ell(-13.1, 81.2, 2.62, .78, 1.12, .32, .15, -.3), k: .25, g: 'h' }, { f: ell(-12.9, 81.35, 3, .42, .72, .22, .15, -.3), k: .2, sub: true }]))
const SK = hex('#b67c52'), HAIR = hex('#1d1310')
function skinPaint(p, n) { const [x, y, z] = p, a = Math.abs(z), t = fbm(x * .8, y * .8, z * .8); let c = SK.map(v => v * (.93 + t * .14)), gloss = .1
  if (y < 45 && y > 41) { if (Math.abs(x + 7.2) < .55 && n[1] > -.2 || Math.abs(x + 5.4 - (a - 13.2) * .3) < .3 && n[1] > 0) c = LEATHER } if (x < -10 && y < 42.6) c = LEATHER; return { c, gloss, fur: 0, uv: PLAIN } }
function headPaint(p, n) {
  const [x, y, z] = p, a = Math.abs(z); let c = SK.map(v => v * (.96 + fbm(x, y, z) * .08)), gloss = .1, fur = 0; const put = (t, q) => { c = mixc(c, q, clamp(t)) }
  put(smooth(1.1, .3, Math.hypot(x + 10.6, y - 80.6, a - 1.6)) * .22, hex('#b4583c')); put(smooth(.34, .1, Math.abs(y - 79.45 - (a > .6 ? (a - .6) * .15 : 0))) * smooth(1, .75, a) * (x > -10.7 ? 1 : 0) * .7, hex('#8a4334'))
  put(smooth(.27, .12, Math.abs(y - 82.72 + (a - 1.1) ** 2 * .22)) * smooth(.2, .45, a) * smooth(2.15, 1.75, a) * (x > -11.4 ? .92 : 0), HAIR)
  const hair = Math.max(smooth(-12.6, -13.3, x) * smooth(79, 80, y), smooth(82.8, 83.4, y)) * (Math.hypot(x + 13, y - 81.2) < 1.3 && a > 2.45 ? 0 : 1); if (hair > .4) { fur = .8; gloss = 0 } put(hair, HAIR)
  put(smooth(.14, .02, Math.abs(y - 82.06 + (a - 1.1) ** 2 * .35)) * smooth(.4, .55, a) * smooth(1.95, 1.75, a) * (x > -10.7 ? .85 : 0), HAIR)
  return { c, gloss, fur, uv: PLAIN }
}
const eyes = n => join(...[1, -1].map(s => C.ball([-10.82, 81.74, 1.13 * s], [.64, .53, .63], [1, -.02, .06 * s], a => ({ c: a < .24 ? hex('#060403') : a < .27 ? hex('#1d100a') : a < .5 ? hex('#4a2a16') : a < .56 ? hex('#22140d') : hex('#f1ece4'), gloss: .8, uv: PLAIN }), fixed(B.rhead), n, n > 8 ? 16 : 7)), ...(n > 8 ? [1, -1].map(s => C.ball([-10.19, 81.86, 1.13 * s + .12], [.05, .06, .06], [1, 0, 0], () => ({ c: [1, 1, 1], gloss: 1, uv: PLAIN }), fixed(B.rhead), 6, 4)) : []))
// the kumma: an embroidered cap, turned as rings
function kumma(n) {
  const q = part(), R = [[82.75, 1.0, .5, 0], [82.6, 1.035, .6, 0], [82.75, 1.05, .8, 0], [84.2, 1.035, .98, 0], [85.9, .985, .97, 0], [85.9, .985, .9, 1], [86.35, .945, .4, 1], [86.5, .84, .1, 1], [86.45, 0, 0, 1]]
  R.forEach(([y, r, h, top]) => { for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, ca = -Math.cos(a), sa = Math.sin(a), nl = Math.hypot(ca, sa * 1.2) || 1, sq = Math.sqrt(1 - h * h); vert(q, [-13.1 + ca * r * 3.32, y + .22 * Math.sin(a * 2 + 1.4) * (y < 83 ? 1 : .3), sa * r * 2.76], [ca / nl * h, y < 82.7 ? -sq : sq, sa * 1.2 / nl * h], top ? { c: hex('#f8f3e8'), fur: .2, uv: PLAIN } : { c: [1, 1, 1], tint: 1, fur: .15, uv: [.004 + i / n * .85, (450 + clamp((85.9 - y) / 3.2) * 60) / 512] }, [[B.rhead, 1]]) } })
  const m = n + 1; for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * m + i; q.i.push(a, a + 1, a + m, a + 1, a + m + 1, a + m) } return q
}
const neckline = (F, c, r, paint, b, n = 24) => { const P = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, d = [Math.cos(a), 0, Math.sin(a)]; let k = r + 1.4; while (k > .8 && F(c[0] + d[0] * k, c[1], c[2] + d[2] * k) > .17) k -= .02; P.push([c[0] + d[0] * k, c[1], c[2] + d[2] * k]) } return tube(P, .27, () => paint, b, 6, 1) }
const ring = (c, rx, rz, r, paint, b, n = 20) => { const P = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; P.push([c[0] + Math.cos(a) * rx, c[1] + Math.cos(a) * -.16, c[2] + Math.sin(a) * rz]) } return tube(P, r, () => paint, b, 6, 1) }
const front = (F, y, z, o = .15) => { let x = -4; while (F(x, y, z) > o && x > -16) x -= .03; return [x, y, z] }
function arm(x, y, z, o, w) { const s = z >= 0 ? B.armL : B.armR, a = Math.abs(z), up = smooth(4.4, 6.4, a + (74 - y) * .22), fo = smooth(1.4, -1.4, (-12 - x) * .9 + (a - 8.6) * .5 + (67.2 - y) * -.2); o.push([B.rchest, w * (1 - up)], [s, w * up * (1 - fo)], [s + 1, w * up * fo]) }
function robeBones(p, G) { const [x, y, z] = p, o = [], m = Math.min(...Object.values(G).map(g => g.d)); for (const k in G) { const w = Math.exp(-Math.max(0, G[k].d - m) / .7); if (w < .01) continue; if (k === 'torso') { const t = smooth(60, 65, y); o.push([B.rider, w * (1 - t)], [B.rchest, w * t]) } else if (k === 'hip') o.push([B.rider, w]); else if (k === 'leg') { const t = smooth(5, 10, Math.abs(z)); o.push([B.rider, w * (1 - t)], [B.body, w * t]) } else arm(x, y, z, o, w) } const u = {}; for (const [b, w] of o) u[b] = (u[b] || 0) + w; return Object.entries(u).map(([b, w]) => [+b, w]) }
const skinBones = p => p[1] < 55 ? [[B.body, 1]] : p[1] > 73 ? [[B.rhead, smooth(76, 79, p[1])], [B.rchest, 1 - smooth(76, 79, p[1])]] : [[p[2] > 0 ? B.foreL : B.foreR, 1]]
const robePaint = p => { return { c: mixc(hex('#fdfaf3'), hex('#f0ece4'), fbm(p[0] * .3, p[1] * .3, p[2] * .3)), fur: .13, uv: PLAIN } }

/* ---------- the robot jockey: a small racing robot in silks ---------- */
const DK = hex('#2f363d'), MET = hex('#8b959c')
const rshirtParts = [{ f: loft([[-15.8, 63, 0, 3.1, 3, 3.9], [-15.4, 66, 0, 3.2, 3.2, 4], [-14.7, 70, 0, 3.4, 3.2, 4.6], [-14.2, 72.4, 0, 2.8, 2.7, 4], [-14, 73.8, 0, 1.7, 1.7, 2]], { cap: .5 }), k: 0, g: 'torso' }, { f: loft([[-14.2, 71.6, 4.4, 2, 2, 1.9], [-13.4, 69, 6.6, 1.8, 1.8, 1.7], [-12, 67.2, 7.8, 1.75, 1.85, 1.7], [-10.4, 67.4, 7, 1.6, 1.8, 1.6]], { cap: .35 }), k: 1.6, g: 'arm' }], rfold = (x, y, z) => { const a = Math.abs(z), w = (fbm(x * .22 + 5, y * .1, z * .22, 2) - .5) * 9, arm = smooth(4, 5.4, a); return (1 - arm) * .14 * Math.sin(Math.atan2(a, x + 15) * 6 + w + y * .3) + arm * .22 * Math.sin(y * 1.6 + a * 1.3 - x * .7 + w * .8) }
const rshirt = body(mirror(rshirtParts), rfold)
const rhard = body(mirror([{ f: rbox(-15.8, 61, 0, 4.4, 1.9, 3.9, 1), k: 0, g: 'base' }, { f: rbox(-15.8, 57.6, 7.2, 3.2, 3.4, .5, .4), k: .5, g: 'base' }, { f: ell(-15.8, 60.8, 0, .1, 6, 6), k: .15, sub: true },
  { f: rbox(-19.6, 67.4, 0, 1.4, 3.2, 2.7, .55), k: 0, g: 'chest' }, ...[0, 1, 2].map(i => ({ f: rbox(-21, 65.3 + i * .75, 0, .4, .17, 1.8, .1), k: .05, sub: true })), { f: loft([[-14, 72.5, 0, 1.2, 1.2, 1.2], [-13.8, 75, 0, 1.1, 1.1, 1.1]]), k: .2, g: 'neck' },
  { f: loft([[-11.4, 67.2, 7.4, .8, .8, .8], [-8.4, 68, 5.6, .72, .72, .72], [-6.6, 68.8, 4, .85, .85, .8]]), k: .1, g: 'hand' }, { f: ell(-9.6, 67.7, 6.3, 1.05, 1.05, 1.05), k: .15, g: 'hand' }, { f: loft([[-6.4, 69.4, 4.1, .5, .5, .7], [-4.6, 70, 3.4, .42, .42, .6], [-3.9, 69.3, 3, .3, .3, .5]]), k: .15, g: 'hand' }, { f: loft([[-6.4, 68.3, 4.1, .5, .5, .7], [-4.8, 67.8, 3.4, .42, .42, .6], [-4.1, 68.4, 3, .3, .3, .5]]), k: .15, g: 'hand' }]))
const rhelm = body([{ f: ell(-13.6, 77.8, 0, 3.7, 3.5, 3.25), k: 0, g: 'a' }, { f: loft([[-12.6, 75.6, 0, 1.5, 1.2, 2.7], [-10.6, 75.4, 0, 1.2, 1, 1.9]], { up: [0, 1, 0] }), k: 1.2, g: 'a' }, { f: ell(-9.6, 78, 0, 2.2, 1.5, 3.1), k: .3, sub: true }, { f: loft([[-11.6, 80.2, 0, .32, .32, 2.7], [-8.6, 80, 0, .26, .26, 2.3]], { up: [0, 1, 0], cap: .8 }), k: .5, g: 'a' }])
const rstripe = body([{ f: loft([[-17.35, 76.6, 0, .22, .3, .8], [-16.9, 79.4, 0, .22, .3, .85], [-14.2, 81.3, 0, .22, .3, .85], [-11.4, 80.75, 0, .22, .3, .8]], { cap: .5 }), k: 0, g: 'a' }])
const rvisor = body([{ f: ell(-12.9, 77.9, 0, 3.05, 2.2, 2.85), k: 0, g: 'a' }])
const TINT = (c, o) => ({ c, tint: 1, uv: PLAIN, ...o })
const rshirtPaint = () => TINT([1, 1, 1], { fur: .14 }), WHITE = { c: hex('#f7f4ec'), fur: .14, uv: PLAIN }
function rhardPaint(p, n) { const [x, y, z] = p, a = Math.abs(z); let c = DK, gloss = .45; if (y < 62.9 && y > 59.2 && a < 4) c = n[1] > .7 ? DK : MET; if (a > 7) c = [.03, .035, .04]; if (x < -18 && y > 63) { c = DK; } if (y > 66 && x > -12 && Math.hypot(x + 9.6, y - 67.7, a - 6.3) < 1.12) c = GOLD; else if (y > 66 && x > -11.6) c = MET; return { c, gloss, uv: PLAIN } }
const rhelmPaint = () => TINT([1, 1, 1], { gloss: .5 }), rvisorPaint = () => ({ c: hex('#0a0e14'), gloss: .9, uv: PLAIN })

/* ---------- people on foot: standing, and sitting with crossed legs ---------- */
const DY = -33.4, SDY = -55.6                                                  // where the rider's head goes on a standing and on a sitting person
const standP = [
  { f: loft([[0, 43.4, 0, 1.7, 1.7, 1.8], [-.2, 41.4, 0, 2.6, 2.6, 4.1], [-.5, 38, 0, 3.2, 3.1, 4.9], [-.7, 33, 0, 3.1, 3, 4.4], [-.7, 27, 0, 3.2, 3.3, 4.6], [-.6, 18, 0, 3.5, 3.5, 4.8], [-.4, 8, 0, 3.8, 3.9, 5.1], [-.3, 1.6, 0, 4, 4.1, 5.4]], { cap: .1 }), k: 0, g: 'a' }, { f: ell(-.4, 40.4, 4.4, 2.2, 1.9, 2.1), k: 1.8, g: 'a' },
  { f: loft([[-.5, 40.4, 5.1, 2, 2, 1.95], [-.8, 35, 6.9, 1.7, 1.75, 1.7], [.2, 29.4, 7.5, 1.65, 1.7, 1.6], [1.6, 25, 7.2, 1.7, 1.8, 1.7]], { cap: .2 }), k: 1.1, g: 'a' }]
const sitP = [
  { f: loft([[0, 21.2, 0, 1.7, 1.7, 1.8], [-.2, 19.2, 0, 2.6, 2.6, 4.1], [-.5, 15.8, 0, 3.2, 3.1, 4.9], [-.9, 11, 0, 3.2, 3, 4.5], [-1.2, 5.5, 0, 3.8, 3.8, 5.4], [-1, 2.4, 0, 4.4, 4.2, 6.2]], { cap: .4 }), k: 0, g: 'a' }, { f: ell(-.4, 18.2, 4.4, 2.2, 1.9, 2.1), k: 1.8, g: 'a' },
  { f: loft([[-.5, 18.2, 5.1, 2, 2, 1.95], [-.6, 13.4, 7.2, 1.75, 1.75, 1.7], [1.6, 9.6, 8, 1.7, 1.7, 1.6], [5, 7.8, 7.2, 1.65, 1.7, 1.6]], { cap: .2 }), k: 1.1, g: 'a' },
  { f: loft([[-1, 3.2, 3.6, 3, 3, 3], [3, 3.3, 8.2, 2.6, 3, 2.7], [6.2, 2.9, 9.2, 2.2, 2.6, 2.2]], { up: [0, 1, 0] }), k: 2, g: 'a' }, { f: loft([[6.4, 2.4, 8.4, 2, 2.2, 2], [7.2, 2, 4, 1.9, 1.9, 1.9], [6.8, 1.9, 0, 1.8, 1.8, 1.8]], { up: [0, 1, 0] }), k: 1.6, g: 'a' }]
// the falconer: one arm hangs, the other is held out to the front with a long leather glove
const flip = p => { const f = p.f, g = (x, y, z) => f(x, y, -z); g.lo = [f.lo[0], f.lo[1], -f.hi[2]]; g.hi = [f.hi[0], f.hi[1], -f.lo[2]]; return { ...p, f: g } }
const holdP = [...mirror(standP.slice(0, 2)), flip(standP[2]), { f: loft([[-.5, 40.4, 5.1, 2, 2, 1.95], [-1, 36.6, 7.1, 1.85, 1.85, 1.75], [.2, 33.9, 7.9, 1.8, 1.9, 1.75], [3.6, 33.5, 7.7, 1.7, 1.9, 1.7]], { cap: .2 }), k: 1.1, g: 'a' }]
const cuff = [{ f: loft([[1.6, 33.4, 7.8, 2.5, 3, 2.45], [3.4, 33.6, 7.7, 2.3, 2.5, 2.25], [5.8, 33.8, 7.5, 1.85, 1.9, 1.8], [7.4, 33.9, 7.4, 1.6, 1.65, 1.6]], { up: [0, 1, 0], cap: .1 }), k: 0, g: 'cuff' }]
const fist = [{ f: loft([[6.8, 33.9, 7.4, 1.65, 1.7, 1.6], [8.4, 33.9, 7.4, 2, 2, 1.55], [10, 33.8, 7.3, 1.9, 2, 1.5]], { up: [0, 1, 0] }), k: 0, g: 'f' }, ...[0, 1, 2, 3].map(i => ({ f: loft([[8.8, 35.2 - i * .98, 8.5], [10.9, 35.15 - i * .98, 8.55], [11.9 - i * .12, 35.05 - i * .98, 7.2], [11.1 - i * .12, 35 - i * .98, 5.9], [9.7, 34.9 - i * .95, 5.8]].map(q => [...q, .62, .62, .64])), k: .28, g: 'f' })), { f: loft([[7.9, 34.8, 6.2, .75, .75, .75], [9.4, 35.9, 6.3, .74, .74, .74], [11, 36, 6.9, .6, .6, .66]]), k: .4, g: 'f' }]
const crease = (x, y, z) => mix(.035, .1, smooth(5.6, 7.4, x)) * Math.sin(x * 3.1 + fbm(x * .8, y * .8, z * .8, 2) * 7) * smooth(9, 7, x) + (fbm(x * 1.6 + 3, y * 1.6, z * 1.6, 2) - .5) * mix(.08, .2, smooth(5.6, 7.4, x))
const SUEDE = hex('#74442f'), GLOVE = hex('#2c211d')
const cuffPaint = p => { const k = .9 + fbm(p[0] * 1.3, p[1] * 1.3, p[2] * 1.3, 3) * .2, hem = p[0] < 1.95 || Math.abs(p[0] - 2.7) < .09 || p[0] > 6.5; return { c: (hem ? GLOVE.map(v => v * 1.5) : SUEDE).map(v => v * k), gloss: hem ? .3 : .12, uv: PLAIN } }
const fistPaint = p => ({ c: GLOVE.map(v => v * (.85 + fbm(p[0] * 2, p[1] * 2, p[2] * 2, 2) * .5)), gloss: .34, uv: PLAIN })
const drape = (sit) => (x, y, z) => { const a = Math.abs(z), w = (fbm(x * .22 + 5, y * .08, z * .22, 2) - .5) * 9, low = sit ? smooth(9, 3, y) : smooth(30, 6, y), arm = smooth(4.9, 6.2, a) * smooth(sit ? 6 : 22, sit ? 9 : 26, y); return (1 - arm) * mix(.12, sit ? .3 : .34, low) * Math.sin(Math.atan2(z, x + .5) * 9 + w + y * .03) * smooth(sit ? 21 : 43, sit ? 17 : 39, y) + arm * .17 * Math.sin(y * 1.5 + a * 1.2 + w * .8) }
const standS = [{ f: loft([[2, 24.4, 7.1, .8, .8, .85], [2.6, 22.4, 6.9, .8, .85, 1.05], [2.9, 20.4, 6.7, .5, .55, .85]]), k: 0, g: 'a' }, { f: loft([[-1.6, .9, 2.4, .9, .8, 1], [2, .9, 2.6, 1, .8, 1.1], [5, .6, 2.9, .6, .5, 1]], { up: [0, 1, 0] }), k: .3, g: 'a' }, { f: loft([[-.2, 41, 0, 1.45, 1.45, 1.4], [.4, 45, 0, 1.4, 1.4, 1.35]]), k: 0, g: 'a' }]
const holdS = [flip(standS[0]), ...mirror(standS.slice(1))]
const sitS = [{ f: loft([[4.6, 7.8, 7.2, .8, .8, .85], [6.6, 7, 6.8, .75, .85, 1.05], [8.4, 5.8, 6.6, .5, .55, .85]], { up: [0, 1, 0] }), k: 0, g: 'a' }, { f: loft([[-.2, 19, 0, 1.45, 1.45, 1.4], [.4, 23, 0, 1.4, 1.4, 1.35]]), k: 0, g: 'a' }]
const cloth = p => ({ c: [1, 1, 1], coat: 1, fur: .12, uv: PLAIN }), shift = (o, dy) => { for (let i = 0; i < o.p.length; i += 3) { o.p[i] += 13; o.p[i + 1] += dy } return o }

exports.build = async (put, only) => {
  const S = async (F, o) => C.sculpt(F, { h: .2, cw: 1, ao: .8, ...o }), want = k => !only || only.includes(k)
  if (want('tack')) { const [f0, f1] = await S(fleece, { h: .26, tris: [1700, 300], paint: fleecePaint, bones: fixed(B.body), cw: .2 }), b0 = blanket(26, 17), b1 = blanket(9, 7); put('tack0', join(b0.cloth, b0.hang, bags(false), bridle(false), f0)); put('tack1', join(b1.cloth, bags(true), bridle(true), f1)) }
  if (want('human')) {
    const [r0, r1] = await S(robe, { h: .2, tris: [4600, 900], paint: robePaint, bones: robeBones, cw: .1 }), [s0, s1] = await S(human.skin, { h: .1, tris: [2000, 320], paint: skinPaint, bones: skinBones }), [h0, h1] = await S(head, { h: .085, tris: [3300, 340], paint: headPaint, bones: fixed(B.rhead), ne: .05, ao: .55 })
    const wb = p => { const t = smooth(60, 65, p[1]); return [[B.rider, 1 - t], [B.rchest, t]] }, belt = n => band(robeT, [-15.3, 64.2, 0], [1, 0, 0], [0, 0, 1], 1.5, { n, r: 9, rep: 1, off: .16, bones: wb }), collar = n => neckline(robeT, [-12.98, 77.45, 0], 1.95, TINT([1, 1, 1], { fur: .3 }), fixed(B.rchest), n), at = (y, z, o) => front(robeT, y, z, o)
    const sheath = tube([at(68.2, -.6, .7), at(66.8, -.5, .7), at(65.8, -.4, .7), at(63.6, -.3, .75), at(62.3, .3, .7), at(61.8, 1.5, .5)], t => t < .05 ? .75 : t < .22 ? .42 : t < .34 ? .8 : mix(.72, .26, (t - .34) / .66), t => ({ c: t < .3 ? hex('#4a2d1c') : t > .5 && t < .57 || t > .7 && t < .76 ? GOLD : SILVER, gloss: .75, uv: PLAIN }), fixed(B.rchest), 7, 3), farakha = tassel(at(74.6, 1, .5), 4.4, .3, [1, 1, 1], fixed(B.rchest), 1)
    const cane = tube([[-7.6, 65.6, 3.5], [-4.6, 69.6, 2.9], [0, 75.6, 3.6], [5, 81.4, 5]], t => mix(.24, .13, t), () => ({ c: hex('#b98a4c'), gloss: .35, uv: PLAIN }), fixed(B.foreL), 6, 4), hand = [-4.6, 69.4, 2.9]
    put('human0', join(r0, s0, h0, eyes(14), kumma(36), belt(34), collar(24), sheath, farakha, cane, ...reins(hand, 5))); put('human1', join(r1, s1, h1, kumma(12), belt(12), cane, ...reins(hand, 3)))
  }
  if (want('robot')) {
    const rb = p => { const y = p[1], a = Math.abs(p[2]); return y < 63 || a > 6.5 && y < 62 ? [[B.rider, 1]] : y > 74.6 ? [[B.rhead, 1]] : p[0] < -18 || y > 71 && a < 2 ? [[B.rchest, 1]] : [[p[2] > 0 ? B.foreL : B.foreR, 1]] }
    const [r0, r1] = await S(rshirt, { tris: [2200, 460], paint: rshirtPaint, bones: robeBones }), [d0, d1] = await S(rhard, { h: .14, tris: [2300, 400], paint: rhardPaint, bones: rb }), [h0, h1] = await S(rhelm, { h: .15, tris: [1300, 260], paint: rhelmPaint, bones: fixed(B.rhead), ao: .5 }), [t0, t1] = await S(rstripe, { h: .12, tris: [500, 80], paint: () => ({ c: WHITE.c, gloss: .5, uv: PLAIN }), bones: fixed(B.rhead), ao: 0 }), [v0, v1] = await S(rvisor, { tris: [360, 70], paint: rvisorPaint, bones: fixed(B.rhead), ao: 0, cw: 2 })
    const ant = [tube([[-20, 70.4, -1.4], [-20.2, 78, -1.6], [-20.8, 86, -1.8]], t => mix(.24, .1, t), () => ({ c: DK, gloss: .4, uv: PLAIN }), fixed(B.rchest), 5, 4), tube([[-20.75, 85.3, -1.8], [-20.8, 86, -1.8], [-20.85, 86.8, -1.8]], t => .62 * Math.sin(Math.PI * clamp(t, .06, .94)), () => ({ c: hex('#ff4a3a'), gloss: .8, uv: PLAIN }), fixed(B.rchest), 8, 4)]
    const torsoR = body(mirror(rshirtParts.slice(0, 1)), rfold), sash = n => { const a = .5, U = [Math.cos(0), 0, 0], V = [0, Math.sin(a), Math.cos(a)]; return band(torsoR, [-14.9, 68.2, 0], U, V, 1.7, { n, r: 8, off: .12, plain: WHITE.c, tint: 0, bones: fixed(B.rchest) }) }
    const bits = [ring([-13.9, 73.7, 0], 2, 2.2, .42, WHITE, fixed(B.rchest)), ...[1, -1].flatMap(s => [ring([-10.35, 67.45, 6.95 * s], .1, .1, .1, WHITE, fixed(s > 0 ? B.foreL : B.foreR), 4), C.ball([-9.95, 78, 1.12 * s], [.16, .62, .5], [1, 0, .25 * s], a => ({ c: a < .55 ? hex('#e8ffff') : hex('#4fe3f5'), gloss: .4, uv: PLAIN }), fixed(B.rhead), 12, 8), C.ball([-21.02, 69.2, 1.2 * s], [.2, .4, .4], [-1, 0, 0], () => ({ c: hex(s > 0 ? '#4dff8a' : '#ff5a4a'), gloss: .6, uv: PLAIN }), fixed(B.rchest), 9, 6)])]
    const whip = tube([[-6.6, 67, 4.4], [-4.6, 69.4, 3.6], [-1, 76, 4.6], [.6, 82, 6]], t => mix(.26, .1, t), () => ({ c: DK, gloss: .4, uv: PLAIN }), fixed(B.foreL), 5, 4), hand = [-4.8, 68.9, 3.3]
    put('robot0', join(r0, d0, h0, v0, t0, sash(34), ...bits, ...ant, whip, ...reins(hand, 5))); put('robot1', join(r1, d1, h1, v1, t1, sash(12), ant[0], whip, ...reins(hand, 3)))
  }
  if (want('person')) {
    const heads = await S(head, { h: .1, tris: [1000, 60], paint: headPaint, bones: fixed(0), ne: .06, ao: .5 }), hands = p => ({ c: p[1] < 1.6 && p[1] < 3 ? LEATHER : SK, gloss: .1, uv: PLAIN })
    for (const [name, P, K, dy, sit, H] of [['person', mirror(standP), mirror(standS), DY, false, 43.6], ['falconer', holdP, holdS, DY, false, 43.6], ['sitter', mirror(sitP), mirror(sitS), SDY, true, 21.4]]) {
      const rb = body(P, drape(sit)), [a, a1] = await S(rb, { h: .22, tris: [1400, 90], paint: cloth, bones: fixed(0), cw: 0 }), [b, b1] = await S(body(K), { h: .16, tris: [420, 16], paint: hands, bones: fixed(0) })
      const extra = [neckline(rb, [.04, H + .35, 0], 1.95, TINT([1, 1, 1], { fur: .3 }), fixed(0), 16), tassel((() => { const y = H - 2.2; let x = 9; while (rb(x, y, 1) > .4 && x > -4) x -= .03; return [x, y, 1] })(), 4.2, .28, [1, 1, 1], fixed(0), 1)]
      put(name, join(a, b, ...extra, shift(join(C.join(heads[0]), eyes(10), kumma(24)), dy))); if (name === 'person') put('crowd', join(a1, b1, shift(join(heads[1], kumma(5)), dy)))
    }
    // the glove is a model of its own: the picture of the falcon shows it close up
    const [g] = await S(body(cuff, crease), { h: .1, tris: [2200], paint: cuffPaint, bones: fixed(0), cw: 1.5 }), [f] = await S(body(fist, crease), { h: .1, tris: [1500], paint: fistPaint, bones: fixed(0), cw: .2 })
    const brass = { c: hex('#c9a24a'), gloss: .8, uv: PLAIN }, D = [...Array(13).keys()].map(i => { const a = i / 12 * Math.PI * 2; return [4.1 + Math.cos(a) * .55, 32.5 + Math.sin(a) * .55, 9.9 + Math.sin(a) * .25] })
    put('glove', join(g, f, tube(D, () => .11, () => brass, fixed(0), 6, 1), tube([[3.5, 33.1, 9.9], [4.1, 33.15, 10.02], [4.7, 33.1, 9.85]], () => .22, () => ({ c: SUEDE.map(v => v * .6), gloss: .2, uv: PLAIN }), fixed(0), 6, 2), tube([[10.2, 32.2, 8.9], [10.6, 30.8, 9.4], [10.5, 29.2, 9.2]], () => .17, () => ({ c: GLOVE.map(v => v * 1.6), gloss: .3, uv: PLAIN }), fixed(0), 5, 4)))
  }
}
