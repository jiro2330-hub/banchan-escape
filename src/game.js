// 게임 규칙과 화면 그리기
import { FOODS, PLACES, MOODS, FRIDGES, SKINS, UPS, stage as getStage, endless } from './data.js';
import { t as tr, L, i18n } from './i18n.js';
import { scenery } from './scene.js';
import { OL, FONT, env, c, setCtx, cl, rr, fs, el, ln, face, draw, cat as drawCat, gran as drawGran, bro as drawBro, mom as drawMom, bin as drawBin, magnet, rug, doorArt } from './draw.js';
import { snd, sfx, wake } from './audio.js';
import { P } from './platform.js';

const W = 390, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
export const F = { st: 0, sb: 0 };
export const G = { state: 'home', stage: 0, tm: 0, lim: 60, miss: 0, combo: 0, best: 0, coins: 0, round: 0, stored: 0, foods: [], paused: false, skin: SKINS[0], hint: false, up: {}, cfg: null,
  onEnd() {}, pay: () => 0, onMom() {}, onFood() {}, onHome() {} };
let cv, H = 760, S = 1, ctx, shade, sh, shake = 0, slow = 0, grid, held, ptr = { x: 195, y: 560, on: 0 }, door = 1, parts = [], pops = [], toast, titleT = -1, idleT = 0, knock = 0, adds = [], addT = 0, granT = -1, catS, catT = 0, dark = 0, lastPut = -9, cfg, bump = 0, closeT = 0, timers = [], quake = 0, quakeT = 0, windT = 0, wind = 0, mom = null, splash = 0, peekK = [];
const HZ = .78, hx = x => G.hint ? x : 195 + (x - 195) * HZ, hy = y => G.hint ? y : F.bot + (y - F.bot) * HZ; // 홈에서는 냉장고를 조금 작게 그려요.
const up = k => G.up[k] || 0;

const josa = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? a : b);
const later = (f, ms) => timers.push({ f, t: ms / 1000 });
const hw = f => f.hw * env.Z, hh = f => f.hh * env.Z;
const edge = f => hw(f) + (G.state === 'home' ? 74 : 8); // 홈에서는 양옆 버튼을 피해요.
const fMin = () => F.floor + 34, fMax = () => Math.max(F.floor + 44, H - F.sb - (G.state === 'home' ? 236 : 112));
export function resize() {
  const r = cv.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  cv.width = sh.width = Math.round(r.width * d); cv.height = sh.height = Math.round(r.height * d); S = r.width / W; H = r.height / S;
  F.H = H; layout();
}
function layout() { // 냉장고 크기에 맞춰 칸과 반찬 크기를 정해요.
  const t = FRIDGES[cfg?.fridge || 'std']; F.cols = t.c; F.rows = t.r; F.bot = Math.round(H * .625); F.floor = F.bot - 6;
  F.rh = Math.min((F.bot - 16 - F.st - 124) / t.r, t.r < 3 ? 116 : 130); F.cw = Math.min(76, 320 / t.c); F.h = F.rh * t.r; F.w = F.cw * t.c; F.x = (W - F.w) / 2; F.y = F.bot - 16 - F.h; F.top = F.y - 20;
  F.bin = { x: 338, y: H - F.sb - 56 }; env.Z = cl(Math.min((F.rh - 12) / 86, F.cw / 74), .55, 1);
}
export function init(canvas) {
  cv = canvas; ctx = cv.getContext('2d'); setCtx(ctx); sh = document.createElement('canvas'); shade = sh.getContext('2d'); resize(); addEventListener('resize', resize);
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', e => { ptr = { ...pos(e), on: 1 }; if (held?.tap && Math.hypot(ptr.x - held.x, ptr.y - held.y) > 12) grab(held.f); });
  cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release); cv.addEventListener('contextmenu', e => e.preventDefault());
  let lt = 0; requestAnimationFrame(function loop(t) { let dt = Math.min(.04, (t - lt) / 1000 || 0); lt = t; if (!G.paused) { if (slow > 0) { slow -= dt; dt *= .3; } step(dt); } render(); requestAnimationFrame(loop); });
}
const mk = (k, i) => ({ k, id: i, ...FOODS[k], x: W / 2, y: F.y + F.h / 2, st: 'hid', t: 0, say: '', sayT: 0, mad: R(0, 2), face: 1, sq: 0, tx: 0, ty: 0, a: 0, taps: 0, melt: 0, shk: 0, meltMax: FOODS[k].melt });
function setup(s) { cfg = s; G.foods = s.f.map(mk); layout(); grid = Array.from({ length: F.rows }, () => Array(F.cols).fill(null)); held = null; parts = []; pops = []; toast = null; adds = [...(s.add || [])]; addT = 10; granT = -1; catS = null; catT = 9; dark = 0; timers = []; env.party = env.close = env.dead = false; mom = null; quake = 0; quakeT = 8; windT = 4; wind = 0; splash = 0; G.cfg = s; G.frozen = env.frozen = 0; lastPut = -9; slow = 0; snd.fast = false; }
export function home(stage) { G.stage = stage; setup({ ...getStage(stage), f: [], add: [] }); G.state = 'home'; door = 1; titleT = -1; idleT = 0; song();
  if (!G.hint) { const s = getStage(stage).f.filter(k => FOODS[k].w < 3 && k !== 'melon'); s.slice(0, 3).forEach((k, i) => { const f = mk(k, i); f.st = 'run'; f.x = f.tx = cl(100 + i * 95, edge(f), W - edge(f)); f.y = f.ty = R(fMin(), fMax()); G.foods.push(f); }); peekK = [3, 4, 5].map(i => s[i % s.length] || 'egg'); } snd.play = true; }
