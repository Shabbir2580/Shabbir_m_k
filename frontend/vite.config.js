import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "/Shabbir_m_k/", // 👈 must match your repo name
  plugins: [react()],
})
