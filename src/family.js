// 가족 그림. 몸은 미리 그린 3D 그림(mom_기분_표정, gran_*, dad_*, bro_*)이고, 움직임과 김, 눈물은 여기서 그려요.
import { env, el, pipe } from './draw.js';
import { spr, warm } from './sprite.js';
const SKIN = '#FFCFA6', PI = Math.PI;
const spark = (x, y, r, a) => { const c = env.c; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .32 : r; c.lineTo(Math.cos(i * PI / 4) * q, Math.sin(i * PI / 4) * q); } c.closePath(); c.fillStyle = '#FFF6B8'; c.fill(); c.restore(); };
const drop = (x, y, r) => { el(x, y, r, r * 1.35, '#7CC8FF'); el(x - r * .3, y - r * .2, r * .28, r * .4, '#fff'); };
const shadow = (y, w) => { el(0, y, w, 7, 'rgba(60,24,20,.13)'); el(0, y, w * .7, 5, 'rgba(60,24,20,.14)'); };
// 기분마다 필요한 그림을 미리 준비해요.
export const warmMom = who => warm(['happy', 'give', 'look', 'sus', 'angry'].map(m => `mom_${who}_${m}`));
// 엄마. mood: happy 평소(소품) | give 용돈 봉투 | look 살펴보기 | sus 의심 | angry 화남
export function mom(x, y, s, mood, suit, who = 'ok') {
  const c = env.c, T = env.T, an = mood === 'angry', br = Math.sin(T * 3), m = an ? Math.sin(T * 34) * .9 : 0, sp = who === 'diet' && mood === 'happy' ? 2 : 1; c.save(); c.translate(x, y); c.scale(s, s); shadow(106, 38); c.translate(m, 107);
  c.rotate(an ? Math.sin(T * 26) * .012 : mood === 'look' ? -.05 + Math.sin(T * 2.6) * .035 : Math.sin(T * 1.9) * .022); c.scale(1 - br * .008 * sp, 1 + br * .014 * sp); c.translate(0, -107);
  if (!spr(c, `mom_${who}_${mood}`, -3, 26)) spr(c, 'mom_ok_' + mood, -3, 26);
  if (an) for (const q of [-1, 1]) for (const k of [0, .5]) { const o = (T * 1.5 + (q > 0 ? .25 : 0) + k) % 1; c.globalAlpha = (1 - o) * .9; el(q * (42 + o * 20), -30 - o * 24, 6 + o * 8, 5 + o * 7, '#fff'); c.globalAlpha = 1; }
  else if (mood === 'give') for (let i = 0; i < 3; i++) { const o = (T * .7 + i / 3) % 1; c.globalAlpha = Math.sin(o * PI); spark(-52 + [-20, 4, 16][i], 6 + [-10, -22, 8][i], 6, T); c.globalAlpha = 1; }
  else if (mood === 'happy' && who === 'drama') for (const q of [-1, 1]) { const o = (T * .8 + (q > 0 ? .5 : 0)) % 1; c.globalAlpha = Math.min(1, 2 - o * 2); drop(q * 18, 10 + o * 20, 3); c.globalAlpha = 1; }
  else if (mood === 'happy' && who === 'diet') { const o = (T * .9) % 1; c.globalAlpha = 1 - o; drop(-30, -14 + o * 24, 3); c.globalAlpha = 1; }
  else if (mood === 'happy' && who === 'boss') { const o = (T * .5) % 1; c.globalAlpha = (1 - o) * .8; el(20 + o * 14, 14 + o * 3, 4 + o * 5, 3 + o * 4, '#fff'); c.globalAlpha = 1; }
  else if (mood === 'happy' && who === 'lotto') for (let i = 0; i < 3; i++) { const o = (T * .9 + i / 3) % 1; c.globalAlpha = Math.sin(o * PI); spark(-46 + i * 14, -6 - i * 9, 6, T * 2); c.globalAlpha = 1; }
  if (suit) { c.beginPath(); c.arc(0, -8, 56, 0, 7); const g = c.createRadialGradient(-16, -28, 8, 0, -8, 56); g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(.75, 'rgba(190,230,255,.16)'); g.addColorStop(1, 'rgba(160,210,255,.6)'); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke(); c.lineCap = 'round'; c.beginPath(); c.arc(0, -8, 46, 3.6, 4.4); c.lineWidth = 5; c.stroke(); el(0, 46, 34, 7, '#DCE4F2', 2); }
  c.restore(); }