export function start(stage, bonus = 0) {
  G.stage = stage; G.tm = G.miss = G.combo = G.best = G.coins = G.stored = 0; G.round = stage < 0 ? 1 : 0; 
  setup(stage < 0 ? endless(1) : getStage(stage)); song(); G.lim = (stage < 0 ? 50 : cfg.t + bonus) + up('late') * 2; burst(stage === 0);
}
const song = () => { snd.song = PLACES.find(p => p.id === cfg.place).song; };
function burst(title) {
  G.state = 'open'; snd.play = true; shake = 14; sfx.bam(); P.haptic('wiggle'); titleT = title ? 0 : -1; if (!title) splash = 1.9;
  G.foods.forEach((f, i) => later(() => { f.x = R(100, 290); f.y = R(F.y + 40, F.bot - 60); eject(f, i % 2 === 0); say(f, i % 3 ? pick(f.run) : '살려줘!', 1.7); }, i * 70));
  later(() => { G.state = 'play'; if (G.stage === 0) { note(L(`엄마: ${cfg.m}`, `Mom: ${cfg.m}`), 2.2); later(() => note('엄마가 오기 전에 냉장고에 숨겨요!', 4), 2300); } else if (!G.round) note(L(`엄마: ${cfg.m}`, `Mom: ${cfg.m}`), 2.6); }, title ? 1700 : 1000);
}
const say = (f, s, t = 1.5) => { f.say = tr(s); f.sayT = t; };
export const note = (s, t = 3) => { toast = { s: tr(s), t }; };
const pop = (s, x, y, col = '#fff', z = 24) => pops.push({ s: tr(s), x: cl(x, 60, W - 60), y, col, z, t: 0 });
function puff(x, y, col, n = 10) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: R(-150, 150), vy: R(-190, 40), t: R(.3, .7), r: R(3, 8), col }); }
function confetti() { for (let i = 0; i < 70; i++) parts.push({ x: R(0, W), y: R(-60, F.top), vx: R(-60, 60), vy: R(-40, 120), t: R(1, 2.2), r: R(3, 6), col: pick(['#F04452', '#3182F6', '#FFD23F', '#3FB895', '#fff']), g: 160 }); }
function unslot(f) { if (!f.slot) return; for (const r of grid) for (let i = 0; i < r.length; i++) if (r[i] === f) r[i] = null; f.slot = null; }
function eject(f, loud = true) { unslot(f); if (held?.f === f) held = null; f.st = 'fly'; f.t = 0; f.sx = f.x; f.sy = f.y; f.ex = f.tx = R(edge(f), W - edge(f)); f.ey = f.ty = R(fMin(), fMax()); if (loud) { say(f, pick(f.run)); sfx.scream(f.p); } }
function slotPos(f) { const [r, i] = f.slot, h = f.h || 1; f.x = F.x + (i + f.w / 2) * F.cw; f.y = F.y + (r + h) * F.rh - hh(f) - 7; }
function penalty(sec, x, y, why) { G.tm = Math.min(G.lim, G.tm + sec); G.miss++; G.combo = 0; pop(L(`-${sec}초`, `-${sec}s`), x, y, '#FF5A5A', 28); if (why) note(why); P.haptic('error'); shake = 9; }

