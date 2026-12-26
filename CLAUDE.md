# Notes for AI sessions

- One game, two packages: the website (`index.html`, `game.js`, `net-ws.js`, `online.js`, server in `server/`) and the IU Arena package in `arena/`, built by `node tools/build-arena.js` (`arena/game.js` = `vendor/three.min.js` + `game.js` + `view3d.js` + `net-iu.js` + `online.js`). Never edit `arena/` by hand and never make it a cut-down copy: features must match the website.
- After any change to game files run `npm run release` and commit the rebuilt `arena/` with the change; a push without it leaves an old Arena build.
- The online connection is the only difference between packages: `globalThis.NajmNet` is provided by `net-ws.js` (own server) or `net-iu.js` (IU rooms). Game messages are the same: `{t:'pos'}` and `{t:'phrase'}`, numbered with `n`.
- Two views, one game: 2D drawing is in `game.js`, 3D in `view3d.js` (three.js in `vendor/`, only what is used). `view3d.js` only draws; never put rules or points there. A new place or track needs both views. Solid buildings are `WALLS`/`OBST` in `game.js` and apply to both views.
- No voice chat and no free chat in online rooms (the author's decision, December 2026): IU Arena blocks the microphone.
- Saves: `progress.v1` via `IUArena.storage` in Arena, `najm-v1` in browser storage otherwise, with revision-based merging (see `save()` in `game.js`).
