// 브라우저 없이 하는 검사: 자동 생성 단계가 풀 수 있는지, 영어 번역이 빠지지 않았는지. 봇이 쓸 단계표도 만들어요.
// 사용: node tools/test/check.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
globalThis.document = { documentElement: {}, title: '' };
const D = await import('../../src/data.js'), I = await import('../../src/i18n.js'), { FOODS, FRIDGES, stage } = D;
let bad = 0, zone = 0; for (let n = 15; n < 5015; n++) { const s = stage(n), { c, r } = FRIDGES[s.fridge], l = [...s.f, ...(s.add || [])].filter(k => !FOODS[k].trash); if (l.reduce((q, k) => q + FOODS[k].w * (FOODS[k].h || 1), 0) > c * r) bad++; if (s.zone) { zone++; for (let i = 0; i < r; i++) if (l.filter(k => FOODS[k].c === s.zone[i]).reduce((q, k) => q + FOODS[k].w, 0) > c) bad++; if (l.some(k => !s.zone.includes(FOODS[k].c))) bad++; } }
console.log('생성 단계 5000개: 못 푸는 판', bad, '/ 칸 맞추기 판', zone, '/ 반찬', Object.keys(FOODS).length);
const out = []; for (let n = 0; n < 220; n++) { const s = stage(n); out.push({ ...s, C: FRIDGES[s.fridge].c, R: FRIDGES[s.fridge].r, info: Object.fromEntries([...s.f, ...(s.add || [])].map(k => [k, { w: FOODS[k].w, h: FOODS[k].h || 1, cold: FOODS[k].cold, c: FOODS[k].c, trash: FOODS[k].trash }])) }); }
const dir = join(tmpdir(), 'banchan-test'); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'stages.json'), JSON.stringify(out));
I.setLang('en'); D.resetStages(); for (let n = 0; n < 60; n++) stage(n); // 코드에 적힌 한글 문구도 훑어요. L('한국어', 'English')처럼 영어가 옆에 있는 것과 주석은 빼요.
for (const f of ['boss', 'events']) for (const line of readFileSync(new URL(`../../src/${f}.js`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('\n')) for (const m of line.replace(/(^|\s)\/\/.*$/, '').matchAll(/'([^'`;]*[가-힣][^'`;]*)'/g)) I.t(m[1]);
console.log('영어 번역 빠짐', [...I.i18n.missing]); process.exit(bad || I.i18n.missing.size ? 1 : 0);