function pos(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / S, y: (e.clientY - r.top) / S }; }
function at(p) { let b = null, bd = 1e9; for (const f of G.foods) { if (!['run', 'in', 'fly', 'cling'].includes(f.st) || (f.st === 'fly' && f.t < .25)) continue; const dx = Math.max(0, Math.abs(p.x - f.x) - hw(f)), dy = Math.max(0, Math.abs(p.y - f.y) - hh(f)), o = Math.hypot(dx, dy), d = o + Math.hypot(p.x - f.x, p.y - f.y) * .1; if (o < 20 && d < bd) { b = f; bd = d; } } return b; }
function down(e) {
  wake(); const p = ptr = { ...pos(e), on: 1 }; if (G.paused) return; if (G.state === 'mom') { if (mom.t > .6) mom.end(); return; }
  if (G.state === 'home') { if (G.hint) return G.onHome(); const f = at(p); if (f) { eject(f); f.sq = 1.4; P.haptic('tap'); puff(f.x, f.y, '#fff', 8); return; } if (p.x > hx(F.x - 16) && p.x < hx(F.x + F.w + 16) && p.y > hy(F.top) && p.y < F.bot) G.onHome(); return; }
  if (G.state === 'close') { door = Math.min(1, door + .11 * (1 + up('push') * .22)); shake = 5; bump = 1; sfx.push(); P.haptic('tap'); puff(F.x + F.w * door, p.y, '#fff', 3); return; }
  if (G.state !== 'play' || held) return;
  if (quake > 0 && p.x > F.x - 20 && p.x < F.x + F.w + 20 && p.y > F.top && p.y < F.bot) { quake = 0; quakeT = R(10, 15); pop('잡았다!', W / 2, F.y + F.h / 2, '#7DF0A8', 32); sfx.thud(); P.haptic('success'); G.coins++; return; }
  if (catS && Math.hypot(p.x - catS.x, p.y - catS.y) < 52) { const br = catS.bro; br ? sfx.no() : sfx.meow(); pop(br ? '쳇!' : '야옹!', catS.x + catS.d * 50, catS.y - 40, '#FFE14D'); puff(catS.x, catS.y, br ? '#3FB895' : '#3A3440', 10); P.haptic('tap'); catS = null; catT = R(11, 16); G.coins += 2; return; }
  const f = at(p); if (!f) return; try { cv.setPointerCapture(e.pointerId); } catch {}
  if (f.st === 'cling') { f.taps++; f.sq = 1; sfx.no(); P.haptic('tap'); if (f.taps >= 3) { f.st = 'angel'; f.t = 0; say(f, '…행복했다', 2.5); sfx.sad(); scored(f); } else say(f, f.taps === 1 ? '안 돼! 놓지 마!' : '우리 3년이나 됐잖아!', 2); return; }
  if (f.st === 'in') { held = { f, tap: 1, x: p.x, y: p.y }; return; }
  grab(f);
}
function grab(f) { unslot(f); held = { f, t: 0 }; f.st = 'held'; f.sq = 1; say(f, pick(f.grab), 1.3); sfx.scream(f.p); P.haptic('tickMedium'); if (f.k === 'milk' && !f.told) { f.told = 1; note('유통기한이 지났어요. 쓰레기통으로!'); } }
function scored(f) { G.combo = G.tm - lastPut < 3.2 ? G.combo + 1 : 1; lastPut = G.tm; G.best = Math.max(G.best, G.combo); if (!f.done) { f.done = 1; G.stored++; G.coins++; G.onFood(f.k); } if (G.combo > 1) { G.coins++; pop(L(`${G.combo} 콤보!`, `${G.combo} COMBO!`), f.x, f.y - hh(f) - 30, '#FFE14D', 20 + Math.min(G.combo, 8) * 2); } }
function release() {
  if (!held) return; const { f, tap } = held; held = null;
  if (tap) { f.sq = 1; f.mad = 0; sfx.put(); P.haptic('tap'); say(f, f.k === 'kimchi' ? '…알았다' : '꾹!', .9); return; }
  if (f.st !== 'held') return; const x = f.x, y = f.y;
  if (Math.abs(x - F.bin.x) < 54 && y > F.bin.y - 84) {
    if (f.k === 'milk') { f.st = 'cling'; f.taps = 0; f.x = F.bin.x; f.y = F.bin.y - 50 * env.Z; say(f, '으아앙! 버리지 마!', 2); note('매달렸어요! 톡톡 눌러서 떼어 내요'); sfx.scream(1); }
    else if (f.trash) { f.st = 'gone'; puff(F.bin.x, F.bin.y - 30, '#8FC077', 14); pop('쏙!', F.bin.x, F.bin.y - 60); sfx.put(2); scored(f); }
    else { eject(f, false); say(f, '저 아직 멀쩡해요!'); sfx.no(); } return; }
  if (x > F.x - 24 && x < F.x + F.w + 24 && y > F.y - 34 && y < F.bot + 4) return place(f, x, y);
  f.st = 'run'; f.y = f.ty = cl(y, fMin(), fMax()); f.x = f.tx = cl(x, hw(f) + 4, W - hw(f) - 4);
}
function place(f, x, y) {
  if (f.trash) { G.foods.filter(q => q.st === 'in').sort(() => Math.random() - .5).slice(0, 2).forEach(q => { eject(q); say(q, '으악 냄새!', 1.8); }); eject(f, false); say(f, '내가 뭐 어때서!'); puff(x, y, '#9BBF3B', 16); penalty(2, x, y); return; }
  const h = f.h || 1; let br = -1, bi = -1, bd = 1e9;
  for (let r = 0; r + h <= F.rows; r++) { if (cfg.fz && !!f.cold !== (r === 0)) continue; for (let i = 0; i + f.w <= F.cols; i++) { let ok = true; for (let a = 0; a < h; a++) for (let j = 0; j < f.w; j++) if (grid[r + a][i + j]) ok = false; const d = Math.abs(F.x + (i + f.w / 2) * F.cw - x) + Math.abs(F.y + (r + h / 2) * F.rh - y) * 1.6; if (ok && d < bd) { bd = d; br = r; bi = i; } } }
  const row = cl((y - F.y) / F.rh | 0, 0, F.rows - 1);
  if (cfg.fz && !f.cold && row === 0 && h === 1) { eject(f, false); say(f, '으드드 얼어 죽겠다!'); sfx.freeze(); return; }
  if (cfg.fz && f.cold && row > 0) { eject(f, false); say(f, '여긴 미지근해!'); note('맨 위 냉동칸에 넣어요'); sfx.no(); return; }
  if (br < 0 || bd > F.rh * 1.75) { eject(f, false); say(f, '자리 없잖아!'); sfx.no(); P.haptic('error'); return; }
  for (let a = 0; a < h; a++) for (let j = 0; j < f.w; j++) grid[br + a][bi + j] = f;
  f.slot = [br, bi]; f.st = 'in'; f.mad = f.melt = f.shk = 0; f.sq = 1.2; slotPos(f); say(f, pick(f.in), 1.1); scored(f); sfx.put(Math.min(G.combo, 12)); P.haptic('softMedium'); puff(f.x, f.y + hh(f), '#fff', 8); if (f.k === 'melon') { shake = 12; sfx.bam(); }
}
export function useItem(k) { if (G.state !== 'play') return false; if (k === 'ice') { G.frozen = 5; env.frozen = true; sfx.freeze(); pop('얼음!', W / 2, fMin() + 60, '#BFE8FF', 40); } else { G.lim += 10; pop('+10초', W / 2, 90 + F.st, '#7DF0A8', 32); sfx.coin(); } P.haptic('success'); return true; }

