import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const analyticsTag: Plugin = {
  name: 'analytics-tag',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: { src: 'https://analytics.fybe.jp/analytics.js', async: true, defer: true },
      injectTo: 'head',
    },
  ],
}

export default defineConfig({
  plugins: [react(), analyticsTag],
  base: '/onaji-sora/',
  test: {
    environment: 'node',
  },
})
