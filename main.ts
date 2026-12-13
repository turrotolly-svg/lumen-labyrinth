// Lumen Labyrinth — build / self-check entry point (Node 22.18+).
//
// Run:  node main.ts            (writes ./out)
//       MAKEFUN_OUTPUT_DIR=/output node main.ts   (grader sandbox)
//
// Zero dependencies, no network. It verifies the deliverable layout
// (game/index.html, screenshots/, README, LICENSE), scans the game for
// external network references (must be none), copies game/ and
// screenshots/ into the output directory, and — when the official kit
// file vendor/makefun-game.ts is present — writes dossier.json with its
// buildDossier, exactly as the scorer rebuilds it. The vendor file must
// be copied verbatim from the official make.fun game kit at submission
// time; it is intentionally not fabricated here.

import {
  chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync,
  readdirSync, statSync, writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");
const failures: string[] = [];

function check(label: string, ok: boolean, detail = ""): void {
  console.log(`${ok ? "  ✓" : "  ✗"} ${label}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures.push(label);
}

console.log("★ Lumen Labyrinth — dossier\n");

// 1. Layout
const gameDir = join(root, "game");
const indexPath = join(gameDir, "index.html");
check("game/index.html exists", existsSync(indexPath));
check("README.md exists", existsSync(join(root, "README.md")));
check("LICENSE exists", existsSync(join(root, "LICENSE")));
const shotsDir = join(root, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f: string) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
check("screenshots/ has 3-4 images", shots.length >= 3 && shots.length <= 4,
  shots.join(", ") || "none");
for (const name of shots) {
  const bytes = statSync(join(shotsDir, name)).size;
  check(`screenshots/${name} within 512 KiB`, bytes <= 512 * 1024,
    `${Math.round(bytes / 1024)} KiB`);
}
const vendorPath = join(root, "vendor", "makefun-game.ts");
const hasVendor = existsSync(vendorPath);
console.log(hasVendor
  ? "  ✓ vendor/makefun-game.ts present"
  : "  · vendor/makefun-game.ts not present yet (copy the official kit file verbatim at submission time)");

// 2. Source scan: fully offline, no external references
const html: string = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : "";
const external = html.match(/(?:src|href)\s*=\s*["']https?:\/\/[^"']+/gi) || [];
check("no external network references", external.length === 0, external.join("; "));
check("no fetch/XHR/WebSocket calls", !/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(html));
check("maze, marked exit, filling map, timer in source",
  /charted map/i.test(html) && /exit is marked/i.test(html) &&
  /hudTime/.test(html) && /explored/i.test(html));
console.log(`\n  Game: ${(statSync(indexPath).size / 1024).toFixed(1)} KiB single-file, ` +
  `${shots.length} screenshots`);

// 3. Bundle into the output directory (grader: /output, must end 0644/0755)
function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  chmodSync(to, 0o755);
  for (const name of readdirSync(from).sort()) {
    if (name.startsWith(".")) continue;
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) copyTree(src, dst);
    else {
      copyFileSync(src, dst);
      chmodSync(dst, 0o644);
    }
  }
}
mkdirSync(out, { recursive: true });
copyTree(gameDir, join(out, "game"));
copyTree(shotsDir, join(out, "screenshots"));
check("copied game/ and screenshots/ to output",
  existsSync(join(out, "game", "index.html")) &&
  existsSync(join(out, "screenshots", shots[0] ?? "")), out);

// 4. Dossier via the official kit library, when present
if (hasVendor) {
  const kit = await import("./vendor/makefun-game.ts");
  if (typeof kit.buildDossier === "function") {
    writeFileSync(join(out, "dossier.json"),
      kit.buildDossier(out, { text_max_bytes: 65_536 }));
    chmodSync(join(out, "dossier.json"), 0o644);
    check("dossier.json written by vendor buildDossier", true);
  } else {
    check("vendor buildDossier export", false, "not found — check kit API");
  }
}

console.log(failures.length
  ? `\n✗ ${failures.length} check(s) failed: ${failures.join(", ")}`
  : "\n✓ All checks passed. Open game/index.html in a desktop browser — fully offline.");
process.exit(failures.length ? 1 : 0);
