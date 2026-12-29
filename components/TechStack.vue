<template>
  <section id="stack" class="sec" aria-labelledby="stack-title">
    <div class="wrap">
      <header class="sec-head">
        <span class="rule reveal r-rule" aria-hidden="true"></span>
        <p class="label reveal r-fade">Toolbox</p>
        <div>
          <h2 id="stack-title" class="h2 reveal r-mask"><span>What I work with</span></h2>
          <p class="sec-lede reveal" style="--d:.12s">The technologies I reach for day to day, grouped by where they live in my work.</p>
        </div>
      </header>

      <table class="tbl">
        <caption class="sr-only">Technologies by area</caption>
        <thead class="sr-only">
          <tr><th scope="col">Area</th><th scope="col">Tools</th></tr>
        </thead>
        <tbody>
          <tr v-for="(g, i) in groups" :key="g.title" class="reveal" :style="`--d:${(i % 3) * 0.07}s`">
            <th scope="row">{{ g.title }}</th>
            <td>
              <ul class="chips">
                <li v-for="t in g.items" :key="t">{{ t }}</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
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
.tbl { width: 100%; border-collapse: collapse; }
.tbl tr { border-top: 1px solid var(--line); transition: background-color .4s var(--ease-state); }
.tbl tbody tr:last-child { border-bottom: 1px solid var(--line); }
.tbl tbody tr:hover { background: var(--surface); }
.tbl th, .tbl td { text-align: left; vertical-align: baseline; padding: 26px 0; }
.tbl th {
  width: 40%; padding-right: 32px;
  font-family: var(--serif); font-weight: 400; font-size: clamp(22px, 2.3vw, 30px); letter-spacing: -0.015em; line-height: 1.2; color: var(--ink);
  transition: transform .6s var(--ease), color .3s var(--ease-state);
}
.tbl tbody tr:hover th { transform: translateX(14px); color: var(--clay); }
.chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.chips li {
  padding: 6px 13px; border-radius: var(--radius); font-size: 14px; color: var(--ink-80);
  border: 1px solid var(--line-2); transition: border-color .3s var(--ease-state), color .3s var(--ease-state), transform .4s var(--ease);
}
.chips li:hover { border-color: var(--ink); color: var(--ink); transform: translateY(-2px); }
@media (max-width: 760px) {
  .tbl tr, .tbl th, .tbl td { display: block; width: 100%; }
  .tbl th { padding: 24px 0 12px; }
  .tbl td { padding: 0 0 26px; }
}
</style>
