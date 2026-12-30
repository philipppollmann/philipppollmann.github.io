<template>
  <footer class="ftr">
    <div class="wrap ftr-row">
      <p>© {{ year }} Philipp Pollmann · Cologne</p>
      <nav aria-label="Footer" class="ftr-nav">
        <a href="https://de.linkedin.com/in/philipp-pollmann-5a3754206" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer">Codeberg</a>
        <a href="#home">Back to top</a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.ftr { border-top: 1px solid var(--line); padding: 28px 0 32px; background: var(--bg); font-size: 15px; color: var(--faint); }
.ftr-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 24px; }
.ftr-nav { display: flex; flex-wrap: wrap; gap: 0 22px; }
.ftr-nav a { position: relative; display: inline-flex; align-items: center; min-height: 44px; color: var(--muted); transition: color .2s var(--ease-state); }
.ftr-nav a:hover { color: var(--ink); }
</style>
