<script setup>
defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section aria-labelledby="projects-title">
    <header class="page-intro">
      <p class="eyebrow">Built on the side</p>
      <h1 id="projects-title">Personal projects</h1>
      <p>Experiments in software, music, and the things I make outside work.</p>
    </header>
    <div class="grid gap-5 md:grid-cols-2">
      <CardsProject
        v-for="project in projects"
        :key="project.title"
        :project-details="project"
      />
    </div>
  </section>
</template>
