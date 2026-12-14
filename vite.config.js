import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For https://<username>.github.io/, Cloudflare Pages, or Vercel, keep base: '/'.
// If deploying to https://<username>.github.io/<repo-name>/, change to '/<repo-name>/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
