import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import node from '@astrojs/node';

// Vercel builds (VERCEL=1) keep the Vercel adapter; anywhere else (the Oracle VM's
// Docker build) produces a standalone Node server: `node dist/server/entry.mjs`.
const onVercel = Boolean(process.env.VERCEL);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.xinhao.eu',
  base: '/',
  output: 'server',
  build: {
    format: 'directory'
  },
  adapter: onVercel ? vercel({
    analytics: true,
    maxDuration: 60,
    webAnalytics: {
      enabled: true
    },
    imageService: true,
    devImageService: 'sharp'
  }) : node({ mode: 'standalone' }),
  server: {
    port: 4321,
  },
  vite: {
    envPrefix: ['PUBLIC_', 'BLOB_', 'ADMIN_', 'UPSTASH_']
  }
});
