# Najm Al Sahra (نجم الصحراء)

*Star of the Desert*: a top-down camel racing game that teaches children aged 7 and up about camel racing and Omani and Gulf culture. English and Arabic.

## Play

Open `index.html` in a browser. The game is static HTML, CSS and JavaScript. There are two versions:

- **Website version** (`index.html` in the project folder, for GitHub Pages or your own server): everything, including online explore with friends and voice chat. Online play needs the game server in `server/`.
- **IU Arena version** (`arena/index.html`): the same game without online play, because IU Arena allows no network connections and blocks the microphone. It is built from the website files with `node tools/build-arena.js`.

- **Race** against 7 computer camels on 4 tracks (Desert Oval, Wadi Bends, Fort Hairpin, Dune Twister), with 1 to 3 laps, by day or at sunset.
- **Explore** a desert and coast world and collect 17 fact cards.
- **Upgrades** are bought with race points: 1st 100, 2nd 75, 3rd 50, 4th 25, 5th–8th 10 (3-lap races: 150, 110, 75, 40, 15).
- **Controls:** WASD or arrow keys, Space for the "Yalla!" boost, E to interact, Esc to pause. Game controllers and touch screens are supported.
- **Online explore with friends** (website version with the server): make a room, share its 6-character code, and explore together with up to 8 players. Riders get preset names (Falcon, Oryx, Gazelle…), never real names.
- **Voice chat** (ages 10 and up): turn on the mic in the room panel, then hold **V**, **LB** on a controller, or the **Talk** button on a phone to talk. Anyone can mute another player. Voice goes directly between players (WebRTC) and is not recorded.
- **Age rules:** players enter their age. Under 7 cannot play. Under 10 only see preset friendly phrases, and get no voice chat at all: they can't hear it, can't talk and can't see who is talking (the server enforces this too). Online racing and team races are not built yet.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry page (website version) |
| `style.css` | Styles and the local font faces |
| `game.js` | The whole game (shared by both versions) |
| `online.js` | Online explore and voice chat (website version only) |
| `server/` | The game server: rooms, positions, phrases and voice setup messages (Node.js) |
| `arena/` | The IU Arena build, made by `tools/build-arena.js`; don't edit by hand |
| `tools/build-arena.js` | Builds `arena/` |
| `fonts/` | Baloo Bhaijaan 2 (Arabic and Latin), SIL Open Font License 1.1, see `fonts/OFL.txt` |
| `tests/arena-check.js` | IU Arena checks (tests `arena/`), not part of the game |
| `tests/online-check.js` | Online and voice chat checks, not part of the game |

## Progress

On IU Arena, progress is saved with `globalThis.IUArena.storage` under the key `progress.v1`. Elsewhere it is saved in the browser (`localStorage`, key `najm-v1`). Saved data is validated when it is loaded. Points and upgrades are only stored on the player's side and are not checked by a server.

## Online server

```bash
cd server
npm install
npm start
```

Then open http://localhost:8080 on this computer. Friends on other devices need the server on the internet:

- **Host it** on any service that runs Node.js and supports WebSockets. It must use **https**, because browsers only allow the microphone on secure pages. The server also serves the game page, so players just open its address.
- **Using GitHub Pages for the page:** GitHub Pages can't run the server. Host the server elsewhere and put its address in `index.html`: `<meta name="najm-server" content="wss://your-server.example/ws">`.
- **Voice between different networks** usually needs a STUN/TURN server. Set it with the `ICE_SERVERS` environment variable, for example `ICE_SERVERS='[{"urls":"turn:turn.example.org:3478","username":"u","credential":"p"}]'`. Without it, voice works when players are on the same network.

## Tests

```bash
npm install --no-save playwright && npx playwright install chromium
node tests/arena-check.js
(cd server && npm install) && node tests/online-check.js
```

The checks build an inlined offline copy in `tests/out/` (ignored by git), run IU Arena's launch test at 1280×720 and 390×844, play real races on both screen sizes, race each track, and check saving and loading. The IUArena object used in the tests is a local simulation. The online checks start the real server on this computer and use Chromium's fake microphone (a beeping tone).
