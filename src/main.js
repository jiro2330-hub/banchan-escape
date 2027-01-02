import { i18n, t, th, L, setLang, pickLang } from './i18n.js';
import { MOMS, FOODS, LOVE, FIGHT, STAGES, SKINS, ITEMS, EVENTS, UPS, DECO, PLACES, MOODS, FRIDGES, stage, rules, isNewPlace, resetStages } from './data.js';
import { env, setCtx, draw, rr, fs, cat as catArt, gran as granArt, bro as broArt, mom as momArt, bin as binArt, magnet as magnetArt, rug as rugArt, doorArt } from './draw.js';
import { snd, sfx, wake, HOME, bounce } from './audio.js';
import { P } from './platform.js';
import { scenery } from './scene.js';
import { EVS } from './events.js';
import { G, F, init, resize, home, start, useItem, debug } from './game.js';

const $ = i => document.getElementById(i), ui = $('ui'), page = $('page'), dim = $('dim'), sheet = $('sheet'), KEY = 'banchan.v1';
let D = { stage: 0, stars: [], coins: 0, rec: 0, seen: {}, met: {}, skin: 'blue', skins: ['blue'], items: { ice: 2, time: 1 }, bgm: true, sfx: true, hap: true, fails: {}, up: {}, own: {}, deco: {}, stick: 0, gifts: 0, day: '', lang: '', bond: {}, cine: true, trust: 50, seenN: 0 };
const applyLang = () => { setLang(pickLang(D.lang, P.locale)); resetStages(); };
const put = () => P.set(KEY, JSON.stringify(D));
const buzz = P.haptic; P.haptic = t => D.hap && buzz(t);
const I = (d, s = 24, f = 'none') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = { set: I('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/>'), pause: I('<path d="M8 5v14M16 5v14"/>'), back: I('<path d="M15 5l-7 7 7 7"/>'),
  map: I('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'), inf: I('<path d="M12 12c-2-3-4-4-5.500-4a4 4 0 000 8c1.500 0 3.500-1 5.500-4s4-4 5.500-4a4 4 0 010 8c-1.500 0-3.500-1-5.500-4z"/>'), dex: I('<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>'), fr: I('<rect x="6" y="3" width="12" height="18" rx="2.500"/><path d="M6 10h12M9 6v1.500M9 13v3"/>'),
  ice: I('<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>', 30), time: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', 30) };
const S3 = 'stroke="#2A1E1A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"', A4 = d => `<svg width="38" height="38" viewBox="0 0 40 40" fill="#fff">${d}</svg>`;
const ART = {
  dex: A4('<path d="M5 9c5-2.500 10-1.500 14 1.500v23C15 30.500 10 29.500 5 32z"/><path d="M35 9c-5-2.500-10-1.500-14 1.500v23c4-3 9-4 14-1.500z" opacity=".78"/><circle cx="26" cy="18.500" r="1.900" fill="#0E8F5C"/><circle cx="31" cy="18.500" r="1.900" fill="#0E8F5C"/><path d="M26 23.500c1.500 2 3.500 2 5 0" fill="none" stroke="#0E8F5C" stroke-width="2" stroke-linecap="round"/>'),
  shop: A4('<path d="M9 14h22l2.500 18a3.500 3.500 0 01-3.500 4H10a3.500 3.500 0 01-3.500-4z"/><path d="M13.500 17v-5a6.500 6.500 0 0113 0v5" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><path d="M14 23c1.500 5.500 10.500 5.500 12 0" fill="none" stroke="#E8590C" stroke-width="3" stroke-linecap="round"/>'),
  cup: A4('<path d="M11 5h18v11c0 7-4 11-9 11s-9-4-9-11z"/><path d="M11 9H5c0 7 2.500 10 7.500 11M29 9h6c0 7-2.500 10-7.500 11" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/><path d="M17.500 26h5v5h-5z" opacity=".78"/><rect x="11.500" y="30.500" width="17" height="5.500" rx="2.500"/><path d="M20 9l1.800 3.600 4 .5-2.900 2.800.7 4L20 18l-3.600 1.900.7-4-2.900-2.800 4-.5z" fill="#6A45E8"/>'),
  gift: A4('<path d="M7 19h26v14a3 3 0 01-3 3H10a3 3 0 01-3-3z"/><rect x="5" y="12" width="30" height="8.500" rx="2.500"/><path d="M20 12c-8 0-10.500-8-5.500-8 3.500 0 5.500 4.500 5.500 8zM20 12c8 0 10.500-8 5.500-8-3.500 0-5.500 4.500-5.500 8z" fill="none" stroke="#fff" stroke-width="3"/><path d="M17.500 12h5v24h-5z" fill="#F2387A"/>') };
const CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>', CROWN = `<svg width="24" height="22" viewBox="0 0 24 22" ${S3} fill="#FFC42E"><path d="M3 18L2 6l6 5 4-8 4 8 6-5-1 12z"/></svg>`;
const star = (on, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${on ? '#FFC42E' : '#D1D6DB'}"><path d="M12 2.500l2.900 6.100 6.600.9-4.800 4.700 1.200 6.700L12 17.700l-5.900 3.200 1.200-6.700L2.500 9.500l6.600-.9z"/></svg>`;
const won = n => `<span class="pr"><i class="won"></i>${n}</span>`;

/* 시트 */
let onClose = null, backTo = null;
function open(html, close) { sheet.innerHTML = th(html); dim.hidden = true; void dim.offsetWidth; dim.hidden = false; onClose = close || null; sheet.focus({ preventScroll: true }); }
// 명장면 사진
const thumb = () => G.photo ? `<button class="shot" data-a="photo"><img alt="" src="${G.photo.toDataURL('image/jpeg', .7)}"><span>오늘의 명장면<small></small></span>${I('<path d="M9 5l7 7-7 7"/>')}</button>` : '';
const putCap = () => { const e = sheet.querySelector('.shot small'); if (e) e.textContent = G.photoCap; };
function photo() { backTo = [sheet.innerHTML, onClose]; const u = G.photo.toDataURL('image/png'); open(`<img class="pola" alt="명장면 사진"><p class="c">사진을 길게 눌러서 저장할 수도 있어요.</p><div class="two"><button class="cta g" data-a="savePhoto">저장하기</button>${P.canShare ? '<button class="cta" data-a="sharePhoto">친구에게 보내기</button>' : ''}</div><button class="cta g" data-a="photoBack">뒤로</button>`, photoBack); sheet.querySelector('.pola').src = u; }
function photoBack() { if (!backTo) return shut(); const [h, f] = backTo; backTo = null; open(h, f); }
async function savePhoto() { const ok = await P.save(G.photo.toDataURL('image/png'), 'banchan-scene.png'), b = sheet.querySelector('[data-a=savePhoto]'); if (b) b.textContent = t(ok ? '저장했어요' : '사진을 길게 눌러 주세요'); if (ok) { sfx.coin(); P.haptic('success'); } }
function shut() { dim.hidden = true; onClose = null; }
function art(cv, kind, sub) { const q = cv.getContext('2d'), d = 2; cv.width = 210 * d; cv.height = 140 * d; q.setTransform(d, 0, 0, d, 105 * d, 72 * d); q.lineCap = q.lineJoin = 'round'; setCtx(q); const o = { ...env }; Object.assign(env, { Z: 1, T: 1.2, party: false, close: false, frozen: false, dead: false, hat: '' });
  const food = (k, x, y, st = 'in', z = {}) => draw({ ...FOODS[k], k, x, y, st, a: 0, sq: 0, face: 1, mad: 0, ...z });
  if (kind === 'cat') catArt(-50, 6, 1, 2.2, 60, 20); else if (kind === 'bro') broArt(-46, -8, 1, 2.4, 62, 16); else if (kind === 'gran') granArt(0, -12); else if (kind === 'mom') momArt(0, -18, .78, sub);
  else if (kind === 'dark') { q.fillStyle = '#0B0D1F'; rr(-95, -62, 190, 124, 20); q.fill(); q.fillStyle = '#FFE9A8'; q.beginPath(); q.arc(0, 0, 50, 0, 7); q.fill(); food('saus', 0, 0, 'run'); }
  else if (kind === 'quake') { q.lineWidth = 5; q.strokeStyle = '#2A1E1A'; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { q.beginPath(); const x = s * (62 + i * 18); q.moveTo(x, -34); q.lineTo(x + 8, -14); q.lineTo(x - 8, 6); q.lineTo(x + 8, 26); q.stroke(); } food('egg', 0, 0, 'run', { a: .3 }); }
  else if (kind === 'wind') { q.lineWidth = 5; q.strokeStyle = '#8FC6E8'; for (let i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-92, -34 + i * 22); q.quadraticCurveTo(-60, -44 + i * 22, -30 + i * 6, -34 + i * 22); q.stroke(); } food('bread', 36, 0, 'run', { a: .35 }); }
  else if (kind === 'fast') { q.fillStyle = '#FFD86B'; q.beginPath(); q.ellipse(0, 40, 88, 20, 0, 0, 7); q.fill(); food('tofu', 0, 4, 'run', { a: -.4 }); }
  else if (kind === 'zone') { [['#A9DCFF', 'ice'], ['#FFE48A', 'apple'], ['#FFBBAA', 'kkak']].forEach(([q2, k], i) => { rr(-98 + i * 67, -50, 62, 92, 12); fs(q2, 3.5); food(k, -67 + i * 67, 4); }); }
  else if (kind === 'seat') [['egg', 'ok', -68], ['tofu', 'ick', 0], ['cheong', 'ok', 68]].forEach(([k, fl, x]) => draw({ ...FOODS[k], k, x, y: 0, st: 'in', a: 0, sq: 0, face: 1, mad: 0, fl }));
  else if (kind === 'check') momArt(0, -18, .78, 'angry');
  else if (kind === 'box') { rr(-46, -36, 92, 76, 7); fs('#D9A05B', 3.5); q.fillStyle = '#F7E3B0'; q.fillRect(-9, -34, 18, 72); food('tuna', 0, -46); }
  else if (kind === 'place') { q.save(); q.setTransform(1, 0, 0, 1, 0, 0); const z = 420 / 390; rr(0, 0, 420, 280, 40); q.clip(); q.scale(z, z); q.translate(0, -84); scenery(q, sub[0], sub[1], { st: 0, floor: 290 }, 420, 1.2); q.restore(); }
  else if (kind === 'hat') { q.translate(0, 14); q.scale(1.25, 1.25); env.hat = sub; food('egg', 0, 0); } else if (kind === 'magnet') { q.scale(2.1, 2.1); magnetArt(sub, 0, 0); } else if (kind === 'rug') rugArt(sub, 0, 12, .6); else if (kind === 'bin') { q.translate(0, 4); q.scale(1.3, 1.3); binArt(0, 0, true, sub); binArt(0, 0, false, sub); }
  else { const f = FOODS[kind]; if (f.hw > 70) q.scale(.85, .85); else if (kind === 'melon') q.scale(.9, .9); else if (!(f.w > 1)) q.scale(1.35, 1.35); food(kind, 0, 0, kind === 'milk' ? 'cling' : 'in'); } Object.assign(env, o); }
const wear = () => { for (const k of Object.keys(DECO)) env[k] = D.deco[k] || ''; G.up = D.up; G.cine = D.cine; G.trust = D.trust; G.skin = SKINS.find(s => s.id === D.skin) || SKINS[0]; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

/* 홈 */
const NEED = 10; // 칭찬 스티커 10장마다 선물
function goHome() { shut(); page.hidden = true; G.paused = false; P.awake(false); wear(); const s = D.stage, S = stage(s); G.hint = !s && !D.seen.egg; home(s);
  const set = `<button class="rnd ink" data-a="set" aria-label="설정">${IC.set}</button>`;
  if (G.hint) { ui.innerHTML = th(`<div class="top">${set}</div>`); return; }
  const c0 = Math.max(0, s - 1), node = i => { const b = (i + 1) % 10 === 0; return `<li class="${i < s ? 'done' : i === s ? 'now' : ''}${b ? ' boss' : ''}">${i < s ? CHECK : b ? CROWN : i + 1}</li>`; };
  ui.innerHTML = th(`<div class="top">${set}<button class="coin ink" data-a="shop" aria-label="용돈 ${D.coins}, 상점 열기"><i></i>${D.coins}<u>+</u></button></div>
  <button class="push" data-a="play" data-v="${s}"><canvas width="88" height="88"></canvas><span><b>${MOMS[S.mm].n}</b>${S.m}<em aria-label="엄마 신뢰도 ${D.trust}"><svg width="13" height="12" viewBox="0 0 24 22" fill="#FF4D7E"><path d="M12 21C-4 10 3-2 12 5c9-7 16 5 0 16z"/></svg><i><u style="width:${D.trust}%"></u></i>${D.trust}</em></span><time>지금</time></button>
  <div class="rail l"><button data-a="dex"><span class="sq green">${ART.dex}</span><b>도감</b>${Object.keys(D.seen).length > D.seenN ? '<u class="dot">N</u>' : ''}</button><button data-a="shop"><span class="sq orange">${ART.shop}</span><b>상점</b>${Object.entries(UPS).some(([k, v]) => (D.up[k] || 0) < v.max && D.coins >= v.cost * ((D.up[k] || 0) + 1)) ? '<u class="dot">!</u>' : ''}</button></div>
  <div class="rail r"><button data-a="endless"><span class="sq violet">${ART.cup}</span><b>기록</b></button><button data-a="giftInfo" aria-label="칭찬 스티커 ${D.stick}/${NEED}"><span class="sq pink">${ART.gift}<i class="bar"><i style="width:${D.stick / NEED * 100}%"></i></i></span><b>${D.stick}/${NEED}</b></button></div>
  <div class="home"><button class="path" data-a="map" aria-label="단계 보기"><ol>${[0, 1, 2, 3, 4].map(i => node(c0 + i)).join('')}</ol></button>
  <button class="go" data-a="play" data-v="${s}"><b>${L(`${s + 1}단계 시작`, `Play level ${s + 1}`)}</b><span>${S.title}, ${S.n}</span></button></div>`);
  const q = ui.querySelector('.push canvas').getContext('2d'); q.setTransform(.82, 0, 0, .82, 44, 54); q.lineCap = q.lineJoin = 'round'; setCtx(q); momArt(0, 0, 1, 'happy'); homeTip(); }
G.onHome = () => play(D.stage);

/* 게임 */
function play(s) { const S = s < 0 ? null : stage(s); let k = null; if (S) { if (isNewPlace(s) && !D.met['@' + S.place]) k = '@' + S.place; else k = s ? rules(S).find(q => !D.met[q]) : null; }
  if (k) { const nw = k[0] === '@', f = FOODS[k], e = EVENTS[k], pl = nw && PLACES.find(p => p.id === S.place); D.met[k] = 1; put(); ui.innerHTML = ''; page.hidden = true;
    open(`<canvas></canvas><h2>${nw ? L(`새 장소, ${pl.n}`, `New place: ${pl.n}`) : f ? L(`${f.name} 등장`, `Meet ${f.name}`) : e.title}</h2><p>${nw ? (s === STAGES.length ? '이제부터 장소, 날씨, 사건, 냉장고가 매번 새롭게 섞여요.' : '여기까지 엄마가 오고 있대요.') : f ? f.rule : e.text}</p><button class="cta" data-a="play" data-v="${s}">알겠어요</button>`, goHome); art(sheet.querySelector('canvas'), nw ? 'place' : k, [S.place, S.mood]); return; }
  go(s); }
function go(s) { shut(); page.hidden = true; G.paused = false; P.awake(true); wake(); const help = (D.fails[s] || 0) >= 2 ? 15 : 0; start(s, help);
  ui.innerHTML = th(`<div class="top"><button class="rnd" data-a="pause" aria-label="일시정지">${IC.pause}</button></div><div class="time" id="tm"><canvas id="mh" width="64" height="64"></canvas><b></b><i></i></div>${s === 0 ? '' : `<div class="tools">${['ice', 'time'].map(k => `<button class="tool" data-a="use" data-v="${k}" aria-label="${ITEMS[k].n}">${IC[k]}<b id="n-${k}"></b></button>`).join('')}</div>`}`); counts(); head(); }
function head() { const e = $('mh'); if (!e) return; const q = e.getContext('2d'); q.setTransform(.58, 0, 0, .58, 32, 38); q.lineCap = q.lineJoin = 'round'; setCtx(q); q.beginPath(); q.rect(-60, -70, 120, 92); q.clip(); momArt(0, 0, 1, 'happy'); }
const counts = () => ['ice', 'time'].forEach(k => { const e = $('n-' + k); if (e) { e.textContent = D.items[k]; e.parentElement.classList.toggle('no', !D.items[k]); } });
setInterval(() => { const e = $('tm'); if (!e) return; const r = Math.max(0, Math.ceil(G.lim - G.tm)), s = G.state === 'close' ? t('닫아요!') : G.round ? L(`${G.round}번째 ${r}초`, `#${G.round}  ${r}s`) : L(`${r}초`, `${r}s`), b = e.children[1]; if (b.textContent !== s) b.textContent = s; e.children[2].style.width = Math.min(100, G.tm / G.lim * 100) + '%'; e.classList.toggle('fever', G.fever > 0); e.classList.toggle('hot', r <= 10 && G.state === 'play'); }, 100);
G.onMom = () => { ui.innerHTML = ''; };
const bondKey = b => b[0] + '+' + b[1]; // 언어가 바뀌어도 기록이 이어지게 반찬 id로 저장해요.
G.onBond = n => { const k = bondKey([...LOVE, ...FIGHT].find(b => b[2] === n)); if (D.bond[k]) return false; D.bond[k] = 1; put(); return true; };
G.onFood = k => { D.seen[k] = (D.seen[k] || 0) + 1; };
const WIN = ['반찬들은 내일 아침에 다시 탈출할 계획이래요.', '냉장고 안에서 회의가 열렸어요. 안건은 복수예요.', '김치통이 조용히 이를 갈고 있어요.', '다들 안에서 자리싸움 중이에요.', '엄마는 아직 아무것도 몰라요.'];
const LOSE = ['엄마는 정말로 3초 만에 끝냈어요.', '잔소리를 47분 동안 들었어요.', '오늘 저녁은 도망갔던 반찬들이에요.', '엄마가 이모한테 전화하고 있어요.', '반찬들은 끝까지 모른 척했어요.'];
const any = a => a[Math.random() * a.length | 0];
const nums = l => `<div class="nums">${l.map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join('')}</div>`;
const grade = () => { const r = (G.lim - G.tm) / G.lim; return r > .45 ? 3 : r > .2 ? 2 : 1; };
// 용돈 계산: 기본 + 별 + 콤보, 첫 완료와 오늘의 첫 정리는 더 줘요.
function reward() { const s = G.stage, n = grade(), old = D.stars[s] || 0, first = D.day !== today(), base = (old ? 6 : 22) + Math.max(0, n - old) * 6 + (stage(s).boss && !old ? 40 : 0) + G.coins, all = Math.round(base * (1 + (D.up.pay || 0) * .1) * MOMS[stage(s).mm].pay * (1 + (D.trust - 50) / 200) * (G.insp?.mul ?? 1)); return { n, old, first, got: all * (first ? 2 : 1) }; }
G.pay = () => reward().got;
G.isTip = k => !D.met['c:' + k]; G.gotTip = k => { D.met['c:' + k] = 1; put(); }; G.isNew = k => !D.seen[k];
const trust = d => { D.trust = Math.max(0, Math.min(100, D.trust + d)); G.trust = D.trust; };
const LIES = [['그거 아빠가 넣은 거예요!', '네 아빠는 진짜!', '아빠 출장 갔는데?'], ['고양이가 그랬어요!', '그 녀석이 또!', '고양이가 문을 연다고?'], ['원래 거기 있었어요!', '그래? 내가 깜빡했나…', '아까 내가 치웠는데?'], ['제 친구가 놓고 갔어요!', '친구가 배고팠나 보네', '너 친구 없잖아!'], ['학교 숙제예요!', '요즘 숙제는 특이하네', '너 방학이잖아!']];
// 검사에서 걸렸을 때: 솔직하게 말하거나, 신뢰도를 걸고 둘러대요.
G.onLie = (k, done) => { const L1 = any(LIES), p = Math.round(Math.max(30, Math.min(80, 30 + D.trust * .5))); let used = 0; const go1 = r => { if (used) return; used = 1; shut(); done(r); };
  A.honest = () => go1(null); A.lie = () => { const ok = Math.random() * 100 < p; go1({ ok, say: t(ok ? L1[1] : L1[2]), mul: ok ? 1.5 : .5, tr: ok ? 2 : -15 }); };
  open(`<canvas></canvas><h2>엄마한테 걸렸어요</h2><p>${k === 'none' ? '엄마가 찾던 게 그 칸에 없어요.' : L(`엄마가 보는 칸에 ${FOODS[k].name} 등장!`, `${FOODS[k].name} was on Mom's shelf!`)} 뭐라고 할까요?</p><button class="cta" data-a="lie">${t(L1[0])}<small>${L(`둘러대기, 성공 확률 ${p}%`, `Bluff, ${p}% chance`)}</small></button><button class="cta g" data-a="honest">솔직하게 말하기</button><p class="c">들키면 용돈이 반으로 줄고 신뢰도가 15 떨어져요.</p>`, A.honest); art(sheet.querySelector('canvas'), 'mom', 'angry'); };
function gift() { // 아직 없는 소품 중 하나를 주고, 다 모았으면 용돈을 줘요.
  const l = []; for (const [k, v] of Object.entries(DECO)) for (const i of v.list) if (!D.own[k + i[0]]) l.push([k, ...i]); l.sort((a, b) => a[3] - b[3]); const g = l.length ? l[Math.random() * Math.min(4, l.length) | 0] : null; D.gifts++;
  if (g) { D.own[g[0] + g[1]] = 1; D.deco[g[0]] = g[1]; wear(); } else D.coins += 150; put(); sfx.win(); P.haptic('confetti');
  open(`${g ? '<canvas></canvas>' : ''}<h2>엄마의 선물이에요</h2><p>${g ? L(`${DECO[g[0]].n}에 쓸 수 있는 ${g[2]}을(를) 받았어요. 바로 꾸며 뒀어요.`, `You got this: ${g[2]}. It's already in use.`) : '용돈 150을 받았어요.'}</p><button class="cta" data-a="play" data-v="${D.stage}">다음 냉장고 열기</button><button class="cta g" data-a="home">처음으로</button>`.replace(/(.)을\(를\)/, (_, c) => c + ((c.charCodeAt(0) - 0xAC00) % 28 ? '을' : '를')), goHome); if (g) art(sheet.querySelector('canvas'), g[0], g[1]); }
G.onEnd = win => { snd.play = false; snd.fast = false; snd.song = HOME; snd.lv = 0; setTimeout(() => { if (G.state === 'end') snd.play = true; }, 1600); P.awake(false); const s = G.stage; let got = G.coins; ui.innerHTML = '';
  if (s < 0) { const best = G.stored > D.rec; if (best) D.rec = G.stored; D.coins += got; put(); P.submit(D.rec); if (best) sfx.win();
    return open(`<h2>${best ? '최고 기록이에요!' : '엄마한테 들켰어요'}</h2><p>${any(LOSE)}</p>${nums([['넣은 반찬', G.stored + '개'], ['최고 기록', D.rec + '개'], ['용돈', '+' + got]])}<button class="cta" data-a="endless">다시 도전하기</button><div class="two">${P.board ? '<button class="cta g" data-a="board">순위 보기</button>' : ''}<button class="cta g" data-a="home">처음으로</button></div>`, goHome); }
  if (!win) { trust(-6); D.fails[s] = (D.fails[s] || 0) + 1; D.coins += got = Math.min(got, 8); put(); return open(`<h2>엄마한테 들켰어요</h2><p>${any(LOSE)}</p>${nums([['넣은 반찬', G.stored + '개'], ['용돈', '+' + got]])}<div class="gift pink"><span>엄마 신뢰도 ${D.trust}</span><div><i style="width:${D.trust}%"></i></div><span>-6</span></div>${D.fails[s] >= 2 ? '<p>엄마가 길이 막힌대요. 다음 판은 15초 더 있어요.</p>' : ''}<button class="cta" data-a="play" data-v="${s}">다시 하기</button><button class="cta g" data-a="home">처음으로</button>`, goHome); }
  const w = reward(), { n } = w; got = w.got; const dt = (n === 3 ? 3 : 2) + (G.insp?.tr || 0); trust(dt); D.coins += got; D.day = today(); D.stick += Math.max(0, n - w.old); D.stars[s] = Math.max(w.old, n); delete D.fails[s]; D.stage = Math.max(D.stage, s + 1); const g = D.stick >= NEED; if (g) D.stick -= NEED; put(); sfx.coin();
  open(`<div class="stars">${[1, 2, 3].map(i => star(i <= n, 56).replace('<svg', `<svg style="animation-delay:${i * .15}s"`)).join('')}</div><h2>${n === 3 ? '엄마가 깜짝 놀랐어요' : n === 2 ? '엄마가 칭찬해 줬어요' : '아슬아슬하게 안 들켰어요'}</h2><p>${G.smile ? '반찬들이 모두 웃으면서 들어갔어요. 보너스를 받았어요.' : any(WIN)}</p>${nums([['걸린 시간', G.tm.toFixed(1) + '초'], ['최고 콤보', G.best], [w.first ? '오늘 첫 정리 2배' : '용돈', '+' + got]])}<div class="gift pink"><span>엄마 신뢰도 ${D.trust}</span><div><i style="width:${D.trust}%"></i></div><span>${dt > 0 ? "+" + dt : dt}</span></div><div class="gift"><span>칭찬 스티커 ${g ? NEED : D.stick}/${NEED}</span><div><i style="width:${(g ? 1 : D.stick / NEED) * 100}%"></i></div><span>선물</span></div>${thumb()}<button class="cta" data-a="${g ? 'gift' : 'play'}" data-v="${s + 1}">${g ? '선물 열기' : '다음 냉장고 열기'}</button><div class="two"><button class="cta g" data-a="${g ? 'giftShop' : 'shop'}">용돈 쓰기</button><button class="cta g" data-a="${g ? 'giftShop' : 'home'}">처음으로</button></div>`.replace(g ? /<div class="two">.*$/ : /$^/, ''), () => g ? gift() : goHome()); putCap(); };
function pause() { if (!['play', 'open', 'close'].includes(G.state) || G.paused || !dim.hidden) return; G.paused = true; snd.play = false; open(`<h2>잠깐 멈췄어요</h2><p>반찬들도 숨을 고르고 있어요.</p><button class="cta" data-a="resume">계속하기</button><div class="two"><button class="cta g" data-a="again">처음부터</button><button class="cta g" data-a="home">나가기</button></div>`, resume); }
function resume() { shut(); G.paused = false; snd.play = true; }

/* 목록 화면 */
function show(title, html) { page.innerHTML = th(`<header><button class="rnd" data-a="home" aria-label="뒤로">${IC.back}</button><h2>${title}</h2></header><main>${html}</main>`); page.hidden = false; }
let mapTo = 0;
function map(more) { const cur = D.stage, c0 = cur / 10 | 0; if (more !== 'more') mapTo = Math.max(0, c0 - 1); else mapTo = Math.max(0, mapTo - 5); let h = '';
  const row = i => { const S = stage(i), p = PLACES.find(q => q.id === S.place); return `<button class="sr ${i === cur ? 'now' : ''}" data-a="play" data-v="${i}" ${i > cur ? 'disabled' : ''}><b style="background:${p.wall === '#1F1B45' ? '#6A62B8' : p.wall}">${i + 1}</b><span>${S.title}<small>${S.n} · ${FRIDGES[S.fridge].n}</small></span>${i > cur ? '' : `<span class="ss">${[1, 2, 3].map(q => star((D.stars[i] || 0) >= q, 16)).join('')}</span>`}</button>`; };
  h += `<h3>다가올 집</h3>${[3, 2, 1].map(i => row(cur + i)).join('')}<h3>지금 단계</h3>${row(cur)}`; if (cur) { h += '<h3>지나온 집</h3>'; for (let i = cur - 1; i >= mapTo * 10; i--) h += row(i); if (mapTo) h += '<button class="cta g" data-a="map" data-v="more">이전 단계 더 보기</button>'; }
  const y = more === 'more' ? page.querySelector('main')?.scrollTop : 0; show('단계', h); page.querySelector('main').scrollTop = y || 0; }
let dexTab = 'food';
const dexTabs = () => `<div class="tabs">${[['food', '반찬'], ['bond', '궁합']].map(([k, n]) => `<button aria-selected="${dexTab === k}" data-a="dex" data-v="${k}">${n}</button>`).join('')}</div>`;
function bondPage() { const all = [...LOVE, ...FIGHT], n = all.filter(b => D.bond[bondKey(b)]).length, row = b => { const on = D.bond[bondKey(b)]; return `<div class="bond ${on ? '' : 'no'}"><canvas data-k="${b[0]}"></canvas><canvas data-k="${b[1]}"></canvas><span>${on ? b[2] : '???'}<small>${on ? `${FOODS[b[0]].name} + ${FOODS[b[1]].name}` : '나란히 넣어 보세요'}</small></span></div>`; };
  show(L(`반찬 도감`, 'Food book'), `${dexTabs()}<h3>${L(`찰떡궁합`, 'Best friends')} ${LOVE.filter(b => D.bond[bondKey(b)]).length}/${LOVE.length}</h3>${LOVE.map(row).join('')}<h3>${L('앙숙', 'Rivals')} ${FIGHT.filter(b => D.bond[bondKey(b)]).length}/${FIGHT.length}</h3>${FIGHT.map(row).join('')}`); page.querySelectorAll('canvas').forEach(e => art(e, e.dataset.k)); }
function dex(v) { if (v) dexTab = v; D.seenN = Object.keys(D.seen).length; put(); if (dexTab === 'bond') return bondPage(); const k = Object.keys(FOODS); show(`반찬 도감 ${k.filter(q => D.seen[q]).length}/${k.length}`, `${dexTabs()}<div class="dex">${k.map(q => `<div class="${D.seen[q] ? '' : 'no'}"><canvas data-k="${q}"></canvas><b>${D.seen[q] ? FOODS[q].name : '아직 못 만났어요'}</b><span>${D.seen[q] ? FOODS[q].bio : ''}</span>${D.seen[q] ? `<em class="${FOODS[q].hv || ['cola', 'tofu'].includes(q) ? 'x' : ''}">${q === 'cola' ? '던지면 터져요' : q === 'tofu' ? '던지면 부서져요' : FOODS[q].hv === 'dish' ? '그릇째라 못 던져요' : FOODS[q].hv ? '무거워서 못 던져요' : '던질 수 있어요'}</em>` : ''}</div>`).join('')}</div>`); page.querySelectorAll('canvas').forEach(e => art(e, e.dataset.k)); }
let tab = 'up';
function shop(t) { if (t) tab = t; const y = t ? 0 : page.querySelector('main')?.scrollTop || 0, buy = (a, v, cost, name) => `<button class="buy" data-a="${a}" data-v="${v}" ${D.coins < cost ? 'disabled' : ''} aria-label="${L(`${name} 사기, 용돈 ${cost}`, `Buy ${name} for ${cost} coins`)}"><i class="won"></i>${cost}</button>`; let h = '';
  const card = (a, v, name, on, own, cost, attr) => `<button class="${on ? 'on' : ''}" data-a="${a}" data-v="${v}"><canvas ${attr}></canvas>${name}<br>${on ? '<span class="pr">쓰는 중</span>' : own ? '<span class="pr">바꾸기</span>' : won(cost)}</button>`;
  if (tab === 'up') h = `<h3>강화</h3>${Object.entries(UPS).map(([k, v]) => { const l = D.up[k] || 0; return `<div class="row"><span>${v.n}<small>${v.d}</small><em class="lv" aria-label="${v.max}단계 중 ${l}단계">${Array.from({ length: v.max }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('')}</em></span>${l >= v.max ? '<span class="max">완료</span>' : buy('lvl', k, v.cost * (l + 1), v.n)}</div>`; }).join('')}<h3>도구</h3>${Object.entries(ITEMS).map(([k, v]) => `<div class="row">${IC[k]}<span>${v.n} ${L(D.items[k] + '개', 'x' + D.items[k])}<small>${v.d}</small></span>${buy('buy', k, v.cost, v.n)}</div>`).join('')}`;
  else if (tab === 'fr') h = `<div class="sk">${SKINS.map(s => card('skin', s.id, s.n, D.skin === s.id, D.skins.includes(s.id), s.cost, `data-s="${s.id}"`)).join('')}</div>`;
  else h = (tab === 'hat' ? ['hat'] : ['magnet', 'rug', 'bin']).map(k => `<h3>${DECO[k].n}</h3><div class="sk">${DECO[k].list.map(([id, n, cost]) => card('deco', k + ':' + id, n, D.deco[k] === id, D.own[k + id], cost, `data-k="${k}" data-d="${id}"`)).join('')}</div>`).join('') + '<p class="tip">쓰는 중인 것을 한 번 더 누르면 벗어요.</p>';
  show('상점', `<div class="bar"><div class="coin"><i></i>${D.coins}</div></div><div class="tabs" role="tablist">${[['up', '강화'], ['hat', '반찬 옷'], ['fr', '냉장고'], ['room', '소품']].map(([k, n]) => `<button role="tab" aria-selected="${tab === k}" data-a="shop" data-v="${k}">${n}</button>`).join('')}</div>${h}`);
  page.querySelectorAll('canvas').forEach(e => { if (e.dataset.k) return art(e, e.dataset.k, e.dataset.d); const q = e.getContext('2d'), s = SKINS.find(x => x.id === e.dataset.s); e.className = 'tall'; e.width = 180; e.height = 220; q.scale(.5, .5); q.lineJoin = 'round'; setCtx(q); rr(8, 8, 344, 424, 30); fs(s.door, 8); q.save(); rr(8, 8, 344, 424, 30); q.clip(); q.translate(8, 8); doorArt(344, 424, s); q.restore(); rr(312, 110, 18, 130, 8); fs('#F2F4F6', 6); }); page.querySelector('main').scrollTop = y; }
const poor = n => { sfx.no(); open(`<h2>용돈이 ${n} 모자라요</h2><p>단계를 깨거나 콤보를 이으면 모을 수 있어요.</p><button class="cta" data-a="close">알겠어요</button>`); };
const LANGS = [['', '자동'], ['ko', '한국어'], ['en', 'English']];
function settings() { const r = (k, n) => `<button class="row" role="switch" aria-checked="${D[k]}" data-a="tog" data-v="${k}"><span>${n}</span><i class="sw"></i></button>`; open(`<h2>설정</h2>${r('bgm', '배경음악')}${r('sfx', '효과음')}${r('hap', '진동')}${r('cine', '명장면 다시보기')}<button class="row" data-a="tut"><span>튜토리얼 다시 보기</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><div class="row"><span>언어</span></div><div class="tabs lang">${LANGS.map(([k, n]) => `<button aria-pressed="${D.lang === k}" aria-selected="${D.lang === k}" data-a="lang" data-v="${k}">${n}</button>`).join('')}</div><button class="cta" data-a="close">닫기</button>`); }
function endlessGo() { if (D.stage < 5) return open('<h2>5단계를 깨면 열려요</h2><p>시간이 다 될 때까지 냉장고를 몇 개나 치우는지 겨뤄요.</p><button class="cta" data-a="close">알겠어요</button>'); go(-1); }

// 메인 화면에서 새로 쓸 수 있게 된 버튼을 한 번씩 알려 줘요.
function homeTip() { if (G.notip) return; const l = [['shop', D.stage >= 2 && D.coins >= 40, '.rail [data-a=shop]', '용돈으로 더 강해질 수 있어요'], ['trust', D.stage >= 3, '.push', '엄마가 믿을수록 시간과 용돈이 늘어요'], ['stick', D.stage >= 4, '[data-a=giftInfo]', '별을 모으면 선물을 받아요'], ['endless', D.stage >= 5, '[data-a=endless]', '끝없는 냉장고가 열렸어요!'], ['dex', D.stage >= 6, '[data-a=dex]', '만난 반찬은 여기에 모여요']].find(q => q[1] && G.isTip('h:' + q[0])); if (!l) return;
  setTimeout(() => { const b = ui.querySelector(l[2]); if (!b || G.state !== 'home' || !page.hidden || !dim.hidden) return; G.gotTip('h:' + l[0]); const r = b.getBoundingClientRect(), o = $('app').getBoundingClientRect(), e = document.createElement('div'), side = l[0] === 'trust' ? 'd' : r.left - o.left < o.width / 2 ? 'r' : 'l'; e.className = 'ctip ' + side; e.textContent = t(l[3]); if (side === 'd') e.style.cssText = `top:${r.bottom - o.top + 12}px;left:24px`; else e.style.cssText = `top:${r.top - o.top + 10}px;${side === 'r' ? 'left' : 'right'}:${(side === 'r' ? r.right - o.left : o.right - r.left) + 10}px`; ui.append(e); b.classList.add('glow'); setTimeout(() => { e.remove(); b.classList.remove('glow'); }, 7000); }, 900); }
var A = { tut() { for (const k of Object.keys(D.met)) if (k.startsWith('c:')) delete D.met[k]; put(); go(0); }, set: settings, play: v => play(+v), endless: endlessGo, map, dex, shop: v => { shut(); shop(v); }, home: goHome, pause, resume, again: () => go(G.stage), close: shut, board: () => P.board?.(), exit: () => P.close?.(),
  use(k) { if (G.paused || G.held?.()) return; if (!D.items[k]) { sfx.no(); return; } if (useItem(k)) { D.items[k]--; put(); counts(); } },
  buy(k) { const p = ITEMS[k].cost; if (D.coins < p) return; D.coins -= p; D.items[k]++; sfx.coin(); put(); shop(); },
  lvl(k) { const l = D.up[k] || 0, p = UPS[k].cost * (l + 1); if (D.coins < p || l >= UPS[k].max) return; D.coins -= p; D.up[k] = l + 1; sfx.coin(); P.haptic('success'); wear(); put(); shop(); },
  deco(v) { const [k, id] = v.split(':'), i = DECO[k].list.find(x => x[0] === id); if (!D.own[k + id]) { if (D.coins < i[2]) return poor(i[2] - D.coins); D.coins -= i[2]; D.own[k + id] = 1; D.deco[k] = id; sfx.win(); } else { D.deco[k] = D.deco[k] === id ? '' : id; sfx.put(); } wear(); put(); shop(); },
  skin(id) { const s = SKINS.find(x => x.id === id); if (!D.skins.includes(id)) { if (D.coins < s.cost) return poor(s.cost - D.coins); D.coins -= s.cost; D.skins.push(id); sfx.win(); } else sfx.put(); D.skin = id; wear(); put(); shop(); },
  photo, photoBack, savePhoto, sharePhoto: () => P.share(G.photo.toDataURL('image/png'), 'banchan-scene.png', G.photoCap),
  gift, giftInfo: () => open(`<canvas></canvas><h2>칭찬 스티커 ${NEED - D.stick}장만 더 모으면 선물을 받아요</h2><p>별을 새로 받을 때마다 스티커가 한 장씩 쌓여요.</p><button class="cta" data-a="close">알겠어요</button>`) || art(sheet.querySelector('canvas'), 'mom', 'happy'),
  lang(k) { D.lang = k; applyLang(); put(); goHome(); settings(); },
  tog(k) { D[k] = !D[k]; snd.bgm = D.bgm; snd.sfx = D.sfx; G.cine = D.cine; put(); settings(); } };
$('app').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { wake(); if (b.dataset.a !== 'use') sfx.tap(); A[b.dataset.a](b.dataset.v); } else if (e.target === dim && onClose) onClose(); else if (e.target === dim && G.state === 'home') shut(); });
document.addEventListener('visibilitychange', () => document.hidden && pause());
P.onBack(() => { if (!dim.hidden) { if (onClose) onClose(); else shut(); } else if (!page.hidden) goHome(); else if (G.state !== 'home') pause(); else open('<h2>반찬 대탈출을 그만할까요?</h2><p>지금까지 한 기록은 저장돼 있어요.</p><button class="cta" data-a="exit">나가기</button><button class="cta g" data-a="close">더 할래요</button>'); });
function inset(v) { if (!v) return; const r = document.documentElement.style; r.setProperty('--st', v.top + 'px'); r.setProperty('--sb', v.bottom + 'px'); fit(); }
function fit() { const e = document.createElement('i'); e.style.cssText = 'position:absolute;height:var(--st);width:0;padding-bottom:0'; $('app').append(e); const k = 390 / $('app').clientWidth; F.st = e.offsetHeight * k; e.style.height = 'var(--sb)'; F.sb = e.offsetHeight * k; e.remove(); resize(); }

(async () => {
  try { const s = JSON.parse(await P.get(KEY)); if (s && typeof s === 'object') D = { ...D, ...s, items: { ...D.items, ...s.items } }; if (!D.bond || typeof D.bond !== 'object') D.bond = {}; for (const k of ['stars', 'skins']) if (!Array.isArray(D[k])) D[k] = k === 'skins' ? ['blue'] : []; if (!D.skins.includes('blue')) D.skins.push('blue'); } catch {}
  applyLang(); snd.bgm = D.bgm; snd.sfx = D.sfx; home(0); init($('c')); wear(); inset(P.insets); fit(); P.onInsets(inset); window.banchanReady = true; $('boot')?.remove();
  if (location.hash === '#test') { G.notip = true; goHome(); } else { G.hint = !D.stage && !D.seen.egg; G.onLoaded = goHome; G.load = { t: 0, v: D.stage ? 1.35 : 1 }; } // 자주 오는 사람에게는 조금 빨리 보여 줘요.
  if (location.hash === '#test') window.__t = { G, debug, t, missing: i18n.missing, bounce, snd, homeTip, draftKeys: () => Object.keys(EVS), get D() { return D; }, set(o) { Object.assign(D, o); goHome(); }, go };
})();
