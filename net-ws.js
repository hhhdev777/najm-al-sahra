/* Najm Al Sahra – connection to the game's own server (website version).
   online.js uses globalThis.NajmNet; the IU Arena build uses net-iu.js instead. */
{
// The page can name a server with <meta name="najm-server" content="wss://example.org/ws">.
// Otherwise, when the page itself comes from the game server, it uses the same address.
function serverUrl() {
  const m = document.querySelector('meta[name="najm-server"]'), v = m && m.content.trim()
  if (v) return /^wss?:\/\//.test(v) ? v : ''
  if (!/^https?:$/.test(location.protocol) || /\.github\.io$/i.test(location.hostname)) return ''
  return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'
}
const GAME = new Set(['pos', 'phrase', 'lobby', 'pick', 'start', 'rp', 'cpu', 'end', 'here', 'away', 'sync'])
let ws = null, h = null, kind = 'explore', code = '', retry = 0, inRoom = false
const ids = new Set()

function connect(first, again) {
  let w; try { w = new WebSocket(serverUrl()) } catch (e) { return h.error('failed', inRoom) }
  ws = w
  w.onopen = () => w.send(JSON.stringify(first))
  w.onmessage = e => { let m; try { m = JSON.parse(e.data) } catch { return } if (ws === w && m && typeof m.t === 'string') onMsg(m, again) }
  w.onclose = () => {
    if (ws !== w) return
    ws = null
    if (!inRoom) return h.error('failed', false)
    ids.clear(); h.lost()
    if (retry >= 3) { inRoom = false; return h.error('failed', true) }
    retry++
    setTimeout(() => { if (inRoom && !ws) connect({ t: 'join', code, kind }, true) }, 1500 * retry)
  }
}
function onMsg(m, again) {
  switch (m.t) {
    case 'joined': {
      if (typeof m.code !== 'string' || !Number.isInteger(m.self) || !Number.isInteger(m.slot) || !Array.isArray(m.players)) return
      code = m.code; inRoom = true; retry = 0; ids.clear()
      const players = m.players.filter(p => p && Number.isInteger(p.id) && Number.isInteger(p.slot)).map(p => ({ id: p.id, slot: p.slot }))
      players.forEach(p => ids.add(p.id))
      return h.joined({ code, self: m.self, slot: m.slot, players, again: !!again, host: m.host })
    }
    case 'error': {
      const fatal = inRoom; inRoom = false
      const w = ws; ws = null; if (w) w.close()
      return h.error(m.e === 'full' ? 'full' : m.e === 'wait' ? 'wait' : fatal ? 'failed' : 'noroom', fatal)
    }
    case 'player':
      if (!m.p || !Number.isInteger(m.p.id) || !Number.isInteger(m.p.slot)) return
      ids.add(m.p.id); return h.player({ id: m.p.id, slot: m.p.slot })
    case 'left': if (ids.delete(m.id)) h.left(m.id); return
    case 'host': if (h.host) h.host(m.id); return
    default: if (GAME.has(m.t) && ids.has(m.id)) h.msg(m.id, m)
  }
}

globalThis.NajmNet = {
  ready: () => serverUrl() ? '' : 'noServer',
  codeLen: 4,
  clean: v => String(v).replace(/[\u0660-\u0669\u06f0-\u06f9]/g, d => d.charCodeAt(0) & 15).replace(/\D/g, '').slice(0, 4),   // Arabic numerals too
  show: c => c,
  open(action, handlers) {           // action: {t:'create'}, {t:'join', code} or {t:'quick'} (random players); kind: 'explore' (default) or 'team'
    h = handlers; inRoom = false; retry = 0
    kind = action.kind === 'team' ? 'team' : 'explore'
    connect(action.t === 'join' ? { t: 'join', code: action.code, kind } : { t: action.t === 'quick' ? 'quick' : 'create', kind }, false)
  },
  send(data) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(data)) },
  close() {
    inRoom = false; ids.clear()
    const w = ws; ws = null
    if (w) { try { w.send(JSON.stringify({ t: 'leave' })) } catch {} w.close() }
  }
}
}
