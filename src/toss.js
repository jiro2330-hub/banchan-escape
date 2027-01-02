// 앱인토스 SDK 3.x 연결. 토스 앱 밖에서는 각 호출이 실패해도 게임이 계속돼요.
import * as AIT from '@apps-in-toss/web-framework';
import { P } from './platform.js';
const safe = async (fn, fallback) => { try { return await fn(); } catch { return fallback; } };
const web = { get: P.get, set: P.set };
if (AIT.Storage) { // 토스 SDK가 있을 때만 연결해요
P.toss = true;
try { const l = AIT.Device.locale; if (l) Object.defineProperty(P, 'locale', { value: l }); } catch {}
P.get = async k => (await safe(() => AIT.Storage.getItem(k), null)) ?? web.get(k);
P.set = async (k, v) => { await web.set(k, v); await safe(() => AIT.Storage.setItem(k, v)); };
P.haptic = type => { safe(() => AIT.Device.triggerHaptic({ type })); };
P.close = () => safe(() => AIT.Screen.close());
P.awake = on => { safe(() => AIT.Screen.setAwakeMode({ enabled: on })); };
P.submit = n => safe(() => AIT.Game.setLeaderboardScore({ score: n.toFixed(1) }));
P.save = async (url, name) => { try { if (AIT.File.saveBase64.isSupported?.() === false) return false; await AIT.File.saveBase64({ data: url.split(',')[1], fileName: name, mimeType: 'image/png' }); return true; } catch { return false; } };
P.canShare = true; // 토스에서는 사진 대신 자막과 게임 링크를 메시지로 보내요. 경로는 콘솔의 appName과 같아야 해요.
P.share = async (url, name, text) => { try { const link = await AIT.Share.createLink({ path: 'intoss://banchan-escape' }); await AIT.Share.sendMessage({ message: `${text}\n${link}` }); return true; } catch { return false; } };
if (AIT.Game?.openLeaderboard?.isSupported?.() !== false) P.board = () => safe(() => AIT.Game.openLeaderboard());
try { P.insets = AIT.SafeAreaInsets.get(); } catch {}
P.onInsets = cb => { try { AIT.SafeAreaInsets.subscribe({ onEvent: cb }); } catch {} };
P.onBack = cb => { try { const off = AIT.graniteEvent.addEventListener('backEvent', { onEvent: cb, onError() {} }); addEventListener('pagehide', off); } catch {} };
// 반찬을 끌다가 iOS 뒤로가기 밀기로 나가지 않게 막아요.
safe(() => AIT.Screen.setIosSwipeBack({ isEnabled: false }));
}
