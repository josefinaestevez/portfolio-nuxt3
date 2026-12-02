<script setup>
const { siteUrl } = useRuntimeConfig().public
const jsonLd = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: 'Software Engineer Portfolio | Josefina Estevez',
  author: {
    '@type': 'Person',
    '@id': '#josefinaestevez',
  },
  url: `${siteUrl}/`,
  description:
    "Personal Portfolio Website. Hi, I am Josefina Estevez. I'm a Senior Software Engineer based in Barcelona, Spain, building AI products and product-driven web applications.",
  keywords:
    'Software Engineer, Senior Software Engineer, AI Engineer, Full Stack Developer, Web Developer',
  image: `${siteUrl}/profile-pics/profile.webp`,
}
const personJson = {
  '@context': 'https://schema.org/',
  '@type': 'Person',
  '@id': '#josefinaestevez',
  name: 'Josefina Estevez',
  email: 'josefinaestevez91@gmail.com',
  url: `${siteUrl}/`,
}
useHead({
  script: [
    {
      children: JSON.stringify(jsonLd),
      type: 'application/ld+json',
    },
    {
      children: JSON.stringify(personJson),
      type: 'application/ld+json',
    },
  ],
})
definePageMeta({
  layout: false,
})
</script>
<template>
  <NuxtLayout name="main">
    <Header />
  </NuxtLayout>
</template>
