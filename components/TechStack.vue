<template>
  <section id="stack" class="sec">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="label"><span class="sec-index"><b>03</b></span>&nbsp;/&nbsp;Toolbox</p>
        <div>
          <h2 class="h2">What I <span class="serif">work with</span></h2>
          <p class="sec-lede">The technologies I reach for day to day, grouped by where they live in my work.</p>
        </div>
      </header>

      <div class="stack-grid">
        <article v-for="(g, i) in groups" :key="g.title" class="stack-row reveal" :style="`--d:${(i % 2) * 0.08}s`">
          <h3 class="stack-title"><span class="stack-no">{{ String(i + 1).padStart(2, '0') }}</span>{{ g.title }}</h3>
          <ul class="stack-items">
            <li v-for="t in g.items" :key="t">{{ t }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const groups = [
  { title: 'Kubernetes & Infrastructure', items: ['Kubernetes', 'Terraform / OpenTofu', 'Helm', 'ArgoCD', 'Kyverno', 'Traefik'] },
  { title: 'AI & MLOps', items: ['vLLM', 'MLflow', 'Open-source LLMs', 'Python'] },
  { title: 'Internal Developer Platform', items: ['Spotify Backstage', 'GitLab', 'Keycloak', 'Keycloakify', 'Docusaurus'] },
  { title: 'Observability & FinOps', items: ['Grafana', 'Prometheus', 'Loki', 'OpenSearch', 'OpenCost'] },
  { title: 'Languages', items: ['TypeScript', 'Python', 'Kotlin', 'C#', 'Ruby'] },
  { title: 'Frontend', items: ['Vue', 'Nuxt', 'Tailwind CSS'] }
];
</script>

<style scoped>
.stack-grid { display: grid; grid-template-columns: 1fr; column-gap: clamp(32px, 5vw, 80px); }
@media (min-width: 900px) { .stack-grid { grid-template-columns: 1fr 1fr; } }
.stack-row { padding: 28px 0 30px; border-top: 1px solid var(--line-2); }
.stack-title { display: flex; align-items: baseline; gap: 16px; font-size: 19px; font-weight: 500; letter-spacing: -0.02em; color: var(--ink); }
.stack-no { font-size: 11.5px; letter-spacing: .16em; color: var(--accent); font-variant-numeric: tabular-nums; }
.stack-items { list-style: none; margin: 16px 0 0; padding: 0 0 0 34px; display: flex; flex-wrap: wrap; gap: 8px; }
.stack-items li {
  padding: 6px 14px; border-radius: 999px; font-size: 13.5px; color: var(--ink-80);
  border: 1px solid var(--line); transition: border-color .25s var(--ease-state), color .25s var(--ease-state);
}
.stack-items li:hover { border-color: var(--line-2); color: var(--ink); }
</style>
