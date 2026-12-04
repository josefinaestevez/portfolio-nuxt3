<template>
  <footer class="site-footer">
    <div class="page-width footer-content">
      <p>Josefina Estevez · Barcelona, Spain</p>
      <NuxtLink class="text-link" to="/contact">Get in touch</NuxtLink>
      <div class="social-links">
        <a
          href="https://www.linkedin.com/in/josefinaestevez/"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsLinkedInIcon />
        </a>
        <a
          href="https://github.com/josefinaestevez"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsGithubIcon />
        </a>
        <a
          href="https://www.instagram.com/jochi.estevez/"
          aria-label="Instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsInstaIcon />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.site-footer {
  padding-block: 12px;
  background: var(--tint);
  color: var(--plum-deep);
}

.footer-content,
.social-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
}

.footer-content {
  justify-content: space-between;
}

.social-links {
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
}

.social-links {
  gap: 2px;

  a {
    justify-content: center;
    width: 44px;
  }

  svg {
    width: 19px;
    height: 19px;
    fill: currentColor;
  }
}

@media (max-width: 700px) {
  .footer-content {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
