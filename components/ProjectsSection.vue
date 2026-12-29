<template>
  <section id="open-source" class="sec" aria-labelledby="projects-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade">Open source</p>
        <h2 id="projects-title" class="h2 reveal r-mask"><span>Tools I share</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">Small, focused tools from problems I meet in platform work, published so others can use them too.</p>
      </header>

      <div class="os">
        <a href="https://github.com/philipppollmann/tfdiff" target="_blank" rel="noopener noreferrer" class="os-card os-main lift reveal">
          <span class="os-meta">Go · CLI · Terraform &amp; OpenTofu</span>
          <span class="os-name">tfdiff</span>
          <span class="os-desc">
            Compares Terraform or OpenTofu dev and prod directories and shows the differences in a terminal table:
            prod-only, dev-only and changed resources. Built for local parity checks, pull-request reviews and CI jobs
            that need a clear answer to one question: what is different between dev and prod?
          </span>
          <span class="os-link">View on GitHub
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </span>
          <span class="sr-only">(opens in a new tab)</span>
        </a>

        <div class="os-card os-side reveal" style="--d:.08s">
          <span class="os-meta">TypeScript · Backstage</span>
          <span class="os-name os-name--sm">Backstage plugin for Azure resources</span>
          <span class="os-desc">A plugin for the Backstage developer portal that brings Azure resources into the Backstage catalog.</span>
        </div>
      </div>

      <p class="os-more reveal">
        More on <a class="tlink" href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
        and <a class="tlink" href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer">Codeberg<span class="sr-only"> (opens in a new tab)</span></a>.
      </p>
    </div>
  </section>
</template>

<style scoped>
.os { display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .os { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 32px; } .os-main { grid-column: 1 / 8; } .os-side { grid-column: 8 / 13; } }
.os-card {
  display: flex; flex-direction: column; padding: clamp(24px, 3vw, 40px); min-height: 300px;
  background: var(--surface); border: 1px solid var(--line); border-radius: 14px;
}
.os-meta { font-size: 14px; color: var(--faint); }
.os-name { margin-top: 14px; font-size: clamp(34px, 3.6vw, 48px); font-weight: 600; letter-spacing: -0.04em; line-height: 1.05; color: var(--ink); }
.os-name--sm { font-size: clamp(24px, 2.2vw, 30px); letter-spacing: -0.03em; line-height: 1.15; }
.os-desc { margin-top: 16px; font-size: 17px; line-height: 1.65; color: var(--muted); max-width: 38rem; }
.os-link { margin-top: auto; padding-top: 28px; display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 15.5px; color: var(--accent); }
.os-link svg { transition: transform .35s var(--ease); }
.os-main:hover .os-link svg, .os-main:focus-visible .os-link svg { transform: translate(2px, -2px); }
.os-main:focus-visible { outline-offset: 4px; border-radius: 14px; }
.os-more { margin-top: 32px; font-size: 17px; color: var(--muted); }
</style>
