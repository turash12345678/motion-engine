/* Letter scene — kernel-migrated. Hinge math from decode: panels
   hinged on crease lines, folded rotationX ∓π -> 0, threshold-fired
   timed folds (house fold beat, power2InOut). Title from manifest. */
import { HOUSE_STYLE, seg, clamp01, CueTrack } from '../../src/motion-primitives.js';

export const meta = { id: 'letter', title: 'Letter unfold', assets: ['title'] };

export function create(stage, assets, style = HOUSE_STYLE) {
  stage.innerHTML = `
    <div class="letter-wrap">
      <div class="letter">
        <div class="panel top"><div class="face front"></div><div class="face back"></div></div>
        <div class="panel mid"><div class="face front mid-face">
          <h1>${assets.title || ''}</h1></div></div>
        <div class="panel bot"><div class="face front"></div><div class="face back"></div></div>
      </div>
    </div>
    <style>
      .letter-wrap{position:absolute;inset:0;background:radial-gradient(
        ellipse at 50% 42%, #2a2a30 0%, #101014 70%);
        font-family:${style.font};perspective:1500px}
      .letter{position:absolute;left:50%;top:50%;width:520px;height:660px;
        transform:translate(-50%,-50%);transform-style:preserve-3d}
      .panel{position:absolute;left:0;width:100%;height:33.333%;
        transform-style:preserve-3d}
      .panel.top{top:0;transform-origin:50% 100%}
      .panel.mid{top:33.333%}
      .panel.bot{top:66.666%;transform-origin:50% 0%}
      .face{position:absolute;inset:0;background:#f4ecd9;
        backface-visibility:hidden}
      .face.back{transform:rotateX(180deg);background:#e9dfc8}
      .mid-face{display:flex;align-items:center;justify-content:center}
      .mid-face h1{margin:0;color:#222;font-size:52px;font-weight:700;
        text-align:center;padding:0 32px}
    </style>`;
  const top = stage.querySelector('.panel.top');
  const bot = stage.querySelector('.panel.bot');
  const cues = new CueTrack('letter');
  return {
    cues,
    render(t, duration) {
      const beats = style.beats;
      const fold1 = seg(t, beats.holdIn + 0.2, beats.fold, 'power2InOut');
      const fold2 = seg(t, beats.holdIn + 0.2 + beats.fold + 0.3,
                        beats.fold, 'power2InOut');
      top.style.transform =
        `rotateX(${-180 * (1 - fold1)}deg) translateZ(${2 * (1 - fold1)}px)`;
      bot.style.transform =
        `rotateX(${180 * (1 - fold2)}deg) translateZ(${1 * (1 - fold2)}px)`;
    },
  };
}
