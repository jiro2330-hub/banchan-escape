// 게임 규칙과 화면 그리기
import { FOODS, LOVE, FIGHT, STINK, MOMS, GRAN, ZONES, inspect, PLACES, MOODS, FRIDGES, SKINS, UPS, stage as getStage, endless } from './data.js';
import { t as tr, L, i18n } from './i18n.js';
import { scenery } from './scene.js';
import { BOSSES } from './boss.js';
import { EVS, draft, banner } from './events.js';
import { finger, card, spot, path } from './guide.js';
import { logo } from './logo.js';
import { caption, LINE, CAMS, PHOTO, pickCam } from './cine.js';
import { loading, LOAD } from './loading.js';
import { OL, FONT, env, c, setCtx, cl, rr, fs, el, ln, tone, panel, face, draw, cat as drawCat, bin as drawBin, magnet, rug, heart, brawl, goldEgg, doorArt } from './draw.js';
import { mom as drawMom, gran as drawGran, bro as drawBro, warmMom } from './family.js';
import { spr, warm } from './sprite.js';
import { snd, sfx, wake, HOME } from './audio.js';
import { P } from './platform.js';

const W = 390, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
export const F = { st: 0, sb: 0 };
export const G = { dock: 0, atHome: true, held: () => !!tip?.hold, state: 'home', stage: 0, tm: 0, lim: 60, miss: 0, combo: 0, best: 0, coins: 0, round: 0, stored: 0, foods: [], paused: false, skin: SKINS[0], hint: false, up: {}, cfg: null,
  onEnd() {}, load: null, onLoaded() {}, cine: true, photo: null, photoCap: '', pay: () => 0, onMom() {}, onLie(r, f) { f(null); }, trust: 50, insp: null, noev: false, smile: false, notip: false, isTip() { return false; }, gotTip() {}, isNew() { return false; }, onBond: () => false, fever: 0, stat() {}, onBoss() {}, onFood() {}, onHome() {} };
let cv, H = 760, S = 1, ctx, shade, sh, shake = 0, slow = 0, grid, held, ptr = { x: 195, y: 560, on: 0 }, door = 1, parts = [], pops = [], toast, titleT = -1, idleT = 0, knock = 0, adds = [], addT = 0, granT = -1, granK = '', granSay = '', catS, catT = 0, dark = 0, lastPut = -9, cfg, bump = 0, closeT = 0, timers = [], quake = 0, quakeT = 0, windT = 0, wind = 0, mom = null, splash = 0, peekK = [], trail = [], bonds = [], fights = [], settled = new Set(), gold = null, goldT = 0, fin = null, rec = [], recT = 0, mark1 = null, clip = null, rep = null, ev = null, kingDone = false, evT = 0, evN = 0, flipT = 0, flipOn = false, lean = 0, gamma = null, sw = 0, swDone = false, tip = null, want = [];
const bondOf = (T, a, b) => T.find(q => (q[0] === a && q[1] === b) || (q[1] === a && q[0] === b));
const HZ = .78, hx = x => G.hint ? x : 195 + (x - 195) * HZ, hy = y => G.hint ? y : F.bot + (y - F.bot) * HZ; // 홈에서는 냉장고를 조금 작게 그려요.
const up = k => G.up[k] || 0;

const josa = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? a : b);
const later = (f, ms) => timers.push({ f, t: ms / 1000 });
const hw = f => f.hw * env.Z * (f.big || 1), hh = f => f.hh * env.Z * (f.big || 1);
const edge = f => hw(f) + (G.state === 'home' ? 16 : 8);
const fMin = () => F.floor + 34, fMax = () => Math.max(F.floor + 44, H - F.sb - (G.state === 'home' ? (G.dock ? G.dock / S - F.sb + 44 : 236) : 112));
export function resize() {
  const r = cv.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  cv.width = sh.width = Math.round(r.width * d); cv.height = sh.height = Math.round(r.height * d); S = r.width / W; H = r.height / S;
  F.H = H; layout();
}
function layout() { // 냉장고 크기에 맞춰 칸과 반찬 크기를 정해요.
  const t = FRIDGES[cfg?.fridge || 'std']; F.cols = t.c; F.rows = t.r; F.bot = Math.round(G.atHome && G.dock ? Math.min(H * .625, H - G.dock / S - 112) : H * .625); // 홈에서는 아래 메뉴 위에 반찬이 설 자리를 남겨요.
  F.floor = F.bot - 6;
  F.rh = Math.min((F.bot - 16 - F.st - 124) / t.r, t.r < 3 ? 116 : 130); F.cw = Math.min(76, 320 / t.c); F.h = F.rh * t.r; F.w = F.cw * t.c; F.x = (W - F.w) / 2; F.y = F.bot - 16 - F.h; F.top = F.y - 20;
  F.bin = { x: 338, y: H - F.sb - 56 }; env.Z = cl(Math.min((F.rh - 12) / 86, F.cw / 74), .55, 1);
}
export function init(canvas) {
  cv = canvas; ctx = cv.getContext('2d'); setCtx(ctx); sh = document.createElement('canvas'); shade = sh.getContext('2d'); resize(); addEventListener('resize', resize);
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', e => { ptr = { ...pos(e), on: 1 }; trail.push({ x: ptr.x, y: ptr.y, t: performance.now() }); if (trail.length > 12) trail.shift(); if (held?.tap && Math.hypot(ptr.x - held.x, ptr.y - held.y) > 12) grab(held.f); });
  cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release); cv.addEventListener('contextmenu', e => e.preventDefault());
  let lt = 0; requestAnimationFrame(function loop(t) { let dt = Math.min(.04, (t - lt) / 1000 || 0); lt = t; if (G.load) { const a = G.load.t; G.load.t += dt * G.load.v; if (a < LOAD.lit && G.load.t >= LOAD.lit) P.haptic('error'); if (a < LOAD.out && G.load.t >= LOAD.out) G.onLoaded(); if (G.load.t >= LOAD.end) G.load = null; } if (!G.paused) { if (slow > 0) { slow -= dt; dt *= .3; } step(dt); } render(); requestAnimationFrame(loop); });
}
const mk = (k, i) => ({ k, id: i, ...FOODS[k], x: W / 2, y: F.y + F.h / 2, st: 'hid', t: 0, say: '', sayT: 0, mad: R(0, 2), face: 1, sq: 0, tx: 0, ty: 0, a: 0, taps: 0, melt: 0, shk: 0, meltMax: FOODS[k].melt });
function setup(s) { cfg = s; warm(['p_' + s.place]); warmMom(s.mm); G.foods = s.f.map(mk); layout(); grid = Array.from({ length: F.rows }, () => Array(F.cols).fill(null)); held = null; parts = []; pops = []; toast = null; adds = [...(s.add || [])]; addT = 10; granT = -1; catS = null; catT = 9; dark = 0; timers = []; env.party = env.close = env.dead = false; mom = null; quake = 0; quakeT = 8; windT = 4; wind = 0; splash = 0; G.cfg = s; bonds = []; fights = []; settled = new Set(); gold = null; goldT = (s.no === undefined || s.no > 1) && Math.random() < .45 ? R(5, 16) : 1e9; fin = null; G.fever = 0; trail = []; rec = []; mark1 = clip = rep = null; ev = null; kingDone = false; env.band = env.bag = false; flipT = 0; flipOn = false; lean = 0; tip = null; want = []; sw = 0; swDone = false; G.smile = false; G.insp = null; evT = R(3.5, 6.5); evN = s.no === undefined ? 1 : s.no < 2 ? 0 : s.no < 8 ? 1 : s.no < 30 ? 2 : 2 + (Math.random() < .5); /* 판마다 돌발 이벤트 횟수 */ G.photo = null; G.frozen = env.frozen = 0; lastPut = -9; slow = 0; snd.fast = false; }
export function home(stage) { G.stage = stage; G.atHome = true; setup({ ...getStage(stage), f: [], add: [] }); G.state = 'home'; door = 1; titleT = -1; idleT = 0; snd.song = HOME; snd.lv = 1;
  if (!G.hint) { const s = getStage(stage).f.filter(k => FOODS[k].w < 3 && k !== 'melon'); s.slice(0, 3).forEach((k, i) => { const f = mk(k, i); f.st = 'run'; f.x = f.tx = cl(100 + i * 95, edge(f), W - edge(f)); f.y = f.ty = R(fMin(), fMax()); G.foods.push(f); }); peekK = [3, 4, 5].map(i => s[i % s.length] || 'egg'); } snd.play = true; }
export function start(stage, bonus = 0) {
  G.atHome = false; G.stage = stage; G.tm = G.miss = G.combo = G.best = G.coins = G.stored = 0; G.round = stage < 0 ? 1 : 0; 
  setup(stage < 0 ? endless(1) : getStage(stage)); song(); G.lim = (stage < 0 ? 50 : Math.round(cfg.t * MOMS[cfg.mm].tf) + bonus + Math.round((G.trust - 50) / 10)) + up('late') * 2; burst(stage === 0);
}
const song = () => { snd.song = PLACES.find(p => p.id === cfg.place).song; };
let fresh = [];
function burst(title) {
  G.state = 'open'; fresh = [...new Set(cfg.f)].filter(k => G.isNew(k)).slice(0, 3).map(k => FOODS[k].name); snd.play = true; shake = 14; sfx.bam(); P.haptic('wiggle'); titleT = title ? 0 : -1; if (!title) splash = 1.9;
  G.foods.forEach((f, i) => later(() => { f.x = R(100, 290); f.y = R(F.y + 40, F.bot - 60); eject(f, i % 2 === 0); say(f, i % 3 ? pick(f.run) : '살려줘!', 1.7); }, i * 70));
  later(() => { G.state = 'play'; if (G.stage === 0 && lesson()) return; if (G.stage === 0) { note(L(`엄마: ${cfg.m}`, `Mom: ${cfg.m}`), 2.2); later(() => note('엄마가 오기 전에 냉장고에 숨겨요!', 4), 2300); } else if (!G.round) { note(L(`엄마: ${cfg.m}`, `Mom: ${cfg.m}`), 2.6); const ck = MOMS[cfg.mm].chk; if (ck) setTimeout(() => G.state === 'play' && note(L(`검사: ${ck.t}`, `Check: ${ck.t}`), 4), 2700); lesson(); } }, title ? 1700 : 1000);
}
/* 튜토리얼. guide: 따라 할 때까지 손가락이 보여 줘요(시계는 멈춤). ask: 처음 보는 것이 나오면 잠깐 멈추고 한 번만 설명해요. */
const guide = (k, s, o) => { if (G.notip || !G.isTip(k)) return false; tip = { k, s: tr(s), t: 0, ...o }; toast = null; return true; };
const ask = (k, s, pos, ok) => { if (G.notip || !G.isTip(k) || tip?.k === k || want.some(q => q.k === k)) return; want.push({ k, s: tr(s), pos, ok, t: 0, hold: 1 }); };
const free = w => { for (let r = F.rows - 1; r >= 0; r--) for (let i = 0; i + w <= F.cols; i++) { let ok = true; for (let j = 0; j < w; j++) if (grid[r][i + j]) ok = false; if (ok) return { x: F.x + (i + w / 2) * F.cw, y: F.y + (r + .6) * F.rh }; } return { x: 195, y: F.y + 60 }; };
const runner = ok => { const A = G.foods.filter(f => f.st === 'run' && (!ok || ok(f))); return A.sort((a, b) => Math.abs(a.x - 195) - Math.abs(b.x - 195))[0]; };
function lesson() {
  const n = () => G.foods.filter(f => f.st === 'in').length, drag = ok => { let f; return () => { if (!f || !['run', 'held', 'fly'].includes(f.st)) f = runner(ok); if (tip) tip.f = f; return f && { x: f.x, y: f.y }; }; };
  if (G.stage === 0) return guide('drag', '반찬을 꾹 누른 채로 냉장고에 넣어요', { act: 'drag', pos: drag(), to: () => free(1), done: () => n() > 0, next: () => guide('drag2', '잘했어요! 하나 더 넣어 볼까요?', { act: 'drag', pos: drag(), to: () => free(1), done: () => n() > 1, next: () => ask('clock', '이 시간이 다 되면 엄마가 와요. 그 전에 모두 숨겨요!', () => ({ x: 195, y: F.st + 32, r: 74 })) }) });
  if (G.stage === 1) { const h = () => later(() => guide('flick', '집으면 날개가 나오는 반찬은 위로 휙 던져 보세요', { act: 'flick', max: 14, pos: drag(f => !f.hv && !['tofu', 'cola'].includes(f.k)), done: () => G.foods.some(f => f.st === 'throw') }), 300); h(); }
  if (G.stage === 2) { guide('bin', '상한 우유는 쓰레기통으로 끌어요', { act: 'drag', max: 20, pos: drag(f => f.trash), to: () => ({ x: F.bin.x, y: F.bin.y - 50 }), done: () => !G.foods.some(f => f.trash && ['run', 'held', 'fly'].includes(f.st)), next: () => { const m = G.foods.find(f => f.st === 'cling'); if (m) guide('cling', '매달렸어요! 톡톡 눌러서 떼어 내요', { act: 'tap', max: 12, pos: () => ({ x: m.x, y: m.y }), done: () => m.st !== 'cling' }); ask('tools', '급할 때는 도구! 얼음은 5초 동안 멈추고, 시계는 10초를 늘려요', () => ({ x: 79, y: H - F.sb - 46, r: 78 }), () => !G.foods.some(f => f.st === 'cling')); } }); }
  const ck = MOMS[cfg.mm].chk; if (ck) ask('chk', L(`엄마가 이 칸을 검사해요. ${ck.t}!`, `Mom will check this shelf. ${ck.t}!`), () => ({ x: 195, y: F.y + ((ck.row < 0 ? F.rows - 1 : ck.row) + .5) * F.rh, r: 92 }));
  return false;
}
function tipStep(dt) { // 참이면 게임이 잠깐 멈춰요.
  if (tip) { tip.t += dt; if (tip.hold) return true; if (tip.done() || tip.t > (tip.max || 1e9)) { const q = tip, ok = q.done(); tip = null; G.gotTip(q.k); if (ok && q.k !== 'mash') { pop('잘했어요!', W / 2, F.y + F.h * .5, '#7DF0A8', 40); sfx.love(); } q.next?.(); } return false; }
  if (!want.length || held || ev || splash > 0 || titleT >= 0 && titleT < 2.3 || G.state !== 'play') return false; for (const q of want) q.t += dt; want = want.filter(q => q.t < 7); const i = want.findIndex(q => q.t > .4 && (!q.ok || q.ok())); if (i < 0) return false; tip = want.splice(i, 1)[0]; tip.t = 0; G.gotTip(tip.k); sfx.coin(); P.haptic('tap'); toast = null; return true;
}
function tipDraw() {
  const p = tip.pos(); if (!p) return; const T = tip.t; if (tip.hold) { spot(c, H, p.x, p.y, p.r || 60, T); const low = p.y < H * .48, h = 110; card(c, tip.s, low ? p.y + (p.r || 60) + 26 : Math.max(F.st + 70, p.y - (p.r || 60) - h - 14), tr('눌러서 계속')); return; }
  const u = T % 1.9 / 1.9, e = q => q * q * (3 - 2 * q); let x = p.x, y = p.y, pr = 0; if (!(held && tip.act !== 'tap')) { if (tip.act === 'drag') { const q = tip.to(); path(c, p.x, p.y, q.x, q.y); const k = e(cl((u - .25) / .5, 0, 1)); x += (q.x - x) * k + Math.sin(k * 3.14) * 17; y += (q.y - y) * k; pr = u > .16 && u < .82 ? 1 : 0; } else if (tip.act === 'flick') { const k = cl((u - .3) / .22, 0, 1); y -= k * k * 190; pr = u > .16 && u < .48 ? 1 : 0; if (k > 0 && k < 1) for (const q of [-12, 0, 12]) ln(4, x + q, y + 40, x + q, y + 76); } else pr = Math.sin(T * 13) > 0 ? 1 : 0; if (pr) { c.globalAlpha = .45; el(x, y, 21, 21, '#FFE14D', 0); c.globalAlpha = 1; } c.globalAlpha = tip.act === 'tap' ? 1 : cl(Math.min(u * 9, (1 - u) * 9), 0, 1); finger(c, x, y, pr); c.globalAlpha = 1; }
  card(c, tip.s, F.st + 60);
}
const say = (f, s, t = 1.5) => { f.say = tr(s); f.sayT = t; if (G.state === 'play' || G.state === 'home') sfx.talk(f.p, Math.ceil(f.say.length / 3)); };
export const note = (s, t = 3) => { toast = { s: tr(s), t }; };
const pop = (s, x, y, col = '#fff', z = 24) => pops.push({ s: tr(s), x: cl(x, 60, W - 60), y, col, z, t: 0 });
function puff(x, y, col, n = 10) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: R(-150, 150), vy: R(-190, 40), t: R(.3, .7), r: R(3, 8), col }); }
function confetti() { for (let i = 0; i < 70; i++) parts.push({ x: R(0, W), y: R(-60, F.top), vx: R(-60, 60), vy: R(-40, 120), t: R(1, 2.2), r: R(3, 6), col: pick(['#F04452', '#3182F6', '#FFD23F', '#3FB895', '#fff']), g: 160 }); }
function unslot(f) { if (!f.slot) return; bonds = bonds.filter(b => b.a !== f && b.b !== f); fights = fights.filter(b => b.a !== f && b.b !== f); for (const r of grid) for (let i = 0; i < r.length; i++) if (r[i] === f) r[i] = null; f.slot = null; f.fl = ''; }
function eject(f, loud = true) { unslot(f); if (held?.f === f) held = null; f.st = 'fly'; f.t = 0; f.sx = f.x; f.sy = f.y; f.ex = f.tx = R(edge(f), W - edge(f)); f.ey = f.ty = R(fMin(), fMax()); if (loud) { say(f, pick(f.run)); sfx.scream(f.p); } }
function slotPos(f) { const [r, i] = f.slot, h = f.h || 1; f.x = F.x + (i + f.w / 2) * F.cw; f.y = F.y + (r + h) * F.rh - hh(f) - 7; }
function penalty(sec, x, y, why) { G.tm = Math.min(G.lim, G.tm + sec); G.miss++; G.combo = 0; pop(L(`-${sec}초`, `-${sec}s`), x, y, '#FF5A5A', 28); if (why) note(why); P.haptic('error'); shake = 9; }

