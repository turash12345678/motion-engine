# 08 — SaaS Narrative Engine

Decoded from high-signal SaaS product films (Linear, Cursor,
Basecamp, OpenAI). The shift: not screen-switching, but guiding the
eye through **problem → solution → transformation**. Every motion
rule below exists to explain utility in sub-second timeframes.

## 1. Structural Narrative Arc

The UI state itself is the story. Canonical arc:

1. **Pain state** — cluttered/stale UI: overflowing inbox, scattered
   tasks, slow chart. Shown first, briefly, at full noise.
2. **Trigger** — one control is touched (click, prompt typed, toggle).
   The smallest possible cause.
3. **Feedback** — immediate acknowledgment (<150ms): highlight,
   spinner morph, streaming text. Proves the system heard you.
4. **Data change** — rows resolve, chart redraws, badge clears.
   This is the resolution made visible.
5. **Transformed state** — same layout, calm. Hold it. The viewer
   compares before/after in the same coordinates.

Linear's Diffs film: one PR runs comment → guided review → approve,
logo withheld until 47s, product from frame 1. Cursor 2.0: chapter
cards ("Run a task across multiple models.") each followed by the
exact feature shown. Rule: **claim, then proof, in the same shot
language.** Never show a feature the card didn't promise.

## 2. Spatial Continuity

Views link by coordinates, not cuts alone:

- **Tilted plane + drift:** UI floats on a 3D plane, slow ease-in-out
  camera drift, shallow depth of field — only the focal row sharp.
  Motion stays inside the shot; shots join with hard cuts.
- **Punch-in, not zoom:** hard cut to a tighter crop of the same
  screen (macro on one button). Reads crisp, keeps pace, the element
  stays at a tracked coordinate so the eye never re-searches.
- **Shared-element trace:** the clicked row/card expands into the
  detail view from its own rect (FLIP). State B grows out of state
  A's geometry.
- **Same-layout before/after:** transformation shown in identical
  coordinates; only data/focus changes. The layout is the anchor.

Anti-pattern: crossfades/wipes between unrelated screens. They say
"slideshow", not "software".

## 3. Micro-interaction Hierarchy

Eye sequencing is strict, one focal element at a time:

**trigger → feedback → data change**, each ~120–400ms apart.

- Cursor/keystroke lands on trigger; everything else dims.
- Feedback is local (highlight ring, pressed state, caret blink).
- Data change ripples outward from the trigger point: nearest rows
  first, stagger 30–60ms, exponential ease-out.
- Hierarchy via stagger: parent locks in, children follow
  (Linear sub-teams). Stagger direction = reading direction.

## 4. Data-to-Motion Translation

| Primitive | Motion rule |
|---|---|
| Chart | clip-path left→right reveal or SVG path draw; bars grow from baseline, winner bar last + darkest (Cursor chart: grey field, black hero) |
| Table/list rows | slide+fade stagger, never dissolve in place; resolved rows collapse height, survivors FLIP up |
| Search bar | expands from icon, caret first, results stagger under it; query text types, matches highlight |
| Dropdown | scaleY from trigger edge (origin at trigger), items stagger 20ms |
| Badge/count | pop (backOut) on increment, count-up numbers, clear = shrink to dot then gone |
| Streaming text | word-by-word grey→black (Cursor cards); caret is the metronome |
| Status change | colour morph + icon swap in place; position never moves |

## 5. Signal vs Noise

- **Focus dim:** background UI drops to 35–55% opacity + slight blur
  during active focus. The single strongest clarity rule.
- **Hard cuts = speed.** Crossfade = slow software. Linear/Cursor
  cut; drift only inside shots.
- **One accent colour** carries meaning (hero bar, active row);
  everything else greyscale until resolved.
- **Type is utilitarian.** One-sentence chapter cards, no kinetic
  decoration. Typography states the claim; UI proves it.
- **Logo last.** Product first frame; brand is the reward, not the
  intro (Linear: 47s; Cursor bookends only for version launches).
- **Sound:** flat bed under guided steps, lift (+5dB) on commitment
  moments (submit/approve) — maps to `sub_hit` seam cues.

## Engine mapping

`src/saas-primitives.js`: `NarrativeArc` (beat sequencer),
`Camera` (drift + punch-in to tracked rect), `focusDim`,
`stagger`, `chartReveal`, `countUp`, `typewriter`, `flipTo`.
Demo scene: `scenes/saas-narrative/` — inbox pain → trigger →
feedback → rows resolve + chart → calm transformed state.
