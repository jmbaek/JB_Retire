import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules\/(react|react-dom)\//,
              priority: 20,
            },
            {
              name: 'charts-vendor',
              test: /node_modules\/(chart\.js|react-chartjs-2|@kurkle)\//,
              priority: 15,
            },
            {
              name: 'ui-vendor',
              test: /node_modules\/(lucide-react|canvas-confetti)\//,
              priority: 10,
            },
          ],
        },
      },
    },
  },
})
