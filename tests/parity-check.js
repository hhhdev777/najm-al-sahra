// Parity: the original (website version, served by the game server) and the exact IU Arena build,
// played through the same scenes at 1280x720 and 390x844, with IU's checkParity in each scene.
// Paired screenshots go to tests/out/parity/. The Arena pages use a LOCAL SIMULATION of IUArena.
// Run from the project folder:  node tests/parity-check.js   (needs server/node_modules and Playwright). Not part of the game.
'use strict'
const fs = require('fs')
const path = require('path')
const http = require('http')
const { spawn } = require('child_process')
const { chromium } = require('playwright')
const { IUSim } = require('./iu-sim')
require('../tools/build-arena.js')
const PORT = 8700 + Math.floor(Math.random() * 100)
const ORIGINAL = `http://localhost:${PORT}/`, ARENA = 'file://' + path.join(__dirname, '..', 'arena', 'index.html')
const SHOTS = path.join(__dirname, 'out', 'parity'); fs.mkdirSync(SHOTS, { recursive: true })
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info !== '' ? '  (' + info + ')' : '')) }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const until = async (fn, ms = 6000) => { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v } catch {} if (Date.now() > end) return false; await sleep(100) } }

// ---------- supplied by IU (unchanged) ----------
async function checkParity(original, arena) {
  async function inspect(page) {
    const controls = await page.evaluate(() => Array.from(
      document.querySelectorAll('button,select,[role="button"]')
    ).filter(e => e.checkVisibility({visibilityProperty:true,opacityProperty:true}))
      .map(e => (e.id || e.getAttribute('aria-label') || e.innerText.trim()) +
        (e.options ? '/' + e.options.length : '') + (e.disabled ? '/disabled' : '')));
    // Observe live contexts without calling getContext() or changing the game.
    const cdp = await page.context().newCDPSession(page);
    const gl = [];
    try {
      for (const type of ['WebGLRenderingContext','WebGL2RenderingContext']) {
        const {result} = await cdp.send('Runtime.evaluate',{expression:'window.'+type+'?.prototype'});
        if (!result.objectId) continue;
        const {objects} = await cdp.send('Runtime.queryObjects',{prototypeObjectId:result.objectId});
        const list = await cdp.send('Runtime.callFunctionOn',{
          objectId:objects.objectId,returnByValue:true,
          functionDeclaration:'function(){return this.filter(g => !g.isContextLost() && g.canvas?.isConnected && g.canvas.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(g => g.canvas.id || "canvas")}'
        });
        if (list.exceptionDetails) throw Error('Cannot inspect WebGL');
        gl.push(...list.result.value.map(id => type + '/' + id));
      }
    } finally { await cdp.detach(); }
    return [...gl,...controls];
  }
  const expected = await inspect(original), actual = await inspect(arena);
  if (!expected.length) throw Error('Add checks for this scene');
  const missing = expected.filter(key => {
    const i = actual.indexOf(key);
    if (i < 0) return true;
    actual.splice(i,1);
    return false;
  });
  if (missing.length) throw Error('Compare with original: ' + missing.join(', '));
}

// Renderer check for this game's 2D canvas (checkParity only sees WebGL): the same canvas is shown and drawn in both,
// and the game reports the same mode, screen, HUD and number of other camels. Read-only: CDP screenshots of the canvas area.
async function canvasInfo(page) {
  const info = await page.evaluate(() => { const c = document.getElementById('cv'), r = c.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), vis: c.checkVisibility(), mode: NajmGame.mode, cur: NajmGame.cur, view: NajmGame.S.view + (document.getElementById('cv3').checkVisibility() ? '+3D canvas' : ''), others: NajmGame.net.others.length, hud: document.getElementById('hud').hidden ? '' : document.getElementById('hPos').textContent.replace(/\d+(st|nd|rd|th)?/g, '#') } })
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: info.w, height: info.h } })
  info.drawn = new Set(png.subarray(200, 20000)).size > 40   // many different byte values: a drawn scene, not a blank canvas
  return info
}

async function scene(name, w, O, A, opts = {}) {
  await sleep(450)
  await O.page.screenshot({ path: path.join(SHOTS, `${name}-${w}-original.png`) })
  await A.page.screenshot({ path: path.join(SHOTS, `${name}-${w}-arena.png`) })
  if (opts.noControls) {   // a screen with no buttons: compare what it shows instead
    const text = p => p.evaluate(() => { const s = document.querySelector('.screen.on'); return s && s.checkVisibility() ? s.innerText.trim() : '' })
    const [to, ta] = [await text(O.page), await text(A.page)]
    ok(`parity ${w}: ${name} (no buttons; same visible text)`, !!to && to === ta, to.slice(0, 60))
  } else try { await checkParity(O.page, A.page); ok(`parity ${w}: ${name}`, true) } catch (e) { ok(`parity ${w}: ${name}`, false, e.message) }
  const [co, ca] = [await canvasInfo(O.page), await canvasInfo(A.page)]
  const same = co.w === ca.w && co.h === ca.h && co.vis && ca.vis && co.drawn && ca.drawn && co.mode === ca.mode && co.view === ca.view && co.cur === ca.cur && co.others === ca.others && co.hud === ca.hud
  ok(`canvas ${w}: ${name}`, same, same ? `${co.mode}/${co.cur || 'play'}` : JSON.stringify({ original: co, arena: ca }))
}

