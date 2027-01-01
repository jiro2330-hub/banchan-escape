import { defineConfig } from 'vite';
// 토스용으로 빌드할 때는 웹 전용 부분을 빼고 진짜 SDK를 넣어요.
const dropWebOnly = { name: 'drop-web-only', transformIndexHtml: { order: 'pre', handler: html => html.replace(/<!-- web-only[\s\S]*?\/web-only -->\n?/, '') } };
export default defineConfig({ base: './', plugins: [dropWebOnly], build: { target: 'es2020', outDir: 'dist' } });
