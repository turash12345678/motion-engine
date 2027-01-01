# Circular Gallery — decode + replica

- Scene id: `circular-gallery`
- Source folder: `scenes/circular-gallery/`
- Rendered demo (local, not in repo): circular-gallery-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Circular Gallery — decode + replica

Source: https://youtu.be/48Qfm2A5gxo (transcript supplied by Turash, 2027-01-01)
Status: discovery test; Turash chose next reference through same pipeline (2027-01-01). Not saved into Depth Plus.

## How he actually built it
- Markup: one `.slider` section + one centre title `<p>`. No `<img>` tags — Three.js canvas draws everything.
- Title: absolute centre, z-index above canvas, `pointer-events:none` (otherwise it steals the cursor mid-ring), JetBrains Mono, small, uppercase, nowrap.
- Renderer: antialias, pixelRatio capped at 2, clear colour = page bg. Orthographic camera (no perspective, 1 unit = 1 screen px, centre = 0,0).
- 20 cards, one shared `PlaneGeometry(1,1,32,32)` — the 32x32 grid is what lets the vertex shader bend a card; 4 corners could not curve.
- Shared uniforms object (mouse, strength, bulge radius/amount, colour shift): update once, all cards move together. Per-card only texture + cover value.
- Cover crop in fragment shader = CSS `object-fit:cover` math, so mixed aspect images fill square cards without stretching. Texture colour space sRGB.
- Sizes in config are fractions of the shorter screen side, so the ring scales with any window. Resize recomputes camera edges + bulge radius.

## Where the smoothness actually comes from (the part that matters)
1. **Nothing jumps to its target.** Mouse uniform, hover strength, and every card's scale are lerped toward their targets each frame by one `ease` value (replica: 0.075). Exponential catch-up = fast start, soft settle, no linear jerk. This single rule is ~80% of the feel.
2. **Cursor target vs eased mouse are separate.** The bulge glides *behind* the cursor instead of being glued to it.
3. **Smoothstep closeness.** Card scale blends rest->hover by `1 - smoothstep(dist/hoverRadius)`, so neighbours swell/shrink gradually, never pop.
4. **Strength is distance-to-ring, eased.** Full on the ring, fading toward centre/edges; bulge + scaling rise and settle together because both multiply by the same eased strength.
5. **Dome falloff `(1 - d^2)^2`** in the vertex shader: strongest under cursor, zero at rim, no hard edge. Vertices pushed outward along direction-from-mouse, so edges bend into curves.
6. **RGB split only where bump > 0**: red sampled outward, blue inward, green centre, scaled by bump — faint rainbow on the bulge, clean image elsewhere.
7. **Depth = closeness**, so the swelling card always draws over neighbours; card rotation follows ring tangent.
8. **Constant slow rotation** added every frame; title only touched when it actually changes.

## Replica in this folder
- `index.html` — same architecture, interactive with a real cursor. Config block at top controls count/ring/card/hover/bulge/ease.
- `?render=1` — deterministic mode: scripted cursor path, fixed 1/60 steps via `window.__step(frame)`. This is how the demo video was rendered frame-by-frame (660 frames, then ffmpeg 60fps H.264), so the video smoothness is the code's smoothness, not an edit trick.
- `render.mjs` — headless Chrome frame capture. `images/` — 20 demo photos (picsum, mixed aspect to prove cover crop).

## Applying this to Turash's videos
Same pipeline for any code-built reference: decode the mechanism from transcript/code -> rebuild it as a runnable scene -> drive it with a scripted "cursor"/camera/timeline -> render fixed-step frames at 60fps -> encode. Motion quality then comes from the easing system, identical every render, instead of hand-keyframing in an editor.


## Config constants found in source

- `cover` = `{ value: new THREE.Vector2(1, 1) }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