const left = () => G.foods.filter(f => !['in', 'gone', 'angel'].includes(f.st)).length;
function step(dt) {
  env.T += dt; const play = G.state === 'play'; shake = Math.max(0, shake - dt * 30); bump = Math.max(0, bump - dt * 6);
  for (const t of timers) t.t -= dt; const due = timers.filter(t => t.t <= 0); timers = timers.filter(t => t.t > 0); due.forEach(t => t.f());
  if (toast && (toast.t -= dt) < 0) toast = null; if (titleT >= 0) titleT += dt; splash = Math.max(0, splash - dt); if (mom) momStep(dt); for (const p of pops) p.t += dt; pops = pops.filter(p => p.t < 1);
  if (G.state === 'home') { idleT += dt; knock = Math.max(0, knock - dt * 3); if (idleT % 1.5 < dt) knock = 1; if (!G.hint) { door = .74 + Math.sin(env.T * 2.1) * .04 - knock * .03; if (idleT > 2 && idleT % 3.4 < dt && G.foods.length) { const f = pick(G.foods); if (f.st === 'run') say(f, pick(f.run), 1.6); } } }
  if (G.state === 'open') door = Math.max(0, door - dt * 9);
  if (G.frozen > 0 && play) { G.frozen -= dt; env.frozen = G.frozen > 0; }
  const fr = env.frozen;
  if (play) {
    G.tm += dt; snd.fast = G.lim - G.tm < 12; if (held && !held.tap) held.t += dt;
    if (adds.length) { addT -= dt; if (!left()) addT = Math.min(addT, .6); if (addT <= 0) { addT = 11; granT = 0; const k = adds.shift(); sfx.coin(); later(() => { if (G.state !== 'play') return; const f = mk(k, G.foods.length); G.foods.push(f); f.x = W - 30; f.y = F.floor + 20; eject(f); note(cfg.box ? L(`택배 도착! ${josa(FOODS[k].name, '이', '가')} 왔어요`, `Delivery: ${FOODS[k].name}!`) : L(`할머니가 ${FOODS[k].name}도 넣으래요`, `Grandma brought ${FOODS[k].name}`)); }, 900); timers[timers.length - 1].add = 1; } }
    if ((cfg.cat || cfg.bro) && !fr) { if (!catS) { catT -= dt; if (catT <= 0) { const br = cfg.bro && (!cfg.cat || Math.random() < .5), o = G.foods.filter(f => f.st === (br ? 'in' : 'run') && !f.trash && f.k !== 'melon'); if (o.length) { const f = pick(o), d = f.x < W / 2 ? 1 : -1; catS = { f, d, bro: br, x: d > 0 ? 20 : W - 20, y: br ? cl(f.y + 6, F.y + 20, F.bot - 40) : cl(f.y - 20, fMin(), fMax()), t: 0 }; say(f, br ? '동생이다! 숨어!' : '고, 고양이다!', 2); br ? sfx.tap() : sfx.meow(); } else catT = 2; } }
      else { catS.t += dt; if (!(catS.bro ? ['in'] : ['run', 'fly']).includes(catS.f.st)) { catS = null; catT = R(8, 13); } else if (catS.t > 3) { const f = catS.f, br = catS.bro; unslot(f); if (held?.f === f) held = null; f.st = 'stolen'; f.t = 0; f.x = catS.x; f.y = catS.y; penalty(br ? 3 : 5, catS.x, catS.y - 40, L(`${br ? '동생이' : '고양이가'} ${josa(f.name, '을', '를')} ${br ? '꺼내' : '물고'} 갔어요`, `${br ? 'Your brother' : 'The cat'} took ${f.name}`)); catS = null; catT = R(11, 16); } } }
    if (cfg.quake && !fr) { if (quake > 0) { quake -= dt; shake = Math.max(shake, 7); if (Math.random() < dt * 6) sfx.thud(); if (quake <= 0) { quakeT = R(11, 15); const o = G.foods.filter(f => f.st === 'in' && f.k !== 'melon'); shake = 16; sfx.bam(); G.foods.forEach(f => { if (f.st === 'run') f.sq = 1.4; }); if (o.length) { const f = pick(o); eject(f); say(f, '지진이다!'); penalty(2, f.x, f.y); } } } else if ((quakeT -= dt) < 0) { quake = 1.9; note('쿵쿵! 냉장고를 눌러 잡아요', 2); P.haptic('wiggle'); } }
    if (cfg.wind) { windT -= dt; if (windT <= 0) { wind = wind ? 0 : Math.random() < .5 ? -1 : 1; windT = wind ? 5 : R(4, 6); if (wind) note('바람이 불어요!', 1.6); } } else wind = 0;
    if (cfg.dark) { const q = (G.tm + 2) % 13; const on = q > 6; if (on && !dark) { note('정전이에요!'); sfx.no(); } dark = on ? (q < 6.5 && Math.random() < .4 ? 0.01 : 1) : 0; }
    if (!left() && !adds.length && !timers.some(t => t.add) && !G.foods.some(f => f.st === 'angel')) { G.state = 'close'; closeT = 0; dark = 0; catS = null; env.close = true; door = G.round ? .35 : .12; note('문을 마구 눌러서 닫아요!', 99); G.foods.forEach(f => f.st === 'in' && say(f, pick(['안 돼!', '밀어!', '열어 줘!', '답답해!']), 2)); }
    else if (G.tm >= G.lim) lose();
  }
  if (G.state === 'close') { closeT += dt; if (!G.round) G.tm = Math.min(G.lim - .1, G.tm + dt); if (door < 1) door = Math.max(.05, door - dt * .3); if (Math.random() < dt * 3) { const i = G.foods.filter(q => q.st === 'in'); if (i.length) say(pick(i), pick(['밀어!', '안 돼!', '잠깐만!', '발 꼈어!']), .8); } if (door >= 1) closed(); }
  for (const f of G.foods) move(f, dt, play, fr);
  for (const p of parts) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 500) * dt; } parts = parts.filter(p => p.t > 0);
  if (granT >= 0 && (granT += dt) > 2.6) granT = -1;
}
function move(f, dt, play, fr) {
  f.sayT -= dt; f.sq = Math.max(0, f.sq - dt * 4);
  if (f.st === 'fly') { f.t += dt * 1.5; const t = Math.min(1, f.t); f.x = f.sx + (f.ex - f.sx) * t; f.y = f.sy + (f.ey - f.sy) * t - Math.sin(t * Math.PI) * 110; f.a = Math.sin(t * Math.PI * 2) * .6; if (t >= 1) { f.st = 'run'; f.a = 0; f.sq = 1; if (f.k === 'melon') { shake = 8; sfx.bam(); } } }
  else if (f.st === 'run') { if (fr || env.dead) return;
    if (f.meltMax && play) { f.melt += dt / f.meltMax; if (f.melt > .7 && f.melt - dt / f.meltMax <= .7) say(f, '나 녹는다고!', 2); if (f.melt >= 1) { f.melt = 0; puff(f.x, f.y, '#9FE8D0', 16); penalty(4, f.x, f.y - 30, L(`${josa(f.name, '이', '가')} 녹아 버렸어요`, `${f.name} melted`)); } }
    f.shk = Math.max(0, f.shk - dt * .5);
    const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy); if (d < 8) { f.tx = R(edge(f), W - edge(f)); f.ty = R(fMin(), fMax()); if (Math.random() < .3 && f.sayT < 0 && play) say(f, pick(f.run)); } else { const sp = f.sp * (catS?.f === f ? .25 : 1) * (cfg.fast ? 1.55 : 1); f.x = cl(f.x + dx / d * sp * dt + (play ? wind * 95 * dt : 0), hw(f) + 4, W - hw(f) - 4); if (wind && Math.abs(f.x - (wind > 0 ? W - hw(f) - 4 : hw(f) + 4)) < 2) f.tx = f.x; f.y += dy / d * sp * .8 * dt; f.face = dx > 0 ? 1 : -1; } }
  else if (f.st === 'held') { const ox = f.x, oy = f.y, q = Math.min(1, dt * (f.k === 'melon' ? 5 : 22)); f.x += (ptr.x - f.x) * q; f.y += (ptr.y - 22 - f.y) * q; f.a = cl((f.x - ox) * .06, -.5, .5) + Math.sin(env.T * 30) * .06;
    if (f.k === 'cola') { const v = Math.hypot(f.x - ox, f.y - oy) / Math.max(dt, .001); f.shk = Math.max(0, f.shk + (v > 420 ? (v - 420) / 900 * dt * 5 * (1 - up('grip') * .14) : -.25 * dt)); if (f.shk > .5 && !f.w1) { f.w1 = 1; say(f, '흔들지 말랬지…', 1.2); } if (f.shk >= 1) { f.shk = 0; f.w1 = 0; puff(f.x, f.y - 30, '#A0522D', 30); sfx.fizz(); const { x, y } = f; eject(f, false); say(f, '푸슈슈슉!'); penalty(3, x, y, '콜라는 천천히 옮겨요'); } }
    if (f.k === 'japchae' && held && held.t > 1.25 + up('grip') * .35 && play) { eject(f, false); say(f, '미끄덩~'); sfx.no(); } }
  else if (f.st === 'stolen') { f.t += dt; if (f.t > 3) { eject(f); say(f, '침 묻었어…', 2); } }
  else if (f.st === 'in') { f.a = 0; slotPos(f); if (play && !fr && f.k === 'kimchi') { const b = (G.stage > 9 || G.round > 5 ? 7 : 9) + up('lid') * 1.5; f.mad += dt; if (f.mad > b - 2.6 && f.mad - dt <= b - 2.6) { say(f, '나 터진다…!', 2.4); note('묵은지를 톡 눌러 달래요', 2); } if (f.mad > b) { const n = G.foods.find(q => q.st === 'in' && q !== f && q.slot[0] === f.slot[0]); sfx.bam(); puff(f.x, f.y, '#E5392B', 22); const { x, y } = f; eject(f, false); say(f, '자유다!!', 2); if (n) { eject(n); say(n, '나는 왜!', 2); } penalty(2, x, y); } } }
  else if (f.st === 'zip') { f.t += dt * 4.5; const t = Math.min(1, f.t); f.x = f.sx + (f.ex - f.sx) * t; f.y = f.sy + (f.ey - f.sy) * t; f.a += dt * 16; if (t >= 1) { f.st = 'zipped'; f.a = R(-.3, .3); } }
  else if (f.st === 'angel') { f.t += dt; f.y -= dt * 75; f.x += Math.sin(f.t * 3) * .6; if (f.t > 2.2) f.st = 'gone'; }
}
// 엄마 등장. 지면 화를 내고 3초 만에 직접 정리하고, 이기면 용돈 봉투를 줘요.
const BAD = ['이게 다 뭐야!!', '너 지금 뭐 하니!!', '내가 못 살아!!', '냉장고가 왜 비었어!!', '하나 둘 셋 센다!!'], FAST = ['엄마는 3초면 해', '비켜 봐, 이렇게 하는 거야', '으이구, 이리 줘'], GOOD = ['어머, 이걸 네가 했어?', '웬일이니, 다 컸네!', '냉장고가 숨을 쉬네!', '우리 집 보물이네!', '옆집에 자랑해야지'], DEAD = ['…(죽은 척)', '저는 그냥 반찬인데요', '들켰다', '얘가 시켰어요', '쉿, 움직이지 마'];
function lose() {
  held = null; catS = null; dark = 0; quake = wind = 0; toast = null; adds = []; timers = []; env.dead = true; snd.play = false; G.onMom(false);
  G.foods.forEach(f => { if (['held', 'cling', 'fly', 'stolen', 'angel'].includes(f.st)) { f.st = f.st === 'angel' ? 'gone' : 'run'; f.a = 0; f.x = cl(f.x, hw(f) + 6, W - hw(f) - 6); f.y = cl(f.y, fMin(), fMax()); } f.sayT = 0; if (f.st === 'run') f.x = f.tx = hw(f) + 6 + (f.x - hw(f)) * .5; });
  let over = 0; const end = () => { if (!over) { over = 1; G.state = 'end'; door = 1; G.foods.forEach(f => f.st = 'gone'); G.onEnd(false); } };
  mom = { bad: 1, t: 0, a: pick(BAD), b: pick(FAST), i: 0, end }; G.state = 'mom'; shake = 20; sfx.bam(); P.haptic('error');
  later(sfx.mom, 450); later(() => { shake = 16; sfx.bam(); }, 560); later(() => { const o = G.foods.filter(f => f.st === 'run'); o.sort(() => Math.random() - .5).slice(0, 2).forEach((f, i) => say(f, DEAD[(i + Math.random() * 5 | 0) % 5], 1.6)); }, 1100);
  later(() => { const o = G.foods.filter(f => f.st === 'run'); o.forEach((f, i) => later(() => { f.st = 'zip'; f.t = 0; f.sx = f.x; f.sy = f.y; f.ex = R(F.x + 40, F.x + F.w - 40); f.ey = R(F.y + 30, F.bot - 40); sfx.whoosh(i); puff(f.x, f.y, '#fff', 5); }, i * 75)); later(() => { mom.shut = 1; }, o.length * 75 + 350); later(() => { door = 1; shake = 18; sfx.bam(); }, o.length * 75 + 480); later(end, o.length * 75 + 1700); }, 2900);
}
function closed() { toast = null; shake = 18; slow = .35; sfx.bam(); P.haptic('success'); puff(W / 2, F.y + F.h / 2, '#fff', 24);
  if (G.round) { G.state = 'between'; const bonus = Math.max(10, 26 - G.round); G.lim += bonus; pop(L(`+${bonus}초`, `+${bonus}s`), W / 2, F.y + F.h * .6, '#7DF0A8', 40); pop(L(`${G.round + 1}번째 냉장고`, `FRIDGE ${G.round + 1}`), W / 2, F.y + F.h * .3, '#fff', 34); G.coins += 2; later(() => { G.round++; setup(endless(G.round)); song(); burst(false); }, 1000); return; }
  G.state = 'mom'; snd.play = false; G.onMom(true); let over = 0; const end = () => { if (!over) { over = 1; G.state = 'end'; G.onEnd(true); } }; mom = { t: -.5, a: pick(GOOD), end };
  later(() => { sfx.win(); P.haptic('confetti'); }, 900); later(confetti, 1000); later(() => { pop(L(`용돈 +${G.pay()}`, `+${G.pay()} COINS`), W / 2 - 40, F.floor - 20, '#FFE14D', 36); sfx.coin(); }, 1700); later(end, 3300); }
