import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import babel from "@rolldown/plugin-babel";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins:  [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
  resolve: { alias: { "@": "/src" } },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": {
        target: 'http://localhost:3001',
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
})
