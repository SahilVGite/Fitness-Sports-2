import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Keep third-party code in its own file so browsers can cache it.
      output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules.*\.m?js$/ }] } },
    },
  },
})
