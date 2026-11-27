import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths work both for a GitHub project page and a user page.
  base: './',
  plugins: [react(), tailwindcss()],
})