function pos(e) { const r = cv.getBoundingClientRect(); const x = (e.clientX - r.left) / S, y = (e.clientY - r.top) / S; return flipOn ? { x: W - x, y: H - y } : { x, y }; }
function at(p) { let b = null, bd = 1e9; for (const f of G.foods) { if (!['run', 'in', 'fly', 'cling'].includes(f.st) || (f.st === 'fly' && f.t < .25)) continue; const dx = Math.max(0, Math.abs(p.x - f.x) - hw(f)), dy = Math.max(0, Math.abs(p.y - f.y) - hh(f)), o = Math.hypot(dx, dy), d = o + Math.hypot(p.x - f.x, p.y - f.y) * .1; if (o < 20 && d < bd) { b = f; bd = d; } } return b; }
function down(e) {
  wake(); const p = ptr = { ...pos(e), on: 1 }; if (G.load) { if (G.load.t < LOAD.lit) G.load.t = LOAD.lit - .001; return; } if (G.paused) return; if (tip?.hold) { if (tip.t > .45) { const q = tip; tip = null; sfx.tap(); q.next?.(); } return; } if (rep) return repSkip(); if (G.state === 'mom') { if (mom.t > .6) mom.end(); return; }
  if (G.state === 'home') { if (G.hint) return G.onHome(); const f = at(p); if (f) { eject(f); f.sq = 1.4; P.haptic('tap'); puff(f.x, f.y, '#fff', 8); return; } if (p.x > hx(F.x - 16) && p.x < hx(F.x + F.w + 16) && p.y > hy(F.top) && p.y < F.bot) G.onHome(); return; }
  if (G.state === 'close' && fin) { if (!fin.hit && fin.t > .25) finish(); return; }
  if (G.state === 'close') { door = Math.min(1, door + .11 * (1 + up('push') * .22)); shake = 5; bump = 1; sfx.push(); P.haptic('tap'); puff(F.x + F.w * door, p.y, '#fff', 3); return; }
  if (G.state !== 'play' || held) return;
  if (ev) { if (ev.hold && ev.t > -.75) { ev.hold = false; G.gotTip('ev:' + ev.k); sfx.tap(); } if (ev.t < 0) return; const V = EVS[ev.k]; if (V.tap && V.tap(ev, gx, p)) return; if (V.block) return; }
  if (quake > 0 && p.x > F.x - 20 && p.x < F.x + F.w + 20 && p.y > F.top && p.y < F.bot) { quake = 0; quakeT = R(10, 15); pop('잡았다!', W / 2, F.y + F.h / 2, '#7DF0A8', 32); sfx.thud(); P.haptic('success'); G.coins++; return; }
  if (catS && Math.hypot(p.x - catS.x, p.y - catS.y) < 52) { const br = catS.bro; br ? sfx.no() : sfx.meow(); pop(br ? '쳇!' : '야옹!', catS.x + catS.d * 50, catS.y - 40, '#FFE14D'); puff(catS.x, catS.y, br ? '#3FB895' : '#3A3440', 10); P.haptic('tap'); catS = null; catT = R(11, 16); G.coins += 2; return; }
  if (gold && Math.hypot(p.x - gold.x, p.y - gold.y) < 50) { gold.hp--; gold.sq = 1; gold.v *= 1.15; const n = gold.hp ? 4 : 12; G.coins += n; pop(`+${n}`, gold.x, gold.y - 46, '#FFE14D', gold.hp ? 26 : 42); puff(gold.x, gold.y, '#FFD23F', gold.hp ? 8 : 26); sfx.coin(); P.haptic('success'); if (!gold.hp) { slow = .2; gold = null; } return; }
  if (sw > 0 && Math.abs(p.x - DONE.x) < DONE.w / 2 + 6 && Math.abs(p.y - doneY()) < 36) { sw = 0; sfx.tap(); swDone = true; return; }
  const f = at(p); if (!f) return; try { cv.setPointerCapture(e.pointerId); } catch {}
  if (f.st === 'cling') { f.taps++; f.sq = 1; sfx.no(); P.haptic('tap'); if (f.taps >= 3) { mark('angel', 5, f); f.st = 'angel'; f.t = 0; say(f, '…행복했다', 2.5); sfx.sad(); scored(f); } else say(f, f.taps === 1 ? '안 돼! 놓지 마!' : '우리 3년이나 됐잖아!', 2); return; }
  if (f.st === 'in') { held = { f, tap: 1, x: p.x, y: p.y }; return; }
  grab(f);
}
function grab(f) { f.from = f.slot; f.splat = 0; unslot(f); held = { f, t: 0 }; f.st = 'held'; f.sq = 1; say(f, pick(f.grab), 1.3); sfx.scream(f.p); P.haptic('tickMedium'); if (f.k === 'milk' && !f.told) { f.told = 1; note('유통기한이 지났어요. 쓰레기통으로!'); } }
function scored(f) { G.combo = G.fever > 0 || G.tm - lastPut < 3.6 ? G.combo + 1 : 1; lastPut = G.tm; G.best = Math.max(G.best, G.combo); if (!f.done) { f.done = 1; G.stored++; G.coins++; G.onFood(f.k); G.stat(f.trash ? 'trash' : 'put'); } if (G.combo > 1) { G.coins += G.fever > 0 ? 3 : 1; pop(L(`${G.combo} 콤보!`, `${G.combo} COMBO!`), f.x, f.y - hh(f) - 30, '#FFE14D', 20 + Math.min(G.combo, 8) * 2); } if (G.combo === 5) G.stat('combo'); if (G.combo >= 5 && !(G.fever > 0) && left() > 1) { G.fever = 6; env.party = true; pop('피버 타임!', W / 2, F.y + F.h * .5, '#FFE14D', 50); sfx.fever(); P.haptic('confetti'); confetti(); ask('fever', '다섯 번 이어서 넣으면 피버 타임! 시간은 느려지고 용돈은 더 나와요', () => ({ x: 195, y: F.y + F.h * .5, r: 120 })); } }
function toBin(f) {
  if (f.k === 'milk') { f.st = 'cling'; f.a = 0; f.taps = 0; f.x = F.bin.x; f.y = F.bin.y - 50 * env.Z; say(f, '으아앙! 버리지 마!', 2); note('매달렸어요! 톡톡 눌러서 떼어 내요'); sfx.scream(1); return true; }
  if (f.trash) { f.st = 'gone'; puff(F.bin.x, F.bin.y - 30, '#8FC077', 14); pop('쏙!', F.bin.x, F.bin.y - 60); sfx.put(2); scored(f); return true; }
  eject(f, false); say(f, '저 아직 멀쩡해요!'); sfx.no(); return false;
}
function toss(f) { // 손가락을 튕기면 그 방향으로 날아가요.
  const now = performance.now(), q = trail.filter(p => now - p.t < 110); if (q.length < 2) return false; const a = q[0], b = q[q.length - 1], dt = Math.max(.016, (b.t - a.t) / 1000), vx = (b.x - a.x) / dt, vy = (b.y - a.y) / dt; if (Math.hypot(vx, vy) < 380) return false;
  const px = f.x + vx * .32, py = f.y + vy * .32, bin = f.y > F.bot - 40 && Math.hypot(px - F.bin.x, py - F.bin.y) < 130 && vx > 200; if (!bin && !(vy < -260 && py < F.bot + 30 && px > F.x - 60 && px < F.x + F.w + 60)) return false;
  if (f.hv) { // 접시에 담긴 것과 무거운 것은 못 던져요. 냉장고 위에서 놓았다면 그냥 넣어요.
    if (f.x > F.x - 24 && f.x < F.x + F.w + 24 && f.y > F.y - 34 && f.y < F.bot + 4) return false;
    f.st = 'run'; f.x = f.tx = cl(f.x, hw(f) + 4, W - hw(f) - 4); f.y = f.ty = cl(f.y, fMin(), fMax()); f.sq = 1.5; P.haptic('error');
    if (f.hv === 'heavy') { shake = Math.max(shake, 13); sfx.bam(); for (const q of [-1, 1]) puff(f.x + q * hw(f), f.y + hh(f), '#fff', 8); pop('쿵!', f.x, f.y - hh(f) - 72, '#fff', 34); say(f, pick(['나 무겁다니까…', '허리 나간다!', '던질 생각을 했어?']), 1.5); G.foods.forEach(q => { if (q !== f && q.st === 'run') q.sq = 1; }); }
    else { f.wob = 1.1; sfx.no(); puff(f.x, f.y + hh(f), '#FFF3DC', 6); pop('미끄덩!', f.x, f.y - hh(f) - 72, '#FFE14D', 30); say(f, pick(['접시 깨져!', '국물 쏟는다!', '조심히 들어 줘!']), 1.5); } return true; }
  f.st = 'throw'; f.t = 0; f.sx = f.x; f.sy = f.y; f.bin = bin; f.ex = bin ? F.bin.x : cl(px, F.x + hw(f), F.x + F.w - hw(f)); f.ey = bin ? F.bin.y - 50 : cl(py, F.y + hh(f), F.bot - 20 - hh(f)); f.sp0 = vx > 0 ? 1 : -1; say(f, pick(['으아아아!', '나 난다!', '이게 아닌데!']), .8); sfx.whoosh(3); P.haptic('tap'); return true;
}
function landed(f) {
  f.a = 0; if (f.bin) { if (toBin(f)) { pop('나이스 슛!', W / 2, F.floor + 40, '#7DF0A8', 34); G.coins += 2; } return; }
  if (f.k === 'cola') { mark('fizz', 6, f); const { x, y } = f; puff(x, y - 30, '#A0522D', 30); sfx.fizz(); eject(f, false); say(f, '푸슈슈슉!'); penalty(3, x, y, '콜라는 던지면 터져요'); return; }
  if (f.k === 'tofu') { const { x, y } = f; puff(x, y, '#FFFDF2', 26); sfx.splat(); pop('철퍼덕!', x, Math.max(y - 40, F.y + 90), '#fff', 38); f.st = 'run'; f.y = f.ty = fMin() + 20; f.tx = f.x; f.splat = 2.2; say(f, pick(['나 순두부 됐어…', '나 연두부 아니야…', '조립해 줘…']), 2); penalty(2, x, Math.max(y + 20, F.y + 150), '두부는 물러서 던지면 부서져요'); return; }
  place(f, f.ex, f.ey, true); if (f.st === 'in') { G.stat('throw'); mark('shot', 3, f); pop('나이스 슛!', f.x, f.y - hh(f) - 54, '#7DF0A8', 32); G.coins += 2; shake = Math.max(shake, 7); P.haptic('success'); }
}
function meet(f) { // 옆 칸 반찬과 궁합을 봐요.
  const [r, i] = f.slot, h = f.h || 1, N = new Set(); for (let a = -1; a <= h; a++) for (let j = -1; j <= f.w; j++) { if ((a < 0 || a >= h) === (j < 0 || j >= f.w)) continue; const q = grid[r + a]?.[i + j]; if (q && q !== f) N.add(q); }
  let n = 0; for (const q of N) { const L2 = bondOf(LOVE, f.k, q.k), B = L2 || bondOf(FIGHT, f.k, q.k); if (!B || settled.has(B[2])) continue; settled.add(B[2]); const [a, b] = f.k === B[0] ? [f, q] : [q, f], wait = 500 + n++ * 1100;
    later(() => { if (a.st !== 'in' || b.st !== 'in' || G.state !== 'play') { settled.delete(B[2]); return; } const first = G.onBond(B[2]), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; say(a, B[3], 2.6); later(() => b.st === 'in' && say(b, B[4], 2.4), 900); a.sq = b.sq = 1.2;
      if (L2) { G.stat('love'); mark('love', 4, a, b); bonds.push({ a, b }); G.coins += first ? 12 : 4; G.lim += 2; pop(B[2], W / 2, F.y + 30, '#FF9DC0', 30); pop(first ? '새 궁합 발견!' : L('+2초', '+2s'), W / 2, F.y + 66, '#fff', 20); for (let k = 0; k < 12; k++) parts.push({ x: mx, y: my, vx: R(-120, 120), vy: R(-200, -60), t: R(.7, 1.3), r: R(.6, 1.3), heart: 1, g: 120 }); sfx.love(); P.haptic('success'); ask('love', '친한 반찬을 나란히 넣으면 용돈과 시간을 더 받아요', () => ({ x: mx, y: my, r: 84 })); }
      else { mark('fight', 5, a, b); fights.push({ a, b, t: 0 }); if (first) G.coins += 8; pop(B[2], W / 2, F.y + 30, '#FFB03A', 30); note('싸움 났어요! 톡 눌러서 말려요', 2.4); ask('fight', '사이가 나쁜 반찬은 싸워요. 톡 눌러서 말려요!', () => ({ x: mx, y: my, r: 84 }), () => fights.length > 0); sfx.punch(); P.haptic('wiggle'); } }, wait); }
}
function finish() { // 문 닫기 마지막 한 방
  const q = Math.abs(fin.p - .5), ok = q < .13, mid = q < .3 || fin.miss > 0; fin.hit = 1;
  if (ok || mid) { if (ok) { G.stat('slam'); G.coins += 8; pop('완벽한 한 방!', W / 2, F.y + F.h * .35, '#FFE14D', 44); sfx.perfect(); shake = 30; for (let i = 0; i < 26; i++) puff(W / 2, F.y + F.h / 2, pick(['#FFD23F', '#fff', '#FF5A36']), 1); P.haptic('confetti'); } door = 1; fin.ok = ok; }
  else { const m = fin.miss + 1; door = .5; fin = null; finMiss = m; pop('튕겼다!', W / 2, F.y + F.h * .4, '#FF5A5A', 40); sfx.no(); P.haptic('error'); shake = 12; const o = G.foods.filter(f => f.st === 'in'); o.slice(0, 2).forEach(f => say(f, pick(['메롱~', '힘 좀 써 봐!', '아깝다~']), 1.2)); }
}
let finMiss = 0;
function release() {
  if (!held) return; const { f, tap } = held; held = null;
  if (tap) { const w = fights.find(q => q.a === f || q.b === f); if (w) { fights = fights.filter(q => q !== w); say(w.a, '…흥', 1.2); say(w.b, '…흥', 1.2); pop('그만!', f.x, f.y - 50, '#fff', 30); G.coins++; sfx.thud(); P.haptic('success'); f.sq = 1; return; }
    f.sq = 1; f.mad = 0; sfx.put(); P.haptic('tap'); say(f, f.k === 'kimchi' ? '…알았다' : '꾹!', .9); return; }
  if (f.st !== 'held') return; const x = f.x, y = f.y;
  if (Math.abs(x - F.bin.x) < 54 && y > F.bin.y - 84) return toBin(f);
  if (toss(f)) return;
  if (x > F.x - 24 && x < F.x + F.w + 24 && y > F.y - 34 && y < F.bot + 4) return place(f, x, y);
  f.st = 'run'; f.y = f.ty = cl(y, fMin(), fMax()); f.x = f.tx = cl(x, hw(f) + 4, W - hw(f) - 4);
}
const rowOk = (f, r) => cfg.zone ? f.c === cfg.zone[r] : !(cfg.fz && !!f.cold !== (r === 0));
function place(f, x, y, air) {
  if (f.trash) { G.foods.filter(q => q.st === 'in').sort(() => Math.random() - .5).slice(0, 2).forEach(q => { eject(q); say(q, '으악 냄새!', 1.8); }); eject(f, false); say(f, '내가 뭐 어때서!'); puff(x, y, '#9BBF3B', 16); penalty(2, x, y); return; }
  const h = f.h || 1; let br = -1, bi = -1, bd = 1e9;
  for (let r = 0; r + h <= F.rows; r++) { if (!rowOk(f, r)) continue; for (let i = 0; i + f.w <= F.cols; i++) { let ok = true; for (let a = 0; a < h; a++) for (let j = 0; j < f.w; j++) if (grid[r + a][i + j]) ok = false; const d = Math.abs(F.x + (i + f.w / 2) * F.cw - x) + Math.abs(F.y + (r + h / 2) * F.rh - y) * 1.6; if (ok && d < bd) { bd = d; br = r; bi = i; } } }
  const row = cl((y - F.y) / F.rh | 0, 0, F.rows - 1); if (!air && trade(f, x, y)) return;
  if (!air && cfg.zone && !rowOk(f, row)) { eject(f, false); if (f.c === 'kim') { say(f, '나 향 좀 세다?'); puff(x, y, '#E8703A', 26); shake = 10; G.foods.filter(q => q.st === 'in').forEach(q => { q.sq = 1; say(q, pick(['으악 김치 냄새!', '코 막아!', '숨 못 쉬겠어!', '우웩!']), 1.6); }); const o = G.foods.filter(q => q.st === 'in' && q.c !== 'kim'); if (o.length) later(() => { const q = pick(o); if (q.st === 'in') eject(q, false); }, 500); penalty(2, x, y, '김치는 김치칸에 넣어요'); } else { say(f, pick(['여긴 내 자리가 아니야', '이웃이 낯설어', '주소가 틀렸어!'])); note(L(`${josa(f.name, '은', '는')} ${ZONES[f.c]?.n || '다른 칸'}에 넣어요`, `${f.name} goes in: ${ZONES[f.c]?.n}`)); sfx.no(); } return; }
  if (!air && cfg.fz && !f.cold && row === 0 && h === 1) { eject(f, false); say(f, '으드드 얼어 죽겠다!'); sfx.freeze(); return; }
  if (!air && cfg.fz && f.cold && row > 0) { eject(f, false); say(f, '여긴 미지근해!'); note('맨 위 냉동칸에 넣어요'); sfx.no(); return; }
  if ((br < 0 || bd > F.rh * (air ? 4 : 1.75)) && !air && back(f)) { sfx.no(); say(f, '자리 없잖아!'); return; }
  if (br < 0 || bd > F.rh * (air ? 4 : 1.75)) { eject(f, false); say(f, '자리 없잖아!'); sfx.no(); P.haptic('error'); return; }
  sit(f, br, bi); f.wob = 0; f.big = 1; f.lie = 0; f.a = 0; f.mad = f.melt = f.shk = 0; f.sq = 1.2; slotPos(f); say(f, pick(f.in), 1.1); if (sw > 0) f.done = 1; else scored(f); sfx.put(Math.min(G.combo, 12)); P.haptic('softMedium'); puff(f.x, f.y + hh(f), '#fff', 8); if (f.k === 'melon') { shake = 12; sfx.bam(); } meet(f); f.from = null; feel(true);
}
const sit = (f, r, i) => { for (let a = 0; a < (f.h || 1); a++) for (let j = 0; j < f.w; j++) grid[r + a][i + j] = f; f.slot = [r, i]; f.st = 'in'; };
/* 반찬 표정: 옆자리를 보고 기분을 정해요. 냄새나는 반찬 옆은 ick, 큰 반찬 사이에 끼면 cramp, 싸운 사이는 mad, 친하면 love. */
const seats = () => G.round > 0 || G.stage >= 4;
function near(g, f, r, i, side) { const h = f.h || 1, N = new Set(); for (let a = -1; a <= h; a++) for (let j = -1; j <= f.w; j++) { const v = a < 0 || a >= h, s = j < 0 || j >= f.w; if (v === s || (side && v)) continue; const q = g[r + a]?.[i + j]; if (q && q !== f) N.add(q); } return [...N]; }
function moodOf(g, f, r, i) { const N = near(g, f, r, i); if (N.some(q => bondOf(LOVE, f.k, q.k))) return 'love'; if (N.some(q => bondOf(FIGHT, f.k, q.k))) return 'mad'; if (!STINK.includes(f.k) && near(g, f, r, i, true).some(q => STINK.includes(q.k))) return 'ick'; const a = g[r][i - 1], b = g[r][i + f.w]; return f.w === 1 && (f.h || 1) === 1 && a?.w > 1 && b?.w > 1 ? 'cramp' : 'ok'; }
const stored = () => G.foods.filter(f => f.st === 'in' && f.slot), grumpy = () => stored().filter(f => !['ok', 'love'].includes(f.fl)).length;
const WHINE = { ick: ['옆집 냄새 뭐야…', '코가 삐뚤어져…', '나 이사 갈래!'], cramp: ['껴서 숨 막혀!', '양쪽 다 비켜!', '어깨 좀 접어 봐!'], mad: ['쟤랑은 못 앉아!', '자리 바꿔 줘!'] };
function feel(loud) { if (!seats()) return; for (const f of stored()) { const m = moodOf(grid, f, ...f.slot), old = f.fl; f.fl = m; if (!loud || m === old) continue; if (WHINE[m]) later(() => { if (f.st === 'in' && f.fl === m && G.state === 'play') { say(f, pick(WHINE[m]), 1.8); f.sq = .8; ask('whine', '찡그린 반찬은 자리가 싫대요. 끌어서 다른 칸으로 옮겨요', () => ({ x: f.x, y: f.y, r: 62 }), () => f.st === 'in' && f.fl === m && !(sw > 0)); } }, 700); else if (old && WHINE[old]) { f.sq = 1; say(f, pick(['이제 살겠다~', '이 자리 좋다!']), 1.2); for (let k = 0; k < 5; k++) parts.push({ x: f.x, y: f.y, vx: R(-70, 70), vy: R(-150, -60), t: R(.5, .9), r: R(.4, .7), heart: 1, g: 120 }); } } }
function swaps() { // 한 번만 바꿔도 찡그린 얼굴이 줄어드는지 미리 따져 봐요.
  const A = stored(), now = grumpy(), P2 = (f, r, i, g, v) => { for (let a = 0; a < (f.h || 1); a++) for (let j = 0; j < f.w; j++) g[r + a][i + j] = v; }, score = pos2 => { const g = grid.map(r => r.map(() => null)); for (const [f, r, i] of pos2) P2(f, r, i, g, f); return pos2.filter(([f, r, i]) => !['ok', 'love'].includes(moodOf(g, f, r, i))).length; };
  const base = A.map(f => [f, ...f.slot]); for (let a = 0; a < A.length; a++) { for (let b = a + 1; b < A.length; b++) { const f = A[a], q = A[b]; if (f.w !== q.w || (f.h || 1) !== (q.h || 1) || !rowOk(f, q.slot[0]) || !rowOk(q, f.slot[0])) continue; const p = base.map(x => x[0] === f ? [f, ...q.slot] : x[0] === q ? [q, ...f.slot] : x); if (score(p) < now) return true; }
    const f = A[a], h = f.h || 1; for (let r = 0; r + h <= F.rows; r++) if (rowOk(f, r)) for (let i = 0; i + f.w <= F.cols; i++) { let ok = true; for (let y = 0; y < h; y++) for (let j = 0; j < f.w; j++) { const q = grid[r + y][i + j]; if (q && q !== f) ok = false; } if (ok && score(base.map(x => x[0] === f ? [f, r, i] : x)) < now) return true; } } return false;
}
function trade(f, x, y) { // 같은 크기 반찬 위에 놓으면 자리를 맞바꿔요.
  if (!f.from) return false; const h = f.h || 1, r = cl(Math.round((y - F.y) / F.rh - h / 2), 0, F.rows - h), i = cl(Math.round((x - F.x) / F.cw - f.w / 2), 0, F.cols - f.w), q = grid[r][i], [fr, fi] = f.from; if (!q || q.w !== f.w || (q.h || 1) !== h || q.slot[0] !== r || q.slot[1] !== i || !rowOk(q, fr) || !rowOk(f, r)) return false; for (let a = 0; a < h; a++) for (let j = 0; j < f.w; j++) if (grid[fr + a][fi + j]) return false;
  unslot(q); sit(q, fr, fi); sit(f, r, i); f.from = null; for (const z of [f, q]) { z.sq = 1.2; z.a = z.mad = 0; slotPos(z); puff(z.x, z.y + hh(z), '#fff', 5); } say(q, '자리 바꾼다~', 1); sfx.put(3); sfx.whoosh(2); P.haptic('softMedium'); meet(f); meet(q); feel(true); return true;
}
function back(f) { const s = f.from; f.from = null; if (s && near) { let ok = true; for (let a = 0; a < (f.h || 1); a++) for (let j = 0; j < f.w; j++) if (grid[s[0] + a][s[1] + j]) ok = false; if (ok) { sit(f, ...s); f.a = 0; f.sq = 1; slotPos(f); feel(); return true; } } return false; }
const DONE = { x: 195, w: 190, h: 54 }, doneY = () => (F.floor + H) / 2 + 6;
function swapUi() { const y = doneY(); big('자리 바꾸기!', 195, F.floor + 34, 32, '#FFE14D', -.03); rr(DONE.x - DONE.w / 2, y - 22, DONE.w, DONE.h, 20); fs('#CFC8D6', 0); rr(DONE.x - DONE.w / 2, y - 27, DONE.w, DONE.h, 20); fs('#fff', 0); c.save(); c.clip(); c.fillStyle = '#BFF0D3'; c.fillRect(DONE.x - DONE.w / 2, y - 27, DONE.w * cl(sw / 8, 0, 1), DONE.h); c.restore(); c.fillStyle = OL; c.font = '800 19px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tr('이대로 닫기'), DONE.x, y + 1); c.textBaseline = 'alphabetic'; }
function smiles() { const A = stored(), n = A.length, k = n - grumpy(), x = W - 88, y = F.st + 15; if (!n) return; rr(x, y, 76, 34, 17); fs(k === n ? '#DDF7E8' : '#fff', 3); el(x + 18, y + 17, 11.5, 11.5, '#FFD23F', 2.4); face(x + 18, y + 17, .55, k === n ? 'happy' : 'ick'); c.fillStyle = OL; c.font = '800 15px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${k}/${n}`, x + 51, y + 18); c.textBaseline = 'alphabetic'; for (const f of A) if (WHINE[f.fl]) { const px = f.x + hw(f) * .8, py = f.y - hh(f) * .75 + Math.sin(env.T * 7 + f.id) * 2; el(px, py, 9.5, 9.5, { ick: '#9BD14E', cramp: '#FF8A3D', mad: '#F04452' }[f.fl], 2.4); c.fillStyle = '#fff'; c.font = '900 14px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', px, py + 1); c.textBaseline = 'alphabetic'; } }
export function useItem(k) { if (G.state !== 'play' || (k === 'ice' && ev?.k === 'king')) return false; if (k === 'ice') { G.frozen = 5; env.frozen = true; sfx.freeze(); pop('얼음!', W / 2, fMin() + 60, '#BFE8FF', 40); } else { G.lim += 10; pop('+10초', W / 2, 90 + F.st, '#7DF0A8', 32); sfx.coin(); } P.haptic('success'); return true; }

const left = () => G.foods.filter(f => !['in', 'gone', 'angel'].includes(f.st)).length;
function step(dt) {
  if (tipStep(dt)) { env.T += dt; return; }
  env.T += dt; const play = G.state === 'play'; shake = Math.max(0, shake - dt * 30); bump = Math.max(0, bump - dt * 6);
  for (const t of timers) t.t -= dt; const due = timers.filter(t => t.t <= 0); timers = timers.filter(t => t.t > 0); due.forEach(t => t.f());
  if (toast && (toast.t -= dt) < 0) toast = null; if (titleT >= 0) titleT += dt; splash = Math.max(0, splash - dt); if (mom) momStep(dt); for (const p of pops) p.t += dt; pops = pops.filter(p => p.t < 1);
  if (G.state === 'home') { idleT += dt; knock = Math.max(0, knock - dt * 3); if (idleT % 1.5 < dt) knock = 1; if (!G.hint) { door = .74 + Math.sin(env.T * 2.1) * .04 - knock * .03; if (idleT > 2 && idleT % 3.4 < dt && G.foods.length) { const f = pick(G.foods); if (f.st === 'run') say(f, pick(f.run), 1.6); } } }
  if (G.state === 'open') door = Math.max(0, door - dt * 9);
  if (G.frozen > 0 && play) { G.frozen -= dt; env.frozen = G.frozen > 0; }
  const fr = env.frozen, busy = (!!ev && !!EVS[ev.k].block) || sw > 0, hz = fr || busy; flipT += ((flipOn ? 1 : 0) - flipT) * Math.min(1, dt * 9);
  if (play) {
    if (G.fever > 0) { G.fever -= dt; G.tm -= dt * .5; if (G.fever <= 0) { env.party = false; G.combo = 0; } }
    for (const q of fights) { q.t += busy ? 0 : dt; if (Math.random() < dt * 7) { q.a.sq = q.b.sq = .8; sfx.punch(); } } const ko = fights.find(q => q.t > 5); if (ko) { fights = fights.filter(q => q !== ko); const l = pick([ko.a, ko.b]), { x, y } = l; eject(l); say(l, '두고 보자!', 2); say(l === ko.a ? ko.b : ko.a, '이겼다!', 2); penalty(2, x, y); }
    if (!gold && left() && (goldT -= dt) < 0) { goldT = 1e9; const d = Math.random() < .5 ? 1 : -1; gold = { x: d > 0 ? -30 : W + 30, d, v: 105, y: (fMin() + fMax()) / 2, hp: 3, t: 0, sq: 0, by: (fMin() + fMax()) / 2 }; note('황금 달걀이다! 눌러서 잡아요', 2); ask('gold', '황금 달걀이에요! 세 번 누르면 용돈이 쏟아져요', () => ({ x: gold?.x ?? 195, y: gold?.y ?? 300, r: 56 }), () => gold && gold.x > 60 && gold.x < W - 60); sfx.love(); }
    if (gold) { gold.t += dt; gold.sq = Math.max(0, gold.sq - dt * 4); gold.x += gold.d * gold.v * dt; gold.y = gold.by + Math.sin(gold.t * 3) * 34; if (gold.x < -50 || gold.x > W + 50) gold = null; }
    feel(); evStep(dt); if (G.state !== 'play') return; G.tm += dt * (sw > 0 || tip || ev?.hold ? 0 : busy ? .15 : 1); if (sw > 0) { sw -= dt; if (!held && !left() && !grumpy()) sw = 0; if (sw <= 0) { sw = 0; if (held && !held.tap) { const f = held.f; held = null; if (!back(f)) { f.st = 'run'; f.a = 0; f.y = f.ty = cl(f.y, fMin(), fMax()); } } } } { const n = left(), m = G.foods.length; snd.lv = n <= Math.max(2, m * .3) || G.combo > 3 ? 2 : n < m * .7 ? 1 : 0; } snd.fast = G.fever > 0 || ev?.k === 'king' || G.lim - G.tm < 12; if (held && !held.tap) held.t += dt;
    if (adds.length && !busy) { addT -= dt; if (!left()) addT = Math.min(addT, .6); if (addT <= 0) { addT = 11; granT = 0; const k = granK = adds.shift(); granSay = pick(GRAN); sfx.coin(); later(() => { if (G.state !== 'play') return; const f = mk(k, G.foods.length); G.foods.push(f); f.x = W - 30; f.y = F.floor + 20; eject(f); note(cfg.box ? L(`택배 도착! ${josa(FOODS[k].name, '이', '가')} 왔어요`, `Delivery: ${FOODS[k].name}!`) : L(`할머니가 ${FOODS[k].name}도 넣으래요`, `Grandma brought ${FOODS[k].name}`)); }, 900); timers[timers.length - 1].add = 1; } }
    if ((cfg.cat || cfg.bro) && !hz) { if (!catS) { catT -= dt; if (catT <= 0) { const br = cfg.bro && (!cfg.cat || Math.random() < .5), o = G.foods.filter(f => f.st === (br ? 'in' : 'run') && !f.trash && f.k !== 'melon'); if (o.length) { const f = pick(o), d = f.x < W / 2 ? 1 : -1; catS = { f, d, bro: br, x: d > 0 ? 20 : W - 20, y: br ? cl(f.y + 6, F.y + 20, F.bot - 40) : cl(f.y - 20, fMin(), fMax()), t: 0 }; say(f, br ? '동생이다! 숨어!' : '고, 고양이다!', 2); br ? sfx.tap() : sfx.meow(); } else catT = 2; } }
      else { catS.t += dt; if (!(catS.bro ? ['in'] : ['run', 'fly']).includes(catS.f.st)) { catS = null; catT = R(8, 13); } else if (catS.t > 3) { const f = catS.f, br = catS.bro; mark(br ? 'bro' : 'cat', 7, f); unslot(f); if (held?.f === f) held = null; f.st = 'stolen'; f.t = 0; f.x = catS.x; f.y = catS.y; penalty(br ? 3 : 5, catS.x, catS.y - 40, L(`${br ? '동생이' : '고양이가'} ${josa(f.name, '을', '를')} ${br ? '꺼내' : '물고'} 갔어요`, `${br ? 'Your brother' : 'The cat'} took ${f.name}`)); catS = null; catT = R(11, 16); } } }
    if (cfg.quake && !hz) { if (quake > 0) { quake -= dt; shake = Math.max(shake, 7); if (Math.random() < dt * 6) sfx.thud(); if (quake <= 0) { quakeT = R(11, 15); const o = G.foods.filter(f => f.st === 'in' && f.k !== 'melon'); shake = 16; sfx.bam(); G.foods.forEach(f => { if (f.st === 'run') f.sq = 1.4; }); if (o.length) { const f = pick(o); eject(f); say(f, '지진이다!'); penalty(2, f.x, f.y); } } } else if ((quakeT -= dt) < 0) { quake = 1.9; note('쿵쿵! 냉장고를 눌러 잡아요', 2); P.haptic('wiggle'); } }
    if (cfg.wind) { windT -= dt; if (windT <= 0) { wind = wind ? 0 : Math.random() < .5 ? -1 : 1; windT = wind ? 5 : R(4, 6); if (wind) note('바람이 불어요!', 1.6); } } else wind = 0;
    if (ev?.k === 'king') dark = 0; else if (cfg.dark) { const q = (G.tm + 2) % 13; const on = q > 6; if (on && !dark) { note('정전이에요!'); sfx.no(); } dark = on ? (q < 6.5 && Math.random() < .4 ? 0.01 : 1) : 0; }
    if (!left() && !adds.length && !timers.length && !ev && !fights.length && !gold && !G.foods.some(f => f.st === 'angel')) { if (cfg.king && !kingDone && !G.round) { kingDone = true; held = null; want = []; quake = 0; catS = null; G.fever = 0; env.party = false; G.lim = Math.max(G.lim, G.tm + 14); startEv('king'); return; } if (seats() && !G.round && !swDone && grumpy() && swaps()) { swDone = true; sw = 8; note('찡그린 반찬의 자리를 바꿔 주세요', 4); sfx.love(); want = []; ask('swap', '자리 바꾸기 시간! 같은 크기의 반찬 위에 놓으면 둘이 자리를 바꿔요', () => { const f = stored().find(q => WHINE[q.fl]) || stored()[0]; return { x: f.x, y: f.y, r: 66 }; }); } if (!(sw > 0)) { if (seats() && stored().length > 3 && !grumpy()) { G.smile = true; G.stat('smile'); G.coins += G.round ? 5 : 15; pop('모두 활짝!', W / 2, F.y + F.h * .3, '#7DF0A8', 44); confetti(); sfx.love(); } G.state = 'close'; closeT = 0; fin = null; finMiss = 0; G.fever = 0; env.party = false; dark = 0; catS = null; env.close = true; door = G.round ? .35 : .12; note('문을 마구 눌러서 닫아요!', 99); want = []; tip = null; guide('mash', '모두 넣었어요! 문을 마구 눌러서 닫아요', { act: 'tap', pos: () => ({ x: F.x + F.w * .5, y: F.y + F.h * .62 }), done: () => G.state !== 'close' || door > .86 }); G.foods.forEach(f => f.st === 'in' && say(f, pick(['안 돼!', '밀어!', '열어 줘!', '답답해!']), 2)); } }
    else if (G.tm >= G.lim) lose();
  }
  if (G.state === 'close') { closeT += dt; if (!G.round) G.tm = Math.min(G.lim - .1, G.tm + dt); if (!fin && door >= .88 && closeT > .3) { fin = { t: 0, p: 0, miss: finMiss }; door = .9; toast = null; sfx.tap(); if (!G.notip && G.isTip('gauge')) { G.gotTip('gauge'); want = []; tip = { k: 'gauge', s: tr('마지막 한 방! 막대가 초록색에 왔을 때 눌러요'), hold: 1, t: 0, pos: () => ({ x: 195, y: F.y + F.h * .46 + 17, r: 152 }) }; } } if (fin) { fin.t += dt; fin.p = .5 - .5 * Math.cos(fin.t * (G.stage === 0 && !G.round ? 2.6 : 4.4)); if (!fin.hit) door = .9 + Math.sin(env.T * 30) * .006; if (fin.t > 5 && !fin.hit) { fin.miss = 1; finish(); } } else door = Math.max(.05, door - dt * .3); if (Math.random() < dt * 3) { const i = G.foods.filter(q => q.st === 'in'); if (i.length) say(pick(i), pick(['밀어!', '안 돼!', '잠깐만!', '발 꼈어!']), .8); } if (door >= 1) closed(); }
  for (const f of G.foods) move(f, dt, play, fr, hz);
  for (const p of parts) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 500) * dt; } parts = parts.filter(p => p.t > 0);
  if (granT >= 0 && (granT += dt) > 2.6) granT = -1;
  if (play) record(dt); if (rep) repStep(dt);
}
/* 돌발 이벤트 */
addEventListener('deviceorientation', e => { gamma = e.gamma; });
const gx = { F, tr, L, sfx, say, pop, puff, eject, penalty, fMin, fMax, bub: (...a) => bub(...a), ptr: () => ptr, king: () => cfg.king, kingName: () => BOSSES[cfg.king]?.n || '', no: () => cfg.no || 0, live: () => G.state === 'play', slow: n => { slow = n; }, party: () => confetti(), boss: id => G.onBoss(id), bossSay: (s, t = 1.1) => { if (ev) { ev.say = tr(s); ev.sayT = t; sfx.talk(.5, 4); } }, text: (cx, s, x, y, z, col) => { s = tr(s); cx.font = `800 ${z}px ${FONT}`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = col; cx.fillText(s, x, y); cx.textBaseline = 'alphabetic'; }, mom: (x, y, s, m, su, who = cfg.mm) => drawMom(x, y, s, m, su, who), foods: () => G.foods, H: () => H, hap: t => P.haptic(t), coin: n => { G.coins += n; }, time: n => { G.lim += n; pop(L(`+${n}초`, `+${n}s`), W / 2, F.y + 110, '#7DF0A8', 30); }, freeze: n => { G.frozen = n; env.frozen = true; }, tilt: a => { lean = a; }, tiltX: () => gamma, shake: n => { shake = Math.max(shake, n); }, flip: on => { flipOn = on; ptr = { x: W / 2, y: H / 2, on: 0 }; }, mini: () => F.rows < 3 };
function startEv(k) { if (!k) return; if (held) { const f = held.f; held = null; if (f.st === 'held') { f.st = 'run'; f.a = 0; f.y = f.ty = cl(f.y, fMin(), fMax()); } } ev = { k, t: -1.25, hold: !G.notip && G.isTip('ev:' + k) }; sfx.fever(); P.haptic('wiggle'); toast = null; }
function evEnd(ok) { if (!ev) return; const e = ev; ev = null; if (e.on) { EVS[e.k].end(e, gx, ok); if (ok && !EVS[e.k].solo) G.stat('ev'); } lean = 0; }
function evStep(dt) {
  if (!ev) { if (G.noev || evN < 1 || (evT -= dt) > 0) return; if (quake > 0 || catS || fights.length || dark || G.fever > 0 || granT >= 0 || gold || G.frozen > 0 || left() < 2 || G.lim - G.tm < 8 || G.foods.some(f => ['cling', 'fly', 'throw', 'angel'].includes(f.st))) { evT = .4; return; } evN--; evT = R(6, 10); return startEv(draft(gx)); }
  if (ev.hold && ev.t > -.75) return; const was = ev.t; ev.t += dt; const V = EVS[ev.k]; if (ev.t < 0) return; if (was < 0) { if (!V.ok(gx)) { ev = null; return; } ev.on = 1; V.init(ev, gx); } const r = V.step(ev, gx, dt); if (r !== undefined) evEnd(r);
}
/* 명장면: 판을 계속 녹화해 두었다가 가장 극적인 순간을 영화처럼 다시 보여 줘요. */
function record(dt) {
  if ((recT += dt) >= 1 / 30) { recT = 0; rec.push({ T: env.T, door, party: env.party, foods: G.foods.filter(f => !['gone', 'hid', 'stolen'].includes(f.st)).map(f => ({ ...f })), parts: parts.slice(0, 50).map(p => ({ ...p })), bonds: bonds.map(b => ({ a: { x: b.a.x, y: b.a.y }, b: { x: b.b.x, y: b.b.y } })), fights: fights.map(b => ({ a: { x: b.a.x, y: b.a.y }, b: { x: b.b.x, y: b.b.y } })), cat: catS && { ...catS, f: { ...catS.f } } }); if (rec.length > 36) rec.shift(); }
  if (mark1 && (mark1.w -= dt) <= 0) { if (!clip || mark1.pr > clip.pr) clip = { ...mark1, frames: rec.slice(-32) }; mark1 = null; }
}
function mark(kind, pr, a, b) { pr += Math.random() * 3; if (mark1 && mark1.pr > pr) return; mark1 = { kind, pr, w: .55, id: a.id, id2: b?.id, a: a.name, b: b?.name }; }
function startReplay(done) {
  const all = G.foods.filter(f => f.st === 'in').map(f => ({ ...f, r: f.slot[1] + f.w === F.cols })); let edge = all.filter(f => f.r); if (!edge.length) { const m = Math.max(...all.map(f => f.slot[1] + f.w)); edge = all.filter(f => f.slot[1] + f.w === m); edge.forEach(f => { f.r = true; }); }
  if (!all.length) return done();
  for (const f of all) { const q = Math.random(); f.mo = G.smile ? (f.mood === 'smug' ? 'smug' : pick(['glad', 'glad', 'happy'])) : ['smug', 'sleepy', 'angry'].includes(f.mood) && q < .6 ? f.mood : pick(['scream', 'scream', 'cry', 'cry', 'happy']); }
  const hero = pick(edge), segs = []; if (clip && clip.frames.length > 8) segs.push({ k: 'clip', dur: 2.1, cam: pickCam(), cap: caption(clip.kind, clip.a, clip.b) });
  segs.push({ k: 'door', dur: 2.7, cam: pickCam(), cap: caption(hero.mo === 'glad' ? 'happy' : hero.mo, hero.name) }); segs.push({ k: 'photo', dur: 1.5 });
  G.state = 'replay'; pops = []; rep = { t: -.75, i: 0, segs, all, hero, done, snap: false, bar: 0 };
}
function repStep(dt) {
  const was = rep.t; rep.t += dt; rep.bar = Math.min(1, rep.bar + dt * 2.6); if (was < 0 && rep.t >= 0) sfx.cine(rep.segs.length > 2 ? 5 : 3);
  const g = rep.segs[rep.i]; if (rep.t >= g.dur) { rep.t = 0; rep.i++; const n = rep.segs[rep.i]; if (!n) { const d = rep.done; rep = null; env.close = env.party = false; return d(); } if (n.k === 'door') sfx.thud(); if (n.k === 'photo') { sfx.shutter(); P.haptic('success'); } }
}
function repSkip() { const n = rep.segs.length - 1; if (rep.t < 0) return; if (rep.i < n) { rep.i = n; rep.t = 0; sfx.shutter(); } else if (rep.t > .35) rep.t = 99; }
function move(f, dt, play, fr, hz) {
  f.sayT -= dt; f.sq = Math.max(0, f.sq - dt * 4);
  if (f.st === 'fly') { f.t += dt * 1.5; const t = Math.min(1, f.t); f.x = f.sx + (f.ex - f.sx) * t; f.y = f.sy + (f.ey - f.sy) * t - Math.sin(t * Math.PI) * 110; f.a = Math.sin(t * Math.PI * 2) * .6; if (t >= 1) { f.st = 'run'; f.a = 0; f.sq = 1; if (f.k === 'melon') { shake = 8; sfx.bam(); } } }
  else if (f.st === 'run') { if (fr || env.dead || (tip && tip.f === f)) return; if (f.splat > 0) { f.splat -= dt; if (f.splat <= 0) { f.sq = 1.4; sfx.boing(); say(f, '다시 탱탱!', 1); } return; } if (f.wob > 0) { f.wob -= dt; f.a = f.wob > 0 ? Math.sin(f.wob * 26) * f.wob * .32 : 0; return; } if (f.lie > 0) { f.lie -= dt; f.a = f.lie > 0 ? 1.5 : 0; return; }
    if (f.meltMax && play) { f.melt += dt / f.meltMax; if (f.melt > .7 && f.melt - dt / f.meltMax <= .7) say(f, '나 녹는다고!', 2); if (f.melt >= 1) { mark('melt', 5, f); f.melt = 0; puff(f.x, f.y, '#9FE8D0', 16); penalty(4, f.x, f.y - 30, L(`${josa(f.name, '이', '가')} 녹아 버렸어요`, `${f.name} melted`)); } }
    f.shk = Math.max(0, f.shk - dt * .5);
    const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy); if (d < 8) { f.tx = R(edge(f), W - edge(f)); f.ty = R(fMin(), fMax()); if (Math.random() < .3 && f.sayT < 0 && play) say(f, pick(f.run)); } else { const sp = f.sp * (catS?.f === f ? .25 : 1) * (cfg.fast ? 1.55 : 1) * (tip ? .2 : 1) * (G.fever > 0 ? .3 : 1) * ((f.big || 1) > 1.2 ? .35 : 1); f.x = cl(f.x + dx / d * sp * dt + (play ? wind * 95 * dt : 0), hw(f) + 4, W - hw(f) - 4); if (wind && Math.abs(f.x - (wind > 0 ? W - hw(f) - 4 : hw(f) + 4)) < 2) f.tx = f.x; f.y += dy / d * sp * .8 * dt; f.face = dx > 0 ? 1 : -1; } }
  else if (f.st === 'held') { const ox = f.x, oy = f.y, q = Math.min(1, dt * (f.k === 'melon' ? 5 : f.hv === 'heavy' ? 13 : 22)); f.x += (ptr.x - f.x) * q; f.y += (ptr.y - 22 - f.y) * q; f.a = cl((f.x - ox) * .06, -.5, .5) + Math.sin(env.T * 30) * .06;
    if (f.k === 'cola') { const v = Math.hypot(f.x - ox, f.y - oy) / Math.max(dt, .001); f.shk = Math.max(0, f.shk + (v > 420 ? (v - 420) / 900 * dt * 5 * (1 - up('grip') * .14) : -.25 * dt)); if (f.shk > .5 && !f.w1) { f.w1 = 1; say(f, '흔들지 말랬지…', 1.2); } if (f.shk >= 1) { mark('fizz', 6, f); f.shk = 0; f.w1 = 0; puff(f.x, f.y - 30, '#A0522D', 30); sfx.fizz(); const { x, y } = f; eject(f, false); say(f, '푸슈슈슉!'); penalty(3, x, y, '콜라는 천천히 옮겨요'); } }
    if (f.k === 'japchae' && held && held.t > 1.25 + up('grip') * .35 && play) { eject(f, false); say(f, '미끄덩~'); sfx.no(); } }
  else if (f.st === 'stolen') { f.t += dt; if (f.t > 3) { eject(f); say(f, '침 묻었어…', 2); } }
  else if (f.st === 'in') { if (ev?.k !== 'tilt') f.a = 0; slotPos(f); f.x += f.dx || 0; if (play && !hz && f.k === 'kimchi' && left() && !bonds.some(b => b.a === f || b.b === f)) { const b = (G.stage > 9 || G.round > 5 ? 7 : 9) + up('lid') * 1.5; f.mad += dt; if (f.mad > b) mark('burst', 6, f); if (f.mad > b - 2.6 && f.mad - dt <= b - 2.6) { say(f, '나 터진다…!', 2.4); note('묵은지를 톡 눌러 달래요', 2); ask('kimchi', '묵은지가 부글거리면 톡 눌러서 달래요. 그냥 두면 터져요!', () => ({ x: f.x, y: f.y, r: 74 }), () => f.st === 'in'); } if (f.mad > b) { const n = G.foods.find(q => q.st === 'in' && q !== f && q.slot[0] === f.slot[0]); sfx.bam(); puff(f.x, f.y, '#E5392B', 22); const { x, y } = f; eject(f, false); say(f, '자유다!!', 2); if (n) { eject(n); say(n, '나는 왜!', 2); } penalty(2, x, y); } } }
  else if (f.st === 'throw') { f.t += dt * 3.2; const t = Math.min(1, f.t); f.x = f.sx + (f.ex - f.sx) * t; f.y = f.sy + (f.ey - f.sy) * t - Math.sin(t * Math.PI) * 46; f.a = f.sp0 * t * 6.283; if (t >= 1) landed(f); }
  else if (f.st === 'zip') { f.t += dt * 4.5; const t = Math.min(1, f.t); f.x = f.sx + (f.ex - f.sx) * t; f.y = f.sy + (f.ey - f.sy) * t; f.a += dt * 16; if (t >= 1) { f.st = 'zipped'; f.a = R(-.3, .3); } }
  else if (f.st === 'angel') { f.t += dt; f.y -= dt * 75; f.x += Math.sin(f.t * 3) * .6; if (f.t > 2.2) f.st = 'gone'; }
}
// 엄마 등장. 지면 화를 내고 3초 만에 직접 정리하고, 이기면 용돈 봉투를 줘요.
const BAD = ['이게 다 뭐야!!', '너 지금 뭐 하니!!', '내가 못 살아!!', '냉장고가 왜 비었어!!', '하나 둘 셋 센다!!'], FAST = ['엄마는 3초면 해', '비켜 봐, 이렇게 하는 거야', '으이구, 이리 줘'], GOOD = ['어머, 이걸 네가 했어?', '웬일이니, 다 컸네!', '냉장고가 숨을 쉬네!', '우리 집 보물이네!', '옆집에 자랑해야지'], DEAD = ['…(죽은 척)', '저는 그냥 반찬인데요', '들켰다', '얘가 시켰어요', '쉿, 움직이지 마'];
function lose() {
  evEnd(); held = null; catS = null; dark = 0; quake = wind = 0; toast = null; gold = null; bonds = []; fights = []; G.fever = 0; env.party = false; adds = []; timers = []; env.dead = true; tip = null; want = []; snd.play = false; G.onMom(false);
  G.foods.forEach(f => { if (['held', 'cling', 'fly', 'throw', 'stolen', 'angel'].includes(f.st)) { f.st = f.st === 'angel' ? 'gone' : 'run'; f.a = 0; f.x = cl(f.x, hw(f) + 6, W - hw(f) - 6); f.y = cl(f.y, fMin(), fMax()); } f.sayT = 0; if (f.st === 'run') f.x = f.tx = hw(f) + 6 + (f.x - hw(f)) * .5; });
  let over = 0; const end = () => { if (!over) { over = 1; G.state = 'end'; door = 1; G.foods.forEach(f => f.st = 'gone'); G.onEnd(false); } };
  mom = { bad: 1, t: 0, a: MOMS[cfg.mm]?.b && Math.random() < .5 ? MOMS[cfg.mm].b : pick(BAD), b: pick(FAST), i: 0, end }; G.state = 'mom'; shake = 20; sfx.bam(); P.haptic('error');
  later(sfx.mom, 450); later(() => { shake = 16; sfx.bam(); }, 560); later(() => { const o = G.foods.filter(f => f.st === 'run'); o.sort(() => Math.random() - .5).slice(0, 2).forEach((f, i) => say(f, DEAD[(i + Math.random() * 5 | 0) % 5], 1.6)); }, 1100);
  later(() => { const o = G.foods.filter(f => f.st === 'run'); o.forEach((f, i) => later(() => { f.st = 'zip'; f.t = 0; f.sx = f.x; f.sy = f.y; f.ex = R(F.x + 40, F.x + F.w - 40); f.ey = R(F.y + 30, F.bot - 40); sfx.whoosh(i); puff(f.x, f.y, '#fff', 5); }, i * 75)); later(() => { mom.shut = 1; }, o.length * 75 + 350); later(() => { door = 1; shake = 18; sfx.bam(); }, o.length * 75 + 480); later(end, o.length * 75 + 1700); }, 2900);
}
function closed() { toast = null; shake = 18; slow = .35; sfx.bam(); P.haptic('success'); puff(W / 2, F.y + F.h / 2, '#fff', 24);
  if (G.round) { G.stat('endless'); G.state = 'between'; const bonus = Math.max(10, 26 - G.round); G.lim += bonus; pop(L(`+${bonus}초`, `+${bonus}s`), W / 2, F.y + F.h * .6, '#7DF0A8', 40); pop(L(`${G.round + 1}번째 냉장고`, `FRIDGE ${G.round + 1}`), W / 2, F.y + F.h * .3, '#fff', 34); G.coins += 2; later(() => { G.round++; setup(endless(G.round)); song(); burst(false); }, 1000); return; }
  snd.play = false; G.onMom(true); if (G.cine) startReplay(momIn); else momIn();
}
function momIn() {
  G.state = 'mom'; door = 1; let over = 0; const M = MOMS[cfg.mm], chk = M.chk; G.insp = null; const end = () => { if (!over) { over = 1; G.state = 'end'; G.onEnd(true); } };
  const fin2 = (d, happy = true) => { later(() => { if (happy) { sfx.win(); confetti(); } P.haptic('confetti'); }, d); later(() => { pop(L(`용돈 +${G.pay()}`, `+${G.pay()} COINS`), W / 2 - 40, F.floor - 20, '#FFE14D', 36); sfx.coin(); }, d + 700); later(end, d + 2200); };
  mom = { t: -.5, a: pick(GOOD), end: chk ? () => {} : end }; if (M.g && Math.random() < .6) mom.a = pick(M.g); if (!chk) return fin2(950);
  mom.a = '어디, 냉장고 좀 볼까?'; mom.f = 'look'; const bad = inspect(chk, G.foods.filter(f => f.st === 'in').map(f => ({ k: f.k, r: f.slot[0] })), F.rows);
  later(() => { mom.f = bad ? 'sus' : 'give'; if (!bad) { mom.a = pick(['완벽해! 검사 합격!', '말을 이렇게 잘 들어?', '역시 믿을 만해!']); G.insp = { mul: 1.3, tr: 3 }; pop('검사 합격!', W / 2 - 30, F.y + F.h * .4, '#7DF0A8', 44); mom.end = end; return fin2(200); }
    mom.a = bad === 'none' ? L(`${chk.yes === 'veg' ? '채소' : '과일'}는 어디 있니?`, `Where's the ${chk.yes === 'veg' ? 'veggie' : 'fruit'}?`) : L(`이 ${josa(FOODS[bad].name, '은', '는')} 뭐니?`, `What's this ${FOODS[bad].name}?`); sfx.no(); P.haptic('error');
    later(() => G.onLie(bad, r => { mom.f = r && !r.ok ? 'angry' : 'give'; mom.a = r ? r.say : '솔직해서 봐준다'; G.insp = r || { mul: 1, tr: 1 }; if (r && !r.ok) { sfx.mom(); shake = 14; } mom.end = end; fin2(400, !r || r.ok); }), 1100); }, 2000);
}
function momStep(dt) { mom.t += dt; if (mom.shut) door = Math.min(1, door + dt * 9); }
function momDraw() {
  const t = mom.t; if (t < 0) return; const x = W + 90 - cl(t / .35, 0, 1) * (mom.bad ? 205 : 190), y = F.floor + 26, suit = ['space', 'sub'].includes(cfg.place);
  if (mom.bad) { c.fillStyle = `rgba(20,0,10,${.34 * cl(t * 3, 0, 1)})`; c.fillRect(-20, -20, W + 40, H + 40); G.foods.filter(f => f.st === 'run' || f.st === 'zip').forEach(draw); }
  drawMom(x, y - Math.abs(Math.sin(cl(t / .5, 0, 1) * Math.PI * 2)) * 12, 1.45, mom.bad ? 'angry' : mom.f || 'give', suit, cfg.mm);
  if (mom.bad) { if (t < .5) big('쾅!', W / 2 - 40, F.y + F.h * .35, 92 - t * 40, '#FFE14D', -.1); else if (t < 2.7) big(mom.a, W / 2, F.st + 150 + Math.sin(env.T * 40) * 2.5, fit(mom.a, 58), '#FF4D3D', -.04); else bub(mom.b, x - 30, y - 92); }
  else if (t > .4) bub(mom.a, x - 30, y - 92);
}

