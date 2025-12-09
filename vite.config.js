import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // Base URL untuk production
  base: '/',
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        // Pastikan semua file punya extension
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
        manualChunks: {
          // Vendor chunks untuk library besar
          'vendor-vue': ['vue', 'vue-router', 'pinia'],
          'vendor-charts': ['vue3-apexcharts', 'apexcharts'],
        }
      }
    },
    chunkSizeWarningLimit: 1000, // Warning jika chunk > 1000kb
    sourcemap: false, // Disable sourcemap untuk production
    minify: 'terser', // Minify dengan terser
  }
})
