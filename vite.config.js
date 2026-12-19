import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  optimizeDeps: { include: ['mediabunny', '@mediapipe/tasks-vision', '@huggingface/transformers'] },
  worker: {
    format: 'es',
    rollupOptions: {
      output: {
        assetFileNames: (asset) =>
          asset.names.some((n) => n.endsWith('.wasm'))
            ? 'wasm/[name][extname]'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
  build: { chunkSizeWarningLimit: 1600 },
})
