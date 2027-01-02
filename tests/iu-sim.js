// LOCAL SIMULATION of globalThis.IUArena for tests (no real IU test environment is available).
// Storage: one store per account, shared by that account's windows (like IU syncing one player's saves).
// Rooms: join/send/sendTo/leave/roomCode with 'room', 'message', 'offline' and 'roomError' events,
// relayed between real browser windows by this Node process. Not part of the game.
'use strict'

function pageScript({ account, initial, language, playerName }) {
  const ls = {}, store = new Map(initial)
  let rev = 0
  const emit = (e, d) => (ls[e] || []).forEach(f => { try { f(d) } catch (err) { setTimeout(() => { throw err }) } })
  window.__iuDeliver = (e, d) => emit(e, d)
  window.__iuStoreSync = (k, v) => store.set(k, v)
  window.__iuStore = store
  globalThis.IUArena = {
    gameId: 'local-test-game', language, playerName, playerId: 'player-' + account,
    storage: {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => { v = String(v); if (v.length > 512 * 1024) throw Error('size'); store.set(k, v); window.__iuRelay('store', { k, v }); setTimeout(() => emit('saved', { rev: ++rev }), 30) }
    },
    on: (e, f) => { (ls[e] = ls[e] || []).push(f) },
    roomCode: () => Array.from({ length: 12 }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join(''),
    join: o => { window.__iuRelay('join', o) },
    send: d => { window.__iuRelay('send', JSON.parse(JSON.stringify(d))) },
    sendTo: (id, d) => { window.__iuRelay('sendTo', { id, d: JSON.parse(JSON.stringify(d)) }) },
    leave: () => { window.__iuRelay('leave', null) }
  }
}

class IUSim {
  constructor() { this.accounts = new Map(); this.rooms = new Map(); this.members = new Map(); this.n = 0; this.log = []; this.names = {} }   // names: account -> IU nickname
  store(account) { if (!this.accounts.has(account)) this.accounts.set(account, { store: new Map(), pages: new Set() }); return this.accounts.get(account) }
  // Call before page.goto: installs the simulated IUArena in that page.
  async attach(page, account, initial = {}, language = undefined) {
    const acc = this.store(account)
    for (const [k, v] of Object.entries(initial)) acc.store.set(k, v)
    const me = { page, account, id: 'p' + (++this.n), room: null, q: Promise.resolve(), offline: false }
    this.members.set(page, me); acc.pages.add(me)
    page.on('close', () => { this.drop(me); acc.pages.delete(me) })
    await page.exposeBinding('__iuRelay', (src, type, payload) => this.relay(me, type, payload))
    await page.addInitScript(pageScript, { account, initial: [...acc.store], language, playerName: this.names[account] })
    return me
  }
  deliver(me, e, d) { me.q = me.q.then(() => me.page.evaluate(([e, d]) => window.__iuDeliver && window.__iuDeliver(e, d), [e, d]).catch(() => {})); return me.q }
  roster(key) {
    const r = this.rooms.get(key); if (!r) return
    const players = r.list.map(m => ({ id: m.id, playerName: this.names[m.account] }))
    for (const m of r.list) if (m.page) this.deliver(m, 'room', { self: m.id, players, host: players[0] && players[0].id, mode: r.mode, limit: r.limit })
  }
  drop(me) {
    const key = me.room; if (!key) return
    const r = this.rooms.get(key); me.room = null
    if (!r) return
    r.list = r.list.filter(m => m !== me)
    if (!r.list.some(m => m.page)) this.rooms.delete(key); else this.roster(key)
  }
  relay(me, type, p) {
    this.log.push([me.id, type, p && p.t])
    if (type === 'store') {          // IU keeps one player's saves in step across their windows
      for (const o of this.store(me.account).pages) if (o !== me) o.page.evaluate(([k, v]) => window.__iuStoreSync(k, v), [p.k, p.v]).catch(() => {})
      this.store(me.account).store.set(p.k, p.v); return
    }
    if (type === 'join') {
      if (me.room) return
      const mode = p.mode || 'default', limit = p.limit || 8, key = mode + '|' + (p.code || 'public')
      const r = this.rooms.get(key) || { mode, limit, list: [] }
      if (r.list.length >= limit) { this.deliver(me, 'roomError', { reason: 'full' }); return }
      this.rooms.set(key, r); r.list.push(me); me.room = key; me.joinOpts = p; this.roster(key); return
    }
    const r = me.room && this.rooms.get(me.room); if (!r || me.offline) return
    if (type === 'send' && p && p.t === 'phrase') me.lastPhrase = { from: me.id, data: p }
    if (type === 'send') for (const m of r.list) { if (m !== me && m.page) this.deliver(m, 'message', { from: me.id, data: p }) }
    if (type === 'sendTo') { const m = r.list.find(x => x.id === p.id); if (m && m.page) this.deliver(m, 'message', { from: me.id, data: p.d }) }
    if (type === 'leave') this.drop(me)
  }
  // Test helpers
  member(page) { return this.members.get(page) }
  addPhantoms(page, n) { const r = this.rooms.get(this.member(page).room); for (let i = 0; i < n; i++) r.list.push({ id: 'phantom' + i, page: null }); this.roster(this.member(page).room) }
  async goOffline(page, ms) {        // connection drops, then IU reconnects to the same room
    const me = this.member(page), key = me.room, opts = me.joinOpts
    me.offline = true; await this.deliver(me, 'offline', {}); this.drop(me)
    await new Promise(r => setTimeout(r, ms))
    me.offline = false; this.relay(me, 'join', opts); return key
  }
  repeatLastPhrase(fromPage, toPage) {   // delivers the last phrase again, like a duplicate on the network
    return this.deliver(this.member(toPage), 'message', this.member(fromPage).lastPhrase)
  }
}
module.exports = { IUSim }
