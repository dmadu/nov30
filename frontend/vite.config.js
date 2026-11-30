import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Tailwind CSS v4 is integrated through its official Vite plugin.
// Content/source scanning is automatic: every file under the project root
// (excluding .gitignore'd paths such as node_modules and dist) is scanned.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
