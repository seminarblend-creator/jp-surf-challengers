// サイト全体の設定。独自ドメイン取得後は SITE_URL と BASE_PATH の初期値だけを変更する。
//   独自ドメイン: SITE_URL=https://jpsurfchallengers.com  BASE_PATH=/
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://seminarblend-creator.github.io',
  base: process.env.BASE_PATH ?? '/jp-surf-challengers',
  trailingSlash: 'always',
  // 英語版を作るときは locales に 'en' を足し、src/data/en と src/pages/en を用意する。
  i18n: { defaultLocale: 'ja', locales: ['ja'] },
  integrations: [sitemap()],
  vite: { build: { assetsInlineLimit: 0 } },
});
