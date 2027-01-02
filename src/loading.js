// 로딩 화면. 컴컴한 냉장고 속에서 탈출을 준비하던 반찬들이 불이 켜지면서 들켜요.
import { FOODS } from './data.js';
import { OL, FONT, env, setCtx, cl, rr, fs, el, draw } from './draw.js';
import { t as tr } from './i18n.js';
export const LOAD = { lit: 2.1, out: 3.0, end: 3.45 }; // 불이 켜지는 때, 걷히기 시작하는 때, 끝나는 때(초)
// [반찬, 가로, 칸, 크기, 눈 위치 보정]
const CAST = [['egg', 82, 0, 1.55, 3], ['saus', 190, 0, 1.5, -8], ['tofu', 302, 0, 1.45, -2], ['kimchi', 122, 1, 1.5, -2], ['milk', 300, 1, 1.45, -3], ['yogurt', 66, 2, 1.5, -6], ['jeon', 196, 2, 1.45, -12], ['cola', 326, 2, 1.45, 1]];
const MSG = ['달걀 줄 세우는 중', '문 미는 연습하는 중', '두부 안 무너지게 잡는 중', '묵은지 진정시키는 중'], TALK = [[0, '쉿, 조용히 해'], [3, '내가 먼저 나간다'], [6, '음냐… 몇 시야?'], [4, '나도 데려가…']];
export function loading(c, W, H, t, T) {
  setCtx(c); const o = { ...env }, lit = t >= LOAD.lit; Object.assign(env, { Z: 1, T, hat: '', party: false, frozen: false, dead: false, close: lit }); c.save(); c.lineCap = c.lineJoin = 'round';
  if (t > LOAD.out) { const q = (t - LOAD.out) / (LOAD.end - LOAD.out); c.beginPath(); c.rect(-30, -30, W + 60, H + 60); const r = q * q * Math.hypot(W, H) * .62; c.moveTo(W / 2 + r, H * .45); c.arc(W / 2, H * .45, r, 0, Math.PI * 2, true); c.closePath(); c.clip('evenodd'); }
  const rows = [.27, .47, .67].map(v => H * v), fl = lit ? cl(1 - (t - LOAD.lit) / .18, 0, 1) : 0;
  c.fillStyle = lit ? '#DDF0FF' : '#10163A'; c.fillRect(-30, -30, W + 60, H + 60);
  if (lit) { c.fillStyle = '#FFF9DC'; c.beginPath(); c.moveTo(W / 2 - 46, -10); c.lineTo(W / 2 + 46, -10); c.lineTo(W + 60, H); c.lineTo(-60, H); c.fill(); rr(W / 2 - 52, -14, 104, 34, 12); fs('#FFE14D'); }
  for (const y of rows) { rr(-12, y, W + 24, 11, 4); fs(lit ? '#9CCBEF' : '#1D2658', lit ? 3 : 0); }
  const s0 = Math.min(1, H / 760);
  CAST.forEach(([k, x, r, s, dy], i) => { const f = FOODS[k], z = s * s0, y = rows[r] - f.hh * z - 3, hop = lit ? Math.abs(Math.sin((t - LOAD.lit) * 17 + i)) * 9 * cl(1 - (t - LOAD.lit), 0, 1) : 0;
    c.save(); c.translate(x + (lit ? Math.sin(T * 46 + i) * 1.6 : 0), y - hop); c.scale(z, z);
    if (lit) draw({ ...f, k, x: 0, y: 0, st: 'fly', a: 0, sq: cl(1 - (t - LOAD.lit) * 4, 0, 1), face: 1, mad: 0 });
    else if ((T * .55 + i * .37) % 1 > .09) { const lx = Math.sin(T * 1.7 + i * 1.9) * 2.6; for (const q of [-1, 1]) { el(q * 9, dy, 6.5, 7, '#FFF9DC'); el(q * 9 + lx, dy + 1, 2.8, 3.2, '#10163A'); } } else for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 9 - 5, dy); c.lineTo(q * 9 + 5, dy); c.lineWidth = 2; c.strokeStyle = '#FFF9DC'; c.stroke(); }
    c.restore(); });
  const txt = (s, x, y, z, col, al = 'center', w = 800) => { c.font = `${w} ${z}px ${FONT}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
  if (!lit) { // 속삭임과 대파 진행 막대
    const [who, s] = TALK[Math.min(3, t / .52 | 0)], [k, x, r, sc] = CAST[who], m = tr(s); c.font = '800 15px ' + FONT; const w = c.measureText(m).width + 24, bx = cl(x - w / 2, 8, W - w - 8), by = rows[r] - FOODS[k].hh * 2 * sc * s0 - 30; rr(bx, by, w, 30, 15); c.fillStyle = 'rgba(255,249,220,.95)'; c.fill(); txt(m, bx + w / 2, by + 16, 15, '#10163A');
    const p = t < 1.5 ? cl(t / 1.5, 0, 1) * .99 : .99, px = 46, pw = W - 92, py = H * .86; rr(px, py, pw, 20, 10); fs('#2A3570', 0); if (p > .04) { rr(px, py, Math.max(20, pw * p), 20, 10); const g = c.createLinearGradient(px, 0, px + pw * p, 0); g.addColorStop(0, '#FFFDF2'); g.addColorStop(.35, '#B7E36B'); g.addColorStop(1, '#3FA648'); c.fillStyle = g; c.fill(); }
    c.save(); c.translate(px + pw * p, py - 17); c.scale(-.62, .62); draw({ ...FOODS.pa, k: 'pa', x: 0, y: 0, st: 'run', a: 0, sq: 0, face: 1, mad: 0 }); c.restore();
    txt(tr(t < 1.5 ? MSG[Math.min(3, t / .38 | 0)] : '묵은지가 안 비켜 줘요'), px, py + 42, 17, '#FFF9DC', 'left'); txt(`${Math.round(p * 100)}%`, px + pw, py + 42, 17, '#FFD23F', 'right', 900);
  } else { const q = cl((t - LOAD.lit) / .14, 0, 1), z = 74 * (1 + (1 - q) * .9), s = tr('들켰다!'); c.save(); c.translate(W / 2, H * .83); c.rotate(-.06); c.font = `900 ${z}px ${FONT}`; const k = Math.min(1, (W - 50) / c.measureText(s).width); c.scale(k, k); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = z * .46; c.strokeStyle = '#fff'; c.strokeText(s, 0, 5); c.lineWidth = z * .26; c.strokeStyle = OL; c.strokeText(s, 0, 6); c.strokeText(s, 0, 0); c.fillStyle = '#FF4D3D'; c.fillText(s, 0, 0); c.restore(); }
  if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(-30, -30, W + 60, H + 60); }
  c.restore(); Object.assign(env, o);
}
