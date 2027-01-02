import { defineConfig } from 'vite';
// 토스용으로 실행하거나 빌드할 때는 웹 전용 부분을 빼고, 토스 SDK를 연결하는 시작 파일로 바꿔요.
const tossEntry = { name: 'toss-entry', transformIndexHtml: { order: 'pre', handler: html => html.replace(/<!-- web-only[\s\S]*?\/web-only -->\n?/, '').replace(/src\/main\.js\?v=\d+/, 'src/entry-toss.js').replace(/style\.css\?v=\d+/, 'style.css') } };
export default defineConfig({ base: './', plugins: [tossEntry], build: { target: 'es2020', outDir: 'dist' } });
