// 모든 소리를 코드로 만들어서 음원 파일이 없어요.
let ac, master, timer, step = 0, next = 0;
export const snd = { bgm: true, sfx: true, song: 0, fast: false, play: false };
export function wake() {
  if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination); } catch { return; }
  if (ac.state === 'suspended' && !document.hidden) ac.resume();
  if (!timer) timer = setInterval(tick, 60);
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function note(f, f2, d, type, v, t) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(master); o.start(t); o.stop(t + d + .02); }
function tone(f, f2, d, type = 'square', v = .06, del = 0) { if (snd.sfx && ac) note(f, f2, d, type, v, ac.currentTime + del); }
const hz = n => 220 * 2 ** (n / 12);
const SONGS = [
  { b: [0, 7, 0, 7, 5, 12, 7, 2], m: [12, null, 16, null, 19, 16, null, 12, 14, null, 17, 14, 11, null, 7, null], sp: .17, w: 'square' },
  { b: [-3, 4, -3, 4, 2, 9, 4, -1], m: [9, null, null, 12, null, 16, null, 14, 12, null, null, 9, null, 4, null, null], sp: .2, w: 'triangle' },
  { b: [-5, 2, -5, 2, 0, 7, 2, -5], m: [7, 7, null, 12, null, 14, 12, null, 19, null, 14, 12, null, 7, 9, null], sp: .185, w: 'sawtooth' },
  { b: [5, 12, 5, 12, 0, 7, 2, 7], m: [17, 21, 24, null, 21, 24, null, 17, 16, 19, 24, null, 14, null, 12, null], sp: .16, w: 'square' },
  { b: [2, 2, 9, 2, 7, 7, 2, 9], m: [14, null, 14, 18, null, 21, 18, null, 19, null, 19, 23, 21, 18, 14, null], sp: .15, w: 'square' },
  { b: [-3, -3, 1, -3, -5, -5, -1, 4], m: [21, null, 16, null, 13, null, 16, 21, 19, null, 16, null, 11, null, 16, null], sp: .21, w: 'triangle' }
];
function tick() {
  if (!ac || ac.state !== 'running') return;
  if (!snd.bgm || !snd.play) { next = 0; return; }
  const s = SONGS[snd.song], sp = s.sp * (snd.fast ? .72 : 1);
  if (next < ac.currentTime) next = ac.currentTime + .03;
  while (next < ac.currentTime + .15) { const i = step++ % 16, n = s.m[i];
    if (i % 2 === 0) note(hz(s.b[i / 2] - 12), hz(s.b[i / 2] - 12) * .98, sp * 1.5, 'triangle', .13, next); else note(1800, 300, .03, 'square', .012, next);
    if (n != null) note(hz(n), hz(n) * 1.01, sp * .9, s.w, s.w === 'triangle' ? .06 : .022, next);
    next += sp; }
}
export const sfx = {
  scream(p) { tone(500 * p, 1100 * p, .12, 'sawtooth', .045); tone(1100 * p, 420 * p, .22, 'sawtooth', .045, .12); },
  put(n = 0) { tone(220, 90, .12, 'sine', .25); tone(560 * 1.09 ** n, 800 * 1.09 ** n, .09, 'square', .035, .05); },
  no() { tone(180, 90, .2, 'square', .05); }, bam() { tone(130, 35, .35, 'sine', .5); tone(90, 30, .3, 'sawtooth', .1); },
  push() { tone(160, 230, .07, 'triangle', .18); }, tap() { tone(700, 900, .05, 'sine', .08); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .18, 'square', .045, i * .1)); },
  sad() { [440, 392, 330].forEach((f, i) => tone(f, f * .97, .28, 'triangle', .12, i * .22)); },
  meow() { tone(620, 950, .16, 'sawtooth', .04); tone(950, 480, .25, 'sawtooth', .04, .16); },
  love() { [659, 784, 988, 1319].forEach((f, i) => tone(f, f, .16, 'sine', .09, i * .07)); }, punch() { tone(240, 60, .1, 'square', .09); tone(900, 200, .05, 'sawtooth', .05); }, fever() { for (let i = 0; i < 8; i++) tone(440 * 1.122 ** i, 440 * 1.122 ** i, .1, 'square', .045, i * .05); }, perfect() { tone(110, 28, .6, 'sine', .7); [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, f, .25, 'square', .05, .08 + i * .06)); },
  cine(n) { if (!snd.sfx || !ac) return; const t0 = ac.currentTime; for (let i = 0; i < n; i++) for (const f of [[110, 165, 220, 262], [87, 131, 175, 262], [98, 147, 196, 247], [82, 123, 165, 208]][i % 4]) { const o = ac.createOscillator(), q = ac.createBiquadFilter(), g = ac.createGain(), t = t0 + i * 1.15; o.type = 'sawtooth'; o.frequency.value = f; q.type = 'lowpass'; q.frequency.value = 700; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045, t + .45); g.gain.linearRampToValueAtTime(.0001, t + 1.35); o.connect(q).connect(g).connect(master); o.start(t); o.stop(t + 1.4); } for (let i = 0; i < n; i++) tone(70, 38, .5, 'sine', .4, i * 1.15); },
  shutter() { tone(3200, 900, .03, 'square', .09); tone(1800, 400, .05, 'square', .08, .07); },
  thud() { tone(95, 40, .16, 'sine', .4); }, whoosh(i = 0) { tone(300 + i * 60, 1200 + i * 60, .1, 'sine', .07); }, mom() { tone(300, 520, .12, 'sawtooth', .08); tone(520, 260, .5, 'sawtooth', .08, .12); tone(528, 250, .5, 'square', .05, .12); },
  freeze() { [1400, 1900, 2500].forEach((f, i) => tone(f, f * 1.2, .2, 'sine', .07, i * .06)); }, coin() { tone(988, 988, .07, 'square', .04); tone(1319, 1319, .18, 'square', .04, .07); },
  fizz() { for (let i = 0; i < 8; i++) tone(900 + Math.random() * 2500, 300, .08, 'sawtooth', .03, i * .04); }
};
