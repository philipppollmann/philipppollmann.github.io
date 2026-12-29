<template>
  <div class="site">
    <main id="main">
      <HeroSection />
      <AboutSection />
      <PlatformSection />
      <LeadershipSection />
      <CV />
      <ProjectsSection />
      <HobbiesSection />
      <ContactSection />
    </main>
  </div>
</template>

<script setup>
const desc = 'Philipp Pollmann, Product Owner & Platform Engineer at Deutsche Telekom. I build and lead the internal developer platform for Telekom\'s real-estate and procurement unit: Kubernetes on Azure, GitOps, identity and a Backstage developer portal.';
useHead({
  htmlAttrs: { lang: 'en' },
  title: 'Philipp Pollmann · Platform Engineering & Leadership',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'description', content: desc },
    { name: 'theme-color', content: '#fafafa' },
    { name: 'color-scheme', content: 'light' },
    { property: 'og:title', content: 'Philipp Pollmann · Platform Engineering & Leadership' },
    { property: 'og:description', content: desc },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://philipp.pollmann.rocks' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap' }
  ]
});
</script>
