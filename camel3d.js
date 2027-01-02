/* Najm Al Sahra: the 3D camels and riders. Unpacks models3d.js, shades fur and cloth, and moves the skeleton.
   Used only by view3d.js; like it, this file only draws. */
{
const X = globalThis.THREE, D = globalThis.NajmModels
if (X && D) {
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647

/* ---------- unpacking ---------- */
const geos = {}
function geo(name) {
  if (geos[name]) return geos[name]
  const m = D[name], s = atob(m.d), a = new Uint8Array(s.length); for (let i = 0; i < a.length; i++) a[i] = s.charCodeAt(i)
  const b = a.buffer, n = m.n, g = new X.BufferGeometry(), raw = new Uint16Array(b, 0, n * 3), p = new Float32Array(n * 3); for (let i = 0; i < p.length; i++) p[i] = m.lo[i % 3] + raw[i] * m.s
  let q = n * 6; const uv = new Uint16Array(b, q, n * 2); q += n * 4; const ix = new Uint16Array(b, q, m.i); q += m.i * 2
  g.setAttribute('position', new X.BufferAttribute(p, 3)); g.setAttribute('aU', new X.BufferAttribute(uv, 2, true)); g.setIndex(new X.BufferAttribute(ix, 1))
  const nr = new Int8Array(n * 4), src = new Int8Array(b, q, n * 3); for (let i = 0; i < n; i++) { nr[i * 4] = src[i * 3]; nr[i * 4 + 1] = src[i * 3 + 1]; nr[i * 4 + 2] = src[i * 3 + 2] } q += n * 3; g.setAttribute('normal', new X.BufferAttribute(nr, 4, true))
  for (const [k, nn] of [['aC', true], ['aM', true], ['skinWeight', true], ['skinIndex', false]]) { g.setAttribute(k, new X.BufferAttribute(new Uint8Array(b, q, n * 4), 4, nn)); q += n * 4 }
  g.boundingSphere = new X.Sphere(new X.Vector3(4, 46, 0), 78); return geos[name] = g
}

/* ---------- textures drawn by the game: hair strands and the woven patterns ---------- */
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c }
let fur = null, weave = null, linen = null, curls = null
// turns a grey picture into slopes (red, green) and height (blue)
function relief(c, k) { const w = c.width, x = c.getContext('2d'), im = x.getImageData(0, 0, w, w), d = im.data, h = new Float32Array(w * w), m = w - 1; for (let i = 0; i < h.length; i++) h[i] = d[i * 4]; for (let y = 0; y < w; y++) for (let q = 0; q < w; q++) { const i = y * w + q; d[i * 4] = clamp(128 + (h[y * w + (q + 1 & m)] - h[y * w + (q + m & m)]) * k, 0, 255); d[i * 4 + 1] = clamp(128 + (h[(y + 1 & m) * w + q] - h[(y + m & m) * w + q]) * k, 0, 255); d[i * 4 + 2] = h[i] } x.putImageData(im, 0, 0); const t = new X.CanvasTexture(c); t.flipY = false; t.wrapS = t.wrapT = X.RepeatWrapping; t.anisotropy = 2; return t }
function textures() {
  fur = relief(canvas(512, 512, (c, w, h) => {            // strands run down the picture, in locks; it repeats without a seam
    c.fillStyle = '#6e6e6e'; c.fillRect(0, 0, w, h); c.lineCap = 'round'
    const hair = (x, y, l, b, g, a, t) => { c.strokeStyle = `rgba(${g},${g},${g},${a})`; c.lineWidth = t; for (const ox of [0, -w, w]) for (const oy of [0, -h]) { if (x + ox < -20 || x + ox > w + 20 || y + oy + l < 0) continue; c.beginPath(); c.moveTo(x + ox, y + oy); c.quadraticCurveTo(x + ox + b * .15, y + oy + l * .5, x + ox + b, y + oy + l); c.stroke() } }
    for (let i = 0; i < 620; i++) { const g = Math.round(rnd() * 190); hair(rnd() * w, rnd() * h, 50 + rnd() * 70, (rnd() - .5) * 26, g, .1, 6 + rnd() * 9) }
    for (let i = 0; i < 900; i++) { const x = rnd() * w, y = rnd() * h, l = 26 + rnd() * 46, b = (rnd() - .5) * 18; for (let k = 0; k < 9; k++) { const g = Math.round(40 + rnd() * 215); hair(x + (rnd() - .5) * 11, y + rnd() * 12, l, b + (rnd() - .5) * 5, g, .2 + rnd() * .3, .7 + rnd() * 1.1) } }
  }), .5)
  linen = relief(canvas(128, 128, (c, w, h) => {           // threads going over and under
    const n = 16, s = w / n; c.fillStyle = '#3c3c3c'; c.fillRect(0, 0, w, h)
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (x + y) % 2, e = 170 + rnd() * 70, g = v ? c.createLinearGradient(x * s, 0, x * s + s, 0) : c.createLinearGradient(0, y * s, 0, y * s + s); for (const [t, k] of [[0, .35], [.5, 1], [1, .35]]) { const q = Math.round(e * k); g.addColorStop(t, `rgb(${q},${q},${q})`) } c.fillStyle = g; v ? c.fillRect(x * s + .5, y * s - 1, s - 1, s + 2) : c.fillRect(x * s - 1, y * s + .5, s + 2, s - 1) }
  }), .5)
  curls = relief(canvas(256, 256, (c, w, h) => {           // small woolly rings
    c.fillStyle = '#555'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const x = rnd() * w, y = rnd() * h, r = 4 + rnd() * 9, g = Math.round(60 + i / 1500 * 170 + rnd() * 25), a = rnd() * TAU; c.lineWidth = 1.4 + rnd() * 1.6; for (const ox of [0, -w, w]) for (const oy of [0, -h, h]) { if (x + ox < -14 || x + ox > w + 14 || y + oy < -14 || y + oy > h + 14) continue; for (const [d, q] of [[1.2, g * .35], [0, g]]) { c.strokeStyle = `rgba(${q | 0},${q | 0},${q | 0},.6)`; c.beginPath(); c.arc(x + ox + d, y + oy + d, r, a, a + 4.6); c.stroke() } } }
  }), .5)
  // red = the camel's own colour, green = white thread, blue = dark thread, all together = gold
  weave = new X.CanvasTexture(canvas(512, 512, (c, w, h) => {
    const R = '#ff0000', W = '#00ff00', K = '#0000ff', Y = '#ffffff', row = (y, t, col) => { c.fillStyle = col; c.fillRect(0, y, w, t) }
    const zig = (y, t, n, a, b) => { row(y, t, a); c.fillStyle = b; for (let i = 0; i < n; i++) { const s = w / n; c.beginPath(); c.moveTo(i * s, y + t); c.lineTo((i + .5) * s, y); c.lineTo((i + 1) * s, y + t); c.fill() } }
    const dia = (y, t, n, a, b, d) => { row(y, t, a); for (let i = 0; i < n; i++) { const s = w / n, x = (i + .5) * s, m = y + t / 2; for (const [k, col] of [[1, b], [.62, a], [.34, d]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - s / 2 * k, m); c.lineTo(x, m - t / 2 * k); c.lineTo(x + s / 2 * k, m); c.lineTo(x, m + t / 2 * k); c.fill() } } }
    row(0, h, R)
    // rows 0-383: the saddle blanket, from the back (top) to the edge (bottom)
const cross = (x, y, a, t, col) => { c.fillStyle = col; for (const k of [1, -1]) { c.beginPath(); c.moveTo(x - a * k - t, y - a); c.lineTo(x - a * k + t, y - a); c.lineTo(x + a * k + t, y + a); c.lineTo(x + a * k - t, y + a); c.fill() } }
    const tiles = (x0, y, w2, t, n, L) => { const q = w2 / n; for (let i = 0; i < n; i++) { const [a, b] = L[i % L.length], x = x0 + i * q; c.fillStyle = K; c.fillRect(x, y, q, t); c.fillStyle = a; c.fillRect(x + 3, y + 3, q - 6, t - 6); if (b) cross(x + q / 2, y + t / 2, Math.min(q, t) * .26, 2.6, b) } }
    // the team's colour stays strong on the back, where it is seen from above; lower down the cloth is dark like old Bedouin weaving
    row(6, 5, K); row(22, 3, Y); dia(32, 36, 8, R, K, Y); row(76, 3, W); row(84, 10, K); zig(100, 16, 24, R, K); row(122, 4, Y); row(132, 84, K); tiles(0, 138, 384, 46, 8, [[R, W], [Y, K], [R, W], [R, Y]]); row(188, 3, W); zig(194, 18, 20, K, R); row(218, 4, Y); row(226, 64, K); dia(232, 50, 8, K, R, W); row(292, 4, W); row(300, 34, R); zig(304, 24, 18, R, K); row(338, 5, Y); row(346, 38, K); tiles(0, 349, 384, 24, 16, [[R, 0], [Y, 0], [W, 0]])
    // the saddlebag, in the corner the blanket does not use
    c.fillStyle = K; c.fillRect(384, 0, 128, 256); tiles(396, 10, 108, 44, 3, [[R, 0], [Y, K], [R, 0]]); c.fillStyle = W; c.fillRect(396, 58, 108, 5); c.fillStyle = R; c.fillRect(396, 68, 108, 84); c.fillStyle = K; c.fillRect(402, 74, 96, 72); cross(450, 110, 27, 7, W); cross(450, 110, 13, 3, R); for (const [x, y] of [[414, 110], [486, 110], [450, 84], [450, 136]]) { c.fillStyle = Y; c.beginPath(); c.moveTo(x - 8, y); c.lineTo(x, y - 8); c.lineTo(x + 8, y); c.lineTo(x, y + 8); c.fill() } c.fillStyle = Y; c.fillRect(396, 157, 108, 5); tiles(396, 167, 108, 30, 4, [[R, W], [W, K]]); c.fillStyle = W; c.fillRect(396, 201, 108, 4); tiles(396, 209, 108, 32, 5, [[Y, 0], [R, 0]])
    // rows 384-447: bands and bridle; rows 448-511: cap embroidery (left) and plain (right)
    row(384, 64, R); row(388, 5, Y); row(439, 5, Y); dia(396, 40, 32, R, W, Y)
    c.fillStyle = W; c.fillRect(0, 448, 440, 64); for (let i = 0; i < 20; i++) { const x = 11 + i * 22, y = 480; c.strokeStyle = R; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 8, 0, TAU); c.stroke(); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? R : Y; c.beginPath(); c.arc(x + Math.cos(k / 6 * TAU) * 12.5, y + Math.sin(k / 6 * TAU) * 12.5, 2.4, 0, TAU); c.fill() } c.fillStyle = Y; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill() } c.fillStyle = R; c.fillRect(0, 451, 440, 4); c.fillRect(0, 505, 440, 4)
    c.fillStyle = '#ff00ff'; c.fillRect(444, 448, 68, 64)              // plain: no pattern
  }))
  weave.wrapS = X.RepeatWrapping; weave.flipY = false; weave.anisotropy = 4
}

