# 04 — Sound Cue Layer

The source tutorials are silent. This layer adds `audioCues[]` hooks
bound to the same math that drives the visuals, so SFX maps to
timestamps + intensity instead of eyeballing waveforms in the edit.

## Cue types

| type | fires when | typical SFX |
|---|---|---|
| velocityPeak | max speed of a move | whoosh crest on the cut frame |
| thresholdFold | timed fold triggers | paper crease / mechanical fold |
| clipSnap | mask/clip completes | click, shutter, snap |
| reveal | segment start | soft riser |
| wipe | transition boundary | sweep |
| pop | backOut overshoot peak | pop / tick |
| exit | fling past camera | doppler out |
| settle | ease-out landing | soft thud, or silence |

## Cue shape

```json
{ "t": 1.05, "type": "velocityPeak", "label": "blinds-open:peak",
  "intensity": 1.0, "scene": "blinds" }
```

Intensity 0–1 → gain: `gainDb = masterGainDb + 20*log10(intensity)`.
Default master −6 dB. A settle at 0.5 sits ~6 dB under a peak at 1.0,
which matches how the motion itself accents.

## How cues are generated

1. **Recipes** — each scene declares segment/threshold/clip cues from
   house beats (see `src/combiner.mjs` RECIPES). Same beats as visuals,
   so cues cannot drift from motion.
2. **Detection** — `detectVelocityPeaks(samples)` finds local maxima in
   a sampled position/progress series for cursor/scroll scenes where
   peaks are emergent, not scheduled.
3. **Merge** — combiner offsets each scene's CueTrack by its timeline
   start and adds transition cues at boundaries.

Export: `cues.json` (full sheet with timeline) + `cues.csv`
(time, type, label, intensity, scene) for DAW/edit import.

## Design rules (from Depth Plus standard)

- Sound is designed, not placed: crest lands on the cut/peak frame.
- One focal cue at a time; settles are quiet or silent.
- Transitions without matching SFX feel dead — every wipe/clipSnap
  boundary gets a cue by construction.
- Specific licensed tracks/effects are referenced by exact link for
  download; preview beds are test-only, never postable.
