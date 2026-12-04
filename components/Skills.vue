<script setup>
const publicPath = usePublicPath()

defineProps({
  skillSet: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section id="skills" aria-labelledby="skills-title">
    <header class="page-intro">
      <p class="eyebrow">My toolkit</p>
      <h1 id="skills-title">Technologies &amp; frameworks</h1>
      <p>A selection of tools I’ve used across web, data, and AI projects.</p>
    </header>
    <ul class="skill-grid">
      <li v-for="skill in skillSet" :key="skill.name" class="surface-card">
        <img
          :src="publicPath(skill.imgUrl)"
          alt=""
          :width="skill.width"
          :height="skill.height"
          loading="lazy"
        />
        <p>{{ skill.name }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 12px;

  li {
    display: grid;
    justify-items: center;
    gap: 10px;
    padding: 18px 10px;
    text-align: center;
  }

  img {
    width: 46px;
    height: 46px;
    object-fit: contain;
  }
}
</style>
