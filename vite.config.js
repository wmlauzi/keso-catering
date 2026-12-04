import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Keep the generated JavaScript compatible with older Android Chrome/WebView
  // versions while retaining support for the current React/Vite toolchain.
  build: {
    target: 'chrome64',
    cssTarget: 'chrome64',
  },
})
