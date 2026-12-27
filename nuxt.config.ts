export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  routeRules: {
    '/articles': { redirect: '/' },
    '/articles/**': { redirect: '/' },
    '/lab': { redirect: '/' },
    '/projects': { redirect: '/' },
    '/bookmarks': { redirect: '/' },
    '/whats-in-my-bag': { redirect: '/' },
  },

  modules: [
    '@nuxt/ui',
    'nuxt-icon',
    '@nuxt/image',
    '@nuxt/content',
    '@nuxthq/studio',
    '@vueuse/nuxt'
  ],

  css: [
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/inter/800.css',
    '@fontsource/inter/900.css',
    '~/assets/css/os.css'
  ],

  ui: {
    icons: ['heroicons', 'lucide'],
    primary: 'primary'
  },

  app: {
    pageTransition: false,
    head: {
      htmlAttrs: {
        lang: 'pt-BR',
        class: 'h-full'
      },
      bodyAttrs: {
        class: 'antialiased bg-[#0a0a0f] min-h-screen'
      },
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon.png'
        },
        {
          rel: 'apple-touch-icon',
          href: '/favicon.png'
        }
      ]
    }
  },

  content: {
    highlight: {
      theme: 'github-dark'
    }
  },

  runtimeConfig: {
    groqApiKey: process.env.GROQ_API_KEY || ''
  }
})
