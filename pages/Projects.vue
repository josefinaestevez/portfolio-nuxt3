<script setup>
const projects = [
  {
    isReverse: false,
    title: 'VEYRA',
    titleColor: 'text-white',
    filterColor: 'bg-slate-900 bg-opacity-60',
    imageUrl: '/projects/veyra.webp',
    description:
      'A bilingual (EN/ES) tarot app for self-reflection: guided three-card readings, AI-suggested reflection questions, and a personal reading journal with sign-in.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'Gemini API',
      'Tailwind CSS',
    ],
    isUrl: true,
    urlLink: 'https://veyra-one.vercel.app/',
  },
  {
    isReverse: true,
    title: 'PHASE (MVP)',
    titleColor: 'text-white',
    filterColor: 'bg-slate-900 bg-opacity-60',
    imageUrl: '/projects/phase.webp',
    description:
      'An astrology reflection app that calculates the planetary transits active in your birth chart today, using real ephemeris calculations and plain-language explanations.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'astronomy-engine',
      'OpenStreetMap geocoding',
      'Tailwind CSS',
    ],
    isUrl: true,
    urlLink: 'https://phase-sandy.vercel.app/',
  },
  {
    isReverse: false,
    title: 'JOCHI',
    titleColor: 'text-white',
    filterColor: 'bg-slate-900 bg-opacity-60',
    imageUrl: '/projects/jochi.webp',
    description:
      'Portfolio and booking site for my DJ/producer project: mixes with an embedded SoundCloud player, live event listings pulled from Resident Advisor, photo gallery, and press kit.',
    techStack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Netlify Functions',
      'RA GraphQL API',
      'SoundCloud embeds',
    ],
    isUrl: true,
    urlLink: 'https://jochimusica.netlify.app/',
  },
  {
    isReverse: true,
    title: 'NEPTU GOODS',
    titleColor: 'text-white',
    filterColor: 'bg-slate-900 bg-opacity-60',
    imageUrl: '/projects/neptu-goods.webp',
    description:
      'Co-founded a sustainable streetwear brand, offering high-quality, ethically made essentials.',
    techStack: [
      'Shopify',
      'Klaviyo',
      'Hoola',
      'Social Media Management',
      'Accounting and financial operations',
      'Copywriting',
    ],
    isUrl: true,
    urlLink: 'https://neptugoods.com/',
  },
]
useHead({
  title: 'Web Developer Portfolio | Personal Projects',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Personal Projects',
    },
    {
      property: 'og:site_name',
      content: 'Web Developer Portfolio | Personal Projects',
    },
    {
      property: 'og:url',
      content: `${useRuntimeConfig().public.siteUrl}/projects`,
    },
  ],
})
</script>
<template>
  <NuxtLayout name="default">
    <Projects :projects="projects" />
  </NuxtLayout>
</template>
