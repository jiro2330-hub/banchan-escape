// 튜토리얼 그림: 손가락, 설명 상자, 어둡게 비추기. 언제 보여 줄지는 game.js의 guide()와 ask()가 정해요.
import { OL, FONT, rr, fs, el } from './draw.js';
const W = 390;
export function finger(c, x, y, press, rot = -.5) { // 끝이 (x, y)를 가리키는 손가락
  c.save(); c.translate(x, y); if (x > W - 80) c.scale(-1, 1); c.rotate(rot); c.scale(1.15 - press * .13, 1.15 - press * .13); c.translate(0, 4 + (1 - press) * 9);
  c.beginPath(); c.moveTo(-8, 10); c.quadraticCurveTo(-8, 0, 0, 0); c.quadraticCurveTo(8, 0, 8, 10); c.lineTo(8, 32); c.quadraticCurveTo(30, 30, 31, 44); c.lineTo(30, 62); c.quadraticCurveTo(28, 76, 10, 76); c.lineTo(0, 76); c.quadraticCurveTo(-12, 76, -18, 62); c.lineTo(-27, 46); c.quadraticCurveTo(-28, 37, -18, 39); c.lineTo(-8, 48); c.closePath(); fs('#FFFFFF', 4.5);
  c.lineWidth = 2.6; c.strokeStyle = OL; for (const q of [15, 23]) { c.beginPath(); c.moveTo(q, 35); c.lineTo(q, 47); c.stroke(); } rr(-15, 74, 42, 15, 6); fs('#FF5A36', 3.4); c.restore();
}
function lines(c, s, max) { const o = []; let l = ''; for (const w of s.split(' ')) { const n = l ? l + ' ' + w : w; if (l && c.measureText(n).width > max) { o.push(l); l = w; } else l = n; } o.push(l); return o; }
export function card(c, s, y, more) { // 설명 상자. y는 위쪽 자리예요.
  c.font = '800 18px ' + FONT; let L = lines(c, s, 306); for (let m = 300; m > 120 && L.length > 1; m -= 6) { const q = lines(c, s, m); if (q.length > L.length) break; L = q; } const w = Math.min(350, Math.max(...L.map(q => c.measureText(q).width)) + 44), h = L.length * 25 + 24 + (more ? 24 : 0), x = (W - w) / 2; rr(x, y + 6, w, h, 22); fs('rgba(40,18,30,.25)', 0); rr(x, y + 4, w, h, 22); fs('#D5CEDC', 0); rr(x, y, w, h, 22); fs('#fff', 0); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = OL; L.forEach((q, i) => c.fillText(q, W / 2, y + 25 + i * 25)); if (more) { c.font = '700 13px ' + FONT; c.fillStyle = '#E8452A'; c.fillText(more, W / 2, y + h - 18); } c.textBaseline = 'alphabetic'; return h;
}
export function spot(c, H, x, y, r, t) { // 한 곳만 밝게
  const q = Math.min(1, t * 5), R2 = r + (1 - q) * 260; c.save(); c.globalAlpha = q; c.fillStyle = 'rgba(10,12,30,.7)'; c.beginPath(); c.rect(-30, -30, W + 60, H + 60); c.moveTo(x + R2, y); c.arc(x, y, R2, 0, Math.PI * 2, true); c.fill('evenodd'); c.beginPath(); c.arc(x, y, R2 + 4 + Math.sin(t * 6) * 3, 0, 7); c.lineWidth = 5; c.strokeStyle = '#FFE14D'; c.stroke(); c.restore();
}
export function path(c, x, y, X, Y) { c.save(); c.setLineDash([3, 13]); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + X) / 2 + 34, (y + Y) / 2, X, Y); c.lineWidth = 11; c.strokeStyle = OL; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#FFE14D'; c.stroke(); c.restore(); }
