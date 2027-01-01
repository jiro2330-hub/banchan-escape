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
  board: null
};
