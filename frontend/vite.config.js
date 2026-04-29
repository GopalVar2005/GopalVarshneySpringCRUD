import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config — port 3000 pe chalega taaki backend CORS se match kare
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
})