function momStep(dt) { mom.t += dt; if (mom.shut) door = Math.min(1, door + dt * 9); }
function momDraw() {
  const t = mom.t; if (t < 0) return; const x = W + 90 - cl(t / .35, 0, 1) * (mom.bad ? 205 : 175), y = F.floor + 26, suit = ['space', 'sub'].includes(cfg.place);
  if (mom.bad) { c.fillStyle = `rgba(20,0,10,${.34 * cl(t * 3, 0, 1)})`; c.fillRect(-20, -20, W + 40, H + 40); G.foods.filter(f => f.st === 'run' || f.st === 'zip').forEach(draw); }
  drawMom(x, y, 1.45, mom.bad ? 'angry' : 'happy', suit);
  if (mom.bad) { if (t < .5) big('쾅!', W / 2 - 40, F.y + F.h * .35, 92 - t * 40, '#FFE14D', -.1); else if (t < 2.7) big(mom.a, W / 2, F.st + 150 + Math.sin(env.T * 40) * 2.5, fit(mom.a, 58), '#FF4D3D', -.04); else bub(mom.b, x - 30, y - 92); }
  else if (t > .4) bub(mom.a, x - 30, y - 92);
}

/* 그리기 */
function kitchen() { scenery(c, cfg.place, cfg.mood, F, H, env.T); if (env.rug) rug(env.rug, W / 2, (F.floor + H - F.sb) / 2 - 20, 1.05);
  if (wind) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3.5; for (let i = 0; i < 7; i++) { const q = (env.T * 1.3 + i * .143) % 1, x = wind > 0 ? -80 + q * 540 : W + 80 - q * 540, y = F.floor + 24 + (i * 41) % Math.max(40, H - F.floor - 100); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 24, y - 7, x + 52, y); c.stroke(); } }
  if (cfg.fast && G.state !== 'home') for (let i = 0; i < 4; i++) el(60 + i * 88, F.floor + 50 + (i % 2) * 74, 40, 13, 'rgba(255,205,60,.5)'); }
