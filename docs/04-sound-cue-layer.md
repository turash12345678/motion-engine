# 04 — Sound Cue Layer

Procedural and sample-driven audio engine mapped directly to motion
math. Every cue is emitted by the scene's progress/velocity state,
never eyeballed on a timeline. Implemented in `src/audio-synth.mjs`
(zero dependencies, pure PCM WAV).

## 1. Cue Taxonomy (8 Primitives)

| Cue Type | Motion Trigger | Sonic Character | Duration |
|---|---|---|---|
| `whoosh` | Velocity peaks, strip momentum, camera sweeps | Airy bandpass-swept noise + low-mid body | 220–450 ms |
| `snap` | Clip-path reveals, menu slits, mask opens | Tight high-mid transient + micro air tail | 45–90 ms |
| `fold` | Threshold hinges (letter), card flips | Paper rustle + hollow mid thump | 110–180 ms |
| `tick` | Staggered cascades (blinds), counters | Mechanical/glass micro-click | 12–30 ms |
| `lens` | WebGL shaders (prism, bubble, RGB split) | Harmonic shimmer / glass swell | 250–500 ms |
| `sub_hit` | Scene seams, title landings | Clean pitch-drop sub bass | 180–320 ms |
| `settle` | Lerp deceleration tails | Soft low-passed exhale | 90–160 ms |
| `bed` | Full render | Filtered room tone, no digital silence | Full clip |

## 2. Timing Offsets (60fps = 16.67 ms/frame)

| Cue | Offset from trigger `t` | Why |
|---|---|---|
| whoosh | start `t - 0.55*dur` | peak lands on fastest frame |
| lens | start `t - 0.40*dur` | swells into distortion |
| sub_hit | `0 ms` | exact frame lock = weight |
| snap | `+8..16 ms` | late transient feels sharper |
| fold | `+10 ms` | hinge inertia |
| tick | `+8 ms` | not nervous/ahead of pixels |
| settle | `-35 ms` | cushions lerp decay |

## 3. Intensity → Gain & Pitch

Perceptual curve, never linear:
`gainDb = minDb + (maxDb-minDb) * clamp(intensity,0,1)^0.7`

| Cue | minDb | maxDb | Pitch rule |
|---|---|---|---|
| sub_hit | -14 | -6 | fixed root |
| whoosh | -22 | -11 | cutoff 400→2400 Hz w/ velocity |
| fold | -20 | -12 | ±4% random |
| snap | -18 | -10 | ±3% |
| lens | -24 | -14 | +0..3 semitones w/ distortion |
| tick | -26 | -16 | ±5% / cascade climb |
| settle | -28 | -19 | ±3% |
| bed | -42 | -38 | constant -40 dBFS |

Random pitch uses a seeded RNG so renders are deterministic.

## 4. Synthesis Recipes

Pink/brown noise + moving filters, pitch-enveloped sines. No raw
beeps, no unfiltered white noise. Per-cue recipes (source, filter,
envelope, polish) are implemented 1:1 in `src/audio-synth.mjs`:
whoosh bandpass sweep 250→(900+1800·intensity)→300 Hz Q1.8, bell
envelope, pan sweep; snap HPF noise + 900→180 Hz sine; fold BPF
850 Hz rustle + 190→75 Hz thump; tick impulse into BPF 2800 Hz Q12;
lens detuned 523.25/526 Hz + octave + BPF noise; sub_hit 105→42 Hz
sine + click, tanh soft-clip; settle brown noise LPF 650→180 Hz;
bed pink noise HPF 80 / LPF 1200 at -40 dBFS with edge fades.

## 5. Cascade & Density Guardrails

- Debounce: merge/drop identical types within 28 ms.
- Cascade pitch climb: 3+ tick/snap within 400 ms → +2%/hit, cap +24%.
- Polyphony ducking: N overlapping → -1.5·(N-1) dB each, cap -6 dB.
- Seam priority: outgoing tails duck -4 dB/80 ms at transitions.
- Pan stays within ±0.4 (sub_hit strictly 0).

## 6. Cue Event Schema

```json
{ "t": 1.42, "type": "fold", "intensity": 0.78, "dur": 0.14,
  "pan": -0.2, "scene": "letter", "tag": "hinge-1" }
```

`t`, `type`, `intensity` required; engine applies offsets automatically.

## 7. Mastering Pass (FFmpeg)

```bash
ffmpeg -y -i audio_raw.wav \
  -af "highpass=f=32,lowpass=f=16000,alimiter=limit=0.89:attack=3:release=40,loudnorm=I=-14:TP=-1.0:LRA=7" \
  -ar 48000 -ac 2 audio_master.wav
```

-14 LUFS / -1.0 dBTP, 48 kHz stereo. Start pure synthesis; `fold`
is the first candidate for a real foley sample later — recipe swap
needs no scene-code change.
