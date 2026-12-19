# Najm Al Sahra (نجم الصحراء)

*Star of the Desert*: a top-down camel racing game that teaches children aged 7 and up about camel racing and Omani and Gulf culture. English and Arabic.

## Play

Open `index.html` in a browser. The game is static HTML, CSS and JavaScript, with no build step and no network requests, so it works on GitHub Pages and on IU Arena.

- **Race** against 7 computer camels on 4 tracks (Desert Oval, Wadi Bends, Fort Hairpin, Dune Twister), with 1 to 3 laps, by day or at sunset.
- **Explore** a desert and coast world and collect 17 fact cards.
- **Upgrades** are bought with race points: 1st 100, 2nd 75, 3rd 50, 4th 25, 5th–8th 10 (3-lap races: 150, 110, 75, 40, 15).
- **Controls:** WASD or arrow keys, Space for the "Yalla!" boost, E to interact, Esc to pause. Game controllers and touch screens are supported.
- **Age rules:** players enter their age. Under 7 cannot play. Under 10 only see preset friendly phrases. Online play and team races are not built yet.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry page |
| `style.css` | Styles and the local font faces |
| `game.js` | The whole game |
| `fonts/` | Baloo Bhaijaan 2 (Arabic and Latin), SIL Open Font License 1.1, see `fonts/OFL.txt` |
| `tests/arena-check.js` | Automated checks, not part of the game |

## Progress

On IU Arena, progress is saved with `globalThis.IUArena.storage` under the key `progress.v1`. Elsewhere it is saved in the browser (`localStorage`, key `najm-v1`). Saved data is validated when it is loaded. Points and upgrades are only stored on the player's side and are not checked by a server.

## Tests

```bash
npm install --no-save playwright && npx playwright install chromium
node tests/arena-check.js
```

The checks build an inlined offline copy in `tests/out/` (ignored by git), run IU Arena's launch test at 1280×720 and 390×844, play real races on both screen sizes, race each track, and check saving and loading. The IUArena object used in the tests is a local simulation.
