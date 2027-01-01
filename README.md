# Motion Engine

A unified coded-animation library: 28 motion scenes decoded from
Codegrid tutorials, rebuilt same-to-same, then consolidated into one
engine with a shared kernel, a locked house style, a scene combiner,
and a sound cue layer.

Built for fast, reusable motion graphics in video edits: swap
text/images, chain 2–4 scenes, render one video with an SFX cue sheet.

## Layout

- `src/motion-primitives.js` — Core Kernel (progress driver, lerp
  smoother, falloff curves, velocity→deformation, ease kit, CueTrack)
- `src/house-style.json` — locked constants (single source of truth)
- `src/combiner.mjs` — manifest → timeline + merged cue sheet
- `docs/` — deep documentation, start at `docs/01-core-kernel.md`
- `docs/scenes/` — per-scene mechanism decode + config
- `scenes/<slug>/` — runnable scene source (`index.html`, `DECODE.md`)
- `examples/` — worked combiner manifest + generated cue sheet

## Docs map

1. [Core Kernel](docs/01-core-kernel.md) — the shared math
2. [House Style](docs/02-house-style.md) — locked constants + rationale
3. [Scene Combiner](docs/03-scene-combiner.md) — JSON manifest spec
4. [Sound Cue Layer](docs/04-sound-cue-layer.md) — audioCues[] hooks
5. [Render Pipeline](docs/05-render-pipeline.md) — decode→render process
6. [Scene Index](docs/06-scene-index.md) — all scenes

## Quick start

```bash
node src/combiner.mjs examples/blinds-prism-letter.json
# blinds-prism-letter: 3 scenes, 6.7s total, 15 cues
```

Open any `scenes/<slug>/index.html` in a browser for the interactive
scene; append `?render` for deterministic fixed-step mode.

## Rules

- Helvetica title only in video; no small/subtitle text.
- Fast motion-video pace (~6s scenes); never slow-motion.
- House constants are never overridden per scene.
- One scalar drives each scene; rest state is always clean.
- Deterministic renders; one MP4 + cue sheet per delivery.

Demo images and rendered videos are local placeholders/outputs and are
not stored in this repo.
