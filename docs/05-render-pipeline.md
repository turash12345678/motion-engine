# 05 — Render Pipeline

How every scene video was produced, and how chained renders work.

## Per scene

1. **Decode first.** Intro visuals (~60s) + transcript mechanism
   summary + on-screen config values. Mechanism before visuals —
   building from frames alone produced a wrong spiral staircase v1;
   transcript-exact rebuild fixed it. Wait for mechanism when it could
   differ from the visual guess.
2. **Rebuild same-to-same** mechanism/config/layout/colours in
   `scenes/<slug>/index.html`, Helvetica title only, fast ~6s pace.
   Demo images only where original files are unavailable.
3. **Proof stills** vs reference; fix obvious misses before full render.
4. **Deterministic render:** headless Chrome, fixed-step
   `window.__step(frame)` at 1/60, frames as JPG sequence.
   GSAP timelines must be paused/manual in render mode; manual
   per-frame math is safest (ticker stepping proved unreliable).
5. **Encode:** ffmpeg 60fps → 1280×720 lanczos, libx264 crf 17,
   yuv420p, faststart. Verify with ffprobe (size/rate/duration).
6. **Deliver:** one video file, brief mechanism notes, no preview sheet.

## Gotchas learned

- Avoid bare `const N` with GSAP/Lenis globals (collision killed a render).
- WebGL/blur-heavy frames render slow headless — expected, proof first.
- Interrupted render ≠ done: check frame count + MP4 + queue mark.
- Variable fonts: full TTF locally; Google Fonts subsets are static
  and `@import` may not load headless.
- Inline SVG glyphs may not paint headless; text glyphs do.

## Chained renders (combiner)

Manifest → timeline (scene starts minus transition overlaps) →
render each scene's `render(t)` into the shared timeline with
transition masks → one MP4 + merged `cues.json`/`cues.csv`.
See `03-scene-combiner.md`.
