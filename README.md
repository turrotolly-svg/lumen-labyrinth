# Lumen Labyrinth

[![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/turrotolly-svg/lumen-labyrinth/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/turrotolly-svg/lumen-labyrinth/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

An original, complete maze game in a single self-contained HTML file.
No build step, no network requests, no external assets — it plays offline
in a desktop browser (and on touch screens too).

> Carry the ember. Chart the dark. Find the way out — against the clock.

## How to run

Open `index.html` in Chrome (or any current desktop browser). That is all:
double-click the file, or serve the folder with any static file server.
Nothing is fetched from the network; sound is synthesized with WebAudio.

## How to play

- **Move** with `W A S D` / arrow keys (hold to keep gliding), mouse click
  toward where you want to go, swipe/drag, or the on-screen D-pad on touch.
- **The exit is marked**: an amber ★ portal in the maze, a star on the
  charted map, and a small amber beacon tick on your orb pointing its way.
  The goal is known — the route is not.
- **The map fills as you go**: the side panel's charted map only reveals
  corridors you have actually explored, with an explored-percentage meter.
  Your lantern lights the area around you; charted ground stays dimly
  readable, uncharted ground is night.
- **Timed and counted**: every run shows elapsed time (starts on your
  first step), step count, embers collected, and score in the HUD.
- **Embers** (◆, three per level, hidden at far dead-ends) are optional
  and worth +250 each. Detour for score, or run straight for time.
- **Hint path** (`H`, 3 per level) briefly draws the true route to the
  exit and costs 100 points each. **Peek map** flashes the full chart.
- `P`/`Esc` pause, `R` restart level, `M` mute. Buttons mirror all of it.

## Design

- **Five procedurally generated labyrinths** of rising size and difficulty
  (15×11 → 31×19): Ember Gate, Teal Hollow, The Long Dark, Amber Deep,
  Heart of Night. Every run is a fresh maze.
- Generation is an iterative recursive backtracker with a small amount of
  "braiding" (extra loops knocked through) so clever shortcuts exist and
  the maze is never a single forced corridor. The exit is placed at the
  BFS-farthest cell from the start, so it is always worth finding.
- **Scoring** rewards speed, efficiency, and greed:
  `1000 + 250×embers + 10×seconds under par − 2×steps − 100×hints`
  (minimum 100 per level), accumulated across the expedition.
  Best full-run time is remembered locally.
- **Feel**: smooth ease-out gliding between cells with input queueing and
  held-key movement, lantern darkness with explored-area memory, a fading
  trail, particle bursts on embers and victory, pulsing exit portal, and
  synthesized step/bump/ember/win sounds (mutable, no audio files).
- **Art**: original deep-teal-and-amber palette, rounded glowing walls,
  checkerboard charted floor, glassy HUD chips — all CSS/canvas, no images.

## Tech notes

- Single file: markup, CSS, and vanilla JavaScript (~1,000 lines) in
  `index.html`. Canvas 2D rendering with device-pixel-ratio scaling;
  responsive layout with a touch D-pad on narrow screens.
- Maze logic (generation, BFS distances/paths, scoring inputs) is plain
  functions with no DOM dependency, so it can be unit-checked headlessly.
- No external CDN, fonts, images, audio files, or paid APIs. The only
  storage used is `localStorage` for the best time, guarded so `file://`
  restrictions can never break the game.

## Project structure

```
.
├── game/
│   └── index.html        # the whole game: HTML + CSS + JS, single file
├── screenshots/          # real rendered screenshots (see below)
│   ├── 1-exploring.jpg   # mid-run: charted map filling in, timer running
│   ├── 2-hint-path.jpg   # hint path to the marked ★ exit
│   ├── 3-level-cleared.jpg
│   └── 4-final-level.jpg # level 5, the largest labyrinth
├── main.ts               # Node 22.18+ entry: layout checks, copies game/ +
│                         # screenshots/ to the output dir, writes dossier.json
│                         # via vendor/makefun-game.ts when present
├── vendor/               # official make.fun game kit file goes here
├── README.md
└── LICENSE               # MIT
```

## Build / verify (Node 22.18+)

```bash
node main.ts        # checks layout + no-network + screenshot caps, copies to out/
```

Then open `game/index.html` in a browser. Zero npm dependencies.

## Screenshots

The four JPEGs in `screenshots/` are **real renders of the shipped game**
(headless Chromium, 1280×889), captured while actually playing with
keyboard input along the maze: exploring with the charted map half
filled, the hint path to the marked exit, the level-cleared sheet, and
the final level. Each is under 512 KiB.

## Submission checklist (what still needs doing at submit time)

- [x] `vendor/makefun-game.ts` — copy the **official make.fun game kit
      verbatim** into `vendor/` (not present locally; intentionally not
      fabricated), then re-run `node main.ts` to confirm `dossier.json`
      is written.
- [ ] Publish as a **public GitHub repository** (created after the
      competition opened) or a source bundle, with `main.ts` at the
      root, `game/` and `screenshots/` included, README badges filled
      in with the repository owner/name, and the GitHub About set
      (make.fun homepage + `makefun` topic).
- [ ] Attach the **agent conversation transcript bundle** and sign
      with the payout wallet, per platform rules.