/* 그리기 */
function kitchen() { scenery(c, cfg.place, cfg.mood, F, H, env.T); if (env.rug) rug(env.rug, W / 2, (F.floor + H - F.sb) / 2 - 20, 1.05);
  if (wind) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3.5; for (let i = 0; i < 7; i++) { const q = (env.T * 1.3 + i * .143) % 1, x = wind > 0 ? -80 + q * 540 : W + 80 - q * 540, y = F.floor + 24 + (i * 41) % Math.max(40, H - F.floor - 100); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 24, y - 7, x + 52, y); c.stroke(); } }
  if (cfg.fast && G.state !== 'home') for (let i = 0; i < 4; i++) el(60 + i * 88, F.floor + 50 + (i % 2) * 74, 40, 13, 'rgba(255,205,60,.5)'); }
const jig = () => G.state === 'home' ? knock * Math.sin(env.T * 55) * 5 : 0;
function fridge() { const { x, y, w, h, top, bot } = F; c.save(); c.translate(jig(), 0); if (lean) { c.translate(195, bot); c.rotate(lean); c.translate(-195, -bot); } for (const [q, k] of [[0, .16], [14, .1]]) { rr(x - 20 - q, bot - 2 - q * .2, w + 40 + q * 2, 15 + q * .5, 9); c.fillStyle = `rgba(50,22,30,${k})`; c.fill(); } rr(x - 4, top + 12, w + 36, bot - top - 8, 24); c.fillStyle = 'rgba(50,22,30,.13)'; c.fill(); // 바닥과 벽에 지는 그림자
  for (const q of [x - 2, x + w - 26]) { rr(q, bot - 5, 28, 14, 5); fs('#3C4560', 2); } panel(x - 16, top, w + 32, bot - top, 22, tone(G.skin.door, -.06)); rr(x - 8, y - 11, w + 16, h + 19, 14); c.fillStyle = tone(G.skin.body, -.2); c.fill(); rr(x - 7, y - 10, w + 14, h + 17, 13); let g = c.createLinearGradient(0, y - 10, 0, y + h); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E4EAF4'); c.fillStyle = g; c.fill();
  rr(x - 3, y - 6, w + 6, h + 10, 9); g = c.createLinearGradient(0, y - 6, 0, y + h); g.addColorStop(0, '#F6FBFF'); g.addColorStop(.5, '#DCE9F7'); g.addColorStop(1, '#C6D8EC'); c.fillStyle = g; c.fill(); c.save(); c.clip(); g = c.createLinearGradient(x - 3, 0, x + w + 3, 0); g.addColorStop(0, 'rgba(70,100,160,.3)'); g.addColorStop(.09, 'rgba(70,100,160,.03)'); g.addColorStop(.91, 'rgba(70,100,160,.03)'); g.addColorStop(1, 'rgba(70,100,160,.3)'); c.fillStyle = g; c.fillRect(x - 3, y - 6, w + 6, h + 12); g = c.createRadialGradient(x + w / 2, y - 14, 4, x + w / 2, y - 14, w * .62); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - 3, y - 6, w + 6, h); rr(x + w / 2 - w * .2, y - 9, w * .4, 8, 4); c.fillStyle = '#FFFBE0'; c.fill(); c.restore();
  if (cfg?.fz) { rr(x - 1, y - 4, w + 2, F.rh - 2, 8); { const q = c.createLinearGradient(0, y, 0, y + F.rh); q.addColorStop(0, '#8FD0FF'); q.addColorStop(1, '#C4E8FF'); c.fillStyle = q; c.fill(); } c.fillStyle = '#fff'; const iw = w / 12; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x + i * iw, y - 4); c.lineTo(x + iw * (i + 1), y - 4); c.lineTo(x + iw * i + 12, y + 6 + (i * 7 % 11)); c.fill(); } c.fillStyle = 'rgba(30,90,150,.5)'; c.font = '800 13px ' + FONT; c.textAlign = 'right'; c.fillText(tr('냉동칸'), x + w - 8, y + 26); }
  const tag = (r, s, col, al) => { c.font = '800 12px ' + FONT; const t = tr(s), q = c.measureText(t).width + 16, tx = al ? x + w - q - 3 : x + 3; rr(tx, y + r * F.rh + 2, q, 21, 8); fs(col, 2); c.fillStyle = OL; c.textAlign = 'center'; c.fillText(t, tx + q / 2, y + r * F.rh + 17); };
  if (cfg?.zone) cfg.zone.forEach((z, r) => { rr(x - 1, y + r * F.rh + (r ? 2 : -4), w + 2, F.rh - (r ? 8 : 2), 7); fs(ZONES[z].col, 0); tag(r, ZONES[z].n, '#fff'); });
  const ck = cfg && MOMS[cfg.mm]?.chk; if (ck && G.state === 'play') { const r = ck.row < 0 ? F.rows - 1 : ck.row; c.fillStyle = 'rgba(255,138,192,.2)'; c.fillRect(x - 1, y + r * F.rh - 3, w + 2, F.rh - 2); tag(r, '엄마가 보는 칸', '#FFC2DA', 1); }
  if (held && !held.tap && held.f.y < F.bot && held.f.y > F.y - 30 && !held.f.trash) { const f = held.f, hhh = f.h || 1, r = cl(Math.round((f.y - F.y) / F.rh - hhh / 2), 0, F.rows - hhh), i = cl(Math.round((f.x - x) / F.cw - f.w / 2), 0, F.cols - f.w); let ok = rowOk(f, r); for (let a = 0; a < hhh; a++) for (let j = 0; j < f.w; j++) if (grid[r + a][i + j]) ok = false; c.fillStyle = ok ? 'rgba(49,130,246,.22)' : 'rgba(240,68,82,.22)'; c.fillRect(x + i * F.cw + 2, y + r * F.rh, f.w * F.cw - 4, hhh * F.rh - 6); }
  for (let i = 1; i <= F.rows; i++) { const q = y + i * F.rh - 6; c.beginPath(); c.moveTo(x - 3, q + 1); c.lineTo(x + 9, q - 15); c.lineTo(x + w - 9, q - 15); c.lineTo(x + w + 3, q + 1); c.closePath(); let g2 = c.createLinearGradient(0, q - 15, 0, q); g2.addColorStop(0, 'rgba(150,188,226,.5)'); g2.addColorStop(1, 'rgba(206,228,248,.95)'); c.fillStyle = g2; c.fill(); rr(x - 3, q, w + 6, 8, 3.5); g2 = c.createLinearGradient(0, q, 0, q + 8); g2.addColorStop(0, '#E4F3FF'); g2.addColorStop(.35, '#A5CFF3'); g2.addColorStop(1, '#7FB2E2'); c.fillStyle = g2; c.fill(); if (i < F.rows) { c.fillStyle = 'rgba(60,90,150,.1)'; c.fillRect(x - 3, q + 8, w + 6, 6); } } c.strokeStyle = 'rgba(80,120,180,.2)'; c.lineWidth = 1.6; c.setLineDash([3, 7]); c.beginPath(); for (let i = 1; i < F.cols; i++) { c.moveTo(x + i * F.cw, y + 4); c.lineTo(x + i * F.cw, y + h - 6); } c.stroke(); c.setLineDash([]); c.restore(); }
