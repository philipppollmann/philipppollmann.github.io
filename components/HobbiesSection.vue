<template>
  <section id="beyond" class="sec beyond" aria-labelledby="beyond-title">
    <div class="wrap">
      <div class="b-grid">
        <h2 id="beyond-title" class="eyebrow reveal r-fade">Beyond work</h2>
        <p class="b-text reveal" style="--d:.06s">
          I travel whenever I can, run, ride a road bike and play padel and football. I follow Formula 1 closely,
          support Fortuna Düsseldorf, and I'm a dedicated home barista.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.beyond { padding: clamp(72px, 8vw, 112px) 0; }
.b-grid { display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .b-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 32px; align-items: baseline; } .b-grid .eyebrow { grid-column: 1 / 4; } .b-text { grid-column: 4 / 12; } }
.b-text { font-size: clamp(20px, 2vw, 26px); line-height: 1.5; letter-spacing: -0.02em; color: var(--ink-2); max-width: 46rem; }
</style>
