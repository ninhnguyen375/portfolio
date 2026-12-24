import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  // GitHub Pages serves the site from /portfolio/, see .github/workflows/deploy.yml
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: { vi: 'index.html', en: 'en/index.html' } } },
}))
