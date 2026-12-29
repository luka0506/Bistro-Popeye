import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['popeye-icon.svg', 'popeye-logo.png'],
      manifest: {
        name: 'Bistro Popeye',
        short_name: 'Popeye',
        description: 'Jelovnik i informacije o Bistrou Popeye.',
        lang: 'hr',
        theme_color: '#142c50',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/popeye-logo.png', sizes: 'any', type: 'image/png', purpose: 'any' },
        ],
      },
      workbox: {
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/privacy(?:\.html)?\/?(?:\?|$)/],
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
})