let turn3d = Promise.resolve()
async function pair(browser, sim, touch, account) {
  const mk = async url => {
    const ctx = await browser.newContext({ viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 720 }, hasTouch: touch, isMobile: touch })
    const page = await ctx.newPage(), errors = []
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
    if (url === ARENA) await sim.attach(page, account)
    await page.goto(url); return { ctx, page, errors }
  }
  return [await mk(ORIGINAL), await mk(ARENA)]
}
const both = async (O, A, fn) => { await fn(O.page); await fn(A.page) }

async function run(browser, touch) {
  const w = touch ? 390 : 1280, sim = new IUSim()
  const [O, A] = await pair(browser, sim, touch, 'parity' + w)
  try {
    await scene('language', w, O, A)
    await both(O, A, p => p.click('[data-lang=en]')); await scene('age', w, O, A)
    await both(O, A, async p => { await p.selectOption('#dA', '12'); await p.click('#bAge'); await p.waitForSelector('#s-menu.on') }); await scene('menu', w, O, A)
    await both(O, A, p => p.click('#bSet')); await scene('settings', w, O, A)
    await both(O, A, p => p.click('[data-diff=easy]'))
    await both(O, A, p => p.click('#bReset')); await scene('reset-confirm', w, O, A)
    await both(O, A, async p => { await p.click('#bResetNo'); await p.click('#s-set [data-back]'); await p.click('#bShop') }); await scene('shop', w, O, A)
    await both(O, A, async p => { await p.click('#s-shop [data-back]'); await p.click('#bRace') }); await scene('race-setup', w, O, A)
    await both(O, A, async p => { await p.click('[data-track=wadi]'); await p.click('[data-laps="1"]'); await p.click('[data-sun="1"]') }); await scene('race-setup-wadi-sunset', w, O, A)
    await both(O, A, p => p.click('#bGo')); await scene('race-countdown', w, O, A)
    await both(O, A, p => p.click('#bPause')); await scene('pause', w, O, A)
    await both(O, A, p => p.click('#bResume'))
    await O.page.keyboard.down('KeyW'); await A.page.keyboard.down('KeyW'); await sleep(4000); await scene('race-running', w, O, A)
    await until(async () => (await O.page.isVisible('#s-res')) && (await A.page.isVisible('#s-res')), 80000)
    await O.page.keyboard.up('KeyW'); await A.page.keyboard.up('KeyW'); await scene('results', w, O, A)
    await both(O, A, p => p.click('[data-ph="0"]')); await scene('results-chat', w, O, A)
    await both(O, A, async p => { await p.click('#bMenu2'); await p.waitForSelector('#s-menu.on'); await p.click('#bExplore') }); await scene('explore', w, O, A)
    await both(O, A, async p => { await p.keyboard.down('KeyW'); await until(async () => (await p.isVisible('#prompt')) && /Falaj/.test(await p.textContent('#bPrompt')), 7000); await p.keyboard.up('KeyW') })
    await scene('explore-place', w, O, A)
    await both(O, A, p => p.click('#bPrompt')); await scene('fact-card', w, O, A)
    await both(O, A, async p => { await p.click('#bCollect'); await p.click('#bCardClose') })
    await both(O, A, async p => { await p.evaluate(() => { const G = NajmGame; Object.assign(G.player, { x: G.FX + 112, y: G.FY + 6, a: 0, v: 0 }) }); await p.waitForFunction(() => /Coffee/.test(document.getElementById('bPrompt').textContent)) }); await scene('fort-inside', w, O, A)
    await both(O, A, async p => { await p.evaluate(() => NajmAtlas.open('kahwa')); await p.waitForSelector('#s-chapter.on') }); await scene('atlas-chapter', w, O, A)
    await both(O, A, async p => { await p.click('#aList'); await p.waitForSelector('#s-atlas.on') }); await scene('atlas-list', w, O, A); await both(O, A, p => p.click('#aBack'))
    await both(O, A, async p => { await p.click('#bPause'); await p.click('#bQuit'); await p.waitForSelector('#s-menu.on') })
    await both(O, A, p => p.click('#bOnline')); await scene('online', w, O, A)
    await both(O, A, async p => { await p.fill('#oCode', 'x'); await p.click('#oJoin') }); await scene('online-bad-code', w, O, A)
    await both(O, A, async p => { await p.click('#oCreate'); await p.waitForSelector('#room:not([hidden])') }); await scene('online-room', w, O, A)
    await both(O, A, p => p.click('#roomChip')); await scene('online-room-panel', w, O, A)
    await both(O, A, p => p.click('#oPhr button >> nth=2')); await scene('online-phrase', w, O, A)
    await both(O, A, async p => { await p.click('#leaveBtn'); await p.waitForSelector('#s-menu.on') }); await scene('after-leaving', w, O, A)
    ok(`parity ${w}: no errors in either version`, O.errors.length === 0 && A.errors.length === 0, [...O.errors, ...A.errors].join(' | '))
  } catch (e) { ok(`parity ${w}: run`, false, e.message) } finally { await O.ctx.close(); await A.ctx.close() }
  // team race: the screens, a race with the computer, and a team room
  const [OT, AT] = await pair(browser, sim, touch, 'team' + w)
  try {
    await both(OT, AT, async p => { await p.click('[data-lang=en]'); await p.selectOption('#dA', '12'); await p.click('#bAge'); await p.click('#bTeam') }); await scene('team', w, OT, AT)
    await both(OT, AT, async p => { await p.click('[data-team="1"]'); await p.click('#tSolo') }); await scene('team-setup', w, OT, AT)
    await both(OT, AT, p => p.click('#bGo')); await scene('team-race', w, OT, AT)
    await both(OT, AT, async p => { await p.click('#bPause'); await p.click('#bQuit'); await p.click('#bTeam'); await p.click('#tMake'); await p.waitForSelector('#s-lobby.on'); await p.waitForSelector('#lStart:not(:disabled)') }); await scene('team-room', w, OT, AT)
    await both(OT, AT, async p => { await p.click('#s-lobby #lStart'); await p.waitForFunction(() => NajmGame.mode === 'race') }); await scene('team-room-race', w, OT, AT)
    ok(`parity ${w}: team race without errors in either version`, OT.errors.length === 0 && AT.errors.length === 0, [...OT.errors, ...AT.errors].join(' | '))
  } catch (e) { ok(`parity ${w}: team run`, false, e.message) } finally { await OT.ctx.close(); await AT.ctx.close() }
  // the same scenes in the 3D view (checkParity also compares the live WebGL picture here)
  const before = turn3d; let done3d; turn3d = new Promise(r => { done3d = r }); await before   // one size after the other: four 3D windows starting at once overload a computer without a graphics card
  const [O3, A3] = await pair(browser, sim, touch, 'view3d' + w)
  try {
    await both(O3, A3, async p => { await p.click('[data-lang=en]'); await p.selectOption('#dA', '12'); await p.click('#bAge'); await p.waitForSelector('#s-menu.on'); await p.click('#s-menu [data-view="3d"]') }); await scene('3d-menu', w, O3, A3)
    await both(O3, A3, async p => { await p.click('#bRace'); await p.click('[data-track=fort]'); await p.click('#bGo') }); await scene('3d-race', w, O3, A3)
    await both(O3, A3, p => p.click('#bPause')); await scene('3d-pause', w, O3, A3)
    await both(O3, A3, async p => { await p.click('#bQuit'); await p.click('#bExplore') }); await scene('3d-explore', w, O3, A3)
    await both(O3, A3, async p => { await p.click('#bPause'); await p.click('#bQuit'); await p.click('#bOnline'); await p.click('#oCreate'); await p.waitForSelector('#room:not([hidden])') }); await scene('3d-online-room', w, O3, A3)
    await both(O3, A3, p => p.click('#bView')); await scene('3d-back-to-2d', w, O3, A3)
    ok(`parity ${w}: 3D without errors in either version`, O3.errors.length === 0 && A3.errors.length === 0, [...O3.errors, ...A3.errors].join(' | '))
  } catch (e) { ok(`parity ${w}: 3D run`, false, e.message) } finally { await O3.ctx.close(); await A3.ctx.close(); done3d() }
  // under 7
  const [O2, A2] = await pair(browser, sim, touch, 'young' + w)
  try {
    await both(O2, A2, async p => { await p.click('[data-lang=en]'); await p.selectOption('#dA', '5'); await p.click('#bAge') }); await scene('under-7-blocked', w, O2, A2, { noControls: true })
  } finally { await O2.ctx.close(); await A2.ctx.close() }
}

(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'server.js')], { env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'ignore', 'inherit'] })
  await until(() => new Promise(r => http.get(ORIGINAL, res => { res.resume(); r(res.statusCode === 200) }).on('error', () => r(false))), 8000)
  const browser = await chromium.launch()
  try { await Promise.all([run(browser, false), run(browser, true)]) } catch (e) { ok('test run', false, e.message) }
  finally { await browser.close(); srv.kill() }
  const failed = results.filter(r => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} parity checks passed. Screenshots: tests/out/parity/`)
  process.exit(failed.length ? 1 : 0)
})()
