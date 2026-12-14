import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// relative base works for kavindu116.github.io and for local previews
export default defineConfig({
  plugins: [react()],
  base: './',
})