const jig = () => G.state === 'home' ? knock * Math.sin(env.T * 55) * 5 : 0;
function fridge() { const { x, y, w, h, top, bot } = F; c.save(); c.translate(jig(), 0); rr(x - 16, top, w + 32, bot - top, 22); fs(G.skin.body, 4); rr(x, bot - 3, 26, 12, 3); fs('#22324F'); rr(x + w - 26, bot - 3, 26, 12, 3); fs('#22324F'); rr(x - 3, y - 6, w + 6, h + 12, 10); fs('#E6F3FF');
  c.fillStyle = '#fff'; c.globalAlpha = .75; c.beginPath(); c.moveTo(x + w / 2 - 40, y - 3); c.lineTo(x + w / 2 + 40, y - 3); c.lineTo(x + w - 10, y + h); c.lineTo(x + 10, y + h); c.fill(); c.globalAlpha = 1;
  if (cfg?.fz) { rr(x - 1, y - 4, w + 2, F.rh - 2, 8); fs('#A9DCFF', 0); c.fillStyle = '#fff'; const iw = w / 12; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x + i * iw, y - 4); c.lineTo(x + iw * (i + 1), y - 4); c.lineTo(x + iw * i + 12, y + 6 + (i * 7 % 11)); c.fill(); } c.fillStyle = 'rgba(30,90,150,.5)'; c.font = '800 13px ' + FONT; c.textAlign = 'right'; c.fillText(tr('냉동칸'), x + w - 8, y + 26); }
  if (held && !held.tap && held.f.y < F.bot && held.f.y > F.y - 30 && !held.f.trash) { const f = held.f, hhh = f.h || 1, r = cl(Math.round((f.y - F.y) / F.rh - hhh / 2), 0, F.rows - hhh), i = cl(Math.round((f.x - x) / F.cw - f.w / 2), 0, F.cols - f.w); let ok = !(cfg.fz && !!f.cold !== (r === 0)); for (let a = 0; a < hhh; a++) for (let j = 0; j < f.w; j++) if (grid[r + a][i + j]) ok = false; c.fillStyle = ok ? 'rgba(49,130,246,.22)' : 'rgba(240,68,82,.22)'; c.fillRect(x + i * F.cw + 2, y + r * F.rh, f.w * F.cw - 4, hhh * F.rh - 6); }
  for (let i = 1; i <= F.rows; i++) { rr(x - 2, y + i * F.rh - 5, w + 4, 6, 3); fs('#9CCBEF', 2.2); } c.strokeStyle = 'rgba(70,130,190,.28)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); for (let i = 1; i < F.cols; i++) { c.moveTo(x + i * F.cw, y + 4); c.lineTo(x + i * F.cw, y + h - 6); } c.stroke(); c.setLineDash([]); c.restore(); }
function peek() { // 문틈으로 내다보는 반찬들
  c.fillStyle = 'rgba(12,18,48,.55)'; rr(F.x - 3, F.y - 6, F.w + 6, F.h + 12, 10); c.fill(); peekK.forEach((k, i) => { if (i >= F.rows) return; const q = Math.max(0, Math.sin(env.T * 1.4 + i * 2.1)), f = { ...FOODS[k], k, st: 'in', a: -.12 * q, sq: 0, face: 1, mad: 0, y: F.y + (i + 1) * F.rh - FOODS[k].hh * env.Z - 7 }; f.x = F.x + F.w * .8 + f.hw * env.Z * .55 - q * 26 + 14; c.save(); c.beginPath(); c.rect(F.x - 3, F.y - 6, F.w + 6, F.h + 12); c.clip(); draw(f); c.restore(); }); }
