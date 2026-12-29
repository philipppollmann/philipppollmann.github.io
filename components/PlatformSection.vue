<template>
  <section id="platform" class="sec" aria-labelledby="platform-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade">The platform</p>
        <h2 id="platform-title" class="h2 reveal r-mask"><span>Innovation Platform</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">
          A cloud-agnostic internal developer platform on Kubernetes for Deutsche Telekom Global Business Services,
          Real Estate &amp; Procurement. Product owner and platform engineer since January 2025.
        </p>
      </header>

      <div class="ledger">
        <div v-for="(row, i) in rows" :key="row.k" class="row">
          <span class="row-rule reveal r-rule" :style="`--d:${i * 0.05}s`" aria-hidden="true"></span>
          <h3 class="row-k reveal" :style="`--d:${0.06 + i * 0.05}s`">{{ row.k }}</h3>
          <div class="row-v reveal" :style="`--d:${0.12 + i * 0.05}s`">
            <p v-if="row.text">{{ row.text }}</p>
            <ul v-if="row.list" class="own">
              <li v-for="li in row.list" :key="li">{{ li }}</li>
            </ul>
            <dl v-if="row.stack" class="stack">
              <div v-for="s in row.stack" :key="s.k" class="stack-row">
                <dt>{{ s.k }}</dt>
                <dd>{{ s.v }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const rows = [
  { k: 'The job', text: 'Give product teams one dependable, self-service path to production, so they don\'t each rebuild infrastructure, identity and delivery on their own. Today about 30 projects and 600 users rely on the platform.' },
  { k: 'What I own', list: [
    'Platform architecture, kept cloud-agnostic on Kubernetes (AKS/Azure)',
    'Product roadmap and feature planning as Product Owner',
    'Hands-on engineering on the platform itself'
  ] },
  { k: 'The team', text: '11 internal and external engineers. I set the team up and lead it on product and technical direction, with regular 1:1s, while working alongside it day to day.' },
  { k: 'The stack', stack: [
    { k: 'Runtime', v: 'Kubernetes on Azure (AKS)' },
    { k: 'Delivery', v: 'GitOps with ArgoCD, Terraform / OpenTofu' },
    { k: 'Policy & identity', v: 'Kyverno, Keycloak' },
    { k: 'Developer experience', v: 'Backstage developer portal, self-service tooling' },
    { k: 'AI in production', v: 'Open-source LLMs with vLLM and MLflow' }
  ] }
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
.own { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.own li { position: relative; padding-left: 26px; font-size: clamp(18px, 1.5vw, 21px); line-height: 1.5; color: var(--ink-2); letter-spacing: -0.01em; }
.own li::before { content: ""; position: absolute; left: 0; top: .72em; width: 12px; height: 1.5px; background: var(--accent); }
.stack { margin: 0; display: grid; }
.stack-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; padding: 14px 0; border-top: 1px solid var(--line); }
.stack-row:first-child { border-top: 0; padding-top: 2px; }
@media (min-width: 640px) { .stack-row { grid-template-columns: 13rem minmax(0, 1fr); gap: 24px; align-items: baseline; } }
.stack-row dt { font-size: 15px; color: var(--faint); }
.stack-row dd { margin: 0; font-size: 18px; color: var(--ink); font-weight: 500; letter-spacing: -0.01em; }
</style>
