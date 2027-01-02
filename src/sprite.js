// 미리 그려 둔 3D 그림(art.js)을 캔버스에 올려요.
import { ART } from './art.js';
const IM = {}, BM = {}, wait = {};
let miss = null;
export const url = k => 'data:image/webp;base64,' + ART[k][2];
// 그림을 미리 풀어 둬요. 처음 나올 때 버벅이지 않아요.
export function warm(keys) { return Promise.all(keys.filter(k => ART[k]).map(k => wait[k] || (wait[k] = new Promise(ok => { const i = new Image(); i.onerror = ok; i.onload = () => { IM[k] = i; if (self.createImageBitmap) createImageBitmap(i).then(b => { BM[k] = b; }, () => {}).then(ok); else ok(); }; i.src = url(k); })))); }
export function pic(k) { const i = BM[k] || IM[k]; if (!i && ART[k]) { warm([k]); miss?.add(k); } return i || null; }
// k 그림의 가운데를 (x, y)에 맞춰 그려요. 아직 준비가 안 됐으면 거짓.
export function spr(c, k, x = 0, y = 0, s = 1) { const i = pic(k); if (!i) return false; const w = ART[k][0] * s, h = ART[k][1] * s; c.imageSmoothingQuality = 'medium'; c.drawImage(i, x - w / 2, y - h / 2, w, h); return true; }
// 한 번만 그리는 작은 화면용: 모자란 그림이 있으면 준비된 다음 다시 그려요.
export function still(f) { const o = miss; miss = new Set(); f(); const m = [...miss]; miss = o; if (m.length) warm(m).then(() => still(f)); }
export const keys = p => Object.keys(ART).filter(k => p.test(k));
