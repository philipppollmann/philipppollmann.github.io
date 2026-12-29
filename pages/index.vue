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
    { name: 'theme-color', content: '#0c1511' },
    { name: 'color-scheme', content: 'dark' },
    { property: 'og:title', content: 'Philipp Pollmann' },
    { property: 'og:description', content: 'Product Owner & Platform Engineer at Deutsche Telekom. Internal developer platforms and open-source AI on Kubernetes.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://philipp.pollmann.rocks' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://api.fontshare.com' },
    { rel: 'preconnect', href: 'https://cdn.fontshare.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://api.fontshare.com/v2/css?f[]=gambetta@400,500&display=swap' },
    { rel: 'stylesheet', href: 'https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap' }
  ]
});
</script>
