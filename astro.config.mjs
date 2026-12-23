import { defineConfig } from 'astro/config';

// SITE_URL 與 BASE_PATH 由部署環境提供（見 README）。
// Cloudflare Pages 不需設定；GitHub Pages 專案網站需要 BASE_PATH=/儲存庫名稱。
export default defineConfig({
  site: process.env.SITE_URL || 'https://hanchen.example.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
