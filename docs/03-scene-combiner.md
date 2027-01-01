# Scene Combiner Spec

Chain 2–4 library scenes into one render with shared assets and one
continuous timeline. One JSON manifest = one video.

## Manifest format

```json
{
  "name": "blinds-prism-letter",
  "style": "house-v1",
  "fps": 60,
  "size": [1280, 720],
  "assets": {
    "hero": "images/hero.jpg",
    "title": "Ordinary is the only thing we won't make."
  },
  "scenes": [
    { "id": "blinds",  "duration": 2.4, "assets": ["hero"],
      "transitionOut": { "type": "wipe", "duration": 0.5 } },
    { "id": "prism",   "duration": 2.4, "assets": ["hero"],
      "transitionOut": { "type": "clipSnap", "duration": 0.4 } },
    { "id": "letter",  "duration": 2.8, "assets": ["title"] }
  ],
  "audio": { "exportCues": ["json", "csv"], "masterGainDb": -6 }
}
```

## Rules

- **Scene ids** match replica folders (`blinds` → `~/workspace/blinds-replica/`).
  Each scene exposes the kernel contract: `meta` + `create(stage, assets, style)`
  returning pure `render(t)` and a `CueTrack`.
- **Shared assets** are declared once at top level; scenes reference by key.
  Same image flowing blinds → prism keeps visual continuity.
- **One timeline:** scene start = sum of previous durations minus
  transition overlaps. Transitions render both scenes (outgoing tail +
  incoming head) with the named mask: `wipe` (clip polygon), `clipSnap`
  (hard cut on a beat), `dissolve` (opacity), `push` (translate).
- **House style is inherited**, per-scene overrides allowed only for
  `duration` and asset mapping — never lerp/ease constants. That is what
  makes chained scenes feel like one system.
- **Cues merge automatically:** each scene's CueTrack is offset by its
  timeline start; transition boundaries emit `wipe`/`clipSnap` cues.
  Export `cues.json` + `cues.csv` beside the MP4 for SFX mapping.
- **Render:** deterministic fixed-step at manifest fps, one MP4
  (1280×720 H.264 faststart) + cue sheet. No preview sheet.

## Cue types

| type | fires when | typical SFX |
|---|---|---|
| velocityPeak | max speed of a move | whoosh crest |
| thresholdFold | timed fold triggers | paper crease |
| clipSnap | mask/clip completes | click / shutter |
| reveal | segment start | soft riser |
| wipe | transition boundary | sweep |
| pop | backOut overshoot peak | pop / tick |
| exit | fling past camera | doppler out |
| settle | ease-out landing | soft thud / none |

Intensity 0–1 scales SFX gain; map `gainDb = masterGainDb + 20*log10(intensity)`.

## Example

`examples/blinds-prism-letter.json` + generated `examples/cues.json` /
`cues.csv` (run `node combiner.mjs examples/blinds-prism-letter.json`).