function peek() { // 문틈으로 내다보는 반찬들
  c.fillStyle = 'rgba(12,18,48,.55)'; rr(F.x - 3, F.y - 6, F.w + 6, F.h + 12, 10); c.fill(); peekK.forEach((k, i) => { if (i >= F.rows) return; const q = Math.max(0, Math.sin(env.T * 1.4 + i * 2.1)), f = { ...FOODS[k], k, st: 'in', a: -.12 * q, sq: 0, face: 1, mad: 0, y: F.y + (i + 1) * F.rh - FOODS[k].hh * env.Z - 7 }; f.x = F.x + F.w * .8 + f.hw * env.Z * .55 - q * 26 + 14; c.save(); c.beginPath(); c.rect(F.x - 3, F.y - 6, F.w + 6, F.h + 12); c.clip(); draw(f); c.restore(); }); }
function gauge() { // 마지막 한 방 타이밍 막대
  const w = 260, x = 195 - w / 2, y = F.y + F.h * .46; big('지금이야!', 195, y - 44, 40, '#FFE14D', -.04); rr(x - 5, y - 5, w + 10, 44, 22); fs('#fff', 4); c.save(); rr(x, y, w, 34, 17); c.clip(); for (const [a, b, q] of [[0, 1, '#FF6B6B'], [.2, .8, '#FFC42E'], [.37, .63, '#3FD07F']]) { c.fillStyle = q; c.fillRect(x + w * a, y, w * (b - a), 34); } c.restore(); c.globalAlpha = .4; rr(x + 8, y + 5, w - 16, 7, 3.5); fs('#fff', 0); c.globalAlpha = 1; const px = x + 8 + (w - 16) * fin.p; rr(px - 6, y - 12, 12, 58, 6); fs('#fff', 3.5); }
