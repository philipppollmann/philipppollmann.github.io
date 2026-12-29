<template>
  <section id="about" class="sec about" aria-labelledby="about-title">
    <div class="wrap">
      <p class="eyebrow reveal r-fade"><span class="n">01</span> About</p>
      <!-- Manifesto: words fill from pale to ink as you scroll -->
      <p ref="statementEl" class="statement" :aria-label="statement">
        <span v-for="(w, i) in words" :key="i" class="w" aria-hidden="true">{{ w }}</span>
      </p>
      <p class="statement-sub reveal">
        Product owner of the Innovation Platform at GSUS.
        <span class="muted">Leading seven DevOps engineers, and staying hands-on.</span>
      </p>

      <div class="ab-grid">
        <div class="ab-copy">
          <h2 id="about-title" class="h2 reveal r-mask"><span>A bit about me</span></h2>
          <p class="reveal" style="--d:.06s">
            I'm a platform engineer at Deutsche Telekom and product owner of the Innovation Platform,
            a cloud-agnostic platform engineering platform at GSUS. Day to day that means an internal
            developer platform on Kubernetes, from GitOps and policy automation to running open-source
            AI models in production.
          </p>
          <p class="reveal" style="--d:.12s">
            On the side I'm finishing a master's in AI &amp; Business Analytics. Outside of work you'll
            usually find me running, on my road bike, or dialing in an espresso at home.
          </p>
        </div>

        <div class="ab-facts reveal" style="--d:.08s">
          <div class="card facts">
            <div class="facts-bar mono"><span>philipp.yaml</span><span class="facts-tag">profile</span></div>
            <dl>
              <div v-for="f in facts" :key="f.k" class="fact">
                <dt class="mono">{{ f.k }}</dt>
                <dd>{{ f.v }}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="ab-s1 reveal" style="--d:.1s">
          <div class="card hov stat stat--dark">
            <span class="stat-n">7</span>
            <span class="stat-l">DevOps engineers, led hands-on</span>
          </div>
        </div>
        <div class="ab-s2 reveal" style="--d:.16s">
          <div class="card hov stat">
            <span class="stat-n">M.Sc.</span>
            <span class="stat-l">AI &amp; Business Analytics, FOM Cologne</span>
            <span class="study">
              <span class="study-track"><span class="study-fill" :style="`--pct:${pct === null ? 0 : pct / 100}`"></span></span>
              <span class="study-meta mono">Sep 2025 → Feb 2028<template v-if="pct !== null"> · {{ pct }}%</template></span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const statement = 'My work lives where engineering meets people: making complex systems simple, reliable and pleasant to use. Clean architecture, thoughtful automation, and the quiet satisfaction of something that just works.';
const words = statement.split(' ');
const facts = [
  { k: 'role', v: 'Product Owner & Platform Engineer' },
  { k: 'company', v: 'Deutsche Telekom AG · GSUS' },
  { k: 'team', v: 'Leading 7 DevOps Engineers (hands-on)' },
  { k: 'focus', v: 'Platform Engineering & AI/MLOps' },
  { k: 'studying', v: 'M.Sc. AI & Business Analytics' },
  { k: 'based_in', v: 'Cologne, Germany' }
];

const pct = ref(null);
const statementEl = ref(null);
let raf = 0;
let spans = [];

function paint() {
  raf = 0;
  const el = statementEl.value;
  if (!el) return;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const start = vh * 0.85;
  const end = vh * 0.45;
  const p = Math.min(1, Math.max(0, (start - r.top) / ((start - end) + r.height)));
  const n = spans.length;
  const edge = 4;
  const head = p * (n + edge);
  spans.forEach((s, i) => {
    const v = Math.min(1, Math.max(0, (head - i) / edge));
    s.style.opacity = (0.16 + 0.84 * v).toFixed(3);
    s.style.transform = `translate3d(0, ${((1 - v) * 0.12).toFixed(3)}em, 0)`;
  });
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

onMounted(() => {
  const a = new Date(2025, 8, 1).getTime(), b = new Date(2028, 1, 28).getTime();
  pct.value = Math.round(Math.min(1, Math.max(0, (Date.now() - a) / (b - a))) * 100);
  spans = [...statementEl.value.querySelectorAll('.w')];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  cancelAnimationFrame(raf);
});
</script>

<style scoped>
.statement {
  margin-top: 28px; max-width: 23em;
  font-weight: 500; font-size: clamp(1.8rem, 3.9vw, 3.35rem); line-height: 1.12; letter-spacing: -0.038em; color: var(--ink);
}
.w { display: inline-block; margin-right: .24em; transition: opacity .25s linear, transform .5s var(--ease); }
.statement-sub { margin-top: clamp(28px, 4vw, 44px); font-size: clamp(16.5px, 1.4vw, 19px); line-height: 1.5; color: var(--ink); max-width: 40rem; }

.ab-grid { margin-top: clamp(72px, 9vw, 128px); display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 640px) and (max-width: 999px) {
  .ab-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-copy, .ab-facts { grid-column: 1 / -1; }
}
@media (min-width: 1000px) {
  .ab-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .ab-copy { grid-column: 1 / 8; grid-row: 1; padding-right: 48px; }
  .ab-facts { grid-column: 8 / 13; grid-row: 1 / 3; }
  .ab-s1 { grid-column: 1 / 4; grid-row: 2; }
  .ab-s2 { grid-column: 4 / 8; grid-row: 2; }
}
.ab-copy { padding-bottom: 24px; }
.ab-copy p { margin-top: 20px; max-width: 34rem; color: var(--muted); font-size: 16.5px; line-height: 1.65; }
.ab-copy p:first-of-type { margin-top: 28px; }

.facts-bar { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; border-bottom: 1px solid var(--line); background: var(--surface-2); font-size: 12px; color: var(--muted); }
.facts-tag { padding: 2px 7px; border: 1px solid var(--line-2); border-radius: 4px; font-size: 11px; color: var(--faint); background: var(--surface); }
.facts dl { margin: 0; padding: 6px 0; }
.fact { display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 16px; align-items: baseline; padding: 15px 20px; border-top: 1px solid var(--line); transition: background-color .2s var(--ease-state); }
.fact:first-child { border-top: 0; }
.fact:hover { background: var(--surface-2); }
.fact dt { font-size: 12px; color: var(--faint); }
.fact dt::after { content: ":"; }
.fact dd { margin: 0; font-size: 15.5px; font-weight: 500; color: var(--ink); letter-spacing: -0.01em; transition: transform .3s var(--ease); }
.fact:hover dd { transform: translateX(3px); }

.stat { min-height: 210px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
.stat-n { font-weight: 600; font-size: clamp(56px, 5.8vw, 84px); line-height: .9; letter-spacing: -0.06em; }
.stat-l { font-size: 14px; line-height: 1.45; max-width: 22ch; color: var(--muted); }
.stat--dark { background: var(--ink); border-color: var(--ink); color: #fff; }
.stat--dark .stat-l { color: #a8a8b0; }
.study { display: grid; gap: 8px; margin-top: auto; }
.study-track { position: relative; height: 4px; border-radius: 4px; background: var(--surface-2); border: 1px solid var(--line); overflow: hidden; }
.study-fill { position: absolute; inset: 0; background: var(--accent); transform-origin: 0 50%; transform: scaleX(0); transition: transform 1.4s .3s var(--ease); }
.in .study-fill, :global(html:not(.js)) .study-fill { transform: scaleX(var(--pct)); }
.study-meta { font-size: 11.5px; color: var(--faint); }
</style>
