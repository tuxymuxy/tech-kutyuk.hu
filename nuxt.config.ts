export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxt/icon', '@nuxt/fonts', '@nuxt/eslint', '@nuxtjs/tailwindcss', 'nuxt-og-image'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'Tech Kütyük oldala',
        link: [
          { rel: 'icon', type: 'image/jpg', href: '/favicon.ico' },        
        
        ],

      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Primary Meta Tags
        { id: 'title', name: 'title', content: "Tech Kütyük" },
        { id: 'description', name: 'description', content: "Ezen a csatornán tech cuccokat tesztelek. Emellett hobbi szinten foglalkozom az elektronikával, de ne vedd készpénznek, ahogy csinálom! " },
        // Open Graph / Facebook
        { id: 'og:type', property: 'og:type', content: 'website' },
        { id: 'og:url', property: 'og:url', content: 'https://tk-preview.tuxy.dev' },
        { id: 'og:title', property: 'og:title', content: "Tech Kütyük" },
        { id: 'og:description', property: 'og:description', content: "Ezen a csatornán tech cuccokat tesztelek. Emellett hobbi szinten foglalkozom az elektronikával, de ne vedd készpénznek, ahogy csinálom! " },
        // Twitter
        { id: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { id: 'twitter:url', name: 'twitter:url', content: 'https://tk-preview.tuxy.dev' },
        { id: 'twitter:title', name: 'twitter:title', content: "Tech Kütyük" },
        { id: 'twitter:description', name: 'twitter:description', content: "Ezen a csatornán tech cuccokat tesztelek. Emellett hobbi szinten foglalkozom az elektronikával, de ne vedd készpénznek, ahogy csinálom! " },
        // Other Meta Tags
        { id: 'theme-color', name: 'theme-color', content: '#0000a8' },
      ]
    }
  },
  vite: {
    server: {
      allowedHosts: ['tk-preview.tuxy.dev', "preview.tuxy.dev"]
    }
  },
  site: {
    url: 'https://tk-preview.tuxy.dev',
    name: 'Tech Kütyük'
  }

  
})