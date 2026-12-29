<template>
  <footer class="ftr">
    <div class="wrap">
      <p class="ftr-word" aria-hidden="true">Philipp <span class="serif">Pollmann</span></p>
      <div class="ftr-row">
        <p class="label">Product Owner &amp; Platform Engineer · Deutsche Telekom AG · Cologne</p>
        <nav aria-label="Footer" class="ftr-nav">
          <a href="#about">About</a><a href="#cv">CV</a><a href="#stack">Stack</a><a href="#projects">Open Source</a><a href="#life">Life</a><a href="#contact">Contact</a>
        </nav>
        <p class="label">© {{ year }} Philipp Pollmann, made with care in Cologne</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.ftr { border-top: 1px solid var(--line); padding: 72px 0 36px; overflow: hidden; }
.ftr-word {
  font-size: clamp(3rem, 11.5vw, 11rem); line-height: .85; letter-spacing: -0.06em; font-weight: 500;
  color: rgba(236, 231, 221, 0.08); white-space: nowrap;
}
.ftr-word .serif { letter-spacing: -0.03em; }
.ftr-row { margin-top: 40px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; }
.ftr-row .label { letter-spacing: .14em; font-size: 10.5px; color: var(--faint); }
.ftr-nav { display: flex; flex-wrap: wrap; gap: 6px 22px; font-size: 13.5px; color: var(--muted); }
.ftr-nav a { transition: color .25s var(--ease-state); padding: 6px 0; }
.ftr-nav a:hover { color: var(--ink); }
</style>
