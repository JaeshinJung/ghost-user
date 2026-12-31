import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
    modulePreload: false,
  },
  plugins: [
    {
      name: 'shop-entry',
      apply: 'build',
      transformIndexHtml: {
        order: 'pre',
        handler: html => html.replace(
          /<script id="local-preview">[\s\S]*?<\/script>/,
          '<script type="module" src="/src/main.tsx"></script>',
        ),
      },
    },
    {
      // Local files cannot load ES modules or use crossorigin asset requests.
      name: 'file-preview',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler: html => html.replace('type="module"', 'defer').replaceAll(' crossorigin', ''),
      },
    },
  ],
})
