/* Najm Al Sahra – connection through IU Arena rooms (IU Arena build).
   Same game messages as the website's server; only the transport differs.
   online.js uses globalThis.NajmNet; the website version uses net-ws.js instead. */
{
const iu = globalThis.IUArena
if (iu && typeof iu.join === 'function' && typeof iu.on === 'function') {
  const LIMIT = 8
  // game messages from other players that online.js (explore) and team.js (team race) understand
  const GAME = new Set(['pos', 'phrase', 'lobby', 'pick', 'start', 'rp', 'cpu', 'end', 'here', 'away', 'sync'])
  let mode = 'explore', host = null, h = null, code = '', active = false, joined = false, everJoined = false, self = null, mySlot = -1, wantSlot = -1, waitT = 0
  let roster = []                      // ids in the IU room
  const slots = new Map()              // id -> slot, learned from each player's "hi"
  const okId = v => typeof v === 'string' || Number.isInteger(v)
  const free = () => { const used = new Set(slots.values()); if (wantSlot >= 0 && !used.has(wantSlot)) return wantSlot; let s = 0; while (used.has(s)) s++; return s }

  // Each player picks the lowest free slot (colour and preset name) and tells the others with "hi".
  function finishJoin() {
    clearTimeout(waitT); if (!active || joined) return
    mySlot = free(); wantSlot = mySlot; joined = true
    iu.send({ t: 'hi', slot: mySlot })
    h.joined({ code, self, slot: mySlot, players: [...slots].map(([id, slot]) => ({ id, slot })), again: everJoined, host })
    everJoined = true
  }
  iu.on('room', r => {
    if (!active || !r || !Array.isArray(r.players)) return
    self = r.self
    const newHost = okId(r.host) ? r.host : null, hostMoved = newHost !== host; host = newHost
    const now = r.players.map(p => p && p.id).filter(okId)
    for (const id of roster) if (!now.includes(id) && slots.has(id)) { slots.delete(id); if (joined) h.left(id) }
    roster = now
    if (joined && hostMoved && h.host) h.host(host)
    if (!joined) {                     // ask the players already here which slots they use
      iu.send({ t: 'hello' })
      clearTimeout(waitT)
      if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin()
      else waitT = setTimeout(finishJoin, 1500)
    }
  })
  iu.on('message', e => {
    if (!active || !e || !okId(e.from) || e.from === self || !roster.includes(e.from)) return
    const d = e.data; if (!d || typeof d !== 'object' || typeof d.t !== 'string') return
    if (d.t === 'hello') { if (joined && typeof iu.sendTo === 'function') iu.sendTo(e.from, { t: 'hi', slot: mySlot }); return }
    if (d.t === 'hi') {
      if (!Number.isInteger(d.slot) || d.slot < 0 || d.slot > 7) return
      const had = slots.get(e.from); slots.set(e.from, d.slot)
      if (!joined) { if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin(); return }
      if (had === undefined) h.player({ id: e.from, slot: d.slot })
      else if (had !== d.slot) { h.left(e.from); h.player({ id: e.from, slot: d.slot }) }
      if (d.slot === mySlot && String(e.from) < String(self)) {   // two players picked the same slot at once
        mySlot = free(); wantSlot = mySlot; iu.send({ t: 'hi', slot: mySlot }); h.reslot(mySlot)
      }
      return
    }
    if (GAME.has(d.t) && slots.has(e.from)) h.msg(e.from, d)
  })
  iu.on('offline', () => { if (!active || !joined) return; joined = false; slots.clear(); h.lost() })   // IU reconnects by itself
  iu.on('roomError', e => {
    if (!active) return
    const fatal = everJoined; active = false; joined = false
    const r = e && (e.reason || e.code)
    h.error(r === 'full' ? 'full' : fatal ? 'failed' : 'noroom', fatal)
  })

  globalThis.NajmNet = {
    ready: () => '',
    pool: true,                        // can join the public pool of this game's rooms
    codeLen: 12,
    clean: v => String(v).toLowerCase().replace(/[^0-9a-f]/g, '').slice(0, 12),
    show: c => c ? String(c).replace(/(.{4})(?=.)/g, '$1 ') : '—',
    open(action, handlers) {           // action: {t:'create'}, {t:'join', code} or {t:'quick'} for the public pool; kind: 'explore' (default) or 'team'
      h = handlers; active = true; joined = false; everJoined = false; slots.clear(); roster = []; wantSlot = -1
      mode = action.kind === 'team' ? 'team' : 'explore'; host = null
      code = action.t === 'create' ? iu.roomCode() : action.code || ''
      try { iu.join(code ? { mode, limit: LIMIT, code } : { mode, limit: LIMIT }) }
      catch (e) { active = false; h.error('failed', false) }
    },
    send(data) { if (active && joined) iu.send(data) },
    close() { if (!active) return; active = false; joined = false; slots.clear(); roster = []; clearTimeout(waitT); try { iu.leave() } catch (e) {} }
  }
}
}
