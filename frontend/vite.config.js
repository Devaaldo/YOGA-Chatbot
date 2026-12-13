import { defineConfig } from 'vite'

// Automatic JSX runtime through esbuild; no React plugin needed for this app.
export default defineConfig({
  esbuild: { jsx: 'automatic', jsxImportSource: 'react' },
  server: { port: 5173 },
})
