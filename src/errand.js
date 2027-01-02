// 오늘의 심부름. 날짜마다 세 가지가 정해지고, 밤 12시가 지나면 새로 바뀌어요.
// n: 목표 횟수, min: 이 단계를 깬 다음부터 나와요, pay: 용돈, s: 설명. 세는 이름(k)은 game.js와 main.js의 stat()이 알려 줘요.
import { L } from './i18n.js';
import { rng } from './data.js';
export const ERRANDS = {
  put: { n: 25, min: 0, pay: 25, s: n => L(`반찬 ${n}개 넣기`, `Store ${n} foods`) },
  clear: { n: 3, min: 0, pay: 30, s: n => L(`냉장고 ${n}번 닫기`, `Close ${n} fridges`) },
  star: { n: 2, min: 0, pay: 35, s: n => L(`별 3개로 ${n}번 깨기`, `Get 3 stars ${n} times`) },
  combo: { n: 2, min: 0, pay: 30, s: n => L(`5콤보 ${n}번 만들기`, `Reach a 5 combo ${n} times`) },
  throw: { n: 6, min: 2, pay: 30, s: n => L(`던져서 ${n}번 넣기`, `Throw in ${n} foods`) },
  ev: { n: 2, min: 5, pay: 35, s: n => L(`돌발 이벤트 ${n}번 성공하기`, `Beat ${n} surprise events`) },
  love: { n: 2, min: 4, pay: 35, s: n => L(`친한 반찬 ${n}쌍 붙여 주기`, `Pair up ${n} food friends`) },
  slam: { n: 2, min: 3, pay: 30, s: n => L(`완벽한 한 방 ${n}번 치기`, `Land ${n} perfect slams`) },
  trash: { n: 3, min: 5, pay: 30, s: n => L(`상한 음식 ${n}개 버리기`, `Trash ${n} spoiled foods`) },
  smile: { n: 1, min: 6, pay: 40, s: () => L('반찬 모두 웃게 앉히기', 'Seat everyone with a smile') },
  endless: { n: 2, min: 6, pay: 40, s: n => L(`기록 도전에서 냉장고 ${n}개 닫기`, `Close ${n} fridges in Endless`) }
};
export const ALL = 50; // 세 가지를 다 하면 더 받는 용돈
export function pickErrands(day, stage) { const r = rng([...day].reduce((a, q) => a * 31 + q.charCodeAt(0) | 0, 7)), l = Object.keys(ERRANDS).filter(k => ERRANDS[k].min <= stage), o = []; while (o.length < 3) o.push(l.splice(r() * l.length | 0, 1)[0]); return o; }
