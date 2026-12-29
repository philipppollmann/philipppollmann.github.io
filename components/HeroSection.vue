<template>
  <section id="top" class="title-page" aria-labelledby="name">
    <div class="wrap tp-grid">
      <h1 id="name" class="tp-name">Philipp Pollmann</h1>
      <p class="tp-role">Product Owner &amp; Platform Engineer at Deutsche Telekom, Cologne</p>

      <p class="tp-lede">
        I build internal developer platforms and run open-source AI on Kubernetes,
        and I care as much about how things feel as how they work.
      </p>

      <dl class="tp-facts">
        <div v-for="f in facts" :key="f.k">
          <dt>{{ f.k }}</dt>
          <dd>{{ f.v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
const facts = [
  { k: 'Company', v: 'Deutsche Telekom AG · GSUS' },
  { k: 'Team', v: 'Leading 7 DevOps engineers, hands‑on' },
  { k: 'Focus', v: 'Platform engineering & AI/MLOps' },
  { k: 'Studying', v: 'M.Sc. AI & Business Analytics' },
  { k: 'Based in', v: 'Cologne, Germany' }
];
</script>
