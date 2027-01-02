# Najm Al Sahra (نجم الصحراء)

*Star of the Desert*: a camel racing game, seen from above in 2D or from behind the camel in 3D, that teaches children aged 7 and up about camel racing and Omani and Gulf culture. English, Russian, Arabic and Spanish.

## One game, two packages

The game code is shared. Only the packaging, the save storage and the online connection differ:

| | Website version | IU Arena package |
|---|---|---|
| Entry | `index.html` | `arena/index.html` (built, don't edit by hand) |
| Scripts | `vendor/three.min.js`, `sprites2d.js`, `lang/*.js`, `game.js`, `models3d.js`, `camel3d.js`, `gfx3d.js`, `falcon3d.js`, `view3d.js`, `net-ws.js`, `online.js`, `team.js`, `demo.js` | `arena/game.js` = `vendor/three.min.js` + `sprites2d.js` + `lang/*.js` + `game.js` + `models3d.js` + `camel3d.js` + `gfx3d.js` + `falcon3d.js` + `view3d.js` + `net-iu.js` + `online.js` + `team.js` + `demo.js` |
| Online rooms | the game's own server (`server/`) | IU Arena rooms (`IUArena.join`) |
| Saves | browser storage, key `najm-v1` | `IUArena.storage`, key `progress.v1` |

## Play

- **2D or 3D:** use the big **Choose your view** buttons on the menu, race setup, pause or Settings screen, or switch while playing with the **3D view / 2D view** button, **V**, or Back on a controller. The choice is saved. It is the same game either way: same tracks, speeds, points, cards and online rooms. In 3D, look around with the mouse (click first, Esc frees it), the right stick, or by dragging the picture on a touch screen. If the device can't show 3D, the game says so and stays in 2D. On slow devices the 3D picture gets less sharp so it stays smooth.
- **Race** against 7 computer camels on 4 tracks (Desert Oval, Wadi Bends, Fort Hairpin, Dune Twister), with 1 to 3 laps, by day or at sunset.
- **Explore** a desert and coast world and collect 17 fact cards.
- **Team race:** two teams of four, Team Falcon (★ red) and Team Oryx (◆ teal). Places earn team points: 10, 8, 6, 5, 4, 3, 2, 1. They add up to 39, so there is never a draw. Riding close behind a teammate fills the Yalla! meter twice as fast. Players get the normal upgrade points for their place, and the winning team's players get 50 more.
  - *With the computer:* works without a connection.
  - *With friends:* one player makes a team room and shares its 4-digit code. Everyone picks a team, and computer camels fill the empty places.
  - *With random players:* the race starts by itself 15 seconds after a second player arrives.
  - Online, all camels are equally strong. One player's game moves the computer camels and calls the result; if that player leaves, the next player's game takes over. If a player drops out, a robot jockey rides on until they return. Results are not checked by a server rule, so they are for fun: upgrade points are each player's own progress and never make a camel faster in an online race.
- **Explore with friends online:** make a room, share its code (a 4-digit number), and explore together with up to 8 players. On the website riders get preset names (Falcon, Oryx, Gazelle…), never real names; on IU Arena they are shown with their IU nickname. They talk only with preset friendly phrases. There is no voice chat and no free chat in rooms.
- **Upgrades** are bought with race points: 1st 100, 2nd 75, 3rd 50, 4th 25, 5th–8th 10 (3-lap races: 150, 110, 75, 40, 15).
- **Controls:** WASD or arrow keys, Space to jump (a good jump clears a patch of deep sand), F for the "Yalla!" boost, E to interact, Esc to pause. Game controllers and touch screens are supported.
- **Age rules:** players enter their age. Under 7 cannot play. Under 10 only see preset friendly phrases after a race; from 10, a free-text box appears there (only the computer replies). Rooms only have preset phrases. Online races are team races only; an everyone-for-themselves online race is not built yet.

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css`, `game.js` | The game (shared by both packages) |
| `lang/en.js`, `ru.js`, `ar.js`, `es.js` | Every word of the game, one file per language with the same keys |
| `online.js` | Online explore with friends (shared by both packages) |
| `team.js` | Online team race: rooms, teams and the shared race (shared by both packages) |
| `demo.js` | The 29-second trailer for IU Arena's recorder, played by the real game. Off in normal play; see `IU-VIDEO.md` |
| `gfx3d.js` | The look of the 3D view: surfaces, HDR sky, shadows, water, particles, and the last pass over the picture |
| `atlas.js`, `lang/*-atlas.js` | The Culture Atlas: customs, words and practice, in four languages |
| `falcon3d.js` | The hooded falcon, made of single feathers in code |
| `photos/` | Real photos for the fact cards, with credits in `PHOTOS.md` |
| `view3d.js` | The 3D view (shared by both packages). It only draws; the rules stay in `game.js` |
| `camel3d.js` | Camels, riders and people in 3D: fur, wool and linen, the bones, and the way a camel paces and gallops |
| `models3d.js` | The shapes of the camel, tack, rider, robot jockey and people. Made by `tools/sculpt/build.js`, don't edit by hand |
| `sprites2d.js` | The same models photographed from above for the 2D view. Made by `tools/sculpt/sprites.js`, don't edit by hand |
| `tools/sculpt/` | The models as code: `camel.js` (anatomy), `riders.js` (blanket, bridle, rider, robot, people), `core.js` (sculpting tools) |
| `vendor/three.min.js` | three.js r188, only the parts used, MIT licence inside the file. Rebuilt with `tools/build-three.js` |
| `net-ws.js` | Online connection to the game's own server (website) |
| `net-iu.js` | Online connection through IU Arena rooms (Arena package) |
| `server/` | The game server for the website: rooms, positions and phrases (Node.js) |
| `arena/` | The IU Arena package, made by `tools/build-arena.js` |
| `tools/build-arena.js` | Builds `arena/` |
| `fonts/` | Baloo Bhaijaan 2 (Arabic and Latin), SIL Open Font License 1.1, see `fonts/OFL.txt`. Russian letters come from Nunito, same licence, see `fonts/OFL-Nunito.txt` |
| `tests/` | Checks, not part of the game (see below) |

## Releasing a change

After changing any game file, run the release command and commit everything it rebuilt:

```bash
npm run release
```

It rebuilds `arena/`, runs all the checks, and fails if `arena/` differs from what is committed. **A plain push without it can leave an old Arena build**, because IU Arena reads the committed `arena/` folder.

## Languages

Players choose Auto, English, Русский, العربية or Español on the first screen, the age screen, the menu, pause, settings and in a team room. The switch is instant and never restarts a race or leaves a room. **Auto** follows `IUArena.language` on IU Arena, otherwise the first supported browser language, otherwise English. The choice is saved apart from the progress: `settings.v1` in `IUArena.storage`, or `najm-settings` in browser storage. Players in one room each see their own language, because rooms only send phrase numbers.

To change a text, edit its line in `lang/`. To add one, add the same key to all four files. Keep `{placeholders}`; texts that depend on a number list one form per plural rule. `node tests/lang-check.js dict` compares the files in a second.

## Changing the camel or the people

The models are our own, sculpted in code; no outside models or pictures are used. After changing `tools/sculpt/`, rebuild both files (needs `npm install --no-save meshoptimizer playwright`), then run the release command:

```bash
node tools/sculpt/build.js
```

```bash
node tools/sculpt/sprites.js
```

## Room codes

A friends' room has a 4-digit number (1000 to 9999), typed with English or Arabic numerals. The website's server hands it out and blocks an address for a minute after 10 wrong tries. On IU Arena the number is part of the room's IU mode (`team-4821`, `explore-4821`), because IU's own codes always have 12 characters; a new room takes another number if somebody is already there. A 4-digit number can be guessed, so everyone in a room only talks with preset phrases. On IU Arena, somebody who guesses a number can see the IU nicknames in that room. Nicknames come from IU's room events, are shown as plain text and are never saved.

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
| `tests/atlas-check.js` | The Culture Atlas in every language at both sizes (every page and question, points once, a fresh window) and the open fort: gate, walls, people, well, date store, lookout, lost things. Pictures in `tests/out/atlas/` |
| `tests/team-check.js` | Team race: a full race with the computer, then with friends and random players on the real server and in simulated IU rooms, including leaving, reconnecting, a hidden page, late players and false messages |
| `tests/lang-check.js` | Languages: the four dictionaries compared without fallback, every screen, a race and the results in each language at both sizes (clipped, overlapping or untranslated text), Auto, switching during play, storage, and IU's `setLanguage` hook. Pictures in `tests/out/lang/` |
| `tests/demo-check.js` | The trailer: IU's format, the same pictures in two recordings and in any order, full-size opaque pictures, no saves, points or connections, and nothing of it in normal play |
| `tests/online-check.js` | The website's server and its rooms with several browser windows, including a dropped connection |

The IUArena object in the tests is a **local simulation** (`tests/iu-sim.js`); no real IU test environment was available.
