# Najm Al Sahra (نجم الصحراء)

*Star of the Desert*: a camel racing game, seen from above in 2D or from behind the camel in 3D, that teaches children aged 7 and up about camel racing and Omani and Gulf culture. English and Arabic.

## One game, two packages

The game code is shared. Only the packaging, the save storage and the online connection differ:

| | Website version | IU Arena package |
|---|---|---|
| Entry | `index.html` | `arena/index.html` (built, don't edit by hand) |
| Scripts | `vendor/three.min.js`, `game.js`, `view3d.js`, `net-ws.js`, `online.js` | `arena/game.js` = `vendor/three.min.js` + `game.js` + `view3d.js` + `net-iu.js` + `online.js` |
| Online rooms | the game's own server (`server/`) | IU Arena rooms (`IUArena.join`) |
| Saves | browser storage, key `najm-v1` | `IUArena.storage`, key `progress.v1` |

## Play

- **2D or 3D:** use the big **Choose your view** buttons on the menu, race setup, pause or Settings screen, or switch while playing with the **3D view / 2D view** button, **V**, or Back on a controller. The choice is saved. It is the same game either way: same tracks, speeds, points, cards and online rooms. In 3D, look around with the mouse (click first, Esc frees it), the right stick, or by dragging the picture on a touch screen. If the device can't show 3D, the game says so and stays in 2D. On slow devices the 3D picture gets less sharp so it stays smooth.
- **Race** against 7 computer camels on 4 tracks (Desert Oval, Wadi Bends, Fort Hairpin, Dune Twister), with 1 to 3 laps, by day or at sunset.
- **Explore** a desert and coast world and collect 17 fact cards.
- **Explore with friends online:** make a room, share its code (6 characters on the website, 12 on IU Arena), and explore together with up to 8 players. Riders get preset names (Falcon, Oryx, Gazelle…), never real names, and talk only with preset friendly phrases. There is no voice chat and no free chat in rooms.
- **Upgrades** are bought with race points: 1st 100, 2nd 75, 3rd 50, 4th 25, 5th–8th 10 (3-lap races: 150, 110, 75, 40, 15).
- **Controls:** WASD or arrow keys, Space for the "Yalla!" boost, E to interact, Esc to pause. Game controllers and touch screens are supported.
- **Age rules:** players enter their age. Under 7 cannot play. Under 10 only see preset friendly phrases after a race; from 10, a free-text box appears there (only the computer replies). Online racing and team races are not built yet.

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css`, `game.js` | The game (shared by both packages) |
| `online.js` | Online explore with friends (shared by both packages) |
| `view3d.js` | The 3D view (shared by both packages). It only draws; the rules stay in `game.js` |
| `vendor/three.min.js` | three.js r188, only the parts used, MIT licence inside the file. Rebuilt with `tools/build-three.js` |
| `net-ws.js` | Online connection to the game's own server (website) |
| `net-iu.js` | Online connection through IU Arena rooms (Arena package) |
| `server/` | The game server for the website: rooms, positions and phrases (Node.js) |
| `arena/` | The IU Arena package, made by `tools/build-arena.js` |
| `tools/build-arena.js` | Builds `arena/` |
| `fonts/` | Baloo Bhaijaan 2 (Arabic and Latin), SIL Open Font License 1.1, see `fonts/OFL.txt` |
| `tests/` | Checks, not part of the game (see below) |

## Releasing a change

After changing any game file, run the release command and commit everything it rebuilt:

```bash
npm run release
```

It rebuilds `arena/`, runs all the checks, and fails if `arena/` differs from what is committed. **A plain push without it can leave an old Arena build**, because IU Arena reads the committed `arena/` folder.

## Progress

On IU Arena, progress is saved with `globalThis.IUArena.storage` under `progress.v1`; elsewhere in browser storage (`najm-v1`). Saved data is validated when loaded, and older saves load without losing progress. Each save has a revision number: if another window or device saved newer progress, the game merges instead of overwriting (points earned in both count, cards are combined, and a card pays out only once). Points and upgrades are stored on the player's side only and are not checked by a server.

## Online server (website version)

```bash
cd server
npm install
npm start
```

Then open http://localhost:8080. For friends on other devices, host the server on any service that runs Node.js with WebSockets (https recommended); it also serves the game page. GitHub Pages can't run the server: host it elsewhere and put its address in `index.html` as `<meta name="najm-server" content="wss://your-server.example/ws">`. Behind a proxy, set `TRUST_PROXY=1`.

## Tests

```bash
npm install --no-save playwright && npx playwright install chromium
(cd server && npm install)
npm test
```

| Check | What it does |
|---|---|
| `tests/arena-check.js` | IU's launch test at 1280×720 and 390×844 in a sandboxed iframe, offline inlined copy, races on both sizes, every track, the `data-iu-playing` signal, saving and loading, the under-7 block |
| `tests/iu-check.js` | Arena package: IU rooms (codes, joining, movement, phrases, repeated messages, full rooms, separate rooms, reconnecting, leaving), the multiplayer test hooks, two accounts, another device, older saves, stale windows |
| `tests/parity-check.js` | The website version and the Arena package side by side in every scene at both sizes, with IU's `checkParity`, a 2D canvas check, and paired screenshots in `tests/out/parity/` |
| `tests/view3d-check.js` | The 3D view on the Arena package: camera, steering, mouse, touch, switching, solid walls, a full race, a sandboxed frame, two friends in a room, and a browser without WebGL |
| `tests/online-check.js` | The website's server and its rooms with several browser windows, including a dropped connection |

The IUArena object in the tests is a **local simulation** (`tests/iu-sim.js`); no real IU test environment was available.
