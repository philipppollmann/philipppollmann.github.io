<template>
  <footer class="ftr">
    <div class="wrap ftr-row">
      <p class="ftr-mark">Philipp Pollmann</p>
      <nav aria-label="Footer" class="ftr-nav">
        <a href="#about">About</a><a href="#cv">CV</a><a href="#stack">Stack</a><a href="#projects">Open Source</a><a href="#life">Life</a><a href="#contact">Contact</a>
      </nav>
    </div>
    <div class="wrap ftr-row ftr-meta">
      <p class="label">Product Owner &amp; Platform Engineer · Deutsche Telekom AG · Cologne</p>
      <p class="label">© {{ year }} Philipp Pollmann, made with care in Cologne</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.ftr { border-top: 1px solid var(--line); padding: 56px 0 36px; background: var(--surface); }
.ftr-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; }
.ftr-mark { font-family: var(--serif); font-size: 26px; letter-spacing: -0.015em; color: var(--ink); }
.ftr-meta { margin-top: 36px; padding-top: 24px; border-top: 1px solid var(--line); }
.ftr-meta .label { letter-spacing: .12em; font-size: 11px; color: var(--faint); line-height: 1.6; }
.ftr-nav { display: flex; flex-wrap: wrap; gap: 0 22px; font-size: 14.5px; color: var(--muted); }
.ftr-nav a { position: relative; padding: 12px 0; transition: color .3s var(--ease-state); }
.ftr-nav a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 8px; height: 1px; background: var(--clay); transform: scaleX(0); transform-origin: 0 50%; transition: transform .5s var(--ease); }
.ftr-nav a:hover { color: var(--ink); }
.ftr-nav a:hover::after { transform: scaleX(1); }
</style>
