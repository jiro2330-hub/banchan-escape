// 설치 없이 더블클릭으로 해 볼 수 있는 파일 하나를 만들어요. (토스 연결은 빠져요)
import { readFileSync as rd, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), g = p => rd(new URL(p, root), 'utf8');
const js = ['i18n', 'art', 'sprite', 'draw', 'family', 'boss', 'data', 'errand', 'platform', 'audio', 'scene', 'events', 'guide', 'logo', 'loading', 'cine', 'game', 'main'].map(n => `// ===== ${n}.js =====\nconst M_${n} = (() => {\n` + (() => { let s = g(`src/${n}.js`), ex = [];
  s = s.replace(/^import '.*';\n/gm, '').replace(/^import \{([^}]+)\} from '\.\/(\w+)\.js';/gm, (_, a, m) => a.split(',').map(x => { const [o, as] = x.trim().split(/\s+as\s+/); return m === 'draw' && o === 'c' ? 'let c;' : m === 'draw' && o === 'setCtx' ? `const setCtx = x => { ${n === 'game' ? 'c = x; ' : ''}M_draw.setCtx(x); };` : `const ${as || o} = M_${m}.${o};`; }).join(' '));
  s = s.replace(/^export (const|let|function|async function) (\w+)([^\n]*)/gm, (l, k, a, rest) => { ex.push(a); if (k === 'const') for (const m of rest.matchAll(/,(FONT)=/g)) ex.push(m[1]); return `${k} ${a}${rest}`; });
  return s + `\nreturn { ${ex.join(', ')} };`; })() + '\n})();').join('\n');
const fav = rd(new URL('assets/icon-64.png', root)).toString('base64');
const html = g('index.html').replace('./assets/icon-64.png', () => `data:image/png;base64,${fav}`).replace(/<link rel="apple-touch-icon"[^>]+>\n/, '').replace(/<!-- web-only[\s\S]*?\/web-only -->\n?/, '').replace(/<link rel="stylesheet"[^>]+>/, () => `<style>\n${g('src/style.css')}</style>`).replace(/<script type="module"[^>]+><\/script>/, () => `<script>\n${js}\n</script>`);
writeFileSync(new URL('바로하기.html', root), html); console.log('바로하기.html', (html.length / 1024).toFixed(0) + 'KB');
