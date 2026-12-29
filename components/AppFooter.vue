<template>
  <footer class="ftr">
    <div class="wrap ftr-grid">
      <p class="ftr-head">Colophon</p>
      <p class="colophon">
        <em>Set in Newsreader and IBM Plex Sans.</em>
        Built with Nuxt, hosted on GitHub Pages.
      </p>
      <p class="ftr-copy">© {{ year }} Philipp Pollmann<br>Cologne, Germany</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
