# Najm Al Sahra: trailer for IU Arena

**29 seconds · 1280×720 · 30 pictures a second · 120 BPM (one beat is half a second)**

The film is played by the real game, not drawn for the video: the same camels, tracks, rivals, team rules and fort that players get. You don't have to send a video. IU Arena can record this demo by itself. Use this page if you want to make the film yourself or change it.

## The shots

| # | Time | Shot | What we want to see | What the player does | What happens | Camera | Music |
|---|---|---|---|---|---|---|---|
| 1 | 0–2 s | `yalla-pass` | Catch the leaders | Shouts "Yalla!" | Goes from 5th to 1st past the grandstand | Low, in front, beside the track | Boost on beat 2, overtakes on beats 3 and 4 |
| 2 | 2–4 s | `rock-valley` | Stay in the pack | Keeps the line on Wadi Bends | Eight camels gallop side by side past the rocks | From the side, riding along | Full drums, no pause |
| 3 | 4–6 s | `start-line` | Start well | Waits for "1", then goes | "Yalla!" and eight camels leap off the line | In front of the line, slowly back | Quiet, then a hit on "Yalla!" (beat 3) |
| 4 | 6–9 s | `dates-power` | Fill the Yalla! meter | Steers over the dates | The meter jumps up and the boost is used | The game's own camera behind the rider | Bell on the dates (beat 3), boost on beat 5 |
| 5 | 9–11 s | `from-above` | Find a way through | Weaves between rivals | The same race seen from above, two places won | The game's 2D eagle view | Switch on beat 1 |
| 6 | 11–13 s | `ride-to-the-fort` | Reach the fort | Rides across the desert in Explore | The great fort grows in front of us | High behind the rider, coming down | Ney melody, drums step back |
| 7 | 13–16 s | `fact-card` | Learn something | Opens the card at the gate | The fort's fact card with a true story about Bahla | Still, so everyone can read | Bell when the card opens (beat 2), then calm |
| 8 | 16–19 s | `fort-hairpin` | Get round the sharp turn | Slows down, turns, races out | Obstacle, turn and exit beside the fort | The game's own camera behind the rider | Drums return, accents on beats 2, 4 and 6 |
| 9 | 19–22 s | `team-draft` | Beat the other team together | Follows a teammate, then both boost | Yalla! fills twice as fast, both teammates overtake, the team score turns | Beside and behind, both teammates always visible | Rising line, boost on beat 4, overtakes on beats 5 and 6 |
| 10 | 22–24 s | `sunset-dunes` | Break through a block | Dives between two rivals, then jumps | 3rd to 1st at sunset on Dune Twister, and a leap over the deep sand | In front, looking back at the sun | Tension, overtake on beat 3, jump on beat 4 |
| 11 | 24–26 s | `last-straight` | Win the last metres | Saves one "Yalla!" for the end | Neck and neck, then a nose in front | From the side, close | Only drums and claps, boost on beat 3 |
| 12 | 26–29 s | `first-home` | Be first | Crosses the line | Arms up, the crowd jumps, "You win! Mabrook!" | In front, then around the winner | Biggest hit on the line (beat 2), last note rings out |

Shots 1 and 2 are the hook, 3 to 7 show the rules, 8 to 10 raise the stakes, 11 and 12 are the payoff.

## Record it on your computer

You need Node.js, and ffmpeg for the film. In the project folder:

```bash
npm install --no-save playwright && npx playwright install chromium
```

```bash
node tools/render-demo.js
```

The film appears as `tests/out/demo/najm-al-sahra-demo.mp4`, with one extra file per shot. It has no sound. It takes a few minutes, longer on a slow computer. To record only some shots, add their numbers, counted from 0 (shot 1 is number 0):

```bash
node tools/render-demo.js 0 8
```

Recordings always come out the same. Keep the films out of GitHub: the `tests/out/` folder is already left out.

## Edit the film

Use any simple video editor.

1. Put the 12 shot files in order. They already have the right length.
2. Add the music and move it until the first drum hit is at 0:00. Every cut then falls on a beat.
3. Add soft game sounds: hooves, a cheer at the finish, a bell for the dates and the card. Turn the music down a little there.
4. Save as MP4: 1280×720 or larger, 30 pictures a second, H.264, stereo AAC sound, under 40 MB.

### Prompt for a video editing assistant (copy this)

```text
Edit a 29-second game trailer from the 12 recorded clips I give you, in file order (scene-00 to scene-11).
Use only these real recorded pictures. Do not generate, replace, redraw or zoom into any picture, and do not add features, people or text that the game does not show.
Format: 16:9, 1280x720, 30 fps, MP4 H.264, stereo AAC, under 40 MB.
Tempo 120 BPM. Keep every clip at full length and cut hard exactly at 0:02, 0:04, 0:06, 0:09, 0:11, 0:13, 0:16, 0:19, 0:22, 0:24 and 0:26. No fades between clips, no flashing, no shaking.
Camera angles are already in the clips: low front, side ride-along, start line, behind the rider, eagle view, high fort shot, still card, behind in the hairpin, beside the teammates, sunset front, side duel, finish from the front and around the winner.
Accents: Yalla! boosts at 0:00.5, 0:05, 0:08, 0:09.5, 0:18.5, 0:20.5, 0:22.5 and 0:25. Bell at 0:07 and 0:13.5. Biggest hit at 0:26.5 when the winner crosses the line. Let the last note ring until 0:29.
Sound: music at about 80 percent, soft hooves under the races, a crowd cheer from 0:26.5. Turn the music down during the fact card (0:13 to 0:16).
No captions are needed. If you add one, use only: "Race." at 0:04, "Explore." at 0:11, "Ride as a team." at 0:19. White letters, bottom third, not over the Yalla! meter.
```

### Prompt for the music (copy this)

```text
Original instrumental, 29 seconds, exactly 120 BPM, 4/4, D minor with an Arabian Gulf colour. No voices, no samples of existing songs, not in the style of a named artist.
Instruments: frame drums, hand claps, deep mirwas-style drums, oud, ney flute, a soft low string note underneath.
0:00-0:04 starts at once at full energy: drums, claps and a short bright oud hook.
0:04-0:06 almost silent, one hand drum counts, big hit at 0:05.
0:06-0:11 steady galloping rhythm with the oud hook.
0:11-0:16 drums step back, a warm ney melody, wide and calm, one small bell at 0:13.5.
0:16-0:22 the rhythm returns deeper and builds, a new oud line rises every two seconds.
0:22-0:24 tense, strings climb.
0:24-0:26 only drums and claps.
0:26-0:29 the biggest hit at 0:26.5, the hook once more with everyone playing, then one last drum hit that rings out.
Leave room for game sounds. Change the pattern every few bars so that it never sounds like a short loop.
```

Use only music you made yourself or have permission to use.

## Your own videos: with or without your face

You can also record your own videos, for example tips, a walkthrough or the story of how you made the game (up to 3 minutes).

- **Without your face:** show the game and write short captions. You don't need to speak. Three ideas: "Save Yalla! for the straight", "Ride behind a teammate", "How I chose the camel".
- **With your face or voice:** IU Arena asks your parent for permission through their account after the review. They can allow just that one video, or your videos for 12 months.
- Nobody else may be on camera. Don't show your full name, school, address, phone number, chats or other people's accounts.
- Never use a computer-made copy of a child's face or voice.

Nothing here publishes a video or spends money by itself. You decide what to send.
