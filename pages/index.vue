<template>
  <div class="site">
    <main id="main">
      <HeroSection />
      <AboutSection />
      <CV />
      <TechStack />
      <ProjectsSection />
      <HobbiesSection />
      <ContactSection />
    </main>
  </div>
</template>

<script setup>
useHead({
  htmlAttrs: { lang: 'en' },
  title: 'Philipp Pollmann · Platform Engineer, Cologne',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'description', content: 'Philipp Pollmann — Product Owner & Platform Engineer at Deutsche Telekom. Internal developer platforms and open-source AI on Kubernetes.' },
    { name: 'theme-color', content: '#f6f4ef' },
    { name: 'color-scheme', content: 'light' },
    { property: 'og:title', content: 'Philipp Pollmann' },
    { property: 'og:description', content: 'Product Owner & Platform Engineer at Deutsche Telekom. Internal developer platforms and open-source AI on Kubernetes.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://philipp.pollmann.rocks' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap' }
  ]
});
</script>
