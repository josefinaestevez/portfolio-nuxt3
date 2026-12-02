<script setup>
useHead({
  title: 'Web Developer Portfolio | Contact',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Contact',
    },
    {
      property: 'og:site_name',
      content: 'Web Developer Portfolio | Contact',
    },
    {
      property: 'og:url',
      content: `${useRuntimeConfig().public.siteUrl}/contact`,
    },
  ],
})
</script>
<template>
  <NuxtLayout name="default">
    <div>
      <Contact id="contact" />
    </div>
  </NuxtLayout>
</template>
