/* Kidoos product film — SaaS narrative arc (docs/08):
   pain (scattered list) -> trigger (choose pack) -> feedback ->
   data (contents check + delivery) -> transformed (calm, priced).
   Chapter cards claim, UI proves. Copy/prices from manifest assets. */
import { HOUSE_STYLE, seg, clamp01, CueTrack } from '../../src/motion-primitives.js';
import { focusDim, stagger, countUp, typewriter } from '../../src/saas-primitives.js';

export const meta = { id: 'kidoos-film', title: 'Kidoos product film', assets: ['title'] };

const ITEMS = ['Khata', 'Pen', 'Pencil', 'Eraser', 'Sharpener', 'Ruler', 'Geometry box', 'Colour pencils'];
export function create(stage, assets, style = HOUSE_STYLE) {
  stage.innerHTML = `
  <div class="kf">
    <div class="card" id="card"></div>
    <div class="ui" id="ui">
      <aside class="side"><div class="logo">Kidoos</div>
        <div class="nav">Little Starter <span class="price">৳349</span></div>
        <div class="nav">Academic Pack <span class="price">৳499</span></div>
        <div class="nav dim">Khata Bundle</div>
        <div class="areas">Aftabnagar · Banasree<br>South Banasree · Rampura</div>
      </aside>
      <main class="main">
        <h1>${assets.title || 'School bag, sorted.'}</h1>
        <div class="rows">${ITEMS.map(it => `
          <div class="row"><span class="box"></span>${it}
          <span class="state">missing</span></div>`).join('')}
        </div>
        <button class="trigger">Order on WhatsApp</button>
        <div class="total">Total <b id="total">৳0</b> · free delivery</div>
      </main>
    </div>
    <div class="end" id="end"><div class="end-logo">Kidoos</div>
      <div class="end-sub">by Curtex · ৳349 / ৳499 · free local delivery</div></div>
  </div>
  <style>
    .kf{position:absolute;inset:0;background:#fff8ec;overflow:hidden;
      font-family:${style.font};color:#1d1a12}
    .card{position:absolute;inset:0;display:flex;align-items:center;
      justify-content:center;font-size:56px;font-weight:700;z-index:5;
      background:#fff8ec;text-align:center;padding:0 160px}
    .ui{position:absolute;left:170px;top:80px;width:940px;height:560px;
      display:flex;background:#fff;border:1px solid #eadfc8;
      border-radius:18px;box-shadow:0 30px 80px rgba(120,90,20,.14)}
    .side{width:250px;border-right:1px solid #f0e6d2;padding:26px}
    .logo{font-size:34px;font-weight:800;color:#e07b1f;margin-bottom:30px}
    .nav{padding:12px 14px;border-radius:10px;font-size:18px;margin-bottom:8px}
    .nav .price{float:right;font-weight:700;color:#e07b1f}
    .areas{margin-top:36px;color:#8a7d63;font-size:15px;line-height:1.6}
    .main{flex:1;padding:28px 36px;position:relative}
    .main h1{font-size:36px;margin:0 0 18px}
    .row{display:flex;align-items:center;gap:12px;padding:10px 14px;
      background:#fdf6e9;border-radius:10px;margin-bottom:8px;font-size:17px}
    .box{width:18px;height:18px;border:2px solid #d8c9a8;border-radius:5px;
      display:inline-block;position:relative}
    .state{margin-left:auto;color:#c0392b;font-size:14px}
    .trigger{position:absolute;left:36px;bottom:28px;background:#25a35a;
      color:#fff;border:0;border-radius:10px;padding:14px 28px;
      font-size:18px;font-family:inherit;font-weight:700}
    .total{position:absolute;right:36px;bottom:40px;font-size:19px}
    .end{position:absolute;inset:0;background:#fff8ec;z-index:6;
      display:flex;flex-direction:column;align-items:center;justify-content:center}
    .end-logo{font-size:96px;font-weight:800;color:#e07b1f}
    .end-sub{font-size:24px;color:#8a7d63;margin-top:10px}
  </style>`;
  const card = stage.querySelector('#card');
  const ui = stage.querySelector('#ui');
  const end = stage.querySelector('#end');
  const rows = [...stage.querySelectorAll('.row')];
  const navs = [...stage.querySelectorAll('.nav')];
  const trigger = stage.querySelector('.trigger');
  const total = stage.querySelector('#total');
  const cues = new CueTrack('kidoos-film');
  const CARDS = [[0, 'One pack. Everything inside.'],
                 [5.2, 'Checked item by item.'],
                 [9.6, 'Delivered free, near you.']];
  return { cues, render(t) {
    /* chapter cards: claim (typewriter), then UI proof */
    let cardText = '', cardOn = 0;
    for (const [at, text] of CARDS) {
      const p = clamp01((t - at) / 1.1);
      if (t >= at && t < at + 1.5) { cardText = text; cardOn = p; }
    }
    card.style.opacity = cardOn > 0 && cardOn < 1 ? 1 : 0;
    if (cardText) {
      const tw = typewriter(cardText, cardOn);
      card.innerHTML = `${tw.done}<span style="color:#cbbd9d">${tw.pending}</span>`;
    }
    ui.style.opacity = t < 1.4 ? 0 : 1;
    /* pain 1.4-3.4: rows missing, noise full. trigger punch 3.4 */
    const focus = seg(t, 3.4, 0.5, 'power3Out') * (1 - seg(t, 8.6, 0.6, 'power3Out'));
    rows.forEach((row, i) => {
      const checked = stagger(t, 5.9, i, 0.45);
      const box = row.querySelector('.box');
      const state = row.querySelector('.state');
      box.style.background = checked > 0.5 ? '#25a35a' : 'transparent';
      box.style.borderColor = checked > 0.5 ? '#25a35a' : '#d8c9a8';
      state.textContent = checked > 0.5 ? 'in the pack' : 'missing';
      state.style.color = checked > 0.5 ? '#25a35a' : '#c0392b';
      const d = focusDim(checked > 0.5, focus * 0.7);
      row.style.opacity = d.opacity;
    });
    navs.forEach((nav, i) => {
      nav.style.background = i === 1 && t > 3.8 ? '#fdf0dd' : 'transparent';
    });
    trigger.style.transform =
      `scale(${1 - 0.06 * seg(t, 10.6, 0.12, 'power2Out') *
                     (1 - seg(t, 10.8, 0.2, 'power2Out'))})`;
    total.textContent = '৳' + countUp(0, 499, seg(t, 6.4, 1.6, 'power3Out'));
    end.style.opacity = seg(t, 12.6, 0.7, 'power3Out');
    end.style.pointerEvents = 'none';
  }};
}
