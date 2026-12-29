<template>
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr-row">
        <a href="#home" class="ftr-mark"><span class="mark-box" aria-hidden="true">P</span>Philipp Pollmann</a>
        <nav aria-label="Footer" class="ftr-nav">
          <a href="#about">About</a><a href="#cv">CV</a><a href="#stack">Stack</a><a href="#projects">Open Source</a><a href="#life">Life</a><a href="#contact">Contact</a>
        </nav>
      </div>
      <div class="ftr-row ftr-meta mono">
        <p>Product Owner &amp; Platform Engineer · Deutsche Telekom AG · Cologne</p>
        <p>© {{ year }} Philipp Pollmann, made with care in Cologne</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.ftr { position: relative; z-index: 1; border-top: 1px solid var(--line); padding: 40px 0 32px; background: var(--bg); }
.ftr-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 24px; }
.ftr-mark { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-size: 16px; font-weight: 600; letter-spacing: -0.02em; color: var(--ink); }
.ftr-meta { margin-top: 28px; padding-top: 20px; border-top: 1px solid var(--line); font-size: 12px; color: var(--faint); line-height: 1.6; }
.ftr-nav { display: flex; flex-wrap: wrap; gap: 0 22px; font-size: 14.5px; color: var(--muted); }
.ftr-nav a { position: relative; padding: 12px 0; transition: color .2s var(--ease-state); }
.ftr-nav a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 8px; height: 1.5px; background: var(--accent); transform: scaleX(0); transform-origin: 0 50%; transition: transform .35s var(--ease); }
.ftr-nav a:hover { color: var(--ink); }
.ftr-nav a:hover::after { transform: scaleX(1); }
</style>
