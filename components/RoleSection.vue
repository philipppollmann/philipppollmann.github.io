<template>
  <section id="role" class="sec band-white" aria-labelledby="role-title">
    <div class="wrap">
      <header class="sec-head">
        <h2 id="role-title" class="h2 reveal r-mask"><span>What I’m responsible for</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">
          I’m the Product Owner of the Innovation Platform, the main application platform for real estate and
          procurement (GSUS) at Deutsche Telekom.
        </p>
      </header>

      <div class="ledger">
        <div v-for="(row, i) in rows" :key="row.k" class="row">
          <span class="row-rule reveal r-rule" :style="`--d:${i * 0.05}s`" aria-hidden="true"></span>
          <h3 class="row-k reveal" :style="`--d:${0.06 + i * 0.05}s`">{{ row.k }}</h3>
          <div class="row-v reveal" :style="`--d:${0.12 + i * 0.05}s`">
            <p>{{ row.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const rows = [
  { k: 'Strategy', text: 'I’m responsible for the strategic planning of the platform across GSUS: which problems we have as a department, which ones we share with other departments, and what we solve together.' },
  { k: 'Roadmap and architecture', text: 'I own both. I turn the requirements of GSUS and other departments into a roadmap, set the priorities and decide how the platform is built.' },
  { k: 'Enabling teams', text: 'I make sure teams can bring their own applications onto our official platform and run them there. About 30 projects have a home on it today.' },
  { k: 'Team', text: 'I lead 11 internal and external engineers as product and technical lead. That covers priorities, delivery, regular 1:1s and how the team is set up.' }
];
</script>

<style scoped>
.ledger { display: grid; }
.row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 32px 0 40px; }
.row-rule { position: absolute; top: 0; left: 0; right: 0; height: 1px; background: var(--line-2); }
@media (min-width: 900px) {
  .row { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 32px; padding: 40px 0 48px; }
  .row-k { grid-column: 1 / 5; }
  .row-v { grid-column: 5 / 12; }
}
.row-k { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.35; color: var(--ink); }
.row-v p { font-size: clamp(18px, 1.5vw, 21px); line-height: 1.55; color: var(--ink-2); max-width: 40rem; letter-spacing: -0.01em; }
</style>
