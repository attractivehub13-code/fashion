import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      allow: [
        'C:/Users/Dell/Desktop/fashion_website',
        'C:/Users/Dell/Downloads',
      ],
    },
  },
})
