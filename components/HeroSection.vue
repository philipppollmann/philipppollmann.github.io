<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <p class="hero-kicker">Platform engineering &amp; leadership · Cologne</p>

      <h1 id="hero-title" class="hero-title">
        <span class="line"><span style="--d:.15s">Philipp</span></span>
        <span class="line"><span style="--d:.26s">Pollmann</span></span>
      </h1>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-role">Product Owner &amp; Platform Engineer at Deutsche&nbsp;Telekom</p>
          <p class="hero-value">
            I build the internal developer platform that product teams ship on, and lead the team of
            engineers behind it: architecture, roadmap and people, with my hands still in the code.
          </p>
          <div class="hero-cta">
            <a href="mailto:contact@philipppollmann.de" class="btn btn-primary">
              Get in touch
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <a href="https://de.linkedin.com/in/philipp-pollmann-5a3754206" target="_blank" rel="noopener noreferrer" class="btn btn-line">
              LinkedIn<span class="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <dl class="hero-now">
          <div><dt>Currently</dt><dd>Innovation Platform, Deutsche Telekom GSUS</dd></div>
          <div><dt>Studying</dt><dd>M.Sc. AI &amp; Business Analytics, FOM Cologne</dd></div>
          <div><dt>Based in</dt><dd>Cologne · open to remote</dd></div>
        </dl>
      </div>

      <dl class="facts">
        <div v-for="(f, i) in facts" :key="f.l" class="fact" :style="`--d:${0.9 + i * 0.09}s`">
          <dt class="fact-l">{{ f.l }}</dt>
          <dd class="fact-v tnum">
            <span v-if="f.pre" class="fact-pre">{{ f.pre }}</span><span v-if="f.n" :data-to="f.n" :data-delay="900 + i * 90">{{ f.n }}</span><span v-else>{{ f.v }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
const facts = [
  { n: 11, l: 'Engineers in my team, internal and external' },
  { pre: '~', n: 30, l: 'Projects running on the platform' },
  { pre: '~', n: 600, l: 'Platform users' },
  { v: 'AKS', l: 'Kubernetes on Azure, cloud-agnostic by design' }
];
</script>

<style scoped>
.hero { padding: clamp(128px, 16vh, 176px) 0 clamp(64px, 8vw, 104px); }
.hero-kicker {
  font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--accent);
  animation: fadeUp .9s .05s var(--ease) both;
}
.hero-title {
  margin-top: 22px; font-weight: 600; font-size: clamp(3.6rem, 10.4vw, 9.6rem); line-height: .94; letter-spacing: -0.05em; color: var(--ink);
}
.hero-title .line { display: inline-block; overflow: hidden; padding: 0 .06em .1em 0; margin-bottom: -.1em; vertical-align: top; }
.hero-title .line + .line { margin-left: .22em; }
.hero-title .line > span { display: inline-block; animation: lineUp 1.15s var(--ease) both; animation-delay: var(--d); }
@media (max-width: 720px) { .hero-title .line { display: block; } .hero-title .line + .line { margin-left: 0; } }

.hero-grid { margin-top: clamp(36px, 4.5vw, 56px); display: grid; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 1000px) { .hero-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 32px; } .hero-copy { grid-column: 1 / 8; } .hero-now { grid-column: 9 / 13; align-self: end; } }
.hero-now { margin: 40px 0 0; display: grid; gap: 0; animation: fadeUp .9s .82s var(--ease) both; }
.hero-now > div { display: grid; gap: 2px; padding: 14px 0; border-top: 1px solid var(--line); }
.hero-now > div:first-child { border-top: 0; padding-top: 0; }
.hero-now dt { font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }
.hero-now dd { margin: 0; font-size: 16px; font-weight: 500; color: var(--ink); line-height: 1.45; }
@media (max-width: 999px) { .hero-now { display: none; } }
.hero-role {
  font-size: clamp(20px, 1.9vw, 26px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--ink);
  animation: fadeUp .9s .5s var(--ease) both;
}
.hero-value {
  margin-top: 14px; max-width: 40rem; font-size: clamp(17px, 1.45vw, 20px); line-height: 1.55; color: var(--muted);
  animation: fadeUp .9s .6s var(--ease) both;
}
.hero-cta { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 12px; animation: fadeUp .9s .72s var(--ease) both; }

.facts {
  margin: clamp(56px, 7vw, 96px) 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--line-2);
}
@media (min-width: 900px) { .facts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.fact { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 10px; padding: 26px 24px 4px 0; animation: fadeUp 1s var(--ease) both; animation-delay: var(--d); }
@media (min-width: 900px) { .fact + .fact { padding-left: 28px; border-left: 1px solid var(--line); } }
@media (max-width: 899px) { .fact:nth-child(even) { padding-left: 20px; border-left: 1px solid var(--line); } .fact:nth-child(n+3) { border-top: 1px solid var(--line); margin-top: 22px; } }
.fact-v { margin: 0; font-weight: 600; font-size: clamp(40px, 4.4vw, 60px); line-height: 1; letter-spacing: -0.045em; color: var(--ink); }
.fact-pre { color: var(--faint); font-weight: 500; margin-right: .04em; }
.fact-l { font-size: 15px; line-height: 1.45; color: var(--muted); max-width: 17rem; }

@keyframes lineUp { from { transform: translate3d(0, 105%, 0); } }
@keyframes fadeUp { from { opacity: 0; transform: translate3d(0, 12px, 0); } }
</style>
