<template>
  <section id="open-source" class="sec" aria-labelledby="projects-title">
    <div class="wrap">
      <header class="sec-head">
        <h2 id="projects-title" class="h2 reveal r-mask"><span>Open source</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">I publish what I learn from platform work, so others can use it too.</p>
      </header>

      <a href="https://github.com/philipppollmann/tfdiff" target="_blank" rel="noopener noreferrer" class="os-card lift reveal">
        <span class="os-l">
          <span class="os-name" translate="no">tfdiff</span>
          <span class="os-desc">
            Compares Terraform or OpenTofu dev and prod directories and shows the differences in a terminal table.
            Built for local parity checks, pull-request reviews and CI jobs.
          </span>
          <span class="os-link">View on GitHub
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </span>
          <span class="sr-only">(opens in a new tab)</span>
        </span>
        <span class="os-r">
          <span class="os-q">What is different between dev and prod?</span>
          <span v-for="k in kinds" :key="k" class="os-kind">{{ k }}</span>
        </span>
      </a>

      <p class="os-more reveal">
        I have also written a Backstage plugin that brings Azure resources into the developer portal’s catalog.
        More on <a class="tlink" href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
        and <a class="tlink" href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer">Codeberg<span class="sr-only"> (opens in a new tab)</span></a>.
      </p>
    </div>
  </section>
</template>

<script setup>
const kinds = ['Resources only in prod', 'Resources only in dev', 'Resources that changed'];
</script>

<style scoped>
.os-card { display: grid; grid-template-columns: minmax(0, 1fr); background: var(--surface); border: 1px solid var(--line-2); border-radius: 20px; overflow: hidden; }
.os-l { display: flex; flex-direction: column; align-items: flex-start; padding: clamp(24px, 3.4vw, 48px); }
.os-r { display: flex; flex-direction: column; justify-content: center; padding: clamp(24px, 3.4vw, 48px); background: var(--accent-soft); }
@media (min-width: 900px) { .os-card { grid-template-columns: 7fr 5fr; } }
.os-name { font-size: clamp(34px, 3.6vw, 48px); font-weight: 600; letter-spacing: -0.04em; line-height: 1.05; color: var(--ink); }
.os-desc { margin-top: 16px; font-size: 18px; line-height: 1.6; color: var(--muted); max-width: 34rem; }
.os-link { margin-top: 28px; display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 16px; color: var(--accent); }
.os-link svg { transition: transform .35s var(--ease); }
.os-card:hover .os-link svg { transform: translate(2px, -2px); }
.os-card:focus-visible { outline-offset: 4px; border-radius: 20px; }
.os-q { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--ink); padding-bottom: 14px; }
.os-kind { padding: 12px 0; border-top: 1px solid #cbd6ee; font-size: 17px; color: var(--ink-2); }
.os-more { margin-top: 28px; font-size: 17px; color: var(--muted); max-width: 44rem; }
</style>
