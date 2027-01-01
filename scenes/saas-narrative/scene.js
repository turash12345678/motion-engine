/* SaaS narrative demo — pain -> trigger -> feedback -> data ->
   transformed, same layout throughout (docs/08). Title from manifest. */
import { HOUSE_STYLE, seg, clamp01, CueTrack } from '../../src/motion-primitives.js';
import { NarrativeArc, Camera, focusDim, stagger, countUp }
  from '../../src/saas-primitives.js';

export const meta = { id: 'saas-narrative', title: 'SaaS narrative arc', assets: ['title'] };

const ROWS = ['Reviews', 'Billing', 'Deploys', 'Support', 'Analytics', 'Settings'];
export function create(stage, assets, style = HOUSE_STYLE) {
  stage.innerHTML = `
  <div class="saas"><div class="cam"><div class="ui">
    <aside class="side"><div class="logo">◆</div>
      ${ROWS.map((r,i)=>`<div class="nav" data-i="${i}">${r}
        ${i===0?'<span class="badge">12</span>':''}</div>`).join('')}
    </aside>
    <main class="main">
      <h1>${assets.title || ''}</h1>
      <div class="rows">${ROWS.map((r,i)=>`
        <div class="row" data-i="${i}"><span class="dot"></span>${r}
        <span class="state">pending</span></div>`).join('')}
      </div>
      <div class="chart">${[38,55,44,70,62,92].map((v,i)=>
        `<div class="bar${i===5?' hero':''}" data-v="${v}"></div>`).join('')}
      </div>
      <button class="trigger">Resolve all</button>
    </main>
  </div></div></div>
  <style>
    .saas{position:absolute;inset:0;background:#0b0b0f;overflow:hidden;
      font-family:${style.font}}
    .cam{position:absolute;inset:0;transform-origin:0 0}
    .ui{position:absolute;left:190px;top:90px;width:900px;height:540px;
      display:flex;background:#14141a;border:1px solid #26262f;
      border-radius:16px;color:#e8e8ec}
    .side{width:210px;border-right:1px solid #26262f;padding:22px}
    .logo{font-size:26px;margin-bottom:26px}
    .nav{padding:10px 12px;border-radius:8px;color:#9a9aa5;font-size:17px}
    .badge{background:#6e56cf;color:#fff;border-radius:99px;
      padding:1px 9px;font-size:13px;margin-left:8px;display:inline-block}
    .main{flex:1;padding:26px 34px;position:relative}
    .main h1{font-size:34px;margin:0 0 18px}
    .row{display:flex;align-items:center;gap:12px;padding:11px 14px;
      background:#1b1b22;border-radius:10px;margin-bottom:9px;font-size:17px}
    .dot{width:10px;height:10px;border-radius:99px;background:#e5484d}
    .state{margin-left:auto;color:#9a9aa5;font-size:14px}
    .chart{position:absolute;right:34px;bottom:86px;display:flex;
      align-items:flex-end;gap:8px;height:110px}
    .bar{width:26px;background:#3a3a46;border-radius:5px 5px 0 0}
    .bar.hero{background:#6e56cf}
    .trigger{position:absolute;left:34px;bottom:30px;background:#6e56cf;
      color:#fff;border:0;border-radius:10px;padding:13px 26px;
      font-size:17px;font-family:inherit}
  </style>`;
  const arc = new NarrativeArc([
    { name:'pain', at:0, dur:1.2 }, { name:'trigger', at:1.2, dur:0.8 },
    { name:'feedback', at:2.0, dur:0.7 }, { name:'data', at:2.7, dur:2.2 },
    { name:'transformed', at:4.9, dur:1.1 }]);
  const cam = new Camera();
  const camEl = stage.querySelector('.cam');
  const trigger = stage.querySelector('.trigger');
  const badge = stage.querySelector('.badge');
  const rows = [...stage.querySelectorAll('.row')];
  const bars = [...stage.querySelectorAll('.bar')];
  const navs = [...stage.querySelectorAll('.nav')];
  const cues = new CueTrack('saas-narrative');
  return { cues, render(t) {
    const focus = seg(t, 1.2, 0.5, 'power3Out') *
                  (1 - seg(t, 4.9, 0.6, 'power3Out'));
    const punch = seg(t, 1.2, 0.6, 'power3InOut') *
                  (1 - seg(t, 2.4, 0.7, 'power3InOut'));
    camEl.style.transform = cam.frame(
      { x: 224, y: 540, w: 150, h: 48 }, punch, clamp01(t / 6));
    trigger.style.transform =
      `scale(${1 - 0.06 * seg(t, 1.9, 0.12, 'power2Out') *
                     (1 - seg(t, 2.1, 0.2, 'power2Out'))})`;
    [...navs, ...rows].forEach(el => {
      const d = focusDim(false, focus * 0.8);
      el.style.opacity = d.opacity; el.style.filter = d.filter;
    });
    rows.forEach((row, i) => {
      const p = stagger(t, 2.7, i, 0.5);
      const dot = row.querySelector('.dot');
      const state = row.querySelector('.state');
      dot.style.background = p > 0.5 ? '#30a46c' : '#e5484d';
      state.textContent = p > 0.5 ? 'resolved' : 'pending';
      row.style.opacity = Math.max(row.style.opacity || 1, 0.45 + 0.55 * p);
    });
    bars.forEach((bar, i) => {
      const p = stagger(t, 3.1, i, 0.6);
      bar.style.height = `${(+bar.dataset.v) * p}px`;
    });
    const cleared = seg(t, 4.4, 0.5, 'power3Out');
    badge.textContent = countUp(12, 0, cleared);
    badge.style.transform = `scale(${1 - cleared})`;
    badge.style.opacity = 1 - cleared;
  }};
}