function feverBg() { c.save(); c.translate(195, F.bot); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.fillStyle = ['#FF5A5A', '#FFC42E', '#3FD07F', '#4FA3FF'][i % 4]; c.globalAlpha = .32; c.beginPath(); c.moveTo(0, 0); const a = env.T * 1.2; c.arc(0, 0, 900, a, a + .3); c.closePath(); c.fill(); } c.restore(); c.globalAlpha = 1; }
function doorD() { if (door <= .01) return; const { w, top, bot, x } = F, dw = (w + 32) * door, DH = bot - top, hm = G.state === 'home'; c.save(); c.translate(x - 16 + jig() - bump * 2, 0); if (door < .97) { rr(6, top + 4, Math.max(dw, 24) + 7, DH, Math.min(22, dw / 2)); c.fillStyle = 'rgba(30,20,50,.2)'; c.fill(); } panel(0, top - 2, Math.max(dw, 24), DH + 4, Math.min(22, dw / 2), G.skin.door); rr(1, top - 1, Math.max(dw, 24) - 2, DH + 2, Math.min(21, dw / 2));
  if (door > .2) { c.save(); c.clip(); c.scale(door, 1); c.translate(0, top); doorArt(w + 32, DH, G.skin); c.restore(); c.save(); c.scale(door, 1); knob(w + 2, top + DH * .24, 12, Math.min(104, DH * .34)); if (F.cols > 4 && F.rows > 2) { for (const [q, k] of [[0, tone(G.skin.door, -.35)], [2, tone(G.skin.door, .35)]]) { c.fillStyle = k; c.fillRect((w + 32) / 2 - 1 + q, top, 2, DH); } knob((w + 32) / 2 - 20, top + DH * .24, 10, Math.min(104, DH * .34)); } const ny = top + DH * (hm ? .84 : .2); c.save(); c.translate(70, ny); c.rotate(-.12); rr(-36, -24, 80, 50, 3); fs('#FFF7B0', 2.5); c.fillStyle = OL; c.font = '800 12px ' + FONT; c.textAlign = 'center'; c.fillText(tr('반찬부터'), 4, -3); c.fillText(tr('먹어라 - 엄마'), 4, 13); el(4, -23, 5, 5, '#E5392B', 2); c.restore(); magnet(env.magnet, w - 34, top + (hm && DH < 290 ? DH * .84 : 44));
    if (hm) for (const [a, b] of [[.75, .62], [.46, .72], [.86, .86]]) { c.globalAlpha = knock; el(a * w, top + DH * b, 24, 19, G.skin.bump, 2.5); c.globalAlpha = 1; } c.restore(); } c.restore(); }
