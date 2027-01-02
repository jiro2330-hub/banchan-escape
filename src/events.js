// 판 중간에 튀어나오는 돌발 이벤트. g에는 게임 쪽 기능이 들어 있어요.
// block: 이벤트에 집중하는 동안 시계가 거의 멈추고 다른 방해꾼은 쉬어요.
import { bind } from './i18n.js';
import { OL, FONT, env, rr, fs, el, ln, draw, dad } from './draw.js';
const W = 390, R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], cl = (v, a, b) => v < a ? a : v > b ? b : v;
const text = (c, g, s, x, y, z, col = '#191F28', w = 800) => { s = g.tr(s); c.font = `${w} ${z}px ${FONT}`; const k = Math.min(1, 300 / c.measureText(s).width); if (k < 1) c.font = `${w} ${z * k}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.textBaseline = 'alphabetic'; };
const inside = g => g.foods().filter(f => f.st === 'in' && !f.h), floor = g => g.foods().filter(f => f.st === 'run' && f.k !== 'melon');
const ring = (c, x, y, r, w, col) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
export const EVS = {
  strike: { n: '반찬 파업', how: '원이 겹칠 때 눌러서 협상하세요', block: 1, dur: 6, ok: g => inside(g).length > 1,
    init(e, g) { e.hit = 0; e.i = 0; e.done = {}; env.band = true; inside(g).forEach((f, i) => g.say(f, pick(['실온 보장하라!', '칸 좁아서 못 살겠다!', '야간 수당 지급하라!', '문 살살 닫아라!', '엄마는 각성하라!']), 1 + i * .5)); },
    step(e, g, dt) { e.beat = e.t / 1.1; if (Math.random() < dt * 2.2) { const f = pick(inside(g)); if (f) { f.sq = 1; g.say(f, pick(['단결! 투쟁!', '물러서지 않는다!', '우리도 쉬고 싶다!']), .9); } } if (e.t >= 5.6) return e.hit >= 3; },
    tap(e, g) { const k = Math.round(e.beat), off = Math.abs(e.beat - k); if (k < 1 || k > 5 || e.done[k]) return true; e.done[k] = off < .24 ? 1 : 2; if (off < .24) { e.hit++; g.pop('좋아!', W / 2, g.F.floor - 20, '#7DF0A8', 32); g.sfx.coin(); g.hap('success'); } else { g.pop('삐끗!', W / 2, g.F.floor - 20, '#FF5A5A', 30); g.sfx.no(); } return true; },
    draw(e, g, c) { const x = W / 2, y = (g.F.floor + g.H()) / 2, b = e.beat || 0; rr(40, y - 78, 310, 156, 28); fs('rgba(255,255,255,.95)', 3.5); ring(c, x, y - 6, 34, 9, '#F04452'); if (b < 5.4) ring(c, x, y - 6, 34 + ((Math.ceil(b - .25) - b)) * 62, 5, '#191F28'); for (let i = 1; i < 6; i++) el(x - 80 + (i - 1) * 40, y + 56, 9, 9, e.done[i] === 1 ? '#3FD07F' : e.done[i] === 2 || b > i + .3 ? '#F04452' : '#E5E8EB', 2.4); },
    end(e, g, ok) { env.band = false; if (ok) { g.coin(10); g.pop('협상 타결!', W / 2, g.F.y + 60, '#7DF0A8', 42); g.sfx.win(); } else { g.pop('협상 결렬!', W / 2, g.F.y + 60, '#FF5A5A', 42); g.sfx.sad(); inside(g).sort(() => Math.random() - .5).slice(0, 3).forEach(f => { g.eject(f, false); f.lie = 3.5; g.say(f, '배 째라!', 2); }); } } },
  tilt: { n: '아빠가 냉장고를 옮겨요', how: '기우는 반대쪽을 눌러 균형을 잡으세요', block: 1, dur: 6, ok: g => inside(g).length > 1,
    init(e, g) { e.a = 0; e.v = R(0, 1) < .5 ? .5 : -.5; e.push = 0; },
    step(e, g, dt) { e.v += (e.a * 2.4 + Math.sin(e.t * 2.3 + 1) * .9) * dt; if (g.tiltX() !== null) e.v -= cl(g.tiltX() / 25, -1, 1) * 3 * dt; e.a += e.v * dt; g.tilt(e.a * .2); inside(g).forEach(f => { f.dx = e.a * 22; f.a = e.a * .5; }); if (Math.random() < dt * 2) { const f = pick(inside(g)); if (f) g.say(f, pick(['쏠린다아!', '아빠 살살!', '멀미 나!', '와르르!']), .8); } if (Math.abs(e.a) > 1) return false; if (e.t > 5.4) return true; },
    tap(e, g, p) { const d = p.x < W / 2 ? -1 : 1; e.v = e.v * .45 + d * .62; e.push = d; g.sfx.push(); g.hap('tap'); return true; },
    draw(e, g, c) { const y = g.F.floor + 62; c.save(); rr(W / 2 - 120, y, 240, 26, 13); fs('#fff', 3.5); for (const q of [-1, 1]) { c.fillStyle = '#FF6B6B'; c.fillRect(q < 0 ? W / 2 - 112 : W / 2 + 62, y + 6, 50, 14); } el(W / 2 + e.a * 104, y + 13, 17, 17, '#3182F6', 3.5); c.restore(); for (const q of [-1, 1]) { const on = e.a * q < -.12, x = W / 2 + q * 118, yy = y + 92; c.globalAlpha = on ? 1 : .5; rr(x - 46, yy - 32, 92, 64, 22); fs(on ? '#FFD23F' : '#fff', 3.5); c.beginPath(); c.moveTo(x + q * 17, yy); c.lineTo(x - q * 11, yy - 17); c.lineTo(x - q * 11, yy + 17); c.closePath(); fs(OL, 0); c.globalAlpha = 1; } dad(e.a > 0 ? 26 : W - 26, g.F.floor - 46, .8, e.t); },
    end(e, g, ok) { g.tilt(0); inside(g).forEach(f => { f.dx = 0; f.a = 0; }); if (ok) { g.coin(10); g.pop('균형 완벽!', W / 2, g.F.y + 60, '#7DF0A8', 42); g.sfx.win(); } else { g.sfx.bam(); g.shake(18); inside(g).sort(() => Math.random() - .5).slice(0, 3).forEach(f => { g.eject(f); g.say(f, '와르르!', 1.5); }); g.pop('쏟아졌다!', W / 2, g.F.y + 60, '#FF5A5A', 42); } } },
  party: { n: '반찬 댄스파티', how: '두드리는 만큼 용돈이 나와요!', block: 1, dur: 4.6, ok: () => true,
    init(e, g) { e.c = 0; env.party = true; g.foods().forEach(f => g.say(f, pick(['둠칫!', '두둠칫!', '오예!', '흔들어!']), 1.5)); },
    step(e, g, dt) { if (Math.random() < dt * 6) { const f = pick(g.foods().filter(q => ['in', 'run'].includes(q.st))); if (f) f.sq = 1; } if (Math.floor(e.t * 4) !== Math.floor((e.t - dt) * 4)) g.sfx.thud(); if (e.t > 4.2) return true; },
    tap(e, g, p) { if (e.c < 25) { e.c++; g.coin(1); } g.puff(p.x, p.y, pick(['#FF5A5A', '#FFC42E', '#3FD07F', '#4FA3FF']), 5); g.pop('+1', p.x, p.y - 20, '#FFE14D', 24); g.sfx.put(e.c % 12); g.hap('tap'); return true; },
    draw(e, g, c) { for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = .28; c.translate(W / 2, -10); c.rotate(Math.sin(e.t * 2 + i) * .5 + (i - 2.5) * .2); c.fillStyle = ['#FF5A5A', '#FFC42E', '#3FD07F', '#4FA3FF', '#B678F0', '#FF8AC0'][i]; c.beginPath(); c.moveTo(0, 0); c.lineTo(-70, g.H() + 40); c.lineTo(70, g.H() + 40); c.fill(); c.restore(); } const y = g.F.st + 118; ln(3, W / 2, -5, W / 2, y - 26); el(W / 2, y, 28, 28, '#DDE6F0', 3.5); for (let i = 0; i < 12; i++) el(W / 2 - 17 + (i % 4) * 11.5, y - 12 + (i / 4 | 0) * 12, 4, 4, ['#FF8AC0', '#4FA3FF', '#FFE14D', '#fff'][(i + (e.t * 8 | 0)) % 4]); },
    end(e, g) { env.party = false; g.pop(g.L(`용돈 +${e.c}`, `+${e.c} COINS`), W / 2, g.F.y + 60, '#FFE14D', 40); } },
  giant: { n: '반찬이 커졌어요', how: '너무 커서 천천히 움직여요', dur: 9, ok: g => floor(g).some(f => f.w === 1),
    init(e, g) { e.f = pick(floor(g).filter(f => f.w === 1)); g.say(e.f, pick(['나 헬스 다녀!', '단백질 먹었다!', '벌크 업!']), 2.5); g.sfx.bam(); },
    step(e, g, dt) { const f = e.f; if (f.st !== 'run' && f.st !== 'held' && f.st !== 'fly') return true; f.big = Math.min(2.3, 1 + e.t * 3.2); if (e.t > 8.5) return true; if (e.t % 1.1 < dt && f.st === 'run') { g.shake(7); g.sfx.thud(); } },
    end(e, g) { e.f.big = 1; g.puff(e.f.x, e.f.y, '#fff', 14); } },
  clone: { n: '분신술', how: '진짜는 하나뿐이에요', dur: 12, ok: g => floor(g).some(f => !f.trash),
    init(e, g) { e.f = pick(floor(g).filter(f => !f.trash)); e.c = [0, 1, 2].map(i => ({ x: e.f.x, y: e.f.y, vx: R(70, 120) * (i % 2 ? 1 : -1), vy: R(-50, 50) })); g.say(e.f, '분신술!', 1.5); g.puff(e.f.x, e.f.y, '#fff', 24); g.sfx.whoosh(4); },
    step(e, g, dt) { if (!['run', 'fly'].includes(e.f.st) || e.t > 11.5) return true; for (const q of e.c) { q.x += q.vx * dt; q.y += q.vy * dt; if (q.x < 40 || q.x > W - 40) { q.vx *= -1; q.x = cl(q.x, 40, W - 40); } if (q.y < g.fMin() || q.y > g.fMax()) { q.vy *= -1; q.y = cl(q.y, g.fMin(), g.fMax()); } } },
    tap(e, g, p) { const i = e.c.findIndex(q => Math.hypot(p.x - q.x, p.y - q.y) < 40), f = e.f; if (i < 0 || Math.hypot(p.x - f.x, p.y - f.y) < Math.hypot(p.x - e.c[i].x, p.y - e.c[i].y)) return false; const q = e.c[i]; g.puff(q.x, q.y, '#fff', 16); g.pop(pick(['가짜지롱!', '속았지?', '꽝!']), q.x, q.y - 30, '#FF8FA3', 26); g.sfx.no(); e.c.splice(i, 1); return true; },
    draw(e, g, c) { for (const q of e.c) draw({ ...e.f, x: q.x, y: q.y, st: 'run', big: 1, face: q.vx > 0 ? 1 : -1, sayT: 0 }); },
    end(e, g) { e.c.forEach(q => g.puff(q.x, q.y, '#fff', 12)); } },
  float: { n: '중력이 사라졌어요', how: '둥둥 떠다니는 반찬을 잡으세요', dur: 8, ok: g => floor(g).length > 1,
    init(e, g) { e.m = new Map(); g.sfx.freeze(); },
    step(e, g, dt) { const up = g.F.st + 130; for (const f of floor(g)) { let v = e.m.get(f.id); if (!v) e.m.set(f.id, v = { x: R(-26, 26), y: R(-70, -30), a: R(-1.5, 1.5) }); f.x += v.x * dt; f.y += v.y * dt; f.a += v.a * dt; if (f.x < 40 || f.x > W - 40) v.x *= -1; if (f.y < up) v.y = Math.abs(v.y); if (f.y > g.fMax()) v.y = -Math.abs(v.y); f.x = cl(f.x, 40, W - 40); f.tx = f.x; f.ty = f.y; if (Math.random() < dt * .12) g.say(f, pick(['나 우주인이야?', '둥둥~', '멀미…', '내려 줘!']), 1.4); } if (e.t > 7.5) return true; },
    end(e, g) { floor(g).forEach(f => { g.eject(f, false); }); g.sfx.bam(); } },
  dad: { n: '아빠가 안주를 찾아요', how: '아빠를 마구 눌러서 돌려보내세요', block: 1, dur: 6, ok: g => inside(g).length > 0,
    init(e, g) { e.hp = 9; e.x = -60; e.f = pick(inside(g)); g.say(e.f, '나는 안주가 아니야!', 2.5); },
    step(e, g, dt) { const to = g.F.x - 6; e.x += (Math.min(to, -60 + e.t * 62) - e.x) * Math.min(1, dt * 8); if (e.hp <= 0) return true; if (e.t > 5.4) return false; },
    tap(e, g, p) { if (p.x < e.x + 90 && p.y > g.F.y + 20) { e.hp--; e.x -= 24; e.t = Math.max(.3, e.t - .32); g.sfx.push(); g.hap('tap'); g.puff(e.x + 30, p.y, '#fff', 4); g.pop(pick(['으윽!', '딱 하나만!', '아이참!']), 90, g.F.floor - 150, '#fff', 24); } return true; },
    draw(e, g, c) { dad(e.x + 22, g.F.floor - 72, 1.35, e.t); rr(14, g.F.floor + 26, 150, 18, 9); fs('#fff', 3); rr(17, g.F.floor + 29, Math.max(8, 144 * cl(e.hp / 9, 0, 1)), 12, 6); fs('#F04452', 0); g.bub('맥주 안주 없나~', e.x + 60, g.F.floor - 126); },
    end(e, g, ok) { if (ok) { g.coin(10); g.pop('방어 성공!', W / 2, g.F.y + 60, '#7DF0A8', 42); g.sfx.win(); } else { const f = e.f; if (f.st === 'in') { g.eject(f, false); g.say(f, '한 입 먹혔어…', 2.2); g.penalty(3, f.x, f.y, '아빠가 한 입 먹고 갔어요'); } } } },
  call: { n: '엄마한테 전화가 왔어요', how: '들키지 않을 대답을 고르세요', block: 1, dur: 7, ok: () => true,
    init(e, g) { const q = pick([['지금 뭐 하니?', '공부하고 있어요!', '냉장고 비웠어요!'], ['왜 이렇게 시끄러워?', '텔레비전 소리예요', '달걀이 소리 질러요'], ['냉장고 안 열었지?', '물만 마셨어요', '다 나와서 놀아요'], ['밥은 먹었어?', '네, 먹었어요!', '밥이 도망갔어요'], ['숨소리가 왜 그래?', '운동했어요!', '우유랑 싸웠어요']]); e.q = q[0]; e.sw = Math.random() < .5; e.o = e.sw ? [q[2], q[1]] : [q[1], q[2]]; e.good = e.sw ? 1 : 0; g.hap('wiggle'); },
    step(e, g, dt) { if (e.t < 1 && e.t % .25 < dt) g.sfx.tap(); if (e.pick !== undefined) { e.w = (e.w || 0) + dt; if (e.w > .8) return e.pick === e.good; } else if (e.t > 6.5) return false; },
    tap(e, g, p) { if (e.pick !== undefined) return true; const y = g.H() * .5; for (const i of [0, 1]) if (p.y > y + i * 66 - 4 && p.y < y + i * 66 + 60) { e.pick = i; g.sfx.put(); } return true; },
    draw(e, g, c) { const H = g.H(), y = H * .5; c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(-20, -20, W + 40, H + 40); rr(36, y - 168, W - 72, 318, 30); fs('#1B1E26', 4); g.mom(W / 2, y - 108 + Math.sin(e.t * 30) * (e.t < 1 ? 3 : 0), .5, e.pick !== undefined && e.pick !== e.good ? 'angry' : 'happy'); text(c, g, e.q, W / 2, y - 32, 21, '#fff'); for (const i of [0, 1]) { rr(56, y + i * 66, W - 112, 54, 18); fs(e.pick === undefined ? '#fff' : e.pick === i ? (i === e.good ? '#3FD07F' : '#FF6B6B') : '#8B95A1', 3); text(c, g, e.o[i], W / 2, y + i * 66 + 28, 17); } },
    end(e, g, ok) { if (ok) { g.time(5); g.coin(6); g.pop('엄마가 안심했어요', W / 2, g.F.y + 60, '#7DF0A8', 32); g.sfx.coin(); } else { g.penalty(4, W / 2, g.F.y + 120, '엄마가 더 빨리 와요!'); g.sfx.mom(); } } },
  tag: { n: '얼음땡', how: '다들 얼었어요. 지금이에요!', dur: 6, ok: g => floor(g).length > 1,
    init(e, g) { g.freeze(5.5); g.sfx.freeze(); floor(g).forEach(f => g.say(f, '얼음!', 1.2)); }, step(e) { if (e.t > 5.4) return true; }, end(e, g) { floor(g).forEach(f => g.say(f, '땡!', 1)); } },
  fly: { n: '파리가 들어왔어요', how: '파리를 세 번 눌러 잡으세요', dur: 8, ok: () => true,
    init(e, g) { e.hp = 3; e.x = W / 2; e.y = g.F.floor + 60; e.p = 0; },
    step(e, g, dt) { e.p += dt; const k = e.p * 1.25; e.x = W / 2 + Math.sin(k * 2.1) * 130 + Math.sin(k * 7) * 14; e.y = g.F.floor + 40 + Math.cos(k * 2.9) * 130 + Math.cos(k * 9) * 10; e.y = Math.min(e.y, g.fMax()); if (e.hp <= 0) return true; if (e.t > 7.6) return false; if (Math.random() < dt * .8) { const f = pick(floor(g)); if (f) g.say(f, pick(['저리 가!', '나 상한 거 아니야!', '으, 파리!']), 1); } },
    tap(e, g, p) { if (Math.hypot(p.x - e.x, p.y - e.y) > 46) return false; e.hp--; e.p += 1.3; g.sfx.punch(); g.hap('tap'); g.pop(e.hp ? '스쳤다!' : '철썩!', e.x, e.y - 24, '#FFE14D', 28); return true; },
    draw(e, g, c) { c.save(); c.translate(e.x, e.y); for (const q of [-1, 1]) { c.save(); c.rotate(q * (.5 + Math.sin(e.t * 70) * .3)); el(0, -15, 7, 15, 'rgba(210,235,255,.85)', 2); c.restore(); } el(0, 0, 13, 11, '#3A3A48', 2.8); for (const q of [-1, 1]) el(q * 6, -5, 5.5, 6, '#F04452', 2); c.restore(); },
    end(e, g, ok) { if (ok) { g.coin(8); g.puff(e.x, e.y, '#3A3A48', 14); } else g.penalty(2, e.x, e.y, '파리가 여기저기 앉았어요'); } },
  bag: { n: '복면 반찬왕', how: '봉투를 벗기기 전에는 아무도 몰라요', dur: 11, ok: g => floor(g).length > 2,
    init(e, g) { env.bag = true; g.sfx.whoosh(2); floor(g).forEach(f => g.say(f, pick(['나는 누구일까?', '맞혀 봐!', '비밀이야']), 2)); }, step(e, g) { if (e.t > 10.5 || !floor(g).length) return true; }, end(e, g) { env.bag = false; floor(g).forEach(f => { g.puff(f.x, f.y, '#C99A63', 8); g.say(f, '짜잔!', 1); }); } },
  flip: { n: '세상이 뒤집혔어요', how: '거꾸로 된 냉장고에 넣으세요', dur: 8, ok: g => !g.mini(),
    init(e, g) { g.flip(true); g.sfx.whoosh(0); }, step(e) { if (e.t > 7.6) return true; }, end(e, g) { g.flip(false); g.sfx.whoosh(5); } }
};
bind(EVS);
let deck = [];
export function draft(g) { if (!deck.length) deck = Object.keys(EVS).sort(() => Math.random() - .5); const i = deck.findIndex(k => EVS[k].ok(g)); return i < 0 ? null : deck.splice(i, 1)[0]; }
export function banner(c, g, e, t) { // 돌발! 안내 띠
  const V = EVS[e.k], q = cl(t / .16, 0, 1), o = cl((1.25 - t) / .16, 0, 1), y = g.H() * .4, x = (1 - q) * -W + (1 - o) * W; c.save(); c.translate(x, 0); c.rotate(-.05); c.fillStyle = OL; c.fillRect(-60, y - 62, W + 140, 124); c.fillStyle = '#FFD23F'; c.fillRect(-60, y - 55, W + 140, 110); c.fillStyle = OL; for (let i = -2; i < 16; i++) { c.beginPath(); c.moveTo(i * 30, y - 55); c.lineTo(i * 30 + 15, y - 55); c.lineTo(i * 30 + 7, y - 45); c.lineTo(i * 30 - 8, y - 45); c.fill(); c.beginPath(); c.moveTo(i * 30, y + 45); c.lineTo(i * 30 + 15, y + 45); c.lineTo(i * 30 + 7, y + 55); c.lineTo(i * 30 - 8, y + 55); c.fill(); } text(c, g, g.L(`돌발! ${V.n}`, `SURPRISE! ${V.n}`), W / 2 + 12, y - 12, 30, '#E0263A', 900); text(c, g, V.how, W / 2 + 12, y + 22, 16); c.restore(); }
