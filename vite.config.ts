// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills' // <-- Import the plugin

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills(), // <-- Add the plugin here
  ],
})