/* ---------- one material for coat, cloth, leather, skin and metal ---------- */
const mats = {}; let marked = false
// lite: without single hairs, for things far away and for slow devices
function material(coat, tint, lite = false) {
  const key = coat + tint + lite; if (mats[key]) return mats[key]; if (!fur) textures()
  const m = new X.MeshStandardMaterial({ roughness: .9, metalness: 0 }), U = { uFur: { value: fur }, uLin: { value: linen }, uCur: { value: curls }, uWv: { value: weave }, uCoat: { value: new X.Color(coat) }, uTint: { value: new X.Color(tint) } }
  if (lite) m.defines.LITE = ''; if (marked) m.defines.MARK = ''
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC,aM;attribute vec2 aU;varying vec4 vC,vM;varying vec2 vU;varying vec3 vP,vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=aC;vM=aM;vU=aU;vP=position;vR=normal;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vC,vM;varying vec2 vU;varying vec3 vP,vR;uniform sampler2D uFur,uWv,uLin,uCur;uniform vec3 uCoat,uTint;float hF,gA;
vec2 dH;float smp(sampler2D s,vec2 u,vec2 a,vec2 b,float w,float k){if(w<.06)return .5*w;vec3 t=textureGrad(s,u,a,b).rgb;vec2 g=(t.rg-.502)*w*k;dH+=vec2(dot(g,a),dot(g,b));return t.b*w;}
float tri(sampler2D s,vec3 q,vec3 a,vec3 b,vec3 w,float k){return smp(s,q.xy,a.xy,b.xy,w.z,k)+smp(s,q.zx,a.zx,b.zx,w.y,k)+smp(s,q.zy,a.zy,b.zy,w.x,k);}
vec3 bump(vec3 n,float k){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 g=sign(dt)*(dH.x*r1+dH.y*r2);return normalize(abs(dt)*n-k*g);}`)
      .replace('#include <color_fragment>', `
vec3 w=pow(abs(normalize(vR)),vec3(3.));w/=w.x+w.y+w.z;dH=vec2(0.);hF=.5;float fl=vM.y,mot=.5,kB=0.,kC=0.;vec3 tip=vec3(1.);
#ifndef LITE
vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);bool own=vU.y>.955,pat=vU.y<.875;
if(own||vM.x>.5&&fl>.5){                                   // hair, lying along the body and down the legs and neck
vec3 q=vP*.075,a=dx*.075,b=dy*.075;mat2 m=mat2(.34,.94,.94,-.34);
hF=smp(uFur,m*q.xy,m*a.xy,m*b.xy,w.z*(1.-fl),512.)+smp(uFur,q.xy,a.xy,b.xy,w.z*fl,512.)+smp(uFur,q.zx,a.zx,b.zx,w.y*(1.-fl),512.)+smp(uFur,q.zy,a.zy,b.zy,w.x+w.y*fl,512.);
mot=textureGrad(uFur,vec2(q.x+q.y*.3,q.y+q.z)*.21,a.xy*.21,b.xy*.21).b;kB=.2*vM.x;kC=vM.x;
tip=mix(vec3(.62,.52,.45),vec3(1.34,1.36,1.34),smoothstep(.12,.88,hF*.8+mot*.2));
}else if(vM.x>.5){hF=tri(uCur,vP*.13,dx*.13,dy*.13,w,256.);kB=.34;kC=vM.x;tip=mix(vec3(.5,.45,.4),vec3(1.22),hF);}      // sheepskin and curly hair
else if(vM.x>.05){                                          // woven: thick wool threads in the blanket, fine linen elsewhere
if(pat){vec2 k=vec2(13.8,11.6);hF=smp(uLin,vU*k,ux*k,uy*k,1.,128.);kB=.3;tip=vec3(.5+.95*hF);}
else{hF=tri(uLin,vP*.5,dx*.5,dy*.5,w,128.);kB=.07;tip=vec3(.86+.27*hF);}kC=1.;}
#endif
vec3 base=pow(vC.rgb,vec3(2.2)),ct=uCoat;
#ifdef USE_COLOR
ct*=vColor.rgb;
#endif
vec3 pt=texture2D(uWv,vU).rgb;
vec3 th=mix(vec3(1.),uTint,vM.w);if(vM.w>.02&&vU.x<.86||vM.w>.02&&vU.y<.875){float g=min(pt.r,min(pt.g,pt.b));vec3 e=pt-g;th=uTint*e.r+vec3(.86,.82,.74)*e.g+vec3(.035,.022,.02)*e.b+vec3(.8,.5,.13)*g;}
diffuseColor.rgb=base*mix(vec3(1.),ct*(.72+.56*mot),vC.a)*th*mix(vec3(1.),tip,kC);gA=vM.z;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.94,.1,gA);')
      .replace('#include <normal_fragment_maps>', '#ifndef LITE\nnormal=bump(normal,kB);\n#endif')
      .replace('#include <opaque_fragment>', `{vec3 v=normalize(vViewPosition);float nv=clamp(dot(normal,v),0.,1.),fr=pow(1.-nv,3.);
outgoingLight+=diffuseColor.rgb*fr*vM.x*(vec3(.55)+.35*reflectedLight.indirectDiffuse);
vec3 r=(vec4(reflect(-v,normal),0.)*viewMatrix).xyz;vec3 sk=r.y>0.?mix(vec3(.85,.8,.68),vec3(.3,.52,.82),sqrt(r.y)):mix(vec3(.62,.44,.24),vec3(.24,.15,.08),-r.y);outgoingLight+=sk*sk*gA*(.02+.3*fr);
#if NUM_DIR_LIGHTS > 0
// light inside the surface: skin and ears glow where the sun is behind them, and the edge of the shadow is soft and warm
{vec3 L=directionalLights[0].direction;float nl=dot(normal,L),skin=(1.-step(.04,vM.x))*(1.-step(.05,gA))*(1.-step(.02,vM.w)),thin=mix(.2,1.,skin);
float wrap=clamp((nl+.5)/1.5,0.,1.);wrap=wrap*wrap-max(nl,0.)*.55;float back=pow(clamp(dot(v,-normalize(L+normal*.3)),0.,1.),3.);
outgoingLight+=diffuseColor.rgb*mix(vec3(1.,.82,.62),vec3(1.,.42,.26),skin)*directionalLights[0].color*(max(wrap,0.)*.075*thin+back*(.05+.16*fr)*thin);}
#endif
}
#include <opaque_fragment>
#ifdef MARK
gl_FragColor.a=0.;
#endif`)
  }
  m.customProgramCacheKey = () => 'najm' + lite + marked; if (marked) globalThis.NajmGfx.squeeze(m); return mats[key] = m
}

