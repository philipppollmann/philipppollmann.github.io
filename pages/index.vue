<template>
  <div class="site">
    <main id="main">
      <HeroSection />
      <AboutSection />
      <RoleSection />
      <EnablementSection />
      <LeadershipSection />
      <CV />
      <ProjectsSection />
      <HobbiesSection />
      <ContactSection />
    </main>
  </div>
</template>

<script setup>
const desc = 'Philipp Pollmann, Product Owner & Platform Engineer at Deutsche Telekom. I plan strategy and roadmap for the Innovation Platform, lead its team of 11 and help departments bring their own applications onto it.';
useHead({
  htmlAttrs: { lang: 'en' },
  title: 'Philipp Pollmann · Product Owner, Platform Strategy & Leadership',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'description', content: desc },
    { name: 'theme-color', content: '#fafafa' },
    { name: 'color-scheme', content: 'light' },
    { property: 'og:title', content: 'Philipp Pollmann · Product Owner, Platform Strategy & Leadership' },
    { property: 'og:description', content: desc },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://philipp.pollmann.rocks/' },
    { property: 'og:image', content: 'https://philipp.pollmann.rocks/og.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Philipp Pollmann, Product Owner & Platform Engineer at Deutsche Telekom' },
    { name: 'twitter:card', content: 'summary_large_image' }
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person', name: 'Philipp Pollmann',
    url: 'https://philipp.pollmann.rocks/', image: 'https://philipp.pollmann.rocks/philipp-pollmann.webp',
    jobTitle: 'Product Owner & Platform Engineer', worksFor: { '@type': 'Organization', name: 'Deutsche Telekom' },
    sameAs: ['https://de.linkedin.com/in/philipp-pollmann-5a3754206', 'https://github.com/philipppollmann', 'https://codeberg.org/PhilippPollmann']
  }) }],
  link: [
    { rel: 'canonical', href: 'https://philipp.pollmann.rocks/' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap' }
  ]
});
</script>
