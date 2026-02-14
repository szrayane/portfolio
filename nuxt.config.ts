export default defineNuxtConfig({
  devtools: { enabled: true },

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
    '@fontsource/inter/900.css'
  ],

  ui: {
    icons: ['heroicons', 'lucide'],
    primary: 'primary'
  },

  app: {
    pageTransition: false,
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'h-full'
      },
      bodyAttrs: {
        class: 'antialiased bg-gray-50 dark:bg-black min-h-screen'
      },
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/icon.jpg'
        },
        {
          rel: 'preload',
          as: 'image',
          href: '/avatar2.jpeg'
        }
      ]
    }
  },

  content: {
    highlight: {
      theme: 'github-dark'
    }
  }
})
