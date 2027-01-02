// 로고와 앱 아이콘. 글꼴을 쓰지 않고 글자를 직접 그려서 어느 기기에서나 똑같이 보여요.
import { FOODS } from './data.js';
import { OL, env, setCtx, cl, rr, fs, el, ln, draw } from './draw.js';
// 글자 하나가 가로 100, 세로 108 칸이에요. [너비, 선...]
const G = {
  반: [100, 'M8 6V50H46V6', 'M8 28H46', 'M72 3V64', 'M72 32H95', 'M16 72V100H90'],
  찬: [100, 'M19 4H37', 'M6 21H50', 'M28 21C27 36 18 46 6 53', 'M29 27C32 40 41 48 51 52', 'M74 3V64', 'M74 32H95', 'M16 72V100H90'],
  대: [100, 'M50 12H10V88H50', 'M68 4V104', 'M92 4V104', 'M68 50H92'],
  탈: [100, 'M50 5H10V47H50', 'M10 26H48', 'M74 3V52', 'M74 27H95', 'M14 63H86V83H14V104H90'],
  출: [100, 'M41 2H59', 'M18 15H82', 'M50 15C46 26 35 32 18 35', 'M51 18C57 27 67 32 82 35', 'M6 48H94', 'M50 48V58', 'M15 65H85V84H15V104H89'],
  B: [72, 'M10 6V100H36C64 100 64 52 36 52H10', 'M36 52C58 52 58 6 34 6H10'], A: [76, 'M8 102L38 6L68 102', 'M19 70H57'], N: [76, 'M10 102V6L64 102V6'], C: [72, 'M62 24C48 -4 10 4 10 54C10 104 48 112 62 84'],
  H: [74, 'M10 6V102', 'M64 6V102', 'M10 54H64'], E: [64, 'M56 6H10V102H56', 'M10 54H48'], S: [68, 'M57 22C46 -4 8 2 11 30C14 54 58 48 58 76C58 108 18 110 8 84'], P: [68, 'M10 102V6H34C64 6 64 60 34 60H10'], '!': [26, 'M13 6V68', 'M13 98V99']
};
let c = null; // 지금 그리는 캔버스
const cache = {}, path = s => cache[s] || (cache[s] = new Path2D(s));
const food = (k, x, y, s, a, o = {}) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); const z = env.Z, h = env.hat; env.Z = 1; if (o.bare) env.hat = ''; draw({ ...FOODS[k], k, x: 0, y: 0, st: 'held', a: 0, sq: 0, face: 1, mad: 0, ...o }); env.Z = z; env.hat = h; c.restore(); };
// t: 나타나는 시간(초), cast: 캐릭터도 그릴지
export function logo(ctx, en, x, y, size, t = 9, wob = 0, T = 0, cast = true) {
  c = ctx; const rows = en ? [['BANCHAN', -62, .74, 0], ['ESCAPE!', 36, .86, 1]] : [['반찬', -72, .9, 0], ['대탈출', 48, 1.12, 1]], P = []; let n = 0;
  for (const [w, oy, k, hot] of rows) { const gap = en ? 15 : 14, ws = [...w].map(s => (G[s][0] + gap) * k), W = ws.reduce((a, b) => a + b, 0) - gap * k; let px = -W / 2; [...w].forEach((s, i) => { const p = cl((t - n++ * (en ? .03 : .06)) / .2, 0, 1), m = i - (w.length - 1) / 2; if (p > 0) P.push({ s, hot, x: px + G[s][0] * k / 2, y: oy + m * m * (en ? .9 : 3) + Math.sin(T * 2.6 + i * .9) * wob, k: k * (1 + (1 - p) * 1.4), r: m * (en ? .012 : .045) + (i % 2 ? .03 : -.03) }); px += ws[i]; }); }
  const lw = en ? 19 : 14.5;
  c.save(); c.translate(x, y); const z = size / (en ? 480 : 340); c.scale(z, z); c.lineCap = c.lineJoin = 'round';
  const pass = f => P.forEach(o => { c.save(); c.translate(o.x, o.y); c.rotate(o.r); c.scale(o.k, o.k); c.translate(-G[o.s][0] / 2, -54); f(o, G[o.s].slice(1)); c.restore(); });
  const st = (col, w, dx = 0, dy = 0) => pass((o, L) => { c.translate(dx, dy); c.strokeStyle = typeof col === 'function' ? col(o) : col; c.lineWidth = w; for (const s of L) c.stroke(path(s)); });
  const j = Math.sin(T * 5) * 2;
  if (cast && t > .5) { const q = cl((t - .5) / .25, 0, 1), up = (1 - q) * 60;
    if (en) { food('saus', -150, -128 + up + j, 1.75, -.22, { bare: 1 }); food('egg', 150, -128 + up - j, 1.8, .2, { bare: 1 }); food('tofu', 0, -132 + up + j * .6, 1.55, .04, { bare: 1 }); }
    else { food('saus', -138, -58 + up + j, 1.5, -.3, { bare: 1 }); food('egg', 136, -58 + up - j, 1.55, .28, { bare: 1 }); food('tofu', 2, -134 + up + j * .6, 1.05, .06, { bare: 1 }); } }
  st('#fff', lw + (en ? 38 : 29)); st('#fff', lw + (en ? 38 : 29), 0, 8); if (!en) for (const col of ['#fff', OL]) pass(o => { rr(8, 8, G[o.s][0] - 16, 98, 8); c.fillStyle = col; c.fill(); });
  for (const d of [13, 9, 5]) st(OL, lw + 12, 0, d); st(OL, lw + 12);
  st(o => o.hot ? '#B5122F' : '#E8A93A', lw, 0, 4);
  st(o => { const g = c.createLinearGradient(0, 0, 0, 108); if (o.hot) { g.addColorStop(0, '#FFC23D'); g.addColorStop(.45, '#FF6A36'); g.addColorStop(1, '#F5224E'); } else { g.addColorStop(0, '#fff'); g.addColorStop(.5, '#FFF6D6'); g.addColorStop(1, '#FFDD80'); } return g; }, lw);
  pass((o, L) => { c.translate(-1.5, -lw * .24); c.strokeStyle = o.hot ? 'rgba(255,255,255,.55)' : '#fff'; c.lineWidth = lw * .17; for (const s of L) c.stroke(path(s)); });
  c.restore();
}
// 정사각형 앱 아이콘. 작게 줄여도 알아보게 달걀 하나를 크게 그려요.
export function icon(ctx, S, small = false) {
  setCtx(ctx); c = ctx; const o = { ...env }; Object.assign(env, { T: 1.13, Z: 1, hat: '', party: false, close: false, frozen: false, dead: false }); c.save(); c.scale(S / 200, S / 200); c.lineCap = c.lineJoin = 'round';
  if (small) { c.fillStyle = '#FFC928'; c.fillRect(0, 0, 200, 200); food('egg', 100, 104, 3.1, .06); c.restore(); Object.assign(env, o); return; }
  const bg = c.createRadialGradient(100, 104, 10, 100, 104, 150); bg.addColorStop(0, '#FFE872'); bg.addColorStop(1, '#FFB71F'); c.fillStyle = bg; c.fillRect(0, 0, 200, 200);
  c.save(); c.translate(100, 112); c.fillStyle = 'rgba(255,255,255,.38)'; for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-22, -210); c.lineTo(22, -210); c.closePath(); c.fill(); } c.restore();
  // 활짝 열린 냉장고
  rr(52, 30, 126, 190, 20); fs('#2F6FE0', 6); rr(65, 44, 100, 190, 10); fs('#DDF0FF', 4.5); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(98, 46); c.lineTo(132, 46); c.lineTo(160, 200); c.lineTo(70, 200); c.fill(); for (const y of [92, 146]) { rr(65, y, 100, 7, 3); fs('#9CCBEF', 3); }
  c.beginPath(); c.moveTo(56, 34); c.lineTo(20, 20); c.quadraticCurveTo(8, 17, 8, 30); c.lineTo(8, 220); c.lineTo(56, 220); c.closePath(); fs('#4F8DF7', 6); rr(18, 84, 9, 46, 4.5); fs('#fff', 4);
  food('saus', 149, 82, 1.35, .32); food('tofu', 78, 70, 1.05, -.2);
  food('egg', 106, 130, 2.2, .09); c.restore(); Object.assign(env, o);
}
