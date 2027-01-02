// 장소와 날씨 배경. 장소 12곳 × 날씨 12가지를 겹쳐 그려요.
import { PLACES, MOODS } from './data.js';
import { t as tr } from './i18n.js';
import { FONT, fs, el } from './draw.js';
import { pic } from './sprite.js';
const W = 390, by = Object.fromEntries(PLACES.map(p => [p.id, p]));
const rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
// 배경 그림은 바닥 선이 위에서 580만큼 내려온 곳에 있어요. 모자란 위아래는 끝 줄을 늘려 채워요.
const Z = .93, IW = 430 * Z, IX = (W - IW) / 2, UP = 580 * Z, DN = 400 * Z;
let bg = null, bgK = '';
const sign = (c, s, x, y, z, col) => { c.font = `900 ${z}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = col; c.fillText(tr(s), x, y); };
export function scenery(c, pid, mid, F, H, T) {
  const p = by[pid], m = MOODS[mid], fl = F.floor, i = pic('p_' + pid);
  c.fillStyle = p.wall; c.fillRect(-20, -20, W + 40, H + 40); c.fillStyle = p.a; c.fillRect(-20, fl, W + 40, H - fl + 20);
  if (i) { const m = c.getTransform().a || 1, k = [pid, H, fl, m.toFixed(3), i.width].join(); // 늘린 배경은 화면 크기로 한 장만 만들어 두고 그대로 찍어요.
    if (bgK !== k) { bgK = k; bg = bg || document.createElement('canvas'); bg.width = Math.ceil((W + 40) * m); bg.height = Math.ceil((H + 40) * m); const q = bg.getContext('2d', { alpha: false }); q.scale(m, m); q.translate(20, 20); q.fillStyle = p.wall; q.fillRect(-20, -20, W + 40, H + 40); q.imageSmoothingQuality = 'high'; q.drawImage(i, 0, 0, i.width, 2, IX - 15, -20, IW + 30, fl - UP + 21); q.drawImage(i, 0, 0, 2, i.height, IX - 15, fl - UP, 16, UP + DN); q.drawImage(i, i.width - 2, 0, 2, i.height, IX + IW - 1, fl - UP, 16, UP + DN); q.drawImage(i, 0, i.height - 2, i.width, 2, IX - 15, fl + DN - 1, IW + 30, Math.max(1, H - fl - DN + 21)); q.drawImage(i, IX, fl - UP, IW, UP + DN); }
    c.drawImage(bg, -20, -20, bg.width / m, bg.height / m); }
  // 움직이는 것과 글자
  if (pid === 'sauna') { for (const q of [-1, 1]) sign(c, q < 0 ? '찜질' : '숯방', 195 + q * 169, fl - 378, 16, '#E0402F'); rep(5, k => { const o = (T * .22 + k * .2) % 1; c.globalAlpha = .35 * (1 - o); el(30 + k * 84, fl - 20 - o * 190, 18 + o * 20, 14 + o * 16, '#fff'); c.globalAlpha = 1; }); }
  else if (pid === 'school') { sign(c, '오늘의 급식', 46, fl - 368, 12, '#fff'); sign(c, '탈출한 반찬', 46, fl - 350, 12, '#FFE9A8'); }
  else if (pid === 'space') rep(18, k => el((k * 97) % 360 + 15, fl - 80 - (k * 61) % 400, 1 + k % 2, 1 + k % 2, `rgba(255,255,255,${.5 + .5 * Math.sin(T * 2 + k)})`));
  else if (pid === 'sub') for (const x of [-1, 1]) rep(3, k => { const X = 195 + x * 165, y = fl - 140 - k * 112, fx = X - 44 + ((T * 20 + k * 37 + X) % 88), col = ['#FF9D6B', '#FFD23F', '#FF8FA3'][k]; c.save(); c.beginPath(); c.arc(X, y, 24.5, 0, 7); c.clip(); el(fx, y + 4, 9, 6.5, col, 1.6); c.beginPath(); c.moveTo(fx - 7, y + 4); c.lineTo(fx - 15, y - 2); c.lineTo(fx - 15, y + 10); c.closePath(); fs(col, 1.6); el(fx + 4, y + 2.6, 1.6, 1.8, '#2A171D'); el(X + 10, y + 16 - (T * 20 + k * 9) % 40, 3, 3, 'rgba(210,240,255,.7)'); el(X - 9, y - 11, 8, 4.500, 'rgba(255,255,255,.35)'); c.restore(); });
  // 날씨
  if (m.k) { c.fillStyle = `rgba(${m.tint},${m.k})`; c.fillRect(-20, -20, W + 40, H + 40); }
  const q = m.p; if (q === 'rain' || q === 'storm') { c.strokeStyle = 'rgba(190,225,255,.75)'; c.lineWidth = 2.4; c.beginPath(); rep(46, i => { const s = q === 'storm' ? 260 : 60, y = (T * 620 + i * 97) % (fl + 40) - 30, x = ((i * 61 + T * s) % 430) - 20; c.moveTo(x, y); c.lineTo(x + s * .05, y + 20); }); c.stroke(); if (q === 'storm' && (T % 6) < .12) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-20, -20, W + 40, fl); } }
  else if (q === 'snow') rep(40, i => el((i * 71 + Math.sin(T + i) * 18) % 400, (T * (34 + i % 5 * 9) + i * 53) % fl, 2.5 + i % 3, 2.5 + i % 3, '#fff'));
  else if (q === 'cherry' || q === 'maple') rep(24, i => { c.save(); c.translate((i * 83 + T * 24 + Math.sin(T * 1.3 + i) * 24) % 420 - 10, (T * (40 + i % 4 * 11) + i * 67) % fl); c.rotate(T * 1.6 + i); if (q === 'cherry') el(0, 0, 7, 4, '#FFC2D6', 1.4); else { c.beginPath(); rep(10, k => { const a = k * .628, z = k % 2 ? 4 : 10; c.lineTo(Math.cos(a) * z, Math.sin(a) * z); }); c.closePath(); fs(i % 2 ? '#E5532F' : '#F2A032', 1.6); } c.restore(); });
  else if (q === 'fog') rep(5, i => { c.globalAlpha = .38; el((i * 120 + T * 14) % 560 - 80, 90 + i * 76, 110, 24, '#fff'); c.globalAlpha = 1; });
  else if (q === 'star' || q === 'shoot') { rep(28, i => el((i * 67) % 390, (i * 41) % (fl - 60), 1.6, 1.6, `rgba(255,244,190,${.55 + .45 * Math.sin(T * 3 + i)})`)); if (q === 'shoot') rep(4, i => { const o = (T * .55 + i * .27) % 1, x = 420 - o * 520 + i * 60, y = -10 + o * 300 + i * 22; c.strokeStyle = `rgba(255,240,170,${1 - o})`; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 44, y - 25); c.stroke(); }); }
  else if (q === 'hot') { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; rep(6, i => { c.beginPath(); for (let y = 0; y < 90; y += 6) c.lineTo(20 + i * 70 + Math.sin(y * .12 + T * 4) * 6, fl - 30 - y - (T * 24 + i * 17) % 60); c.stroke(); }); }
}
