// 모든 소리를 코드로 만들어서 음원 파일이 없어요.
// 흐름: 악기 -> 음악 버스(duck은 킥이 칠 때 살짝 숨어요) / 효과음 버스 -> 잔향 -> 컴프레서 -> 스피커
let ac, B, timer, step = 0, next = 0, on = false, lastTalk = 0;
export const snd = { bgm: true, sfx: true, song: 0, fast: false, play: false, lv: 0 };
const R = (a, b) => a + Math.random() * (b - a), hz = n => 220 * 2 ** (n / 12);
function rig(ctx) { // 소리 길을 깔아요.
  const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, cmp = ctx.createDynamicsCompressor(); cmp.threshold.value = -14; cmp.ratio.value = 5; cmp.attack.value = .004; cmp.release.value = .16; const out = G(.9, ctx.destination); cmp.connect(out);
  const n = ctx.sampleRate, ir = ctx.createBuffer(2, n * 1.3 | 0, n); for (let q = 0; q < 2; q++) { const d = ir.getChannelData(q); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; } const verb = ctx.createConvolver(); verb.buffer = ir; verb.connect(G(.5, cmp));
  const nb = ctx.createBuffer(1, n, n), d = nb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const music = G(0, cmp), echo = ctx.createDelay(1), fb = G(.32), duck = G(1, music), lead = G(2.1, music), drum = G(1, music), fx = G(1.6, cmp), wet = G(1.5, cmp), mv = G(.32); echo.delayTime.value = .25; echo.connect(fb); fb.connect(echo); fb.connect(music); lead.connect(echo); duck.connect(mv); lead.connect(mv); mv.connect(G(1, verb)); wet.connect(G(.55, verb)); const mvGate = mv; return { ctx, music, duck, lead, drum, fx, wet, nb, echo, mvGate };
}
export function wake() {
  if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); B = rig(ac); } catch { ac = null; return; }
  if (ac.state === 'suspended' && !document.hidden) ac.resume();
  if (!timer) timer = setInterval(() => tick(), 50);
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
/* 악기 */
function osc(f, t, d, o = {}) { const { type = 'sine', to = 0, v = .1, a = .004, bus = B.fx, cut = 0, cutTo = 0, q = 1, det = 0, gl = d } = o, c = B.ctx, s = c.createOscillator(), g = c.createGain(); s.type = type; s.detune.value = det; s.frequency.setValueAtTime(f, t); if (to) s.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + gl);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); if (cut) { const l = c.createBiquadFilter(); l.type = 'lowpass'; l.Q.value = q; l.frequency.setValueAtTime(cut, t); if (cutTo) l.frequency.exponentialRampToValueAtTime(cutTo, t + d * .7); s.connect(l); l.connect(g); } else s.connect(g); g.connect(bus); s.start(t); s.stop(t + a + d + .03); }
function hiss(t, d, v, type, f, o = {}) { const { to = 0, q = 1, bus = B.fx, a = .002 } = o, c = B.ctx, s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = B.nb; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); s.connect(l); l.connect(g); g.connect(bus); s.start(t, Math.random() * .5); s.stop(t + a + d + .03); }
const VOW = [[820, 1250], [330, 2300], [460, 900], [350, 800], [560, 1850]]; // 아 이 오 우 에
function vox(f, to, t, d, v, w, bus = B.fx) { const c = B.ctx, s = c.createOscillator(), g = c.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.setValueAtTime(v, t + d * .55); g.gain.exponentialRampToValueAtTime(.0001, t + d); VOW[w].forEach((h, i) => { const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = h; b.Q.value = 5 + i * 2; s.connect(b); b.connect(g); }); g.connect(bus); s.start(t); s.stop(t + d + .02); }
const bell = (f, t, d, v, bus = B.wet) => { osc(f, t, d, { v, bus }); osc(f * 2.01, t, d * .5, { v: v * .35, bus }); osc(f * 5.4, t, .05, { v: v * .22, bus }); };
const LEAD = {
  pluck: (f, t, d) => { osc(f, t, d * 1.1 + .1, { type: 'sawtooth', v: .1, cut: 4200, cutTo: 500, q: 4, bus: B.lead, det: -6 }); osc(f, t, d + .08, { type: 'square', v: .045, cut: 3000, cutTo: 600, bus: B.lead, det: 7 }); },
  chop: (f, t, d, i) => vox(f * .97, f, t, Math.min(.24, d * 1.15 + .05), .34, [0, 2, 0, 4][i % 4], B.lead),
  bell: (f, t, d) => { osc(f, t, d + .5, { v: .12, bus: B.lead }); osc(f * 3, t, .14, { v: .03, bus: B.lead }); },
  reed: (f, t, d) => { osc(f * .985, t, d + .06, { type: 'sawtooth', to: f, gl: .05, v: .075, a: .015, cut: 2600, q: 3, bus: B.lead }); osc(f * .985, t, d + .06, { type: 'square', to: f, gl: .05, v: .04, a: .015, cut: 2200, bus: B.lead, det: 9 }); },
  wave: (f, t, d) => { for (const q of [-9, 0, 9]) osc(f, t, d + .12, { type: 'sawtooth', v: .042, a: .01, cut: 3600, cutTo: 1200, bus: B.lead, det: q }); }
};
const DRUM = {
  k: (t, v = 1) => { osc(165, t, .24, { to: 42, gl: .1, v: .5 * v, a: .002, bus: B.drum }); hiss(t, .012, .22 * v, 'highpass', 2500, { bus: B.drum }); const g = B.duck.gain; g.cancelScheduledValues(t); g.setValueAtTime(.3, t); g.linearRampToValueAtTime(1, t + .2); },
  s: (t, v = 1) => { for (const q of [0, .011, .022]) hiss(t + q, q < .02 ? .02 : .15, .42 * v, 'bandpass', 2100, { q: .8, bus: B.drum }); osc(210, t, .09, { to: 150, v: .1 * v, bus: B.drum }); },
  h: (t, v = 1) => hiss(t, .032, .17 * v, 'highpass', 8500, { bus: B.drum }), o: (t, v = 1) => hiss(t, .15, .16 * v, 'highpass', 7500, { bus: B.drum }),
  c: t => hiss(t, .9, .2, 'highpass', 5200, { bus: B.drum }), r: t => osc(1750, t, .03, { type: 'triangle', v: .07, bus: B.drum })
};
/* 노래: 한 줄이 한 마디(16칸)예요. 숫자는 5음 음계 번호라서 어떤 화음 위에서도 어울려요.
   ch 화음 [밑음, 종류], k 킥, s 박수, h 하이햇(x 짧게, o 길게), b 베이스(r 밑음, o 한 옥타브 위, 5 다섯째 음), p 화음 치는 자리, A와 B는 멜로디 */
