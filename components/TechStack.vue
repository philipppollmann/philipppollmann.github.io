<template>
  <section id="stack" class="sec" aria-labelledby="stack-title">
    <div class="wrap sec-grid">
      <header class="sec-head"><div class="sec-head-in">
        <h2 id="stack-title" class="sec-title">Toolbox</h2>
        <p class="sec-note">What I reach for day to day.</p>
      </div></header>
      <div class="sec-body">
        <table class="tbl">
          <caption class="sr-only">Technologies by area</caption>
          <thead>
            <tr><th scope="col">Area</th><th scope="col">Tools</th></tr>
          </thead>
          <tbody>
            <tr v-for="g in groups" :key="g.title">
              <th scope="row">{{ g.title }}</th>
              <td>{{ g.items.join(', ') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
const groups = [
  { title: 'Kubernetes & infrastructure', items: ['Kubernetes', 'Terraform / OpenTofu', 'Helm', 'ArgoCD', 'Kyverno', 'Traefik'] },
  { title: 'AI & MLOps', items: ['vLLM', 'MLflow', 'Open-source LLMs', 'Python'] },
  { title: 'Internal developer platform', items: ['Spotify Backstage', 'GitLab', 'Keycloak', 'Keycloakify', 'Docusaurus'] },
  { title: 'Observability & FinOps', items: ['Grafana', 'Prometheus', 'Loki', 'OpenSearch', 'OpenCost'] },
  { title: 'Languages', items: ['TypeScript', 'Python', 'Kotlin', 'C#', 'Ruby'] },
  { title: 'Frontend', items: ['Vue', 'Nuxt', 'Tailwind CSS'] }
];
</script>