// draws nothing itself: used where a simple model only casts the shadow of a fine one
const ghost = new X.MeshBasicMaterial({ colorWrite: false, depthWrite: false })

/* ---------- skeleton and movement ---------- */
const B = { root: 0, body: 1, chest: 2, neck1: 3, neck2: 4, neck3: 5, head: 6, tail1: 7, tail2: 8, LF: 9, RF: 13, LH: 17, RH: 21, rider: 25, rchest: 26, rhead: 27, armL: 28, foreL: 29, armR: 30, foreR: 31, jaw: 32 }
const COATS = ['#e6be84', '#efd3a0', '#c6945c', '#f6e6c4'], REST = D.bones.map(b => b.slice(1))
const lenAng = (i, j) => { const x = REST[j][0] - REST[i][0], y = REST[j][1] - REST[i][1]; return [Math.hypot(x, y), Math.atan2(y, x)] }
// a foot's path: on the ground it moves straight back, in the air it swings forward in an arc. Returns [x, y, toe]
function step(u, reach, lift, duty) { u -= Math.floor(u); if (u < duty) { const t = u / duty; return [reach * (1 - 2 * t), 0, t > .82 ? (t - .82) / .18 * .55 : 0] } const t = (u - duty) / (1 - duty), e = t * t * (3 - 2 * t); return [reach * (2 * e - 1), lift * Math.sin(Math.PI * Math.pow(t, .8)), mix(.55, -.12, smooth(0, .7, t)) * (1 - smooth(.85, 1, t)) + Math.sin(t * Math.PI) * .5] }
function makeActor(c, i) {
  const bones = D.bones.map(([p, x, y, z]) => { const b = new X.Bone(), q = p < 0 ? [0, 0, 0] : REST[p]; b.position.set(x - q[0], y - q[1], z - q[2]); return b }); D.bones.forEach(([p], k) => { if (p >= 0) bones[p].add(bones[k]) })
  const root = new X.Group(); root.rotation.order = 'YZX'; root.add(bones[0]); root.updateMatrixWorld(true); const sk = new X.Skeleton(bones), coat = COATS[i % COATS.length], tint = c.color || '#ffffff', mat = material(coat, tint), lite = material(coat, tint, true)
  const near = [], far = [], add = (n, list) => { if (!D[n]) return; const m = new X.SkinnedMesh(geo(n), list === near ? mat : lite); m.bind(sk, new X.Matrix4()); m.boundingSphere = geo(n).boundingSphere; m.receiveShadow = true; m.castShadow = list === far; root.add(m); list.push(m) }
  add('camel0', near); add('camel1', far); if (c.color) { add('tack0', near); add('tack1', far) } if (c.rider === 'human') { add('human0', near); add('human1', far) } if (c.rider === 'robot') { add('robot0', near); add('robot1', far) }
  // the detailed model is shown close by; its shadow always comes from the simple one
  const detail = (f, plain) => { const k = f + '' + !!plain; if (a.fine === k) return; a.fine = k; for (const m of near) { m.visible = f; m.material = plain ? lite : mat } for (const m of far) m.material = f ? ghost : lite }
  const a = { root, bones, detail, y: null, pitch: 0, lean: 0, whip: 0, s: i * .37, a: c.a, color: c.color, rider: c.rider, blink: i }
  detail(false); return a
}
const P = [], put = (b, z) => { b.rotation.z = z }
// how far the feet reach and how long they stay down at each speed, so that they never slide on the sand
const gait = v => { const t = clamp(v / 420, 0, 1.2); return { amp: smooth(0, 60, v), gal: smooth(170, 300, v), reach: mix(9, 19, t), duty: mix(.62, .33, Math.min(1, t)) } }
const stride = v => { const g = gait(v); return 2 * g.reach / g.duty }          // ground covered in one full step cycle
// s: place in the step cycle (turns), v: speed, turn: steering, now: seconds
function pose(a, s, v, turn, now, cheer) {
  const { amp, gal, reach, duty } = gait(v)
  const b = a.bones, idle = 1 - amp, S = Math.sin, w = s * TAU, two = S(w * 2), g = gal * amp, br = S(now * 1.7 + a.blink)
  const bob = amp * mix(.8 * S(w * 2 + 1), 2.2 * S(w + .6), gal), pit = g * .075 * S(w + 2.1) + amp * (1 - gal) * .012 * S(w * 2), roll = amp * (1 - gal) * .045 * S(w)
  b[1].position.y = 50 + bob + idle * br * .12 - amp * 1.2; b[1].rotation.set(roll, 0, pit); b[2].rotation.set(-roll * .5, turn * .05, -g * .06 * S(w + 1.2) + br * .004); b[2].scale.set(1, 1, 1 + br * .006)
  // neck: stretched forward at speed, nodding with the steps; the head stays level
  const nod = amp * mix(.05 * S(w * 2 + .4), .11 * S(w + 3.3), gal), low = -.1 * amp - .25 * g, look = S(now * .31 + a.blink * 2) * S(now * .17 + a.blink) * idle, dip = idle * .06 * S(now * .23 + a.blink * 3)
  const up = 1 - .85 * g, n1 = -.16 * up + low * .55 + nod * .6 + dip - pit * .5, n2 = .1 * up + low * .75 + nod * .7 + dip, n3 = .2 * up + low * .9 + nod * .5 + .03 * br * idle; put(b[3], n1); put(b[4], n2); put(b[5], n3); put(b[6], .3 * up - (n1 + n2 + n3) * .82 - pit * .8 + .05 * S(now * .9 + a.blink) * idle - g * .1)
  b[3].rotation.y = look * .16 - turn * .06; b[4].rotation.y = look * .2 - turn * .08; b[5].rotation.y = look * .22 - turn * .08; b[6].rotation.y = look * .3 - turn * .1; b[32].rotation.z = -Math.max(0, idle * S(now * 5.2 + a.blink) * smooth(.2, .7, S(now * .4 + a.blink))) * .1 - g * .05
  b[7].rotation.set(S(now * 2.1 + a.blink) * .16 * idle + roll * 2, S(now * 2.3) * .06, -.3 * amp - .45 * g + S(w * 2) * .1 * amp); b[8].rotation.set(S(now * 2.1 + a.blink - .8) * .3 * idle, 0, -.2 * amp + S(w * 2 - 1) * .2 * amp)
  // legs: pace = both legs of one side together, gallop = hind pair then front pair
  const cp = Math.cos(pit), sp = Math.sin(pit)
  for (const [base, pace, run, hind] of [[9, .04, .56, 0], [13, .54, .68, 0], [17, 0, 0, 1], [21, .5, .12, 1]]) {
    const u = s + mix(pace, run, gal), F = step(u, amp * reach, amp * mix(6, 12, gal), duty), R0 = REST[base], R1 = REST[base + 1], R2 = REST[base + 2], R3 = REST[base + 3]
    const dx = R0[0] + 14, dy = R0[1] - 50, hx = -14 + dx * cp - dy * sp, hy = b[1].position.y + dx * sp + dy * cp, fx = R3[0] + F[0] + (hind ? 2.5 : 1) * amp, fy = R3[1] + F[1]
    // upper bone swings with the foot; the two long bones then reach exactly for it
    const up = (F[0] / 17.5) * (hind ? .4 : .34) + (F[1] / 12) * (hind ? .3 : .16), [L0, A0] = lenAng(base, base + 1), ex = hx + Math.cos(A0 + up) * L0, ey = hy + Math.sin(A0 + up) * L0
    const [L1, A1] = lenAng(base + 1, base + 2), [L2, A2] = lenAng(base + 2, base + 3); let vx = fx - ex, vy = fy - ey, d = Math.hypot(vx, vy); const m = (L1 + L2) * .9995; if (d > m) d = m; if (d < 9) d = 9
    const th = Math.atan2(vy, vx), al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), k1 = hind ? th - al : th + al, kx = Math.cos(k1) * L1, ky = Math.sin(k1) * L1, k2 = Math.atan2(Math.sin(th) * d - ky, Math.cos(th) * d - kx)
    const w0 = up, w1 = k1 - A1, w2 = k2 - A2, wrap = v => Math.atan2(Math.sin(v), Math.cos(v)); put(b[base], w0 - pit - (hind ? 0 : b[2].rotation.z)); put(b[base + 1], wrap(w1 - w0)); put(b[base + 2], wrap(w2 - w1)); put(b[base + 3], wrap(-F[2] - w2))
  }
  // rider: absorbs the movement, leans forward at speed, swings the cane on Yalla!
  const lean = -.1 * amp - .24 * g, wh = a.whip; b[25].position.y = 7.5 + amp * Math.max(0, S(w * (gal > .5 ? 1 : 2) + 2.4)) * 1.1; b[25].rotation.set(-roll * .6, 0, -pit * .7); put(b[26], lean + nod * .4 + br * .012 * idle); b[26].rotation.x = -roll * .6 + turn * .05; put(b[27], -lean * .8 - nod * .3); b[27].rotation.y = look * .7 - turn * .22
  b[30].rotation.set(cheer ? -.5 : 0, 0, -lean * .5 + nod * .6 + (cheer ? 2 + S(now * 7) * .2 : 0)); put(b[31], cheer ? .5 : nod * .5); b[28].rotation.set(cheer ? .5 : wh * .35, 0, -lean * .5 + nod * .6 + (cheer ? 2 + S(now * 7) * .2 : wh * (1.2 + .8 * S(now * 15)))); put(b[29], cheer ? .5 : nod * .5 + wh * (.3 + .6 * S(now * 15 + .9)))
}
globalThis.NajmActors = { mask(v) { marked = v }, makeActor, pose, stride, material, geo, COATS, B }
}
}