function doorD() { if (door <= .01) return; const { w, top, bot, x } = F, dw = (w + 32) * door, DH = bot - top, hm = G.state === 'home'; c.save(); c.translate(x - 16 + jig() - bump * 2, 0); rr(0, top - 2, Math.max(dw, 24), DH + 4, Math.min(22, dw / 2)); fs(G.skin.door, 4);
  if (door > .2) { c.save(); c.clip(); c.scale(door, 1); c.translate(0, top); doorArt(w + 32, DH, G.skin); c.restore(); c.save(); c.scale(door, 1); rr(w + 2, top + DH * .24, 12, Math.min(104, DH * .34), 6); fs('#F2F4F6'); if (F.cols > 4 && F.rows > 2) { ln(3.5, (w + 32) / 2, top, (w + 32) / 2, bot); rr((w + 32) / 2 - 20, top + DH * .24, 10, Math.min(104, DH * .34), 5); fs('#F2F4F6'); } const ny = top + DH * (hm ? .84 : .2); c.save(); c.translate(70, ny); c.rotate(-.12); rr(-36, -24, 80, 50, 3); fs('#FFF7B0', 2.5); c.fillStyle = OL; c.font = '800 12px ' + FONT; c.textAlign = 'center'; c.fillText(tr('반찬부터'), 4, -3); c.fillText(tr('먹어라 - 엄마'), 4, 13); el(4, -23, 5, 5, '#E5392B', 2); c.restore(); magnet(env.magnet, w - 34, top + (hm && DH < 290 ? DH * .84 : 44));
    if (hm) for (const [a, b] of [[.75, .62], [.46, .72], [.86, .86]]) { c.globalAlpha = knock; el(a * w, top + DH * b, 24, 19, G.skin.bump, 2.5); c.globalAlpha = 1; } c.restore(); } c.restore(); }
