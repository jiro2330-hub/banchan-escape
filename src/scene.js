// 장소와 날씨 배경. 장소 12곳 × 날씨 12가지를 겹쳐 그려요.
import { PLACES, MOODS } from './data.js';
import { t as tr } from './i18n.js';
import { OL, FONT, rr, fs, el, ln } from './draw.js';
const W = 390, by = Object.fromEntries(PLACES.map(p => [p.id, p]));
const rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
function trees(c, y, col) { rep(7, i => { const x = i * 66 - 6, h = 90 + (i * 37) % 50; rr(x - 5, y - 30, 10, 32, 2); fs('#7A4B2B'); for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 32 + k * 6, y - 22 - k * h * .24); c.lineTo(x, y - 52 - k * h * .3); c.lineTo(x + 32 - k * 6, y - 22 - k * h * .24); c.closePath(); fs(col); } }); }
function hills(c, y, col, a = 26) { c.beginPath(); c.moveTo(-20, y); for (let x = -20; x <= W + 20; x += 10) c.lineTo(x, y - 70 - Math.sin(x * .021 + a) * a); c.lineTo(W + 20, y); c.closePath(); fs(col); }
export function scenery(c, pid, mid, F, H, T) {
  const p = by[pid], m = MOODS[mid], fl = F.floor, top = F.st + 104, line = () => { c.strokeStyle = p.line; c.lineWidth = 2; c.stroke(); };
  c.fillStyle = p.wall; c.fillRect(-20, -20, W + 40, H + 40); c.beginPath();
  if (p.w === 'tile') { for (let y = -10; y < fl; y += 39) { c.moveTo(-20, y); c.lineTo(W + 20, y); } for (let x = 0; x <= W; x += 39) { c.moveTo(x, -20); c.lineTo(x, fl); } line(); }
  else if (p.w === 'wood') { for (let x = -5; x <= W; x += 52) { c.moveTo(x, -20); c.lineTo(x, fl); } line(); }
  else if (p.w === 'stripe') { c.fillStyle = '#3FB895'; c.fillRect(-20, top - 22, W + 40, 12); c.fillStyle = '#FF8A3D'; c.fillRect(-20, top - 8, W + 40, 8); }
  else if (p.w === 'stone') { for (let y = 0, r = 0; y < fl; y += 34, r++) for (let x = -40; x < W; x += 66) { rr(x + (r % 2) * 33, y, 62, 30, 10); c.lineWidth = 2; c.strokeStyle = p.line; c.stroke(); } }
  else if (p.w === 'metal') { for (let y = 20; y < fl; y += 78) { c.moveTo(-20, y); c.lineTo(W + 20, y); } line(); for (let y = 30; y < fl; y += 78) rep(9, i => el(i * 48 + 6, y, 3, 3, p.line)); }
  // 장소마다 다른 소품
  if (pid === 'jachi') rep(9, i => { const x = 20 + i * 44, y = top - 24 + Math.sin(i * 1.3) * 7; if (i < 8) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y + 16, x + 44, top - 24 + Math.sin((i + 1) * 1.3) * 7); c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); } el(x, y + 6, 6, 8, ['#FFE14D', '#FF8FA3', '#7FDCC0'][(i + (T * 1.5 | 0)) % 3], 2); });
  else if (pid === 'gran') for (const x of [14, 376]) rep(2, i => { const y = top + 30 + i * 74; ln(3, x, y - 46, x, y); rr(x - 17, y - 22, 34, 40, 9); fs('#A8703A'); ln(3, x - 17, y - 2, x + 17, y - 2); ln(3, x, y - 22, x, y + 18); });
  else if (pid === 'home') { rr(18, top + 6, 74, 84, 6); fs('#BFE8FF'); ln(3, 55, top + 6, 55, top + 90); ln(3, 18, top + 46, 92, top + 46); rr(298, top + 2, 76, 10, 3); fs('#B9743F'); rep(3, i => { rr(306 + i * 22, top - 20, 15, 22, 4); fs(['#F04452', '#3FB895', '#F7F1E8'][i]); }); }
  else if (pid === 'camp') { hills(c, fl, '#7FC9A0'); trees(c, fl, '#3F9C5C'); c.beginPath(); c.moveTo(-26, fl); c.lineTo(28, fl - 92); c.lineTo(88, fl); c.closePath(); fs('#FF8A3D'); c.beginPath(); c.moveTo(10, fl); c.lineTo(28, fl - 92); c.lineTo(48, fl); c.closePath(); fs('#B8531B'); }
  else if (pid === 'store') { rep(4, r => { const y = top + 42 + r * 62; rr(-6, y, 402, 7, 2); fs('#AEB9C4', 2.4); rep(13, i => { rr(4 + i * 31, y - 30 + (i * 7 + r * 5) % 9, 22, 30 - (i * 7 + r * 5) % 9, 4); fs(['#F04452', '#FFD23F', '#3182F6', '#3FB895', '#FF8FA3'][(i + r * 2) % 5], 2.2); }); }); }
  else if (pid === 'sauna') { for (const x of [26, 364]) { ln(3, x, top - 30, x, top + 20); rr(x - 22, top + 18, 44, 34, 6); fs('#FFF6E0'); c.fillStyle = '#F04452'; c.font = '900 17px ' + FONT; c.textAlign = 'center'; c.fillText(tr(x < 99 ? '찜질' : '숯방'), x, top + 41); } rep(5, i => { const o = (T * .22 + i * .2) % 1; c.globalAlpha = .4 * (1 - o); el(30 + i * 84, fl - 20 - o * 190, 18 + o * 20, 14 + o * 16, '#fff'); c.globalAlpha = 1; }); }
  else if (pid === 'office') { rr(12, top, 78, 54, 5); fs('#fff'); ln(4, 24, top + 40, 40, top + 24); ln(4, 40, top + 24, 54, top + 34); ln(4, 54, top + 34, 78, top + 12); rr(308, top + 2, 62, 82, 6); fs('#4E5968'); rr(316, top + 12, 46, 20, 3); fs('#7DF0A8', 2.4); el(339, top + 56, 12, 12, '#2B2F36', 2.6); }
  else if (pid === 'roof') { el(70, top - 16, 27, 27, '#FFE14D', 3); rep(8, i => { const h = 90 + (i * 53) % 90; rr(i * 54 - 20, fl - h, 50, h + 4, 2); fs(i % 2 ? '#7A5A86' : '#8D6C98', 2.6); rep(6, k => { c.fillStyle = (i + k) % 3 ? '#FFE9A8' : '#6B4D76'; c.fillRect(i * 54 - 10 + (k % 2) * 18, fl - h + 12 + (k / 2 | 0) * 22, 9, 11); }); }); }
  else if (pid === 'school') { rr(20, top - 2, 104, 62, 4); fs('#2F7A58', 3.4); c.fillStyle = '#fff'; c.font = '800 12px ' + FONT; c.textAlign = 'center'; c.fillText(tr('오늘의 급식'), 72, top + 24); c.fillText(tr('탈출한 반찬'), 72, top + 44); el(336, top + 20, 26, 26, '#fff', 3.4); ln(3.4, 336, top + 20, 336, top + 4); ln(3.4, 336, top + 20, 348, top + 26); }
  else if (pid === 'space') { rep(46, i => el((i * 97) % 390, (i * 61) % fl, 1 + i % 2, 1 + i % 2, `rgba(255,255,255,${.5 + .5 * Math.sin(T * 2 + i)})`)); el(330, top + 10, 52, 52, '#4FA3E8', 3.4); el(316, top - 4, 20, 13, '#6BCB6F'); el(346, top + 28, 16, 11, '#6BCB6F'); el(42, top + 70, 25, 25, '#F2B36B', 3); c.beginPath(); c.ellipse(42, top + 70, 42, 10, -.3, 0, 7); c.lineWidth = 5; c.strokeStyle = '#FFE08A'; c.stroke(); }
  else if (pid === 'sub') for (const x of [40, 350]) rep(3, i => { const y = top + 24 + i * 104; el(x, y, 37, 37, '#C9A24B', 3.2); el(x, y, 27, 27, '#0E3E58', 3); c.save(); c.beginPath(); c.arc(x, y, 25, 0, 7); c.clip(); const fx = x - 40 + ((T * 22 + i * 37 + x) % 80); el(fx, y + 4, 9, 6, '#FF9D6B', 2); c.beginPath(); c.moveTo(fx - 8, y + 4); c.lineTo(fx - 15, y - 2); c.lineTo(fx - 15, y + 10); c.closePath(); fs('#FF9D6B', 2); el(x + 10, y + 16 - (T * 20 + i * 9) % 40, 3, 3, '#BFE8FF'); c.restore(); });
  else if (pid === 'polar') { hills(c, fl, '#E9F7FF', 34); c.beginPath(); c.arc(56, fl, 62, Math.PI, 0); c.closePath(); fs('#fff', 3.4); c.beginPath(); c.arc(56, fl, 22, Math.PI, 0); c.closePath(); fs('#7FB4D8'); const px = 340, py = fl - 24; el(px, py, 18, 25, '#2B2F3A', 3); el(px, py + 5, 11, 17, '#fff'); el(px - 5, py - 12, 2, 2.6, '#fff'); el(px + 5, py - 12, 2, 2.6, '#fff'); el(px, py - 6, 5, 3, '#FF9D3D', 1.8); }
  // 바닥
  const h = (H - fl) / 5; c.fillStyle = p.a; c.fillRect(-20, fl, W + 40, H); c.fillStyle = p.b;
  if (p.f === 'check') rep(6, r => { for (let i = -1; i < 8; i++) if ((r + i) % 2 === 0) c.fillRect(i * 52, fl + r * h, 52, h); });
  else if (p.f === 'brick') rep(6, r => { for (let i = -1; i < 5; i++) { rr(i * 104 + (r % 2) * 52 + 4, fl + r * h + 4, 96, h - 8, 6); c.fill(); } });
  else if (p.f === 'plank') rep(7, r => { c.fillRect(-20, fl + r * h * .8, W + 40, h * .36); });
  else if (p.f === 'metal') rep(6, r => rep(6, i => { rr(i * 78 - 20 + (r % 2) * 39, fl + r * h + 3, 70, h - 7, 4); c.fill(); el(i * 78 - 12 + (r % 2) * 39, fl + r * h + 11, 2.4, 2.4, p.line); }));
  else rep(30, i => el((i * 83) % 400, fl + 14 + (i * 47) % (H - fl), 9, 4, p.b));
  c.fillStyle = OL; c.fillRect(-20, fl - 2, W + 40, 4);
  // 날씨
  if (m.k) { c.fillStyle = `rgba(${m.tint},${m.k})`; c.fillRect(-20, -20, W + 40, H + 40); }
  const q = m.p; if (q === 'rain' || q === 'storm') { c.strokeStyle = 'rgba(190,225,255,.75)'; c.lineWidth = 2.4; c.beginPath(); rep(46, i => { const s = q === 'storm' ? 260 : 60, y = (T * 620 + i * 97) % (fl + 40) - 30, x = ((i * 61 + T * s) % 430) - 20; c.moveTo(x, y); c.lineTo(x + s * .05, y + 20); }); c.stroke(); if (q === 'storm' && (T % 6) < .12) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-20, -20, W + 40, fl); } }
  else if (q === 'snow') rep(40, i => el((i * 71 + Math.sin(T + i) * 18) % 400, (T * (34 + i % 5 * 9) + i * 53) % fl, 2.5 + i % 3, 2.5 + i % 3, '#fff'));
  else if (q === 'cherry' || q === 'maple') rep(24, i => { c.save(); c.translate((i * 83 + T * 24 + Math.sin(T * 1.3 + i) * 24) % 420 - 10, (T * (40 + i % 4 * 11) + i * 67) % fl); c.rotate(T * 1.6 + i); if (q === 'cherry') el(0, 0, 7, 4, '#FFC2D6', 1.4); else { c.beginPath(); rep(10, k => { const a = k * .628, z = k % 2 ? 4 : 10; c.lineTo(Math.cos(a) * z, Math.sin(a) * z); }); c.closePath(); fs(i % 2 ? '#E5532F' : '#F2A032', 1.6); } c.restore(); });
  else if (q === 'fog') rep(5, i => { c.globalAlpha = .38; el((i * 120 + T * 14) % 560 - 80, 90 + i * 76, 110, 24, '#fff'); c.globalAlpha = 1; });
  else if (q === 'star' || q === 'shoot') { rep(28, i => el((i * 67) % 390, (i * 41) % (fl - 60), 1.6, 1.6, `rgba(255,244,190,${.55 + .45 * Math.sin(T * 3 + i)})`)); if (q === 'shoot') rep(4, i => { const o = (T * .55 + i * .27) % 1, x = 420 - o * 520 + i * 60, y = -10 + o * 300 + i * 22; c.strokeStyle = `rgba(255,240,170,${1 - o})`; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 44, y - 25); c.stroke(); }); }
  else if (q === 'hot') { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; rep(6, i => { c.beginPath(); for (let y = 0; y < 90; y += 6) c.lineTo(20 + i * 70 + Math.sin(y * .12 + T * 4) * 6, fl - 30 - y - (T * 24 + i * 17) % 60); c.stroke(); }); }
}
