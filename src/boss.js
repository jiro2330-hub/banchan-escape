// 10단계마다 나오는 보스. 반찬을 다 넣으면 문을 닫기 직전에 나타나요.
// 흐름: 보스가 냉장고로 공격을 날려요(눌러서 막기) → 지쳐서 어질어질해요(마구 눌러서 때리기) → 반복
import { bind } from './i18n.js';
import { OL, rr, fs, el } from './draw.js';
import { spr } from './sprite.js';
const W = 390, R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], cl = (v, a, b) => v < a ? a : v > b ? b : v;
// 한 줄 더하면 보스가 늘어나요. 그림은 bossArt에, 움직임은 shotPos에 더해요.
export const BOSSES = {
  mold: { n: '곰팡이 대왕', bio: '3년 지난 우유가 낳고 식빵이 키웠어요.', col: '#8FC077', hi: ['이 냉장고는 내가 접수한다!', '나는 번식한다, 고로 존재한다'], atk: ['포자 받아라!', '퍼져라 퍼져!'], tired: ['헉헉… 잠깐만', '환기하지 마…'], hurt: ['악!', '락스는 반칙!', '내 포자!'], bye: '햇볕이… 싫어…' },
  rice: { n: '찬밥 유령', bio: '아무도 안 먹어서 한이 맺혔어요.', col: '#DCE6FF', hi: ['왜 나만 남겼어…', '어제도 찬밥, 오늘도 찬밥…'], atk: ['밥풀 붙어라~', '한 톨도 남기지 마!'], tired: ['배고파서 어지러워…', '김이라도 줘…'], hurt: ['볶지 마!', '뭉개진다!', '누룽지 된다!'], bye: '볶음밥으로… 태어날게…' },
  gnat: { n: '초파리 장군', bio: '바나나 껍질 하나로 군대를 만들었어요.', col: '#C98BFF', hi: ['전군, 냉장고로 돌격!', '과일은 우리가 지킨다!'], atk: ['제1부대 출격!', '빙글빙글 작전!'], tired: ['날개에 쥐 났다!', '보급이 끊겼다…'], hurt: ['반칙이다!', '전기 파리채는 안 돼!', '윽, 후퇴?'], bye: '식초를… 조심해라…' }
};
bind(BOSSES);
export const bossOf = no => no >= 0 && no % 10 === 9 ? Object.keys(BOSSES)[((no + 1) / 10 - 1) % 3] : null;
// 보스 그림. hit는 맞아서 움찔하는 정도, tired면 눈이 빙글빙글 돌아요.
export function bossArt(c, k, x, y, s, T, tired = false, hit = 0) {
  c.save(); c.translate(x + Math.sin(T * 60) * hit * 7, y); c.scale(s * (1 + hit * .16), s * (1 - hit * .16));
  if (k === 'gnat') for (const q of [-1, 1]) { c.save(); c.rotate(q * (.75 + (tired ? .5 : Math.sin(T * 46) * .28))); const g = c.createLinearGradient(0, -94, 0, -18); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(170,205,255,.75)'); c.beginPath(); c.ellipse(0, -56, 19, 38, 0, 0, 7); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(120,130,210,.6)'; c.stroke(); c.restore(); }
  c.save(); c.translate(0, 50); c.scale(1 + Math.sin(T * 3) * .015, 1 - Math.sin(T * 3) * .02); c.rotate(tired ? Math.sin(T * 3) * .06 : Math.sin(T * 2) * .02); c.translate(0, -50); if (k === 'rice' && !tired) c.globalAlpha = .94; spr(c, 'b_' + k); c.globalAlpha = 1;
  // 얼굴
  const red = k === 'gnat', ey = k === 'rice' ? -10 : -6; for (const q of [-1, 1]) { const r = red ? 15 : 13; el(q * 18, ey, r, r + 1, red ? '#F0364A' : '#fff', 2.4); if (tired) { c.beginPath(); for (let i = 0; i < 22; i++) { const a = i * .55 + T * 9, z = i * .5; c[i ? 'lineTo' : 'moveTo'](q * 18 + Math.cos(a) * z, ey + Math.sin(a) * z); } c.lineWidth = 2.4; c.strokeStyle = red ? '#fff' : '#3A2030'; c.stroke(); } else { const X = q * 18 + Math.sin(T * 2) * 3 - q * 2; el(X, ey + 2, 7, 8.2, '#2A171D'); el(X - 2, ey - 1, 2.5, 2.8, '#fff'); el(X + 2.4, ey + 5, 1.1, 1.1, '#fff'); c.beginPath(); c.moveTo(q * 33, ey - 20); c.quadraticCurveTo(q * 20, ey - 17, q * 6, ey - 9); c.lineWidth = 6; c.strokeStyle = { mold: '#35662A', rice: '#5E6B86', gnat: '#3A1F5C' }[k]; c.stroke(); } el(q * 35, ey + 20, 6, 3.6, 'rgba(255,90,110,.4)'); }
  if (tired) { el(0, 20, 9, 6, '#8A1F36'); el(4, 26, 5, 7, '#FF7D8C', 1.6); } else { const o = Math.sin(T * 9) * 2; c.beginPath(); c.moveTo(-19, 15); c.quadraticCurveTo(0, 21 + o, 19, 15); c.quadraticCurveTo(0, 44 + o, -19, 15); c.closePath(); c.fillStyle = '#8A1F36'; c.fill(); c.save(); c.clip(); el(0, 33 + o, 9, 6, '#FF7D8C'); c.fillStyle = '#fff'; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 12, 15); c.lineTo(q * 7.5, 26); c.lineTo(q * 3, 17); c.fill(); } c.restore(); }
  c.restore(); c.restore();
}
function shot(c, k, q, T) { c.save(); c.translate(q.px, q.py); c.rotate(T * 5 + q.s); if (k === 'mold') { for (let i = 0; i < 6; i++) { const a = i * 1.047; el(Math.cos(a) * 13, Math.sin(a) * 13, 6, 6, '#6FA356', 2); } el(0, 0, 14, 14, '#A9DB8C', 2.6); } else if (k === 'rice') { el(0, 0, 21, 12, '#fff', 3.2); el(-5, -4, 6, 2.6, '#DCE6FF'); } else { c.rotate(-T * 5 - q.s); for (const z of [-1, 1]) { c.save(); c.rotate(z * (.6 + Math.sin(T * 60) * .3)); el(0, -15, 7, 14, 'rgba(215,238,255,.9)', 2); c.restore(); } el(0, 2, 13, 11, '#6B4A8C', 2.6); for (const z of [-1, 1]) el(z * 5, -1, 4.5, 5, '#F04452', 1.6); } c.restore(); }
const shotPos = (k, q) => { const u = q.u, x = q.x0 + (q.x1 - q.x0) * u, y = q.y0 + (q.y1 - q.y0) * u; if (k === 'rice') { q.px = x + Math.sin(u * 9 + q.s) * 44; q.py = y; } else if (k === 'gnat') { q.px = x + Math.cos(u * 15 + q.s) * 34; q.py = y + Math.sin(u * 15 + q.s) * 26; } else { q.px = x + Math.sin(u * 5 + q.s) * 16; q.py = y; } q.px = cl(q.px, 26, W - 26); };
const home = g => (g.F.floor + g.H()) / 2 + 2, LEAK = 4;
const wave = (e, g) => { e.mode = 'atk'; e.m = 0; e.left = Math.min(9, 4 + e.round + e.lv); e.next = .35; e.lines = 0; g.bossSay(pick(BOSSES[e.id].atk)); };
// 돌발 이벤트와 같은 모양이라 events.js의 EVS에 함께 들어가요. solo는 무작위로 뽑히지 않는다는 뜻이에요.
export const KING = { n: '보스 등장', how: '공격은 눌러서 막고, 어지러워하면 마구 때려요!', block: 1, solo: 1, ok: g => !!g.king(),
  init(e, g) { e.id = g.king(); e.lv = Math.min(4, Math.floor(g.no() / 30)); e.max = e.hp = 32 + e.lv * 5; e.leak = 0; e.round = 0; e.shots = []; e.x = W / 2; e.y = home(g); e.hit = 0; e.sayT = 0; e.mode = 'in'; e.m = 0; g.shake(16); g.sfx.mom(); g.hap('error'); g.bossSay(pick(BOSSES[e.id].hi), 1.8); },
  step(e, g, dt) {
    e.m += dt; e.hit = Math.max(0, e.hit - dt * 7); e.sayT -= dt; const B = BOSSES[e.id], roam = e.id === 'mold' ? 26 : e.id === 'rice' ? 84 : 66, sp = e.id === 'gnat' ? 2.1 : 1.3;
    e.x += (W / 2 + Math.sin(e.t * sp) * roam * (e.mode === 'dizzy' ? .45 : 1) - e.x) * Math.min(1, dt * 5); e.y = home(g) + Math.sin(e.t * 3) * 5;
    if (e.mode === 'bye') { if (e.m > 1.5) return e.won; return; }
    if (e.mode === 'in') { if (e.m > 1.5) wave(e, g); return; }
    if (e.mode === 'atk') { if (e.left > 0 && (e.next -= dt) <= 0) { e.left--; e.next = Math.max(.34, .62 - e.round * .05 - e.lv * .03); e.hit = .5; g.sfx.whoosh(e.left); e.shots.push({ x0: e.x, y0: e.y - 40, x1: R(g.F.x + 24, g.F.x + g.F.w - 24), y1: g.F.y + g.F.h * .72, u: 0, s: R(0, 6), v: 1 / Math.max(1.35, 2.1 - e.round * .12 - e.lv * .08) }); }
      if (!e.left && !e.shots.length) { e.mode = 'dizzy'; e.m = 0; g.sfx.boing(); g.hap('success'); g.pop('지금 때려요!', W / 2, g.F.floor - 70, '#FFE14D', 38); g.bossSay(pick(B.tired), 1.6); } }
    else if (e.m > 2.6) { e.round++; if (e.round > 5) { e.won = false; e.mode = 'bye'; e.m = 0; g.bossSay('오늘은 이만 봐준다!', 1.4); return; } wave(e, g); }
    for (const q of e.shots) { q.u += dt * q.v; shotPos(e.id, q); if (q.u >= 1) { q.dead = 1; e.leak++; g.shake(12); g.sfx.splat(); g.hap('error'); g.puff(q.px, q.py, B.col, 16); g.pop('뚫렸다!', q.px, q.py - 20, '#FF5A5A', 28); const A = g.foods().filter(f => f.st === 'in'); if (A.length) g.say(pick(A), pick(['으악!', '막아 줘!', '저것 좀 잡아!']), 1.2); } }
    e.shots = e.shots.filter(q => !q.dead); if (e.leak >= LEAK) { e.won = false; e.mode = 'bye'; e.m = 0; e.shots = []; g.bossSay('으하하! 다 나와라!', 1.4); }
  },
  tap(e, g, p) {
    if (e.mode === 'bye' || e.mode === 'in') return true; let b = null, d = 50; for (const q of e.shots) { const z = Math.hypot(p.x - q.px, p.y - q.py); if (z < d) { d = z; b = q; } }
    const B = BOSSES[e.id]; if (b) { b.dead = 1; e.shots = e.shots.filter(q => q !== b); g.puff(b.px, b.py, B.col, 10); g.pop(pick(['퍽!', '찰싹!', '막았다!']), b.px, b.py - 18, '#fff', 24); g.sfx.punch(); g.hap('tap'); hurt(e, g, 1); return true; }
    if (Math.hypot(p.x - e.x, (p.y - e.y) * .95) > 84) return true;
    if (e.mode === 'dizzy') { e.hit = 1; g.puff(p.x, p.y, pick(['#FFD23F', '#fff', B.col]), 6); g.pop(pick(['퍽!', '뿅!', '콰직!', '빠샤!']), p.x + R(-20, 20), p.y - 26, pick(['#FFE14D', '#FF8FA3', '#fff']), R(26, 38)); g.sfx.punch(); g.hap('tap'); g.shake(6); if (e.sayT <= 0) g.bossSay(pick(B.hurt), .7); hurt(e, g, 1); } else { g.sfx.no(); if (e.sayT <= 0) g.bossSay('안 아프지롱~', .8); } return true;
  },
  draw(e, g, c) {
    const B = BOSSES[e.id], grow = e.mode === 'in' ? cl(e.m / .5, 0, 1) : e.mode === 'bye' ? cl(1 - (e.m - .5) / .8, 0, 1) : 1, k = e.won && e.mode === 'bye' ? grow : 1, y = e.mode === 'bye' && !e.won ? e.y + (1 - grow) * 260 : e.y + (1 - (e.mode === 'in' ? grow : 1)) * 240;
    el(e.x, e.y + 62, 62 * k, 11, 'rgba(40,20,0,.25)'); if (k > .02) bossArt(c, e.id, e.x, y, 1.12 * k, e.t, e.mode === 'dizzy' || (e.mode === 'bye' && e.won), e.hit);
    if (e.mode === 'dizzy') for (let i = 0; i < 4; i++) { const a = e.t * 4 + i * 1.57; el(e.x + Math.cos(a) * 58, e.y - 66 + Math.sin(a) * 13, 6, 6, '#FFE14D', 2.2); }
    for (const q of e.shots) shot(c, e.id, q, e.t);
    const by = g.F.floor + 14; rr(36, by, 236, 22, 11); fs('#fff', 3.4); const w = 228 * cl(e.hp / e.max, 0, 1); if (w > 15) { rr(40, by + 4, w, 14, 7); fs('#F04452', 0); } g.text(c, B.n, 154, by + 12, 13, w > 150 ? '#fff' : OL);
    for (let i = 0; i < LEAK; i++) el(290 + i * 20, by + 11, 7.5, 7.5, i < LEAK - e.leak ? '#3FD07F' : '#8B95A1', 2.2); // 남은 방어 횟수
    if (e.say && e.sayT > 0) g.bub(e.say, e.x, y - 80);
  },
  end(e, g, ok) { if (ok) { g.coin(30); g.time(5); g.pop('보스 격파!', W / 2, g.F.y + 60, '#FFE14D', 50); g.sfx.win(); g.party(); g.boss(e.id); } else { if (!g.live()) return; g.pop('냉장고가 털렸다!', W / 2, g.F.y + 60, '#FF5A5A', 38); g.sfx.bam(); g.shake(20); const A = g.foods().filter(f => f.st === 'in' && f.k !== 'melon').sort(() => Math.random() - .5).slice(0, 3); A.forEach(f => g.eject(f)); } } };
function hurt(e, g, n) { e.hp -= n; if (e.hp > 0) return; e.won = true; e.mode = 'bye'; e.m = 0; e.shots = []; g.slow(.5); g.shake(28); g.sfx.perfect(); g.hap('confetti'); for (let i = 0; i < 4; i++) g.puff(e.x, e.y, ['#FFD23F', '#fff', BOSSES[e.id].col, '#FF5A36'][i], 10); g.bossSay(BOSSES[e.id].bye, 1.4); }
