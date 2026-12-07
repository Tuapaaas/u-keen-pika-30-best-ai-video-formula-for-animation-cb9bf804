import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes the formula text to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
const ENTRY = `FORMULA: [CHARACTER]+[ACTION]+[STYLE]+[SOUND]+[MOTION], 9:16 Pixar 3D, 24fps.
WORKFLOW: 1 Sheet Milo. 2 Ref frame, seed 4177. 3 Generate scenes, same seed+ref. 4 Voice+SFX+score. 5 Cut 6s/scene, check drift, re-render bad frames.
TOOLS: Midjourney (ref), Runway Gen-4 (video), ElevenLabs (voice), CapCut (edit).
CHARACTER LOCK: sheet: orange tabby, big green eyes, blue knitted scarf, small, round ears; seed 4177; ref image in every prompt.
SOUND LOCK: Milo voice 'Warm Kitten', one voice only; rain -18dB, piano 72bpm, sparkle chime; same mix each scene.
QUALITY LOCK: 1080x1920, Pixar 3D, soft warm light, motion 5/10, slow push-in, 24fps.
S1: [sheet,4177,rain] Milo walks in gentle rain, lantern unlit.
S2: [sheet,4177,chime] lantern glows warm gold, rain turns to sparkles.
S3: [sheet,4177,piano] Milo shares light with friends under one umbrella.
CARRY: last frame of each scene seeds the next; re-check sheet, seed, ref before every render.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