const knob = (x, y, w, h) => { rr(x + 2, y + 4, w, h, w / 2); c.fillStyle = 'rgba(30,20,50,.28)'; c.fill(); rr(x, y, w, h, w / 2); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.5, '#EEF1F6'); g.addColorStop(1, '#B9C1D0'); c.fillStyle = g; c.fill(); };
function big(s, x, y, z, col, rot = 0) { s = tr(s); c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${z}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const D = tone(tone(col, -.45), -.5); c.lineWidth = z * .26; c.strokeStyle = tone(D, -.45); c.strokeText(s, 0, z * .1); c.strokeStyle = D; c.strokeText(s, 0, 0); const g = c.createLinearGradient(0, -z * .45, 0, z * .45); g.addColorStop(0, tone(col, .5)); g.addColorStop(.55, col); g.addColorStop(1, tone(col, -.08)); c.fillStyle = g; c.fillText(s, 0, 0); c.restore(); }
function bub(s, x, y) { s = tr(s); c.font = '800 15px ' + FONT; const w = c.measureText(s).width + 22, bx = cl(x - w / 2, 6, W - w - 6), by = Math.max(F.st + 66, y - 34), tx = cl(x, bx + 14, bx + w - 14); for (const [q, k] of [[6, 'rgba(50,22,30,.14)'], [3.5, '#D5CEDC'], [0, '#fff']]) { c.fillStyle = k; c.beginPath(); c.moveTo(tx - 8, by + 25 + q); c.quadraticCurveTo(tx - 4, by + 32 + q, tx, by + 37 + q); c.quadraticCurveTo(tx + 4, by + 32 + q, tx + 8, by + 25 + q); c.closePath(); c.fill(); rr(bx, by + q, w, 30, 14); c.fill(); } c.fillStyle = '#191F28'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, bx + 11, by + 16); c.textBaseline = 'alphabetic'; }
function fit(s, m, w = 350) { c.font = `900 ${m}px ${FONT}`; return m * Math.min(1, w / (c.measureText(tr(s)).width + m * .3)); } // 긴 글자는 화면 폭에 맞춰 줄여요.
const title = (t, y, z) => { c.save(); if (G.state !== 'home') { const q = calm ? 0 : Math.sin(env.T * 14) * .012; c.translate(195, y); c.rotate(q); c.translate(-195, -y); } logo(c, i18n.lang === 'en', 195, y, z * (i18n.lang === 'en' ? 4.9 : G.state === 'home' && !G.hint ? 3.95 : 4.5), t - .15, calm ? 0 : 3, env.T); c.restore(); };
function night() { const d = cv.width / W; shade.setTransform(1, 0, 0, 1, 0, 0); shade.globalCompositeOperation = 'source-over'; shade.clearRect(0, 0, sh.width, sh.height); shade.fillStyle = 'rgba(8,10,28,.93)'; shade.fillRect(0, 0, sh.width, sh.height); shade.globalCompositeOperation = 'destination-out'; shade.setTransform(d, 0, 0, d, 0, 0); const g = shade.createRadialGradient(ptr.x, ptr.y - 20, 40, ptr.x, ptr.y - 20, 118); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.7, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); shade.fillStyle = g; shade.fillRect(0, 0, W, H); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = dark; c.drawImage(sh, 0, 0); c.restore(); }
function world(A, nb) {
  kitchen(); if (G.fever > 0) feverBg(); if (granT >= 0 && !cfg.box) { const q = Math.sin(cl(granT / 2.6, 0, 1) * Math.PI), y = F.floor + 30; c.save(); c.beginPath(); c.rect(-20, -20, W + 40, H + 40); c.clip(); fridge(); c.restore(); A.filter(f => f.st === 'in').forEach(draw); drawGran(W + 50 - Math.min(1, q * 1.8) * 108, y - 44, granT < .9 && FOODS[granK] ? () => { const z = Math.min(1, 30 / FOODS[granK].hw); c.scale(z, z); draw({ ...FOODS[granK], k: granK, x: 0, y: 0, st: 'in', a: 0, sq: 0, face: 1, mad: 0 }); } : null); bub(granSay, W - 104, y - 98); } else { if (!nb && !G.hint) { c.save(); c.translate(195, F.bot); c.scale(HZ, HZ); c.translate(-195, -F.bot); } fridge(); if (!nb && !G.hint) peek(); A.filter(f => f.st === 'in' || f.st === 'zipped').forEach(draw); if (granT >= 0) { const q = Math.sin(cl(granT / 2.6, 0, 1) * Math.PI), bx = W + 40 - Math.min(1, q * 1.8) * 74, by = F.floor + 12; el(bx, by + 28, 38, 6, 'rgba(50,22,30,.2)'); spr(c, 'parcel', bx, by - 2); bub('택배요!', bx - 10, by - 36); } }
  for (const b of bonds) { const q = 1 + Math.sin(env.T * 6) * .14; heart((b.a.x + b.b.x) / 2, Math.min(b.a.y, b.b.y) - 8 + Math.sin(env.T * 3) * 3, 1.5 * q); } for (const b of fights) brawl((b.a.x + b.b.x) / 2, (b.a.y + b.b.y) / 2, env.T);
  doorD(); if (!nb && !G.hint) c.restore(); if (nb) drawBin(F.bin.x, F.bin.y, true, env.bin); const cg = A.filter(f => f.st === 'cling'); cg.forEach(draw); if (nb) drawBin(F.bin.x, F.bin.y, false, env.bin);
  A.filter(f => f.st === 'run' || f.st === 'fly').sort((a, b) => a.y - b.y).forEach(draw); if (catS) { (catS.bro ? drawBro : drawCat)(catS.x + (catS.bro ? catS.d * 14 : 0), catS.y, catS.d, catS.t, catS.f.x, catS.f.y); big('!', catS.f.x, catS.f.y - hh(catS.f) - 24 + Math.sin(env.T * 16) * 4, 34, '#FF4D3D'); }
  A.filter(f => ['held', 'throw', 'angel', 'zip'].includes(f.st)).forEach(draw); if (gold) goldEgg(gold.x, gold.y, gold.t, gold.sq); if (cg.length) for (const q of [-1, 1]) ln(5, F.bin.x + q * 22, F.bin.y - 44, F.bin.x + q * 30, F.bin.y - 20);
  for (const p of parts) { c.globalAlpha = cl(p.t * 3, 0, 1); if (p.heart) heart(p.x, p.y, p.r); else el(p.x, p.y, p.r, p.r, p.col, 1.6); } c.globalAlpha = 1; if (dark) night();
}
const bars = q => { const h = H * .145 * q; c.fillStyle = '#000'; c.fillRect(-20, -20, W + 40, h + 20); c.fillRect(-20, H - h, W + 40, h + 20); return h; };
const SERIF = '"Nanum Myeongjo","Apple SD Gothic Neo","AppleMyungjo","Noto Serif KR","Batang","바탕",Georgia,serif';
function shot(cam, u, x, y, draws) { let [cx, cy, z, a] = (CAMS[cam] || PHOTO)(u, x, y, W); const m = 1 + Math.abs(a) * 1.7, hx2 = W / 2 / z * m, hy2 = H / 2 / z; cx = cl(cx, hx2 - 14, W - hx2 + 14); cy = cl(cy, hy2 * .72, H - hy2 * .72); c.save(); c.translate(W / 2, H / 2); c.rotate(calm ? 0 : a); c.scale(z, z); c.translate(-cx, -cy); draws((s, bx, by) => { const k = Math.min(1, 1.45 / z); c.save(); c.translate(bx, by); c.scale(k, k); c.translate(-bx, -by); bub(s, bx, by); c.restore(); }); c.restore(); }
function clipDraw(u, cam) { // 녹화한 장면을 부드럽게 이어 가며 천천히 틀어요
  const fr = clip.frames, p = u * (fr.length - 1.001), i = p | 0, q = p - i, A = fr[i], B = fr[i + 1] || A, mx = (a, b) => a + (b - a) * q, keep = [parts, bonds, fights, catS, door, dark, gold, held, wind, env.T, env.party, granT, env.close, G.fever];
  const foods = A.foods.map(f => { const g = B.foods.find(o => o.id === f.id); return g ? { ...f, x: mx(f.x, g.x), y: mx(f.y, g.y), a: mx(f.a, g.a), sq: mx(f.sq, g.sq) } : f; }); parts = A.parts; bonds = A.bonds; fights = A.fights; catS = A.cat; door = A.door; dark = 0; gold = held = null; wind = 0; granT = -1; env.T = mx(A.T, B.T); env.party = A.party; env.close = false; G.fever = 0;
  const t1 = foods.find(f => f.id === clip.id), t2 = foods.find(f => f.id === clip.id2); if (t1) clip.at = t2 ? [(t1.x + t2.x) / 2, (t1.y + t2.y) / 2] : [t1.x, t1.y]; const [x, y] = clip.at || [W / 2, H / 2];
  shot(cam, u, x, y, say2 => { world(foods, true); foods.forEach(f => { if (f.sayT > 0 && f.say && (f === t1 || f === t2)) say2(f.say, f.x, f.y - hh(f) - 14); }); });
  [parts, bonds, fights, catS, door, dark, gold, held, wind, env.T, env.party, granT, env.close, G.fever] = keep;
}
function doorDraw(u, cam) { // 닫히는 문틈에 낀 반찬들
  const ease = u < .5 ? u * 1.25 : .625 + (u - .5) * .75, keep = [door, env.close, bonds, fights, parts, catS, dark]; door = .34 + .53 * ease; env.close = true; bonds = []; fights = []; parts = []; catS = null; dark = 0; const ed = F.x - 16 + (F.w + 32) * door, R1 = F.x + F.w + 4, H0 = rep.hero;
  const front = []; for (const f of rep.all) { f.sq = 0; f.a = Math.sin(env.T * 9 + f.id) * .03; const [r0, i0] = f.slot; f.x = F.x + (i0 + f.w / 2) * F.cw; f.y = F.y + (r0 + (f.h || 1)) * F.rh - hh(f) - 7; if (f.r) front.push(f); }
  const at = f => { const gap = Math.max(10, R1 - ed), full = hw(f) * 2 + 8, k = cl(gap / full, .2, 1); return { k, x: k < 1 ? ed + gap / 2 : Math.max(f.x, ed + full / 2) }; }, h = at(H0);
  shot(cam, u, h.x, H0.y - 6, say2 => { world(rep.all.filter(f => !f.r), true); for (const f of front) { const q = at(f); c.save(); c.translate(q.x + (q.k < 1 ? Math.sin(env.T * 38 + f.id) * .7 : 0), f.y + hh(f)); c.scale(q.k, 1 + (1 - q.k) * .2); c.translate(0, -hh(f)); draw({ ...f, x: 0, y: 0, st: 'fly' }); c.restore(); } if (u > .28) say2(LINE[H0.mo === 'glad' ? 'happy' : H0.mo], h.x, H0.y - hh(H0) * 1.15 - 12); });
  [door, env.close, bonds, fights, parts, catS, dark] = keep;
}
function takePhoto() { // 폴라로이드 사진 만들기
  const d = cv.width / W, q = document.createElement('canvas'), x = q.getContext('2d'); q.width = 720; q.height = 912; x.fillStyle = '#FFFDF8'; x.fillRect(0, 0, 720, 912); const sh2 = 390 * 680 / 640; x.drawImage(cv, 0, Math.max(0, (H - sh2) / 2) * d, W * d, sh2 * d, 40, 40, 640, 680); x.strokeStyle = 'rgba(42,30,26,.25)'; x.lineWidth = 3; x.strokeRect(40, 40, 640, 680);
  const cap = rep.segs[rep.i - 1].cap; x.textAlign = 'center'; x.fillStyle = OL; let z = 40; x.font = `700 ${z}px ${SERIF}`; z = Math.min(z, z * 630 / x.measureText(cap).width); x.font = `700 ${z}px ${SERIF}`; x.fillText(cap, 360, 796); x.fillStyle = '#8A7B70'; x.font = `600 25px ${FONT}`; x.fillText(L(`반찬 대탈출, ${G.stage + 1}단계`, `Banchan Escape, level ${G.stage + 1}`), 360, 858); G.photo = q; G.photoCap = cap;
}
function cineDraw() {
  const g = rep.segs[rep.i], d = cv.width / W; c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = '#000'; c.fillRect(-20, -20, W + 40, H + 40); const u = cl(rep.t / g.dur, 0, 1);
  if (g.k === 'photo') { doorDraw(.74, 'photo'); if (!G.photo) takePhoto(); c.fillStyle = 'rgba(12,10,16,.82)'; c.fillRect(-20, -20, W + 40, H + 40); const q = cl(rep.t / .32, 0, 1), b = 1 + (1 - q) * .5, w = 290; c.save(); c.translate(W / 2, H * .47); c.rotate(-.05 + (1 - q) * .12); c.scale(b, b); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.drawImage(G.photo, -w / 2, -w * .633, w, w * 912 / 720); c.restore(); const f = cl(1 - rep.t / .3, 0, 1); if (f) { c.fillStyle = `rgba(255,255,255,${f})`; c.fillRect(-20, -20, W + 40, H + 40); } if (rep.t < .9) big('찰칵!', W / 2, H * .9, 40, '#FFE14D', -.05); return; }
  if (g.k === 'clip') clipDraw(u, g.cam); else doorDraw(u, g.cam);
  // 필름 느낌
  c.fillStyle = 'rgba(255,150,60,.1)'; c.fillRect(-20, -20, W + 40, H + 40); const v = c.createRadialGradient(W / 2, H / 2, H * .2, W / 2, H / 2, H * .55); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = v; c.fillRect(-20, -20, W + 40, H + 40); c.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 5; i++) c.fillRect(R(0, W), R(0, H), 1.5, R(1, 9));
  const h = bars(1), a = cl(Math.min((rep.t - .25) / .35, (g.dur - rep.t) / .2), 0, 1); c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = a; c.fillStyle = '#FFF6DF'; let z = 21; c.font = `700 ${z}px ${SERIF}`; z = Math.min(z, z * 356 / c.measureText(g.cap).width); c.font = `700 ${z}px ${SERIF}`; c.fillText(g.cap, W / 2, H - h / 2 - F.sb / 2); c.globalAlpha = .75; c.font = `600 13px ${FONT}`; c.fillText(tr('오늘의 명장면'), W / 2, h - 18); c.globalAlpha = 1; c.textBaseline = 'alphabetic';
  const f = rep.i && rep.t < .12 ? 1 - rep.t / .12 : 0; if (f > 0) { c.fillStyle = `rgba(0,0,0,${f})`; c.fillRect(-20, -20, W + 40, H + 40); }
}
function render() {
  setCtx(ctx); const d = cv.width / W, A = G.foods, nb = G.state !== 'home'; c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = c.lineJoin = 'round'; if (shake && !calm) c.translate(R(-shake, shake) * .5, R(-shake, shake) * .5);
  if (rep && rep.t >= 0) { cineDraw(); return; }
  if (flipT > .01) { c.translate(W / 2, H / 2); c.rotate(Math.PI * flipT); c.translate(-W / 2, -H / 2); }
  world(A, nb);
  if (G.state === 'play' && seats() && !(ev && ['call', 'king', 'rps', 'statue'].includes(ev.k))) smiles(); if (sw > 0 && G.state === 'play') swapUi();
  if (ev && ev.t >= 0) EVS[ev.k].draw?.(ev, gx, c);
  if (held && !held.tap && held.f.k === 'japchae') { const f = held.f; c.beginPath(); c.arc(f.x, f.y, hw(f) + 10, -1.57, -1.57 + 6.28 * cl(1 - held.t / (1.25 + up('grip') * .35), 0, 1)); c.lineWidth = 5; c.strokeStyle = '#3182F6'; c.stroke(); }
  if (mom && G.state === 'mom') momDraw();
  if (G.state !== 'end' && G.state !== 'between' && !fin) A.forEach(f => { if (ev && ev.t >= 0 && f.st !== 'in' && ['rps', 'rope', 'statue', 'rain'].includes(ev.k)) return; if (f.sayT > 0 && f.say && !['gone', 'hid', 'stolen', 'zip', 'zipped'].includes(f.st)) bub(f.say, f.x, f.y - hh(f) - (f.k === 'milk' ? 26 : 14)); });
  if (G.state === 'home') { const L = ['누구 왔다, 조용히 해', '네가 더 시끄러워!', '야, 밀지 마', '지금이야?', '아직 아니야!'], i = (idleT / 1.5 | 0) % L.length, DH = F.bot - F.top; title(idleT + .2, G.hint ? F.st + 104 + (F.bot - F.st - 104) * .3 : F.st + Math.max(H < 700 ? 228 : 248, 138 / S + (H < 700 ? 78 : 88)), G.hint ? 62 : H < 700 ? 42 : 58); bub(L[i], hx(F.x + F.w * (i % 2 ? .8 : .4)), hy(H < 700 && !G.hint ? F.bot + 6 : F.bot - Math.min(DH, 380) * (i % 2 ? .36 : .25))); if (G.hint) { const y = (F.floor + H) / 2 + Math.sin(env.T * 4) * 3; rr(50, y - 26, 290, 58, 20); c.fillStyle = '#B8290F'; c.fill(); rr(50, y - 30, 290, 58, 20); fs('#F4512F', 0); c.fillStyle = '#fff'; c.font = '800 19px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tr('냉장고를 눌러서 열어 보세요'), 195, y); c.textBaseline = 'alphabetic'; finger(c, 235, F.y + F.h * .66, Math.sin(env.T * 5) > .2 ? 1 : 0); } }
  else if (titleT >= 0 && titleT < 2.3) { c.globalAlpha = titleT > 2 ? cl(1 - (titleT - 2) / .3, 0, 1) : 1; title(titleT, F.y + F.h * .42, 66); c.globalAlpha = 1; }
  if (splash > 0) { const q = 1.9 - splash, a = cl(Math.min(q * 6, splash * 4), 0, 1), x = (1 - cl(q * 6, 0, 1)) * -60; c.globalAlpha = a; const y = F.st + 190; if (G.stage >= 0) big(L(`${G.stage + 1}단계`, `LEVEL ${G.stage + 1}`), 195 + x, y - 46, 26, '#FFE14D', -.03); const nm = cfg.title || `${MOODS[cfg.mood].n} ${PLACES.find(p => p.id === cfg.place).n}`; big(nm, 195 - x, y, fit(nm, 38), '#fff', -.03); big(cfg.n, 195 + x, y + 46, fit(cfg.n, 30), '#FF8FA3', -.03); if (cfg.king && G.stage >= 0) { const s2 = L(`보스 ${BOSSES[cfg.king].n}`, `BOSS: ${BOSSES[cfg.king].n}`); big(s2, 195 - x, y + 88, fit(s2, 26), '#FF5A5A', -.03); } else if (G.stage > 0 && fresh.length) { const s2 = L(`새 반찬! ${fresh.join(', ')}`, `NEW! ${fresh.join(', ')}`); big(s2, 195 - x, y + 88, fit(s2, 24), '#7DF0A8', -.03); } c.globalAlpha = 1; }
  for (const p of pops) { if (!p.w) { p.w = 1; c.font = `900 ${p.z}px ${FONT}`; const w = c.measureText(p.s).width + 24; if (w > W - 16) { p.z *= (W - 16) / w; p.x = W / 2; } else p.x = cl(p.x, w / 2 + 8, W - 8 - w / 2); } c.globalAlpha = cl((1 - p.t) * 3, 0, 1); big(p.s, p.x, p.y - p.t * 34, p.z * (1 + Math.max(0, .15 - p.t) * 4), p.col, -.05); } c.globalAlpha = 1;
  if (fin && !fin.hit) gauge(); else if (G.state === 'close' && closeT > .8 && !fin) { const q = Math.sin(env.T * 14); big('연타!', F.x + F.w * .72, F.y + F.h * .5 + q * 5, 46, '#FFE14D', -.08); }
  if (toast && !tip && G.state !== 'end') { c.font = '700 15px ' + FONT; const tw = c.measureText(toast.s).width; if (tw > 340) c.font = `700 ${15 * 340 / tw}px ${FONT}`; const w = Math.min(tw, 340) + 30, y = F.st + 62; c.globalAlpha = cl(toast.t * 4, 0, 1); rr(195 - w / 2, y, w, 34, 17); fs('rgba(25,31,40,.94)', 0); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(toast.s, 195, y + 18); c.textBaseline = 'alphabetic'; c.globalAlpha = 1; }
  if (ev && ev.t < 0) { c.setTransform(d, 0, 0, d, 0, 0); banner(c, gx, ev, ev.t + 1.25); if (ev.hold && ev.t > -.75) { const q = 1 + Math.sin(env.T * 6) * .05; c.save(); c.translate(195, H * .4 + 100); c.scale(q, q); rr(-84, -22, 168, 44, 22); fs('#fff', 3.5); c.fillStyle = OL; c.font = '800 17px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tr('눌러서 시작'), 0, 1); c.textBaseline = 'alphabetic'; c.restore(); } }
  if (tip) { c.setTransform(d, 0, 0, d, 0, 0); tipDraw(); }
  if (rep) bars(rep.bar);
  if (G.load) { c.setTransform(d, 0, 0, d, 0, 0); loading(c, W, H, G.load.t, env.T); }
}
export const debug = () => ({ F, grid, door, catS, adds, S, dark, quake, mom, bonds, fights, gold, fin, settled, rep, clip, ev, sw, tip, want, force(k) { ev = null; startEv(k); } });
