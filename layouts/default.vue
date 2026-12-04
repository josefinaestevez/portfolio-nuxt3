<script setup>
defineProps({
  landing: Boolean,
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <NavBar />
    <main class="page-width flex-grow" :class="{ 'inner-page': !landing }">
      <slot />
    </main>
    <Footer />
  </div>
</template>
