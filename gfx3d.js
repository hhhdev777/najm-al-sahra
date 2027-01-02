/* Najm Al Sahra: the look of the 3D view. Like view3d.js it only draws.
   Surfaces: procedural noise, normal maps, roughness, light shining through leaves. Sky: a high dynamic range picture made here, which also lights the scene.
   Shadows that are sharp at the feet and soft further away, water with planar reflections, and a last pass over the whole picture:
   ambient occlusion, light shafts, motion blur and colour grading. Everything is computed here: no outside pictures. */
{
const X = globalThis.THREE, A = globalThis.NajmActors
if (X && A) {
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v

/* ---------- surface relief, computed once: red and green = slope, blue = height ---------- */
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1103515245); return ((h ^ h >>> 16) >>> 0) / 4294967295 }
const noise = (x, y, p, s) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), q = (a, b) => hash((a % p + p) % p, (b % p + p) % p, s); return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v }   // repeats after p
const fbm = (x, y, p, s, n = 4) => { let a = .5, t = 0; for (let i = 0; i < n; i++) { t += a * noise(x * p, y * p, p, s + i); p *= 2; a *= .5 } return t / (1 - .5 ** n) }
function relief(n, f, k) {
  const h = new Float32Array(n * n), d = new Uint8Array(n * n * 4), m = n - 1; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = f(x / n, y / n)
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, b = v => clamp(Math.round(128 + v * k * n), 0, 255); d[i * 4] = b(h[y * n + (x + 1 & m)] - h[y * n + (x + m & m)]); d[i * 4 + 1] = b(h[(y + 1 & m) * n + x] - h[(y + m & m) * n + x]); d[i * 4 + 2] = clamp(h[i] * 255, 0, 255); d[i * 4 + 3] = 255 }
  const t = new X.DataTexture(d, n, n, X.RGBAFormat); t.wrapS = t.wrapT = X.RepeatWrapping; t.magFilter = X.LinearFilter; t.minFilter = X.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t
}
let T = null
function textures() {
  return T ??= {
    // wind ripples with grains between them
    sand: relief(512, (x, y) => { const w = y * 8 + .32 * Math.sin(TAU * (x * 2 + .2 * Math.sin(TAU * y))) + .8 * (fbm(x, y, 4, 3, 2) - .5), r = .5 + .5 * Math.sin(TAU * w); return .55 * Math.pow(r, 1.6) + .3 * fbm(x, y, 8, 11, 3) + .15 * hash(x * 512 | 0, y * 512 | 0, 5) }, 3.2),
    // hand-laid mud plaster: soft lumps, courses and cracks
    mud: relief(512, (x, y) => { const c = Math.abs(((y * 6 + .1 * (fbm(x, y, 6, 21, 2) - .5)) % 1 + 1) % 1 - .5) * 2, v = Math.abs(fbm(x, y, 7, 31, 3) - .5) * 9; return .5 * fbm(x, y, 5, 41, 5) + .22 * clamp((1 - c) * 7, 0, 1) + .2 * clamp(v, 0, 1) + .08 * hash(x * 512 | 0, y * 512 | 0, 7) }, 3),
    rock: relief(512, (x, y) => { const s = y * 7 + 5 * (fbm(x, y, 3, 51, 3) - .5), r = 1 - Math.abs(fbm(x, y, 4, 91, 4) - .5) * 2.6; return .07 * Math.sin(s * TAU) + .4 * r + .53 * fbm(x, y, 6, 61, 5) }, 3),
    water: relief(256, (x, y) => .6 * fbm(x, y, 4, 71, 3) + .4 * fbm(y, x, 9, 81, 3), 2.2)
  }
}

/* ---------- soft shadows: sharp where something touches the ground, wider the further the shadow falls ---------- */
{
  const C = X.ShaderChunk, a = C.shadowmap_pars_fragment, i = a.indexOf('shadow = ('), j = a.indexOf(') * 0.2;', i)
  if (i > 0 && j > i) C.shadowmap_pars_fragment = a.slice(0, i) + `
				float near4 = 0.0, far4 = 0.0;
				for ( int i = 0; i < 4; i ++ ) {
					vec2 o = vogelDiskSample( i, 4, phi ) * texelSize * 9.0;
					near4 += 1.0 - texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z - 0.0016 ) );
					far4 += 1.0 - texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z - 0.026 ) );
				}
				if ( near4 < 0.01 ) return 1.0;
				radius = texelSize * shadowRadius * mix( 1.0, 7.5, clamp( far4 / near4, 0.0, 1.0 ) );
				shadow = 0.0;
				for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) );
				shadow /= 12.0;` + a.slice(j + 8)
}