// 할머니. hold: 손에 든 반찬을 그리는 함수. 없으면 보따리를 들고, null이면 빈손으로 손을 흔들어요.
export function gran(x, y, hold) { const c = env.c, T = env.T, br = Math.sin(T * 2.6); c.save(); c.translate(x, y); shadow(101, 40); c.translate(0, 103); c.rotate(Math.sin(T * 2.1) * (hold === null ? .05 : .028)); c.scale(1 - br * .008, 1 + br * .014); c.translate(0, -103); spr(c, hold ? 'gran_hold' : hold === null ? 'gran_wave' : 'gran_bag', -3, 22); if (hold) { c.save(); c.translate(-38, 36 + br * 1.5); hold(); c.restore(); } c.restore(); }
// 아빠. mode: snack 안주 찾기 | push 냉장고 밀기, d: 보는 쪽, ouch: 맞은 정도
export function dad(x, y, s, T, mode = 'snack', d = 1, ouch = 0) { const c = env.c, p = mode === 'push', br = Math.sin(T * 5); c.save(); c.translate(x, y); c.scale(s * d, s); shadow(95, 40); c.translate(0, 96); c.rotate(p ? .13 + Math.sin(T * 12) * .02 : -ouch * .24 + Math.sin(T * 9) * .04 * (ouch ? 0 : 1)); c.scale(1 - br * .01, 1 + br * .016); c.translate(0, -96); spr(c, 'dad_' + (p ? 'push' : ouch > .05 ? 'ouch' : 'snack'), -3, 15);
  if (p || ouch) for (const q of [0, .5]) { const o = (T * 1.4 + q) % 1; c.globalAlpha = 1 - o; drop(-34 - o * 16, -26 + o * 12 + q * 18, 3.2); c.globalAlpha = 1; } else { const o = T * 1.2 % 1; c.globalAlpha = 1 - o * .7; drop(8, 16 + o * 9, 2.2); c.globalAlpha = 1; }
  c.restore(); }
// 동생. 공룡 옷을 입고 팔을 쭉 뻗어요.
export function bro(x, y, dir, t, tx, ty) { const c = env.c, T = env.T, q = Math.max(0, Math.min(1, (t - .3) / 2.7)), px = x + (tx - x) * q, py = y + (ty - y) * q, G = '#55C86A'; c.save(); c.lineCap = c.lineJoin = 'round';
  c.save(); c.translate(x, y); c.scale(dir, 1); shadow(73, 36); c.translate(0, 74); c.rotate(Math.sin(T * 4) * .04 + .03); c.scale(1, 1 + Math.sin(T * 7) * .018); c.translate(0, -74); spr(c, q > .72 ? 'bro_1' : 'bro_0', -6, 15, 1.04); c.restore();
  const ax = x + dir * 22, ay = y + 36, bx = (ax + px) / 2, by = (ay + py) / 2 + 12 * (1 - q); pipe(16, G, ax, ay, bx, by, px, py); c.translate(px, py); c.rotate(Math.atan2(py - by, px - bx)); const o = 5 + Math.sin(T * 14) * 3; for (const a of [-1, 0, 1]) pipe(6.4, SKIN, 3, a * 5, 9, a * 8, 15, a * o); el(1, 0, 9.5, 9.5, SKIN, 2); el(-8, 0, 5, 10, '#3E9E52', 2); c.restore(); }
