/* combiner.mjs — manifest -> continuous timeline + merged cue sheet.
   Usage: node combiner.mjs examples/blinds-prism-letter.json
   Rendering chained scenes uses each scene's render(t) contract;
   this tool resolves the timeline and exports audio cues. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { HOUSE_STYLE, CueTrack } from './motion-primitives.js';

const manifestPath = process.argv[2];
if (!manifestPath) { console.error('usage: node combiner.mjs <manifest.json>'); process.exit(1); }
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const beats = HOUSE_STYLE.beats;

/* Per-scene cue recipes, timed from the same beats the visuals use */
/* Cue taxonomy: docs/04-sound-cue-layer.md (8 primitives) */
const RECIPES = {
  blinds: (cues, d) => {
    const span = d - beats.holdIn - beats.holdOut;
    for (let i = 0; i < 5; i++)
      cues.add(beats.holdIn + span * (i / 5), 'tick', `blinds-strip-${i}`, 0.5 + i * 0.1);
    cues.add(beats.holdIn + span / 2, 'whoosh', 'blinds-open:peak', 1);
    cues.add(d - beats.holdOut, 'snap', 'blinds-complete', 0.8);
    cues.add(d - beats.holdOut + 0.1, 'settle', 'blinds-settle', 0.5);
  },
  prism: (cues, d) => {
    const mid = beats.holdIn + (d - beats.holdIn) / 2;
    cues.add(beats.holdIn + 0.3, 'lens', 'prism-enter', 0.8);
    cues.add(mid, 'whoosh', 'prism-sweep:peak', 0.9);
    cues.add(d - beats.holdOut - 0.2, 'lens', 'prism-exit', 0.7);
    cues.add(d - beats.holdOut + 0.1, 'settle', 'prism-settle', 0.5);
  },
  letter: (cues, d) => {
    cues.add(beats.holdIn + 0.2, 'fold', 'top-flap-fold', 1);
    cues.add(beats.holdIn + 0.2 + beats.fold + 0.3, 'fold', 'bottom-flap-fold', 0.9);
    cues.add(d - beats.holdOut, 'settle', 'letter-flat', 0.6);
  },
  default: (cues, d, id) =>
    cues.add(beats.holdIn + (d - beats.holdIn - beats.holdOut) / 2,
             'whoosh', `${id}:peak`, 1),
};

let cursor = 0;
const timeline = [];
const merged = new CueTrack(manifest.name);
for (const scene of manifest.scenes) {
  const start = cursor;
  const cues = new CueTrack(scene.id);
  (RECIPES[scene.id] || RECIPES.default)(cues, scene.duration, scene.id);
  for (const cue of cues.sorted()) {
    merged.cues.push({ ...cue, t: +(start + cue.t).toFixed(3) });
  }
  timeline.push({ id: scene.id, start: +start.toFixed(3),
                  end: +(start + scene.duration).toFixed(3),
                  assets: scene.assets || [] });
  const trans = scene.transitionOut;
  if (trans) {
    merged.add(start + scene.duration - trans.duration / 2,
               'sub_hit', `seam:${scene.id}-out`, 1);
    merged.add(start + scene.duration - trans.duration / 2,
               'whoosh', `transition:${scene.id}-out`, 0.9);
    cursor = start + scene.duration - trans.duration;
  } else {
    cursor = start + scene.duration;
  }
}

const outDir = dirname(manifestPath);
const cueSheet = {
  name: manifest.name, style: manifest.style,
  totalDuration: +cursor.toFixed(3), fps: manifest.fps,
  masterGainDb: manifest.audio?.masterGainDb ?? -6,
  timeline, cues: merged.sorted(),
};
writeFileSync(join(outDir, 'cues.json'), JSON.stringify(cueSheet, null, 2));
writeFileSync(join(outDir, 'cues.csv'), merged.toCSV());
console.log(`${manifest.name}: ${timeline.length} scenes, ` +
  `${cueSheet.totalDuration}s total, ${cueSheet.cues.length} cues`);
for (const s of timeline) console.log(`  ${s.id}: ${s.start}s -> ${s.end}s`);
for (const c of cueSheet.cues) {
  console.log(`  cue ${c.t.toFixed(2)}s ${c.type} ${c.label} i=${c.intensity}`);
}
