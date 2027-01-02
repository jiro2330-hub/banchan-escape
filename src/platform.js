// 기기 기능 모음. 브라우저용 기본값이고, 토스 앱에서는 toss.js가 덮어써요.
export const P = {
  toss: false,
  get locale() { return (navigator.languages && navigator.languages[0]) || navigator.language || 'ko'; },
  async get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  async set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  haptic(type) { try { navigator.vibrate?.({ success: 40, error: 60, wiggle: [20, 30, 20], confetti: [30, 40, 30] }[type] || 12); } catch {} },
  insets: null,           // {top,bottom}
  onInsets() {},
  onBack() {},
  close: null,
  awake() {},
  submit() {},
  board: null,
  // 사진 저장과 보내기. 막힌 곳(미리보기 창 등)에서는 false를 돌려줘요.
  canShare: (() => { try { return self === top && !!navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] }); } catch { return false; } })(),
  async save(url, name) { try { if (self !== top) return false; } catch { return false; } const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); return true; },
  async share(url, name, text) { try { const b = await (await fetch(url)).blob(); await navigator.share({ files: [new File([b], name, { type: 'image/png' })], text }); return true; } catch { return false; } }
};