/* Everything is written to the picture with its brightness squeezed below 1, and stretched again in the last pass.
   Without this, edges between the bright sky and dark shapes would look jagged. */
const ENC = 'gl_FragColor.rgb=max(gl_FragColor.rgb,vec3(0.));gl_FragColor.rgb/=1.+max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));', DEC = 'vec3 dec(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.004);}'
function squeeze(m) { const was = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { was.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', ENC) }; const key = m.customProgramCacheKey.bind(m); m.customProgramCacheKey = () => key() + 'sq'; return m }

/* ---------- surfaces ---------- */
const share = { uDetail: { value: 1 } }
const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fb(vec2 p){return .55*vn(p)+.3*vn(p*2.13+7.1)+.15*vn(p*4.3+3.7);}`
function surface(kind, o = {}) {
  const t = textures(), m = new X.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: .92, metalness: 0 }, o)), U = { uRel: { value: kind === 'sand' ? t.sand : kind === 'rock' ? t.rock : t.mud }, uRock: { value: t.rock }, uDetail: share.uDetail }
  m.defines = { ...m.defines, ['S_' + kind.toUpperCase()]: '' }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 w4=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw4=instanceMatrix*w4;\n#endif\nvW=(modelMatrix*w4).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform sampler2D uRel,uRock;uniform float uDetail;vec3 gG;float gR,gLeaf;' + NOISE + `
vec3 tri3(sampler2D s,vec3 p,vec3 n,vec3 w){vec3 g=vec3(0.);float h=0.;vec3 t;vec2 a,b;
if(w.x>.08){t=texture2D(s,p.zy).rgb;g+=vec3(0.,t.g-.502,t.r-.502)*w.x;h+=t.b*w.x;}
if(w.y>.08){t=texture2D(s,p.xz).rgb;g+=vec3(t.r-.502,0.,t.g-.502)*w.y;h+=t.b*w.y;}
if(w.z>.08){t=texture2D(s,p.xy).rgb;g+=vec3(t.r-.502,t.g-.502,0.)*w.z;h+=t.b*w.z;}gG+=g;return vec3(h);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
gG=vec3(0.);gR=.93;gLeaf=0.;
{vec3 c=diffuseColor.rgb,nw=normalize(cross(dFdx(vW),dFdy(vW)));float far=length(vW-cameraPosition),near1=exp(-far/1100.)*uDetail;
vec3 w=pow(abs(nw),vec3(4.));w/=w.x+w.y+w.z;
#ifdef S_SAND
float mac=fb(vW.xz*.0042),mid=vn(vW.xz*.03);c*=mix(.9,1.14,mac)*mix(.96,1.04,mid)*vec3(1.03,.985,.95);c=mix(c,c*vec3(1.05,.95,.84),smoothstep(.45,.8,fb(vW.xz*.0017+9.)));
float steep=smoothstep(.86,.62,abs(nw.y));
if(near1>.02){vec3 r=texture2D(uRel,vW.xz/260.).rgb,q=texture2D(uRel,mat2(.8,.6,-.6,.8)*vW.xz/71.).rgb;gG=(vec3(r.r-.502,0.,r.g-.502)*1.5+vec3(q.r-.502,0.,q.g-.502)*.55)*near1*(1.-steep);c*=mix(1.,mix(.86,1.09,r.b),near1*(1.-steep));gR=mix(.95,.72,q.b*near1);
float gl=h21(floor(vW.xz*1.7));gR=mix(gR,.25,step(.994,gl)*near1*exp(-far/260.));}
if(steep>.01&&uDetail>0.){vec3 h=tri3(uRock,vW/230.,nw,w);gG*=steep*2.1;c*=mix(vec3(1.),vec3(mix(.72,1.2,h.x)),steep);}
#else
float l=dot(c,vec3(.3,.6,.1)),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=(mx-mn)/max(mx,.001);
gLeaf=smoothstep(1.,1.25,c.g/max(c.r,.001))*step(c.b,c.g*.8);float wood=smoothstep(.2,.1,l)*step(c.b*1.4,c.r)*(1.-gLeaf),gold=step(.55,c.r)*step(.24,c.g)*step(c.b,.1)*step(c.g,.52),paint=max(smoothstep(.82,.95,sat)*(1.-wood),smoothstep(.75,.9,mn))*(1.-gLeaf);
#ifdef S_ROCK
float earth=1.;
#else
float earth=(1.-wood)*(1.-paint)*(1.-gLeaf)*(1.-gold);
#endif
vec2 side=abs(nw.y)>.6?vW.xz:vec2(vW.x*abs(nw.z)+vW.z*abs(nw.x),vW.y);
c*=mix(1.,mix(.84,1.12,fb(side*.02)),max(earth,.35));
if(near1>.02&&gLeaf<.5){vec3 p=wood>.5?vec3(vW.x/16.,vW.y/120.,vW.z/16.):vW/
#ifdef S_ROCK
90.;
#else
150.;
#endif
vec3 h=tri3(uRel,p,nw,w);float k=mix(.25,1.,earth)*mix(1.,.8,wood)*near1;gG*=k*1.9;c*=mix(1.,mix(.74,1.14,h.x),k*.9);gR=mix(.96,.8,h.x);}
if(earth>.5&&abs(nw.y)<.5){float st=fb(vec2(side.x*.06,side.y*.006));c*=mix(1.,.8,smoothstep(.5,.75,st)*.7);c=mix(vec3(.72,.5,.26),c,smoothstep(-4.,30.,vW.y)*.45+.55);}
gR=mix(gR,.55,wood);gR=mix(gR,.42,paint);gR=mix(gR,.3,gold);gR=mix(gR,.55,gLeaf);
#endif
diffuseColor.rgb=c;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', '{vec3 n=inverseTransformDirection(normal,viewMatrix);n=normalize(n-(gG-dot(gG,n)*n));normal=normalize(mat3(viewMatrix)*n);}')
      .replace('#include <opaque_fragment>', `
#if NUM_DIR_LIGHTS > 0
if(gLeaf>0.){vec3 L=directionalLights[0].direction,v=normalize(vViewPosition);float b=pow(clamp(dot(v,-normalize(L+normal*.25)),0.,1.),2.5)+.35*clamp(-dot(normal,L),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.1,1.25,.5)*directionalLights[0].color*b*gLeaf*.28;}   // sunlight through the leaf
#endif
#include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => 'surf' + kind; return squeeze(m)
}

/* ---------- full-screen passes ---------- */
const tri = new X.BufferGeometry(); tri.setAttribute('position', new X.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); tri.boundingSphere = new X.Sphere(new X.Vector3(), 9)
const flat = new X.PerspectiveCamera(), stage = new X.Scene(), quad = new X.Mesh(tri, null); quad.frustumCulled = false; stage.add(quad)
const pass = (frag, uniforms, defines = {}) => new X.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms, defines, vertexShader: 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 vUv;\n' + frag })
function run(R, mat, to) { quad.material = mat; R.setRenderTarget(to); R.render(stage, flat) }

/* ---------- the sky: a high dynamic range panorama, painted once for day and once for sunset ---------- */
const SKY = {
  day: { top: '#1c6fcf', mid: '#7fbdea', low: '#e9e2cc', earth: '#c99a5c', sun: '#fff0cf', dir: [-.5, .8, -.45], cloud: .42, glow: .55, light: 4.3, lightCol: '#ffedd0', env: 1.15, hemi: .6, fog: '#e9dfc8', shaft: .5, exposure: .88 },
  sunset: { top: '#46458c', mid: '#d47f9a', low: '#ffbd78', earth: '#8a4a34', sun: '#ffb25e', dir: [-.8, .16, -.5], cloud: .55, glow: 1.5, light: 4.4, lightCol: '#ffbd88', env: 1.05, hemi: .5, fog: '#eba985', shaft: 1.1, exposure: .84 }
}
const lin = h => new X.Color(h), dirOf = (k, low) => { const v = new X.Vector3(...SKY[k].dir).normalize(); if (low && k === 'sunset') v.y = .42; return v.normalize() }
const skies = {}
function sky(R, k) {
  if (skies[k]) return skies[k]
  const q = SKY[k], rt = new X.WebGLRenderTarget(1536, 768, { type: X.HalfFloatType, depthBuffer: false, minFilter: X.LinearFilter, magFilter: X.LinearFilter, generateMipmaps: false }); rt.texture.mapping = X.EquirectangularReflectionMapping; rt.texture.wrapS = X.RepeatWrapping
  const m = pass(NOISE + `uniform vec3 top,mid,low,earth,sunC,sd;uniform float cloud,glow;
float f5(vec2 p){float a=.5,t=0.;for(int i=0;i<6;i++){t+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return t;}
void main(){float a=(vUv.x-.5)*6.2831853,e=(vUv.y-.5)*3.14159265;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));float y=max(d.y,0.),s=max(dot(d,sd),0.);
vec3 c=mix(low,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.1,.85,y));
c+=sunC*(glow*(pow(s,6.)*.22+pow(s,48.)*.7)+pow(s,700.)*5.);
if(d.y>.012){vec2 p=d.xz/(d.y+.16);float n=f5(p*1.15+vec2(3.,1.)),n2=f5(p*1.15+vec2(3.,1.)+sd.xz*.16);float m=smoothstep(.62-cloud*.24,.9-cloud*.1,n)*smoothstep(.012,.2,d.y);float lit=clamp(.62+(n-n2)*3.2,.25,1.35);vec3 cl=mix(mix(mid,low,.6)*.75,vec3(1.)*(.9+sunC*.55),lit)+sunC*pow(s,10.)*glow*1.4;c=mix(c,cl,m*.85);}
c=mix(c,earth*.62,smoothstep(.005,-.08,d.y));gl_FragColor=vec4(c,1.);}`,
  { top: { value: lin(q.top) }, mid: { value: lin(q.mid) }, low: { value: lin(q.low) }, earth: { value: lin(q.earth) }, sunC: { value: lin(q.sun) }, sd: { value: dirOf(k) }, cloud: { value: q.cloud }, glow: { value: q.glow } })
  run(R, m, rt); R.setRenderTarget(null); m.dispose(); const gen = new X.PMREMGenerator(R), env = gen.fromEquirectangular(rt.texture).texture; gen.dispose(); return skies[k] = { map: rt.texture, env, set: q, dir: dirOf(k), lightDir: dirOf(k, true) }
}
const EQ = 'vec2 eq(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);}'
const skyMesh = new X.Mesh(new X.SphereGeometry(1, 32, 20), new X.ShaderMaterial({ side: X.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { map: { value: null }, sd: { value: new X.Vector3() }, sunC: { value: new X.Color() } },
  vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform sampler2D map;uniform vec3 sd,sunC;' + EQ + 'void main(){vec3 n=normalize(d);vec3 c=textureLod(map,eq(n),0.).rgb;c+=sunC*smoothstep(.99905,.9994,dot(n,sd))*34.;gl_FragColor=vec4(c,1.);' + ENC + '}' }))
skyMesh.scale.setScalar(9000); skyMesh.renderOrder = -10; skyMesh.frustumCulled = false

/* ---------- water: waves, deep and shallow colour, sun glitter and a mirror of the real scene ---------- */
const mirror = { rt: null, cam: new X.PerspectiveCamera(), mat: new X.Matrix4(), y: 0, on: false }
const waterU = { uRef: { value: null }, uMat: { value: mirror.mat }, uY: { value: 0 }, uOn: { value: 0 }, uWav: { value: null }, uSky: { value: null }, uT: { value: 0 }, sd: { value: new X.Vector3() }, sunC: { value: new X.Color() }, fogC: { value: new X.Color() }, uSea: { value: 0 } }
function water(shore) {
  waterU.uWav.value = textures().water; waterU.uSea.value = shore
  return new X.ShaderMaterial({ vertexColors: true, uniforms: waterU, vertexShader: 'varying vec3 vW,vC;void main(){vC=color;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: NOISE + EQ + DEC + `varying vec3 vW,vC;uniform sampler2D uRef,uWav,uSky;uniform mat4 uMat;uniform float uY,uOn,uT,uSea;uniform vec3 sd,sunC,fogC;
void main(){vec3 v=cameraPosition-vW;float far=length(v);v/=far;float sea=step(uSea-70.,vW.x),fade=exp(-far/mix(700.,2600.,sea));
vec2 a=(texture2D(uWav,vW.xz/mix(70.,210.,sea)+uT*vec2(.021,.034)).rg+texture2D(uWav,vW.zx/mix(43.,120.,sea)-uT*vec2(.028,.017)).rg-1.004)*fade;
vec3 n=normalize(vec3(-a.x*.55,1.,-a.y*.55));float nv=clamp(dot(n,v),.02,1.),fr=.02+.98*pow(1.-nv,5.);
vec3 deep=vC*vec3(.32,.5,.58),c=mix(vC*.8,deep,clamp(nv*.8+(vW.x-uSea)/900.*sea,0.,1.))*(.55+.45*sunC);
vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rc=textureLod(uSky,eq(r),0.).rgb;
if(uOn>.5&&abs(vW.y-uY)<2.6){vec4 p=uMat*vec4(vW,1.);vec2 u=p.xy/p.w+a*.085;rc=dec(texture2D(uRef,clamp(u,.002,.998)).rgb);}
c=mix(c,min(rc,vec3(6.)),clamp(fr*1.15+.07,0.,1.));
vec3 h=normalize(v+sd);c+=sunC*pow(max(dot(n,h),0.),420.)*9.*fade;
if(sea>.5){float d=vW.x-uSea+14.+10.*sin(uT*.7+vW.z*.011)+14.*(fb(vW.xz*.02)-.5),f=smoothstep(16.,0.,abs(d))+.55*smoothstep(7.,0.,abs(d-46.-10.*sin(uT*.5+vW.z*.017)));c=mix(c,vec3(.95,.97,.95),clamp(f*smoothstep(.3,.62,fb(vW.xz*.09+uT*.15)),0.,.85));}
c=mix(c,fogC,smoothstep(2600.,9000.,far));gl_FragColor=vec4(c,1.);${ENC}}` })
}
const vN = new X.Vector3(0, 1, 0), vP = new X.Vector3(), rot = new X.Matrix4(), look = new X.Vector3(), pl = new X.Plane(), cp = new X.Vector4(), qv = new X.Vector4()
function reflect(R, scene, cam, y, w, h, hide) {
  mirror.rt ??= new X.WebGLRenderTarget(4, 4, { type: X.HalfFloatType }); if (mirror.rt.width !== w || mirror.rt.height !== h) mirror.rt.setSize(w, h)
  const c = mirror.cam; rot.extractRotation(cam.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(cam.position); c.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); look.y = 2 * y - look.y
  c.up.set(0, 1, 0).applyMatrix4(rot).reflect(vN); c.lookAt(look); c.far = cam.far; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse)
  mirror.mat.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse)
  // cut off everything below the water
  pl.setFromNormalAndCoplanarPoint(vN, vP.set(0, y - .5, 0)).applyMatrix4(c.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = c.projectionMatrix.elements
  qv.set((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(qv)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1; P[14] = cp.w
  const was = hide.map(o => o.visible), auto = R.shadowMap.autoUpdate; hide.forEach(o => { o.visible = false }); R.shadowMap.autoUpdate = false; R.setRenderTarget(mirror.rt); R.render(scene, c); R.shadowMap.autoUpdate = auto; hide.forEach((o, i) => { o.visible = was[i] })
  waterU.uRef.value = mirror.rt.texture; waterU.uY.value = y; waterU.uOn.value = 1
}

/* ---------- particles: dust clouds, flying grains and sand drifting in the air ---------- */
const DUST = 360, GRAIN = 900, AIR = 420
const points = (n, size, vert, frag, uniforms) => { const g = new X.BufferGeometry(); g.setAttribute('position', new X.BufferAttribute(new Float32Array(n * 3), 3).setUsage(X.DynamicDrawUsage)); g.setAttribute('sa', new X.BufferAttribute(new Float32Array(n * size), size).setUsage(X.DynamicDrawUsage)); const p = new X.Points(g, new X.ShaderMaterial({ transparent: true, depthWrite: false, uniforms, vertexShader: vert, fragmentShader: NOISE + frag })); p.frustumCulled = false; return p }
const pu = { k: { value: 1 }, col: { value: new X.Color('#d9ab6c') }, lit: { value: new X.Color() }, t: { value: 0 } }
const VERT = 'attribute vec3 sa;varying float a,s;uniform float k;void main(){a=sa.y;s=sa.z;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(sa.x*k/max(1.,-p.z),1.,220.);a*=smoothstep(12.,70.,-p.z);gl_Position=projectionMatrix*p;}'
const puffs = points(DUST, 3, VERT, 'varying float a,s;uniform vec3 col,lit;uniform float t;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.,n=fb(q*5.+s*17.+t*.35);float al=a*smoothstep(1.,.1,d+(n-.5)*.9);if(al<.004)discard;gl_FragColor=vec4(col*lit*mix(.75,1.15,n-q.y*.5),al);' + ENC + '}', pu)
const grains = points(GRAIN, 3, VERT, 'varying float a,s;uniform vec3 col,lit;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(col*lit*(.7+s*.5),a*(1.-d*.5));' + ENC + '}', pu)
const air = points(AIR, 3, VERT, 'varying float a,s;uniform vec3 col,lit;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col*lit*1.25,a*smoothstep(1.,.2,d));' + ENC + '}', pu)
function particles(parts, hAt, cam, now, height, some) {
  pu.k.value = height / 2 / Math.tan(cam.fov * Math.PI / 360); pu.t.value = now % 1000
  { const g = puffs.geometry, p = g.attributes.position, a = g.attributes.sa, n = Math.min(DUST, parts.length); for (let i = 0; i < n; i++) { const q = parts[i], t = q.l / q.m; p.setXYZ(i, q.x, hAt(q.x, q.y) + 5 + t * 20, q.y); a.setXYZ(i, q.r * 3.4, Math.sin(Math.min(1, t * 5) * Math.PI / 2) * (1 - t) * .5, (q.m * 97.3) % 1) } g.setDrawRange(0, n); p.needsUpdate = a.needsUpdate = true }
  grains.visible = air.visible = some; if (!some) return
  { const g = grains.geometry, p = g.attributes.position, a = g.attributes.sa; let n = 0; for (const q of parts) { if (q.l > .55) continue; for (let k = 0; k < 4 && n < GRAIN; k++) { const r = (q.m * 9973 * (k + 1)) % 1, u = (q.m * 7919 * (k + 3)) % 1, h = 7 + (70 + r * 70) * q.l - 210 * q.l * q.l; if (h < 0) continue; const x = q.x + q.vx * q.l * (.4 + r) + (u - .5) * 46 * q.l, z = q.y + q.vy * q.l * (.4 + u) + (r - .5) * 46 * q.l; p.setXYZ(n, x, hAt(x, z) + h, z); a.setXYZ(n++, 1.5 + r * 1.3, .85, u) } } g.setDrawRange(0, n); p.needsUpdate = a.needsUpdate = true }
  { const g = air.geometry, p = g.attributes.position, a = g.attributes.sa, c = cam.position, B = 620, wrap = (v, o) => o + ((v - o) % B + B * 1.5) % B - B / 2; for (let i = 0; i < AIR; i++) { const r = hash(i, 1, 9), u = hash(i, 2, 9), w = hash(i, 3, 9), low = i % 3 === 0, x = wrap(r * B + now * (low ? 90 : 26) * (.7 + u), c.x), z = wrap(u * B + now * (low ? 22 : 9) + 9 * Math.sin(now * .7 + i), c.z), y = low ? 2 + w * 14 : 8 + w * 170 + 6 * Math.sin(now * .5 + i * 1.7); p.setXYZ(i, x, hAt(x, z) + y, z); a.setXYZ(i, low ? 2.2 : 1.1 + r, (low ? .3 : .38) * (.4 + .6 * Math.sin(now * .9 + i) ** 2), w) } p.needsUpdate = a.needsUpdate = true }
}

/* ---------- the last passes over the picture ---------- */
const DEPTH = `uniform sampler2D tD;uniform mat4 iP,iV;uniform vec2 px;
float rawD(vec2 u){return texture2D(tD,u).r;}vec3 vp(vec2 u,float d){vec4 q=iP*vec4(vec3(u,d)*2.-1.,1.);return q.xyz/q.w;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`
const du = { tD: { value: null }, iP: { value: new X.Matrix4() }, iV: { value: new X.Matrix4() }, px: { value: new X.Vector2() } }
const aoM = pass(DEPTH + `uniform mat4 P;
void main(){float d=rawD(vUv);if(d>.99999){gl_FragColor=vec4(1.);return;}vec3 p=vp(vUv,d);if(-p.z>2600.){gl_FragColor=vec4(1.);return;}
vec2 e=px*1.5;vec3 l=vp(vUv-vec2(e.x,0.),rawD(vUv-vec2(e.x,0.))),r=vp(vUv+vec2(e.x,0.),rawD(vUv+vec2(e.x,0.))),b=vp(vUv-vec2(0.,e.y),rawD(vUv-vec2(0.,e.y))),t=vp(vUv+vec2(0.,e.y),rawD(vUv+vec2(0.,e.y)));
vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(b.z-p.z)<abs(t.z-p.z)?p-b:t-p,n=normalize(cross(dx,dy));
float R=clamp(-p.z*.06,15.,46.),s=R*P[1][1]*.5/-p.z,o=0.,j=ign(gl_FragCoord.xy)*6.2831853;
for(int i=0;i<AO_N;i++){float f=(float(i)+.5)/float(AO_N),a=j+float(i)*2.3999632;vec2 u=vUv+vec2(cos(a)*P[0][0]/P[1][1],sin(a))*s*sqrt(f)*.9;vec3 q=vp(u,rawD(u))-p;float m=dot(q,q);o+=max(0.,dot(q,n)-.5-.006*-p.z)/(m+6.)*R*.36*smoothstep(R*R*2.6,0.,m);}
gl_FragColor=vec4(clamp(1.-o*2.3/float(AO_N)*1.6,0.,1.),clamp(-p.z/3000.,0.,1.),0.,1.);}`, { ...du, P: { value: new X.Matrix4() } }, { AO_N: 11 })
const shaftM = pass(DEPTH + `uniform sampler2DShadow tS;uniform mat4 sM;uniform vec3 eye,sd,col;uniform float amt;
void main(){float d=rawD(vUv);vec3 p=(iV*vec4(vp(vUv,min(d,.99999)),1.)).xyz,r=p-eye;float len=min(length(r),1500.);r=normalize(r);float c=dot(r,sd),ph=.045+.6*pow(max(c,0.),7.)+.12*pow(max(c,0.),2.);float st=len/float(SH_N),t=st*ign(gl_FragCoord.xy+3.),s=0.;
for(int i=0;i<SH_N;i++){vec3 q=eye+r*t;vec4 k=sM*vec4(q,1.);vec3 u=k.xyz/k.w;float l=1.;if(all(greaterThan(u,vec3(0.)))&&all(lessThan(u,vec3(1.))))l=texture(tS,vec3(u.xy,u.z-.0015));s+=l*exp(-max(q.y,0.)/190.)*st;t+=st;}
gl_FragColor=vec4(col*s*ph*amt*.00165,1.);}`, { ...du, tS: { value: null }, sM: { value: new X.Matrix4() }, eye: { value: new X.Vector3() }, sd: { value: new X.Vector3() }, col: { value: new X.Color() }, amt: { value: 1 } }, { SH_N: 13 })
const endM = pass(DEPTH + DEC + `uniform sampler2D tC,tA,tV;uniform mat4 pVP;uniform vec2 hp,qp;uniform float ao,sh,mb,expo,warm;
vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec4 c0=texture2D(tC,vUv);vec3 c=c0.rgb;float d=1.;if(ao+mb>0.)d=rawD(vUv);
if(mb>0.&&c0.a>.5){vec4 w=iV*vec4(vp(vUv,d),1.);vec4 q=pVP*w;vec2 v=(vUv-(q.xy/q.w*.5+.5))*mb;float m=length(v);v*=min(1.,.045/max(m,1e-5));if(m>px.x*1.5){vec3 s=c;float n=1.,j=ign(gl_FragCoord.xy)-.5;for(int i=-3;i<=3;i++){vec4 k=texture2D(tC,vUv+v*(float(i)+j)/6.);float z=step(.5,k.a);s+=k.rgb*z;n+=z;}c=s/n;}}   // the camels stay sharp, the world rushes by
c=dec(c);
if(ao>0.&&d<.99999){float z=min(-vp(vUv,d).z/3000.,1.),s=1e-4,n=1e-4;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 k=texture2D(tA,vUv+(vec2(x,y)-.5)*hp).rg;float w=max(0.,1.-abs(k.g-z)*220./(1.+z*60.));s+=k.r*w;n+=w;}float a=mix(1.,s/n,ao);c*=mix(vec3(a),vec3(1.),vec3(.16,.08,.04)*(1.-a));}
if(sh>0.){vec3 s=texture2D(tV,vUv).rgb*.28;s+=(texture2D(tV,vUv+qp*vec2(1.3,.4)).rgb+texture2D(tV,vUv+qp*vec2(-.4,1.3)).rgb+texture2D(tV,vUv+qp*vec2(-1.3,-.4)).rgb+texture2D(tV,vUv+qp*vec2(.4,-1.3)).rgb)*.18;c+=s;}
c=aces(c*expo*1.45);c=pow(c,vec3(.4166667))*1.055-.055;c=clamp(c,0.,1.);
// colour grade: warm light, slightly cool shadows, a little more colour and contrast, darker corners
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=mix(c,c*c*(3.-2.*c),.16);c+=mix(vec3(-.012,.0,.022),vec3(.022,.008,-.022),smoothstep(.1,.8,l))*(.7+warm);
vec2 k=vUv-.5;c*=1.-dot(k,k)*.34;c+=(ign(gl_FragCoord.xy+17.)-.5)/255.;gl_FragColor=vec4(c,1.);}`, { ...du, tC: { value: null }, tA: { value: null }, tV: { value: null }, pVP: { value: new X.Matrix4() }, hp: { value: new X.Vector2() }, qp: { value: new X.Vector2() }, ao: { value: 0 }, sh: { value: 0 }, mb: { value: 0 }, expo: { value: 1 }, warm: { value: 0 } })
let main = null, half = null, quarter = null, cut = true
const prev = new X.Matrix4(), now4 = new X.Matrix4()
// what each quality level does (0 = best)
const LEVEL = [{ msaa: 4, ao: 1, sh: 1, mb: 1, mirror: .5, detail: 1, some: true }, { msaa: 4, ao: 1, sh: 1, mb: 1, mirror: .35, detail: 1, some: true }, { msaa: 2, ao: 0, sh: 0, mb: 0, mirror: 0, detail: 0, some: false }, { msaa: 0, ao: 0, sh: 0, mb: 0, mirror: 0, detail: 0, some: false }]
const size2 = new X.Vector2()
// o: scene, cam, sun, lvl, sky (from sky()), dt, calm, waterY (height of the water to mirror, or null), hide (what the mirror leaves out)
function render(R, o) {
  const L = LEVEL[o.lvl], q = o.sky.set; R.getDrawingBufferSize(size2); const w = size2.x, h = size2.y
  if (!main || main.width !== w || main.height !== h || main.samples !== L.msaa) { for (const t of [main, half, quarter]) t?.dispose(); main = new X.WebGLRenderTarget(w, h, { type: X.HalfFloatType, samples: L.msaa, depthTexture: new X.DepthTexture(w, h, X.UnsignedIntType) }); const s = (k, f) => new X.WebGLRenderTarget(Math.max(1, Math.ceil(w / k)), Math.max(1, Math.ceil(h / k)), { type: f, depthBuffer: false }); half = s(2, X.UnsignedByteType); quarter = s(4, X.HalfFloatType); cut = true }
  share.uDetail.value = L.detail; waterU.uOn.value = 0; if (L.mirror && o.waterY != null) reflect(R, o.scene, o.cam, o.waterY, Math.ceil(w * L.mirror), Math.ceil(h * L.mirror), o.hide)
  R.setRenderTarget(main); R.render(o.scene, o.cam)
  du.tD.value = main.depthTexture; du.iP.value.copy(o.cam.projectionMatrixInverse); du.iV.value.copy(o.cam.matrixWorld); du.px.value.set(1 / w, 1 / h); now4.multiplyMatrices(o.cam.projectionMatrix, o.cam.matrixWorldInverse)
  if (L.ao) { aoM.uniforms.P.value.copy(o.cam.projectionMatrix); run(R, aoM, half) }
  const sm = o.sun.castShadow && o.sun.shadow.map?.depthTexture, shaft = L.sh && sm; if (shaft) { const u = shaftM.uniforms; u.tS.value = sm; u.sM.value.copy(o.sun.shadow.matrix); u.eye.value.copy(o.cam.position); u.sd.value.copy(o.sky.dir); u.col.value.copy(o.sun.color); u.amt.value = q.shaft; run(R, shaftM, quarter) }
  const u = endM.uniforms; u.tC.value = main.texture; u.tA.value = half.texture; u.tV.value = quarter.texture; u.hp.value.set(1 / half.width, 1 / half.height); u.qp.value.set(1 / quarter.width, 1 / quarter.height); u.ao.value = L.ao * .9; u.sh.value = shaft ? 1 : 0; u.mb.value = L.mb && !o.calm && !cut && o.dt > 0 ? clamp(.012 / o.dt, 0, 1) : 0; u.pVP.value.copy(prev); u.expo.value = q.exposure; u.warm.value = q === SKY.sunset ? .2 : 0
  run(R, endM, null); prev.copy(now4); cut = false
}
globalThis.NajmGfx = { squeeze, surface, water, waterU, sky, skyMesh, particles, puffs, grains, air, pu, render, LEVEL, cut() { cut = true } }
}
}
