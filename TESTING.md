# Testing — Lumen Labyrinth

## Packaging pass (2026-12-13, pre-submission)

- Repository-ready structure assembled: `game/index.html` (byte-identical
  copy of the original root `index.html`, sha256
  `23c0f1a6e103dea7a2be41fcfb794bef4276ccb6e8c58924573330c60ab7fc7a`),
  `main.ts`, `LICENSE` (MIT + SPDX line), `screenshots/`, `.gitignore`
  (`out/`). `vendor/` is ready for the official kit file.
- Screenshots are real renders from headless Chromium (1280×889 JPEG,
  each under 512 KiB), captured while playing with real keyboard input
  along the game's own BFS path:
  - `1-exploring.jpg` — level 1 mid-run, 19 steps, map 57% explored,
    timer running, ★ exit on the charted map (93 KiB)
  - `2-hint-path.jpg` — hint path dotted to the marked exit portal (98 KiB)
  - `3-level-cleared.jpg` — level 1 cleared sheet, 43 steps (86 KiB)
  - `4-final-level.jpg` — level 5 (31×19) mid-run with hint path (88 KiB)
  Levels 2–4 were also played through to reach level 5, so the full
  five-level loop is exercised end to end.
- `node main.ts` (Node v24.22.1): all checks pass, exit 0 — layout,
  4 screenshots within cap, no external network references, no
  fetch/XHR/WebSocket, maze/exit/map/timer markers present, `game/` +
  `screenshots/` copied to `out/` (removed after the check; `out/` is
  gitignored).
- Still missing: `vendor/makefun-game.ts` (official make.fun game kit,
  copied verbatim). After adding it, re-run `node main.ts` to confirm
  `dossier.json` is written by its `buildDossier`.

## Earlier checks (2026-12-12, build session)

- JS syntax check passed; maze generation verified over 5 levels × 200
  random mazes (all cells reachable, walls symmetric, exit path valid);
  zero external references.
