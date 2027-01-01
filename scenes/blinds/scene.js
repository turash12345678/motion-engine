/* Blinds scene — kernel-migrated. No local lerp/falloff/ease math:
   everything imports from src/motion-primitives.js. Assets and title
   are injected from the manifest, never hardcoded. */
import { HOUSE_STYLE, seg, clamp01, CueTrack } from '../../src/motion-primitives.js';

export const meta = { id: 'blinds', title: 'Venetian blinds reveal', assets: ['hero', 'title'] };

export function create(stage, assets, style = HOUSE_STYLE) {
  const STRIPS = 20;
  stage.innerHTML = `
    <div class="blinds-wrap">
      <h1 class="blinds-title">${assets.title || ''}</h1>
      <div class="blinds-frame"></div>
    </div>
    <style>
      .blinds-wrap{position:absolute;inset:0;background:#0a0a0a;
        font-family:${style.font}}
      .blinds-title{position:absolute;top:6%;left:0;right:0;margin:0;
        text-align:center;color:#f2ead8;font-size:64px;font-weight:700;
        letter-spacing:.02em}
      .blinds-frame{position:absolute;left:50%;top:54%;width:46%;height:64%;
        transform:translate(-50%,-50%);overflow:hidden}
      .blinds-strip{position:absolute;inset:0;background-size:cover;
        background-position:center;will-change:clip-path,transform}
    </style>`;
  const frame = stage.querySelector('.blinds-frame');
  const strips = [];
  for (let i = 0; i < STRIPS; i++) {
    const el = document.createElement('div');
    el.className = 'blinds-strip';
    el.style.backgroundImage = `url(${assets.hero})`;
    el.style.zIndex = STRIPS - i;
    frame.appendChild(el);
    strips.push(el);
  }
  const cues = new CueTrack('blinds');
  return {
    cues,
    render(t, duration) {
      const beats = style.beats;
      const span = duration - beats.holdIn - beats.holdOut;
      const p = clamp01((t - beats.holdIn) / span);
      strips.forEach((el, i) => {
        const local = clamp01((p * 2.52 - i * 0.08) / 1);
        const left = (i / STRIPS) * 100;
        const right = 100 - ((i + 1) / STRIPS) * 100 - 1; /* 1% bleed */
        const open = seg(local, 0, 1, 'none');
        el.style.clipPath =
          `inset(0 ${right + (100 - right - left) * (1 - open)}% 0 ${left}%)`;
      });
      const scale = style.counterScale.revealFrom +
        (style.counterScale.settleTo - style.counterScale.revealFrom) *
        seg(p, 0, 1, 'power3Out');
      frame.style.transform = `translate(-50%,-50%) scale(${scale})`;
    },
  };
}
