import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  base: "/sandbox-mini/",
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  }
})