function big(s, x, y, z, col, rot = 0) { s = tr(s); c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${z}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = z * .28; c.strokeStyle = OL; c.strokeText(s, 0, z * .05); c.fillStyle = col; c.fillText(s, 0, 0); c.restore(); }
function bub(s, x, y) { s = tr(s); c.font = '800 15px ' + FONT; const w = c.measureText(s).width + 22, bx = cl(x - w / 2, 6, W - w - 6), by = Math.max(F.st + 66, y - 34), tx = cl(x, bx + 14, bx + w - 14); c.beginPath(); c.moveTo(tx - 7, by + 26); c.lineTo(tx, by + 38); c.lineTo(tx + 7, by + 26); c.closePath(); fs('#fff', 2.6); rr(bx, by, w, 30, 13); fs('#fff', 2.6); c.fillStyle = '#fff'; c.fillRect(tx - 5.5, by + 25, 11, 3.8); c.fillStyle = '#191F28'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, bx + 11, by + 16); c.textBaseline = 'alphabetic'; }
function fit(s, m, w = 350) { c.font = `900 ${m}px ${FONT}`; return m * Math.min(1, w / (c.measureText(tr(s)).width + m * .3)); } // 긴 글자는 화면 폭에 맞춰 줄여요.
// 스티커처럼 흰 테두리, 두께, 그라데이션을 겹쳐 그리는 로고
function title(t, y, z) {
  const en = i18n.lang === 'en', rows = en ? [['BANCHAN', -z * .44, .84, 0], ['ESCAPE!', z * .5, .98, 1]] : [['반찬', -z * .56, 1.12, 0], ['대탈출', z * .6, 1.3, 1]], P = []; let n = 0;
  for (const [w, oy, k, hot] of rows) { const q = z * k; c.font = `900 ${q}px ${FONT}`; const ws = [...w].map(s => c.measureText(s).width + q * (en ? .05 : .02)); let x = 195 - ws.reduce((a, b) => a + b, 0) / 2; [...w].forEach((s, i) => { const p = cl((t - .2 - n++ * .05) / .18, 0, 1), e = p < 1 ? p : 1; if (p > 0) P.push({ s, x: x + ws[i] / 2, y: y + oy + (i % 2 ? 4 : -4) + (calm ? 0 : Math.sin(env.T * (G.state === 'home' ? 2.6 : 12) + i * .9) * 3), q: q * (1 + (1 - e) * 1.6), r: (i % 2 ? .07 : -.07) + (hot ? -.02 : .02), hot }); x += ws[i]; }); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const pass = f => P.forEach(o => { c.save(); c.translate(o.x, o.y); c.rotate(o.r); c.font = `900 ${o.q}px ${FONT}`; f(o); c.restore(); });
  pass(o => { c.lineWidth = o.q * .5; c.strokeStyle = '#fff'; c.strokeText(o.s, 0, o.q * .06); });
  pass(o => { c.lineWidth = o.q * .27; c.strokeStyle = OL; c.strokeText(o.s, 0, o.q * .11); c.strokeText(o.s, 0, 0); });
  pass(o => { const h = o.q * .5, d = c.createLinearGradient(0, -h, 0, h); if (o.hot) { d.addColorStop(0, '#FFB03A'); d.addColorStop(.5, '#FF5A36'); d.addColorStop(1, '#F01E4B'); } else { d.addColorStop(0, '#fff'); d.addColorStop(1, '#FFE08A'); } c.fillStyle = d; c.fillText(o.s, 0, 0); });
  c.textBaseline = 'alphabetic'; }
function night() { const d = cv.width / W; shade.setTransform(1, 0, 0, 1, 0, 0); shade.globalCompositeOperation = 'source-over'; shade.clearRect(0, 0, sh.width, sh.height); shade.fillStyle = 'rgba(8,10,28,.93)'; shade.fillRect(0, 0, sh.width, sh.height); shade.globalCompositeOperation = 'destination-out'; shade.setTransform(d, 0, 0, d, 0, 0); const g = shade.createRadialGradient(ptr.x, ptr.y - 20, 40, ptr.x, ptr.y - 20, 118); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.7, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); shade.fillStyle = g; shade.fillRect(0, 0, W, H); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = dark; c.drawImage(sh, 0, 0); c.restore(); }
function render() {
  setCtx(ctx); const d = cv.width / W, A = G.foods, nb = G.state !== 'home'; c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = c.lineJoin = 'round'; if (shake && !calm) c.translate(R(-shake, shake) * .5, R(-shake, shake) * .5);
  kitchen(); if (granT >= 0 && !cfg.box) { const q = Math.sin(cl(granT / 2.6, 0, 1) * Math.PI), y = F.floor + 30; c.save(); c.beginPath(); c.rect(-20, -20, W + 40, H + 40); c.clip(); fridge(); c.restore(); A.filter(f => f.st === 'in').forEach(draw); drawGran(W + 50 - Math.min(1, q * 1.8) * 88, y - 40); bub('이것도 넣어라~', W - 90, y - 90); } else { if (!nb && !G.hint) { c.save(); c.translate(195, F.bot); c.scale(HZ, HZ); c.translate(-195, -F.bot); } fridge(); if (!nb && !G.hint) peek(); A.filter(f => f.st === 'in' || f.st === 'zipped').forEach(draw); if (granT >= 0) { const q = Math.sin(cl(granT / 2.6, 0, 1) * Math.PI), bx = W + 40 - Math.min(1, q * 1.8) * 74, by = F.floor + 12; rr(bx - 34, by - 30, 68, 56, 5); fs('#D9A05B', 3.2); c.fillStyle = '#F7E3B0'; c.fillRect(bx - 7, by - 28.5, 14, 53); bub('택배요!', bx - 10, by - 36); } }
  doorD(); if (!nb && !G.hint) c.restore(); if (nb) drawBin(F.bin.x, F.bin.y, true, env.bin); const cg = A.filter(f => f.st === 'cling'); cg.forEach(draw); if (nb) drawBin(F.bin.x, F.bin.y, false, env.bin);
  A.filter(f => f.st === 'run' || f.st === 'fly').sort((a, b) => a.y - b.y).forEach(draw); if (catS) { (catS.bro ? drawBro : drawCat)(catS.x, catS.y, catS.d, catS.t, catS.f.x, catS.f.y); big('!', catS.f.x, catS.f.y - hh(catS.f) - 24 + Math.sin(env.T * 16) * 4, 34, '#FF4D3D'); }
  A.filter(f => f.st === 'held' || f.st === 'angel' || f.st === 'zip').forEach(draw); if (cg.length) for (const q of [-1, 1]) ln(5, F.bin.x + q * 22, F.bin.y - 44, F.bin.x + q * 30, F.bin.y - 20);
  for (const p of parts) { c.globalAlpha = cl(p.t * 3, 0, 1); el(p.x, p.y, p.r, p.r, p.col, 1.6); } c.globalAlpha = 1; if (dark) night();
  if (held && !held.tap && held.f.k === 'japchae') { const f = held.f; c.beginPath(); c.arc(f.x, f.y, hw(f) + 10, -1.57, -1.57 + 6.28 * cl(1 - held.t / (1.25 + up('grip') * .35), 0, 1)); c.lineWidth = 5; c.strokeStyle = '#3182F6'; c.stroke(); }
  if (mom && G.state === 'mom') momDraw();
  if (G.state !== 'end' && G.state !== 'between') A.forEach(f => { if (f.sayT > 0 && f.say && !['gone', 'hid', 'stolen', 'zip', 'zipped'].includes(f.st)) bub(f.say, f.x, f.y - hh(f) - (f.k === 'milk' ? 26 : 14)); });
  if (G.state === 'home') { const L = ['누구 왔다, 조용히 해', '네가 더 시끄러워!', '야, 밀지 마', '지금이야?', '아직 아니야!'], i = (idleT / 1.5 | 0) % L.length, DH = F.bot - F.top; title(idleT + .2, G.hint ? F.st + 104 + (F.bot - F.st - 104) * .3 : F.st + (H < 700 ? 196 : 222), G.hint ? 62 : H < 700 ? 46 : 58); bub(L[i], hx(F.x + F.w * (i % 2 ? .8 : .4)), hy(F.bot - Math.min(DH, 380) * (i % 2 ? .36 : .25))); if (G.hint) { const y = (F.floor + H) / 2 + Math.sin(env.T * 4) * 3; rr(50, y - 30, 290, 58, 18); fs('#191F28', 0); c.fillStyle = '#fff'; c.font = '800 19px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tr('냉장고를 눌러서 열어 보세요'), 195, y); c.textBaseline = 'alphabetic'; } }
  else if (titleT >= 0 && titleT < 2.3) { c.globalAlpha = titleT > 2 ? cl(1 - (titleT - 2) / .3, 0, 1) : 1; title(titleT, F.y + F.h * .42, 66); c.globalAlpha = 1; }
  if (splash > 0) { const q = 1.9 - splash, a = cl(Math.min(q * 6, splash * 4), 0, 1), x = (1 - cl(q * 6, 0, 1)) * -60; c.globalAlpha = a; const y = F.st + 190; if (G.stage >= 0) big(L(`${G.stage + 1}단계`, `LEVEL ${G.stage + 1}`), 195 + x, y - 46, 26, '#FFE14D', -.03); const nm = cfg.title || `${MOODS[cfg.mood].n} ${PLACES.find(p => p.id === cfg.place).n}`; big(nm, 195 - x, y, fit(nm, 38), '#fff', -.03); big(cfg.n, 195 + x, y + 46, fit(cfg.n, 30), '#FF8FA3', -.03); c.globalAlpha = 1; }
  for (const p of pops) { c.globalAlpha = cl((1 - p.t) * 3, 0, 1); big(p.s, p.x, p.y - p.t * 34, p.z * (1 + Math.max(0, .15 - p.t) * 4), p.col, -.05); } c.globalAlpha = 1;
  if (G.state === 'close' && closeT > .8) { const q = Math.sin(env.T * 14); big('연타!', F.x + F.w * .72, F.y + F.h * .5 + q * 5, 46, '#FFE14D', -.08); }
  if (toast && G.state !== 'end') { c.font = '700 15px ' + FONT; const tw = c.measureText(toast.s).width; if (tw > 340) c.font = `700 ${15 * 340 / tw}px ${FONT}`; const w = Math.min(tw, 340) + 30, y = F.st + 62; c.globalAlpha = cl(toast.t * 4, 0, 1); rr(195 - w / 2, y, w, 34, 17); fs('rgba(25,31,40,.94)', 0); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(toast.s, 195, y + 18); c.textBaseline = 'alphabetic'; c.globalAlpha = 1; }
}
export const debug = () => ({ F, grid, door, catS, adds, S, dark, quake, mom });