const MA = [0, 2, 4, 7, 9], MI = [0, 3, 5, 7, 10], TY = { M: [0, 4, 7, 11], m: [0, 3, 7, 10], d: [0, 4, 7, 10], t: [0, 4, 7, 12], n: [0, 3, 7, 12] };
const SONGS = [
  { bpm: 124, key: 5, sc: MA, ch: [[5, 't'], [0, 't'], [2, 'm'], [-2, 'M']], k: 'x...x...x...x.x.', s: '....x.......x...', h: '..o...o...o...o.', b: 'r..r..o.r..r.o5.', p: '..x..x....x..x..', A: ['5.5.4.2.3.4.....', '5.5.4.5.7...6...', '5.5.4.2.3.4...5.', '4.3.2.3.........'], B: ['7...5.7.8...7...', '5...4.5.7.......', '7...5.7.9.8.7...', '5.6.5.4.5.......'], ld: 'pluck', l2: 'chop' },
  { bpm: 86, sw: .3, key: -4, sc: MA, ch: [[-2, 'm'], [3, 'd'], [-4, 'M'], [5, 'm']], k: 'x......x..x.....', s: '....r.......r...', h: 'x.x.x.x.x.x.x.xx', b: 'r.....5...o.....', p: 'x.......x..x....', A: ['..5...4.3...2...', '....3.2.3.......', '..5...6.7...5...', '........4.3.2...'], B: ['7.......6.5.....', '5...4...3.......', '7.......8.7.5...', '4.......3.2.....'], ld: 'bell', l2: 'bell' },
  { bpm: 136, key: 0, sc: MI, ch: [[0, 'n'], [5, 'n'], [-5, 'd'], [0, 'n']], k: 'x...x...x...x...', s: '....x.......x..x', h: '..o.x.o...o.x.o.', b: 'r.o.r.o.r.o.5.o.', p: '..x...x...x...x.', A: ['5...5.6.7.6.5...', '8.7.6...5.......', '4...4.5.6.5.4...', '5.4.3.4.5.......'], B: ['7.7.8.7.6.5.....', '6.6.7.6.5.3.....', '7.7.8.9.a...9...', '8.7.6.7.5.......'], ld: 'reed', l2: 'reed' },
  { bpm: 120, sw: .1, key: -2, sc: MA, ch: [[3, 'M'], [5, 't'], [2, 'm'], [-5, 'm']], k: 'x...x...x...x...', s: '....x.......x...', h: 'x.oxx.oxx.oxx.ox', b: 'r..o.r.o..r.o.5o', p: '...x..x....x..x.', A: ['7.5.7...5.4.5...', '7.5.8...7.......', '7.5.7...5.4.3...', '2.3.4...5.......'], B: ['9...8.7.8.......', '7...5.4.5.......', '9...8.7.8...9...', '7.8.7.5.7.......'], ld: 'chop', l2: 'pluck' },
  { bpm: 142, key: 3, sc: MI, ch: [[3, 'm'], [-1, 'M'], [-6, 't'], [1, 't']], k: 'x.....x...x.....', s: '........x.......', h: 'x.xxx.x.x.xxxxx.', b: 'r.....r...r..o..', p: 'x...............', A: ['5...7...6...5...', '4...5...........', '5...7...8...7...', '6...5...4...3...'], B: ['9..8..7.5.......', '8..7..5.4.......', '9..8..7.5...7...', '8.......7.......'], ld: 'bell', l2: 'chop' },
  { bpm: 106, key: -5, sc: MI, ch: [[-5, 'm'], [3, 'M'], [-2, 't'], [5, 't']], k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.', b: 'rrorrrorrrorrror', p: 'x.......x.......', A: ['5.......7.......', '8.....7.5.......', '5.......7...8...', '9.......7.......'], B: ['a...9...7...9...', '8...7...5.......', 'a...9...7...c...', 'a.......9.......'], ld: 'wave', l2: 'wave' },
  { bpm: 116, sw: .12, key: 3, sc: MA, ch: [[-4, 'M'], [-2, 'd'], [-5, 'm'], [0, 'm']], k: 'x...x...x...x..x', s: '....x.......x...', h: 'x.o.x.o.x.o.x.oo', b: 'r..r.o..r..5.o..', p: '...x..x...x..x..', A: ['5.5.4.5.7..6.5..', '4.4.3.4.5..3....', '5.5.4.5.7..8.7..', '6.5.6.7.5.......'], B: ['7...8.7.5...4...', '5...7.5.4...3...', '7...8.9.a...9...', '8.8.9.8.7.......'], ld: 'chop', l2: 'pluck' }
];
export const HOME = 6;
function play(s, i, t, D) { // 16마디가 한 바퀴. 처음에는 가볍게, 뒤로 갈수록 악기가 쌓여요.
  const bar = (i >> 4) % 16, q = i % 16, sec = bar >> 2, [r, ty] = s.ch[bar % 4], up = snd.fast ? 2 : 0, lv = snd.lv + (snd.fast ? 1 : 0), fill = bar % 8 === 7 && q > 11, brk = bar === 11 && q > 7;
  if (q === 0 && (bar === 4 || bar === 8)) DRUM.c(t);
  if (s.k[q] === 'x' && !brk && !(sec === 0 && lv < 1 && q % 8)) DRUM.k(t); if (s.s[q] === 'x' && !brk) DRUM.s(t); if (s.s[q] === 'r') { DRUM.r(t); DRUM.s(t, .45); } if (fill) DRUM.s(t, .25 + (q - 12) * .18);
  const h = s.h[q]; if (h !== '.' && (sec > 0 || lv > 0)) DRUM[h === 'o' ? 'o' : 'h'](t, q % 4 ? .8 : 1); if (lv > 1 && q % 2) DRUM.h(t, .45);
  const b = s.b[q]; if (b !== '.' && !brk) { const n = r + up - 12 - (r > 4 ? 12 : 0) + (b === 'o' ? 12 : b === '5' ? 7 : 0), f = hz(n); osc(f, t, D * 1.9, { type: 'sawtooth', v: .17, cut: 1500, cutTo: 260, q: 4, bus: B.duck }); osc(f, t, D * 2, { type: 'triangle', v: .12, bus: B.duck }); }
  if (s.p[q] === 'x') { const L = s.bpm < 90 || s.b.length && s.p.indexOf('x', 1) > 7 || s.p.indexOf('x', 1) < 0 ? D * 7 : D * 1.7; for (const n of TY[ty]) { const m = ((r + n + 7) % 12 + 12) % 12 - 5 + up; for (const e of [-7, 7]) osc(hz(m), t, L, { type: 'sawtooth', v: .05, a: .008, cut: sec === 0 ? 1500 : 3200, cutTo: 500, q: 1.5, det: e, bus: B.duck }); } }
  const M = sec === 2 ? s.B : s.A, k = M[bar % 4][q]; if (k !== '.') { const d = parseInt(k, 16), n = s.key + up + s.sc[d % 5] + 12 * (d / 5 | 0) - (s.key > 4 ? 12 : 0); let l = 1; while (q + l < 16 && M[bar % 4][q + l] === '.' && l < 4) l++; LEAD[sec === 2 || sec === 3 && bar % 2 ? s.l2 : s.ld](hz(n), t, l * D * .8, i); if (sec === 3 && lv > 0) osc(hz(n + 12), t, D, { v: .03, bus: B.lead }); }
  if (lv > 1 && q % 2 === 0) { const T = TY[ty], n = ((r + T[(q / 2) % 4] + 7) % 12 + 12) % 12 + 7 + up; osc(hz(n), t, .09, { type: 'square', v: .018, cut: 3800, bus: B.lead }); }
}
function run(until) { const s = SONGS[snd.song] || SONGS[0], D = 15 / (s.bpm * (snd.fast ? 1.14 : 1)); B.echo.delayTime.value = Math.min(.9, D * 3); while (next < until) { play(s, step, next + (step % 2 ? (s.sw || 0) * D : 0), D); step++; next += D; } }
let was = -1;
function tick() {
  if (!ac || ac.state !== 'running') return; const go = snd.bgm && snd.play, t = ac.currentTime;
  if (go !== on) { on = go; for (const g of [B.music.gain, B.mvGate.gain]) { g.cancelScheduledValues(t); g.setTargetAtTime(go ? (g === B.music.gain ? .5 : .2) : 0, t, go ? .02 : .05); } if (go) next = 0; }
  if (!go) return; if (was !== snd.song) { was = snd.song; step = 0; } if (next < t) next = t + .04; run(t + .17);
}
/* 효과음 */
const T = (f, d = 0) => { if (snd.sfx && ac && ac.state === 'running') f(ac.currentTime + d); };
const note5 = n => { const s = SONGS[snd.song]; return hz(s.key + s.sc[n % 5] + 12 * (n / 5 | 0) + (s.key > 4 ? 0 : 12)); }; // 지금 나오는 노래에 맞는 음
export const sfx = {
  talk(p = 1, n = 3) { const now = performance.now(); if (now - lastTalk < 260) return; lastTalk = now; T(t => { for (let i = 0; i < Math.min(5, n); i++) { const f = 190 * p ** .8 * R(.88, 1.16) * (i === n - 1 ? 1.12 : 1); vox(f, f * R(.86, 1.14), t + i * .074, .085, .3, Math.random() * 5 | 0); } }); },
  scream(p) { T(t => { const f = 330 * p ** .7; vox(f, f * 1.9, t, .13, .34, 0, B.wet); vox(f * 1.9, f * .8, t + .12, .26, .34, 0, B.wet); }); },
  put(n = 0) { T(t => { osc(190, t, .09, { to: 70, v: .34 }); hiss(t, .03, .1, 'lowpass', 1400); osc(420, t + .02, .07, { to: 900, gl: .05, v: .16 }); const f = note5(Math.max(0, n)); bell(f, t + .05, .28, .13); if (n > 2) bell(f * 1.5, t + .1, .3, .07); if (n > 5) bell(f * 2, t + .15, .35, .06); }); },
  no() { T(t => { osc(210, t, .1, { type: 'square', to: 170, v: .09, cut: 900 }); osc(150, t + .11, .17, { type: 'square', to: 105, v: .1, cut: 800 }); }); },
  bam() { T(t => { osc(150, t, .42, { to: 30, gl: .2, v: .6 }); osc(420, t, .13, { type: 'triangle', to: 90, v: .4 }); hiss(t, .22, .6, 'lowpass', 2600, { to: 200, bus: B.wet }); hiss(t, .03, .22, 'highpass', 2000); }); },
  push() { T(t => { osc(130, t, .09, { to: 210, v: .3 }); hiss(t, .05, .12, 'bandpass', 700, { q: 2 }); osc(R(900, 1100), t, .05, { type: 'triangle', to: 600, v: .05 }); }); },
  tap() { T(t => { osc(880, t, .045, { to: 1320, v: .12 }); hiss(t, .012, .06, 'highpass', 4000); }); },
  win() { T(t => { [0, 2, 4, 5].forEach((n, i) => { LEADX(note5(n + 2), t + i * .085); }); const u = t + .36; [0, 2, 3, 5].forEach(n => { osc(note5(n), u, .9, { type: 'sawtooth', v: .05, cut: 3200, cutTo: 700, bus: B.wet }); }); for (let i = 0; i < 6; i++) bell(note5(7 + i), u + i * .05, .5, .05); DX(u); }); },
  sad() { T(t => { [7, 6, 5, 4].forEach((n, i) => vox(hz(n + 3), hz(n + 3) * (i === 3 ? .8 : .97), t + i * .24, i === 3 ? .6 : .22, .3, 2, B.wet)); }); },
  meow() { T(t => { vox(480, 820, t, .16, .36, 1); vox(820, 430, t + .14, .32, .36, 0, B.wet); }); },
  love() { T(t => { [2, 4, 6, 9].forEach((n, i) => bell(note5(n), t + i * .07, .5, .1)); osc(note5(4), t, .7, { type: 'sawtooth', v: .03, cut: 1800, bus: B.wet }); }); },
  punch() { T(t => { osc(230, t, .1, { to: 55, v: .3 }); hiss(t, .06, .24, 'bandpass', 1500, { q: .7 }); }); },
  fever() { T(t => { hiss(t, .5, .16, 'bandpass', 500, { to: 7000, q: 2, a: .4, bus: B.wet }); for (let i = 0; i < 10; i++) osc(note5(i), t + i * .045, .09, { type: 'sawtooth', v: .07, cut: 4500, bus: B.wet }); osc(160, t + .48, .4, { to: 35, v: .7 }); hiss(t + .48, .7, .12, 'highpass', 5000, { bus: B.wet }); }); },
  perfect() { T(t => { osc(140, t, .9, { to: 26, gl: .5, v: .6 }); hiss(t, .5, .7, 'lowpass', 4000, { to: 150, bus: B.wet }); [5, 7, 9, 10, 12].forEach((n, i) => bell(note5(n), t + .08 + i * .055, .7, .1)); [0, 2, 3, 5].forEach(n => osc(note5(n), t + .06, 1.1, { type: 'sawtooth', v: .05, cut: 4200, cutTo: 500, bus: B.wet })); }); },
  cine(n) { T(t0 => { for (let i = 0; i < n; i++) { const t = t0 + i * 1.15; for (const m of [[-12, -5, 0, 3, 7], [-16, -9, 0, 3, 8], [-14, -7, -2, 2, 7], [-17, -5, -1, 2, 11]][i % 4]) for (const e of [-8, 8]) osc(hz(m), t, 1.25, { type: 'sawtooth', v: .034, a: .35, cut: 950, det: e, bus: B.wet }); osc(hz([7, 8, 10, 11][i % 4] + 12), t + .55, .8, { v: .05, a: .1, bus: B.wet }); osc(72, t, .6, { to: 34, v: .55 }); hiss(t, .3, .1, 'lowpass', 300, { bus: B.wet }); } }); },
  shutter() { T(t => { hiss(t, .025, .3, 'highpass', 3000); hiss(t + .07, .05, .26, 'bandpass', 2200); osc(2400, t + .13, .25, { to: 3000, v: .03, bus: B.wet }); }); },
  thud() { T(t => { osc(105, t, .18, { to: 38, v: .4 }); osc(330, t, .07, { type: 'triangle', to: 90, v: .3 }); hiss(t, .05, .12, 'lowpass', 500); }); },
  whoosh(i = 0) { T(t => hiss(t, .2, .75, 'bandpass', 500 + i * 80, { to: 3200 + i * 200, q: 1.6, a: .05 })); },
  splat() { T(t => { hiss(t, .16, .4, 'lowpass', 2400, { to: 240 }); osc(300, t, .15, { to: 65, v: .36 }); for (let i = 0; i < 4; i++) osc(R(300, 700), t + .08 + i * .05, .05, { to: R(120, 220), v: .1 }); }); },
  boing() { T(t => { osc(170, t, .3, { type: 'triangle', to: 620, gl: .16, v: .25 }); osc(340, t + .05, .25, { to: 1100, gl: .14, v: .08 }); }); },
  mom() { T(t => { for (const n of [-12, 0, 3, 6]) for (const e of [-10, 10]) osc(hz(n), t, .9, { type: 'sawtooth', to: hz(n) * .94, v: .13, cut: 4200, cutTo: 500, det: e, bus: B.wet }); osc(110, t, .7, { to: 30, v: .5 }); hiss(t, .35, .5, 'lowpass', 3000, { to: 200, bus: B.wet }); }); },
  freeze() { T(t => { [1500, 2000, 2650, 3300].forEach((f, i) => bell(f, t + i * .05, .5, .06)); hiss(t, .5, .07, 'highpass', 6000, { bus: B.wet }); }); },
  coin() { T(t => { bell(988, t, .09, .13); bell(1319, t + .07, .35, .14); }); },
  fizz() { T(t => { hiss(t, .7, .34, 'highpass', 2500, { to: 6500, a: .02 }); osc(140, t, .12, { to: 420, v: .3 }); for (let i = 0; i < 7; i++) osc(R(700, 1700), t + .1 + i * .07, .04, { to: R(1800, 2600), v: .05 }); }); }
};
const LEADX = (f, t) => { osc(f, t, .16, { type: 'square', v: .06, cut: 4200, bus: B.wet }); bell(f, t, .3, .08); }, DX = t => { osc(160, t, .3, { to: 40, v: .6 }); hiss(t, .8, .11, 'highpass', 5200, { bus: B.wet }); };
// 귀로 듣기 전에 소리 크기를 재는 시험용
export const bounce = async (song, sec, name) => { const keep = [ac, B, step, next]; const o = new OfflineAudioContext(1, 44100 * sec, 44100); B = rig(o); snd.song = song; if (name) { ac = { state: 'running', currentTime: .05 }; lastTalk = -999; sfx[name](name === 'cine' ? 3 : name === 'put' ? 6 : 1, 4); } else { B.music.gain.value = .62; B.mvGate.gain.value = .2; step = 0; next = .05; run(sec - .5); } [ac, B, step, next] = keep; return (await o.startRendering()).getChannelData(0); }
