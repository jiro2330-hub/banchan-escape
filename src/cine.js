// 명장면 다시보기의 자막과 카메라. 한 줄씩 더하면 조합이 늘어나요.
// {a}, {b}는 반찬 이름, {a은} {a을} {a과}처럼 쓰면 조사가 알맞게 붙어요.
import { L } from './i18n.js';
const CAP = {
  burst: [['{a}, 마침내 분노를 터뜨리다', '{a} could take no more'], ['3년의 침묵이 끝났다', 'Three years of silence. Over.'], ['아무도 그를 달래지 않았다', 'No one came to calm him']],
  fizz: [['그날, 콜라는 참지 않았다', 'That day, the cola snapped'], ['흔들린 것은 병이 아니라 마음이었다', 'It was the heart that was shaken']],
  cat: [['{a}, 고양이와 함께 떠나다', '{a} left with the cat'], ['그 눈빛을 피했어야 했다', 'Never look a cat in the eye']],
  bro: [['믿었던 동생의 배신', 'Betrayed by a brother'], ['{a}, 야식이 될 뻔하다', '{a}, nearly a midnight snack']],
  love: [['{a과} {b}, 냉장고에 봄이 왔다', '{a} and {b}. Spring in the fridge.'], ['영상 3도의 사랑', 'Love at three degrees'], ['둘에게는 한 칸이면 충분했다', 'One shelf was all they needed']],
  fight: [['냉장고는 둘에게 너무 좁았다', 'This fridge was too small for two'], ['{a} 대 {b}, 물러설 곳은 없다', '{a} vs {b}. No way back.']],
  shot: [['{a}, 하늘을 날다', '{a} learned to fly'], ['아무도 {a을} 막을 수 없었다', 'No one could stop {a}']],
  angel: [['우유, 별이 되다', 'The milk became a star'], ['사랑에도 유통기한이 있었다', 'Even love has an expiry date']],
  melt: [['{a}, 뜨거운 안녕', '{a}. A warm goodbye.'], ['여름은 너무 빨리 왔다', 'Summer came too soon']],
  scream: [['{a}, 끝내 문턱을 넘지 못했다', '{a} never made it out'], ['그 외침은 문밖에 닿지 않았다', 'The scream never left the fridge'], ['그것이 {a}의 마지막 햇빛이었다', 'The last light {a} ever saw'], ['단 1초가 모자랐다', 'One second too late']],
  cry: [['{a}의 눈물은 얼지 않았다', 'The tears of {a} did not freeze'], ['조금만 더, 조금만 더…', 'Just one more inch…'], ['엄마, 나 여기 있어', 'Mom, I am in here']],
  happy: [['{a}, 사실은 집이 제일 좋았다', '{a} secretly loved it here'], ['시원하면 됐다', 'At least it is cool in here']],
  smug: [['{a}, 끝까지 폼을 잃지 않았다', '{a} stayed cool to the end'], ['반드시 돌아온다', 'I will be back']],
  sleepy: [['{a은} 아직 상황을 모른다', '{a} still has no idea'], ['깨우지 마세요', 'Do not disturb']],
  angry: [['{a}, 복수를 다짐하다', '{a} swore revenge'], ['2편에서 계속', 'To be continued']]
};
const P = { 은: '는', 이: '가', 을: '를', 과: '와' }, rnd = a => a[Math.random() * a.length | 0];
let last = '';
export function caption(kind, a, b) { let q = rnd(CAP[kind]); if (q[0] === last) q = rnd(CAP[kind]); last = q[0];
  return L(q[0], q[1]).replace(/\{([ab])(.?)\}/g, (_, k, j) => { const w = (k === 'a' ? a : b) || ''; return j ? w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? j : P[j]) : w; }); }
export const LINE = { scream: '안 돼애애애…', cry: '흑흑… 엄마…', happy: '다녀왔습니다~', smug: '훗…', sleepy: 'Zzz…', angry: '두고… 보자…' };
// 카메라: u는 0~1로 흐르는 시간, x y는 주인공 위치, W는 화면 너비. [가운데 x, 가운데 y, 배율, 기울기]
const e = u => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u, cl = u => Math.max(0, Math.min(1, u));
export const CAMS = {
  push: (u, x, y) => [x, y, mix(1.35, 2.9, e(u)), mix(0, .05, u)],                                             // 천천히 다가가기
  orbit: (u, x, y) => [x, y, mix(1.9, 2.5, u), mix(-.24, .17, e(u))],                                          // 빙 돌기
  snap: (u, x, y) => { const k = u < .3 ? 0 : u < .56 ? 1 : 2, j = [0, .3, .56][k], q = cl((u - j) / .05); return [x, y, k ? mix([1.35, 1.35, 2.1][k], [1.35, 2.1, 3.3][k], q) : 1.35, [0, -.05, .06][k]]; }, // 쿵 쿵 들이대기
  pan: (u, x, y, W) => [mix(W - x, x, e(cl(u / .65))), y, mix(2, 2.35, u), 0],                                   // 옆으로 훑기
  pull: (u, x, y) => [x, y, mix(3.3, 1.75, e(u)), mix(.1, 0, e(u))],                                            // 뒤로 물러나기
  crane: (u, x, y) => [x, mix(y - 190, y, e(cl(u / .7))), mix(1.8, 2.5, u), mix(-.06, .03, u)],                   // 위에서 내려오기
  hand: (u, x, y) => [x + Math.sin(u * 23) * 5, y + Math.sin(u * 31) * 6, 2.3 + Math.sin(u * 9) * .12, Math.sin(u * 17) * .035], // 손으로 든 카메라
  whip: (u, x, y, W) => { const q = e(cl((u - .32) / .1)); return [mix(x > W / 2 ? 90 : W - 90, x, q), mix(y - 60, y, q), mix(2, mix(2.4, 2.9, cl((u - .42) / .58)), q), q > 0 && q < 1 ? .05 : 0]; } // 휙 돌리기
};
export const PHOTO = (u, x, y) => [x - 26, y - 8, 2.15, -.05]; // 사진은 늘 주인공이 크게 나오게
let prev = '';
export function pickCam(not) { const k = Object.keys(CAMS).filter(q => q !== prev && q !== not); return prev = rnd(k); }
