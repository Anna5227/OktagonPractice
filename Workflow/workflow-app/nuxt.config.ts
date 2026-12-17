import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      titleTemplate: (title) => (title ? `${title} — WorkFlow` : 'WorkFlow'),
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
})