<template>
  <section id="stack" class="sec" aria-labelledby="stack-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade"><span class="n">03</span> Toolbox</p>
        <h2 id="stack-title" class="h2 reveal r-mask"><span>What I work with</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">The technologies I reach for day to day, grouped by where they live in my work.</p>
      </header>

      <ul class="bento">
        <li v-for="(g, i) in groups" :key="g.title" class="reveal" :class="`s${g.span}`" :style="`--d:${(i % 3) * 0.06}s`">
          <article class="card hov tool">
            <div class="tool-head">
              <span class="tool-n mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3 class="tool-title">{{ g.title }}</h3>
            </div>
            <ul class="chips">
              <li v-for="t in g.items" :key="t" class="chip">{{ t }}</li>
            </ul>

            <div v-if="g.fx === 'flow'" class="flow mono" aria-hidden="true">
              <span class="node">git push</span><span class="wire"><i></i></span><span class="node">ArgoCD</span><span class="wire"><i style="animation-delay:.9s"></i></span><span class="node">cluster</span>
              <span class="state"><b></b>Synced</span>
            </div>
            <svg v-if="g.fx === 'spark'" class="spark" viewBox="0 0 240 48" preserveAspectRatio="none" aria-hidden="true">
              <path class="spark-area" d="M0 38 L20 34 L40 36 L60 28 L80 30 L100 22 L120 26 L140 16 L160 20 L180 12 L200 18 L220 9 L240 12 L240 48 L0 48 Z"/>
              <path class="spark-line" pathLength="1" d="M0 38 L20 34 L40 36 L60 28 L80 30 L100 22 L120 26 L140 16 L160 20 L180 12 L200 18 L220 9 L240 12"/>
            </svg>

          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const groups = [
  { title: 'Kubernetes & Infrastructure', span: 6, fx: 'flow', items: ['Kubernetes', 'Terraform / OpenTofu', 'Helm', 'ArgoCD', 'Kyverno', 'Traefik'] },
  { title: 'AI & MLOps', span: 3, items: ['vLLM', 'MLflow', 'Open-source LLMs', 'Python'] },
  { title: 'Internal Developer Platform', span: 3, items: ['Spotify Backstage', 'GitLab', 'Keycloak', 'Keycloakify', 'Docusaurus'] },
  { title: 'Observability & FinOps', span: 4, fx: 'spark', items: ['Grafana', 'Prometheus', 'Loki', 'OpenSearch', 'OpenCost'] },
  { title: 'Languages', span: 4, items: ['TypeScript', 'Python', 'Kotlin', 'C#', 'Ruby'] },
  { title: 'Frontend', span: 4, items: ['Vue', 'Nuxt', 'Tailwind CSS'] }
];
</script>

<style scoped>
.bento { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 640px) and (max-width: 999px) { .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); } .s6 { grid-column: 1 / -1; } }
@media (min-width: 1000px) {
  .bento { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .s6 { grid-column: span 6; } .s4 { grid-column: span 4; } .s3 { grid-column: span 3; }
}
.tool { padding: 22px; display: flex; flex-direction: column; gap: 20px; min-height: 180px; }
.tool-head { display: grid; gap: 10px; }
.tool-n { font-size: 12px; color: var(--faint); }
.tool-title { font-size: 19px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2; color: var(--ink); }
.chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }

/* GitOps fragment: a commit travels to the cluster */
.flow, .spark { margin-top: auto; }
.flow { padding-top: 6px; display: flex; flex-wrap: wrap; align-items: center; gap: 0; font-size: 12px; color: var(--ink-2); }
.node { padding: 5px 9px; border: 1px solid var(--line-2); border-radius: 6px; background: var(--surface); white-space: nowrap; }
.wire { position: relative; flex: 1 1 24px; min-width: 24px; max-width: 72px; height: 1px; background: var(--line-2); overflow: visible; }
.wire i { position: absolute; top: -2px; left: 0; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); animation: travel 1.8s var(--ease-soft) infinite; }
@keyframes travel { 0% { left: 0; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: calc(100% - 5px); opacity: 0; } }
.state { margin-left: 14px; display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px; border-radius: 999px; background: #fff1e8; border: 1px solid #ffd2b8; color: #9a3412; font-size: 11px; }
.state b { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
@media (max-width: 420px) { .state { margin: 10px 0 0; } }

.spark { width: 100%; height: 48px; display: block; }
.spark-line { fill: none; stroke: var(--ink); stroke-width: 1.5; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.6s .3s var(--ease-soft); }
.spark-area { fill: rgba(255, 90, 10, .08); opacity: 0; transition: opacity .8s 1.2s var(--ease-state); }
.in .spark-line { stroke-dashoffset: 0; }
.in .spark-area { opacity: 1; }
</style>
