import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/havne/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        catch: resolve(__dirname, 'catch.html'),
        stalls: resolve(__dirname, 'stalls.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
