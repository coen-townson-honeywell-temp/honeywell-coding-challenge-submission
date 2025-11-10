import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  resolve: {
    extensions: [".js", ".ts", ".jsx", ".tsx", ".js_rem"],
  },
  plugins: [react()],
})
