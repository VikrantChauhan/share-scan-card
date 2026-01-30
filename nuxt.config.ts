export default defineNuxtConfig({
  devtools: { enabled: true },
  typescript: {
    strict: true,
  },
  modules: [],
  ssr: true,
  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-this',
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    public: {
      googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    },
  },
  css: ['~/assets/styles/main.css'],
})
