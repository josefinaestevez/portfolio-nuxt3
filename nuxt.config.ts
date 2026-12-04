import { defineNuxtConfig } from 'nuxt/config'

const SITE_URL = (
  process.env.NUXT_PUBLIC_SITE_URL ||
  'https://josefinaestevez.github.io/portfolio-nuxt3'
).replace(/\/+$/, '')

// https://v3.nuxtjs.org/docs/directory-structure/nuxt.config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Web Developer Portfolio | Josefina Estevez',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        {
          name: 'description',
          content:
            "Personal Portfolio Website. Hi, I am Josefina Estevez. I'm a Senior Software Engineer based in Barcelona, Spain, building AI products and product-driven web applications. Check out my experience and projects.",
        },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'author', content: 'Josefina Estevez' },
        {
          name: 'keywords',
          content:
            'Web Developer, Front End Developer, Frontend Developer, Software Developer, Software Engineer, Senior Software Engineer, AI Engineer, Josefina Estevez',
        },
        // social meta tags
        {
          property: 'og:site_name',
          content: 'Web Developer Portfolio | Josefina Estevez',
        },
        {
          property: 'og:title',
          content: 'Web Developer Portfolio | Josefina Estevez',
        },
        {
          property: 'og:description',
          content:
            "Personal Portfolio Website. Hi, I am Josefina Estevez. I'm a Senior Software Engineer based in Barcelona, Spain, building AI products and product-driven web applications. Check out my experience and projects.",
        },
        // sharing thumbmail img
        {
          property: 'og:image',
          content: `${SITE_URL}/profile-pics/profile.webp`,
        },
        // google site verification
        // {
        //   name: "google-site-verification",
        //   content: "CpKqeACrIS7JLwdilAnMgoDicJnoBaNmupPoq6fUtFs",
        // },
      ],
    },
  },

  modules: ['@nuxtjs/tailwindcss'],

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.scss',
  },

  build: {
    transpile: ['@heroicons/vue'],
  },

  nitro: {
    prerender: {
      // The public links include the Pages base path, but the artifact is relative to that path.
      crawlLinks: false,
      failOnError: true,
      routes: ['/', '/about', '/contact', '/feedback', '/projects', '/skills'],
    },
  },

  runtimeConfig: {
    public: {
      NUXT_GTM_ID: process.env.NUXT_GTM_ID,
      siteUrl: SITE_URL,
    },
  },

  compatibilityDate: '2025-04-04',
})
