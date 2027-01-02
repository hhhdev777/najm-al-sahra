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
  // Players' IU nicknames, straight from IU's room events. Only ever shown as text: never saved, sent on or used to recognise anybody.
  const nick = new Map()
  const cleanName = v => typeof v === 'string' ? [...v.replace(/\p{C}/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, 24).join('').trim() : ''
  const okId = v => typeof v === 'string' || Number.isInteger(v)
  /* A friends' room has a 4-digit number. IU's own room codes always have 12 characters, so the number is part of the
     room's mode instead ("team-4821"): IU brings players with the same mode together. */
  let trying = '', tries = 0, wanted = ''
  const number = () => String(1000 + Math.floor(Math.random() * 9000))
  function enter() { joined = false; slots.clear(); roster = []; host = null; clearTimeout(waitT); wanted = /^\d{4}$/.test(code) ? mode + '-' + code : mode; iu.join(code && wanted === mode ? { mode, limit: LIMIT, code } : { mode: wanted, limit: LIMIT }) }
  function fail(e) { active = false; joined = false; clearTimeout(waitT); try { iu.leave() } catch (err) {} h.error(e, false) }
  const free = () => { const used = new Set(slots.values()); if (wantSlot >= 0 && !used.has(wantSlot)) return wantSlot; let s = 0; while (used.has(s)) s++; return s }

  // Each player picks the lowest free slot (colour) and tells the others with "hi".
  function finishJoin() {
    clearTimeout(waitT); if (!active || joined) return
    mySlot = free(); wantSlot = mySlot; joined = true
    iu.send({ t: 'hi', slot: mySlot })
    h.joined({ code, self, slot: mySlot, players: [...slots].map(([id, slot]) => ({ id, slot })), again: everJoined, host })
    everJoined = true
  }
  iu.on('room', r => {
    if (!active || !r || !Array.isArray(r.players) || typeof r.mode === 'string' && r.mode !== wanted) return
    self = r.self
    let renamed = false; for (const p of r.players) if (p && okId(p.id)) { const n = cleanName(p.playerName); if (nick.get(p.id) !== n) { renamed = nick.has(p.id); nick.set(p.id, n) } }
    const newHost = okId(r.host) ? r.host : null, hostMoved = newHost !== host; host = newHost
    const now = r.players.map(p => p && p.id).filter(okId)
    for (const id of roster) if (!now.includes(id) && slots.has(id)) { slots.delete(id); if (joined) h.left(id) }
    roster = now
    if (joined && hostMoved && h.host) h.host(host)
    if (joined && renamed && h.renamed) h.renamed()
    if (!joined) {                     // ask the players already here which slots they use
      const alone = roster.length < 2
      if (trying === 'create' && !everJoined && !alone) { if (++tries > 12) return fail('failed'); try { iu.leave() } catch (e) {} code = number(); return enter() }   // that number is in use: take another
      clearTimeout(waitT)
      if (trying === 'join' && !everJoined && alone) { waitT = setTimeout(() => { if (active && !joined) fail('noroom') }, 2500); return }                              // nobody there: wrong number, or a full room
      iu.send({ t: 'hello' })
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
    if (trying === 'create' && !everJoined && e && (e.reason || e.code) === 'full' && ++tries <= 12) { code = number(); return enter() }   // that number is a full room: take another
    const fatal = everJoined; active = false; joined = false
    const r = e && (e.reason || e.code)
    h.error(r === 'full' ? 'full' : fatal ? 'failed' : 'noroom', fatal)
  })

  globalThis.NajmNet = {
    ready: () => '',
    pool: true,                        // can join the public pool of this game's rooms
    codeLen: 4,
    clean: v => String(v).replace(/[\u0660-\u0669\u06f0-\u06f9]/g, d => d.charCodeAt(0) & 15).replace(/\D/g, '').slice(0, 4),   // Arabic numerals too
    show: c => c || '—',
    // the nickname of a player in the room, also just after they left; '' when IU gives none (the game then says "Player")
    name: id => nick.get(id) || (id === self ? cleanName(iu.playerName) : ''),
    open(action, handlers) {           // action: {t:'create'}, {t:'join', code} or {t:'quick'} for the public pool; kind: 'explore' (default) or 'team'
      h = handlers; active = true; nick.clear(); joined = false; everJoined = false; slots.clear(); roster = []; wantSlot = -1
      mode = action.kind === 'team' ? 'team' : 'explore'; tries = 0
      code = action.t === 'create' ? number() : action.code || ''
      trying = action.t === 'create' ? 'create' : /^\d{4}$/.test(code) ? 'join' : ''
      try { enter() }
      catch (e) { active = false; h.error('failed', false) }
    },
    send(data) { if (active && joined) iu.send(data) },
    close() { if (!active) return; active = false; joined = false; slots.clear(); roster = []; clearTimeout(waitT); try { iu.leave() } catch (e) {} }
  }
}
}
