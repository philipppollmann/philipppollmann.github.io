<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title">
            <span class="line"><span style="--d:.1s">Philipp</span></span>
            <span class="line"><span style="--d:.2s">Pollmann</span></span>
          </h1>
          <p class="hero-role">Product Owner &amp; Platform Engineer at Deutsche&nbsp;Telekom</p>
          <p class="hero-value">
            I work out what our department needs, plan the roadmap and lead the team that helps others bring their own apps onto our platform.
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

        <div class="hero-side">
          <div class="portrait">
            <img src="/philipp-pollmann.webp" width="460" height="460" alt="Portrait of Philipp Pollmann" fetchpriority="high" decoding="async">
          </div>
          <dl class="hero-now">
            <div><dt>Studying</dt><dd>M.Sc. AI &amp; Business Analytics</dd></div>
            <div><dt>Based in</dt><dd>Cologne, open to remote</dd></div>
          </dl>
        </div>
      </div>

      <dl class="facts">
        <div v-for="(f, i) in facts" :key="f.l" class="fact" :style="`--d:${0.6 + i * 0.07}s`">
          <dt class="fact-l">{{ f.l }}</dt>
          <dd class="fact-v tnum">
            <span v-if="f.pre" class="fact-pre">{{ f.pre }}</span><span v-if="f.n" :data-to="f.n" :data-delay="600 + i * 70">{{ f.n }}</span><span v-else>{{ f.v }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
const facts = [
  { n: 11, l: 'People in the team I lead, internal and external' },
  { pre: '~', n: 30, l: 'Projects running on our platform' },
  { pre: '~', n: 600, l: 'People using it' },
  { v: '2021', l: 'Joined Deutsche Telekom' }
];
</script>

<style scoped>
.hero { padding: clamp(104px, 14vh, 144px) 0 clamp(56px, 6vw, 80px); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
.hero-side { order: -1; }
.hero-title { font-weight: 600; font-size: clamp(3.6rem, 9.4vw, 8.5rem); line-height: .94; letter-spacing: -0.05em; color: var(--ink); margin-left: -.05em; }
.hero-title .line { display: block; overflow: hidden; padding: 0 .06em .14em .01em; margin-bottom: -.14em; }
.hero-title .line > span { display: inline-block; animation: lineUp 1.05s var(--ease) both; animation-delay: var(--d); }

.portrait { width: 112px; aspect-ratio: 1; overflow: hidden; border-radius: 16px; background: #a79a88; animation: portraitIn 1.1s .15s var(--ease) both; }
.portrait img { display: block; width: 100%; height: 100%; object-fit: cover; animation: portraitZoom 1.6s .15s var(--ease) both; }
.hero-now { display: none; }
@media (min-width: 900px) {
  .hero-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 32px; align-items: end; }
  .hero-copy { grid-column: 1 / 9; }
  .hero-side { order: 0; grid-column: 9 / 13; }
  .portrait { width: 100%; max-width: 360px; margin-left: auto; border-radius: 20px; }
  .hero-now { display: grid; max-width: 360px; margin: 20px 0 0 auto; animation: fadeUp .9s .55s var(--ease) both; }
}
.hero-now > div { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; }
.hero-now > div + div { border-top: 1px solid var(--line); }
.hero-now dt { font-size: 15px; color: var(--faint); }
.hero-now dd { margin: 0; font-size: 15px; font-weight: 500; color: var(--ink); text-align: right; }
.hero-role {
  margin-top: clamp(24px, 3vw, 40px);
  font-size: clamp(20px, 1.9vw, 26px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--ink);
  animation: fadeUp .9s .35s var(--ease) both;
}
.hero-value {
  margin-top: 12px; max-width: 34rem; font-size: clamp(17px, 1.45vw, 20px); line-height: 1.55; color: var(--muted);
  animation: fadeUp .9s .43s var(--ease) both;
}
.hero-cta { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 12px; animation: fadeUp .9s .5s var(--ease) both; }

.facts {
  margin: clamp(48px, 5vw, 72px) 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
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
@keyframes portraitIn { from { opacity: 0; clip-path: inset(100% 0 0 0 round 20px); } to { opacity: 1; clip-path: inset(0 0 0 0 round 20px); } }
@keyframes portraitZoom { from { transform: scale(1.12); } }
@keyframes fadeUp { from { opacity: 0; transform: translate3d(0, 12px, 0); } }
</style>
