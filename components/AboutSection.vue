<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <!-- Manifesto: words fill from dim to parchment as you scroll -->
    <div class="wrap statement-wrap">
      <p class="label reveal r-fade">About</p>
      <p ref="statementEl" class="statement" :aria-label="statement">
        <span v-for="(w, i) in words" :key="i" class="w" aria-hidden="true">{{ w }}</span>
      </p>
      <p class="statement-sub reveal">
        Product owner of the Innovation Platform at GSUS.<br>
        <span class="muted">Leading seven DevOps engineers, and staying hands-on.</span>
      </p>
    </div>

    <div class="wrap">
      <div class="panel">
        <span class="panel-rule reveal r-rule" aria-hidden="true"></span>
        <div class="panel-copy">
          <h2 id="about-title" class="h2 reveal r-mask"><span>A bit about me</span></h2>
          <p class="reveal" style="--d:.1s">
            I'm a platform engineer at Deutsche Telekom and product owner of the Innovation Platform,
            a cloud-agnostic platform engineering platform at GSUS. Day to day that means an internal
            developer platform on Kubernetes, from GitOps and policy automation to running open-source
            AI models in production.
          </p>
          <p class="reveal" style="--d:.18s">
            On the side I'm finishing a master's in AI &amp; Business Analytics. Outside of work you'll
            usually find me running, on my road bike, or dialing in an espresso at home.
          </p>
        </div>

        <dl class="facts reveal">
          <div v-for="f in facts" :key="f.k" class="fact">
            <dt class="label">{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>

        <div class="stats">
          <div class="stat stat--light reveal" style="--d:.05s">
            <span class="stat-n">7</span>
            <span class="stat-l">DevOps engineers, led hands-on</span>
          </div>
          <div class="stat reveal" style="--d:.15s">
            <span class="stat-n">M.Sc.</span>
            <span class="stat-l">AI &amp; Business Analytics, FOM Cologne</span>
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
  { k: 'Role', v: 'Product Owner & Platform Engineer' },
  { k: 'Company', v: 'Deutsche Telekom AG · GSUS' },
  { k: 'Team', v: 'Leading 7 DevOps Engineers (hands-on)' },
  { k: 'Focus', v: 'Platform Engineering & AI/MLOps' },
  { k: 'Studying', v: 'M.Sc. AI & Business Analytics' },
  { k: 'Based in', v: 'Cologne, Germany' }
];

const statementEl = ref(null);
let raf = 0;
let spans = [];

function paint() {
  raf = 0;
  const el = statementEl.value;
  if (!el) return;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%
  const start = vh * 0.85;
  const end = vh * 0.45;
  const p = Math.min(1, Math.max(0, (start - r.top) / ((start - end) + r.height)));
  const n = spans.length;
  const edge = 4;
  const head = p * (n + edge);
  spans.forEach((s, i) => {
    const v = Math.min(1, Math.max(0, (head - i) / edge));
    s.style.opacity = (0.2 + 0.8 * v).toFixed(3);
    s.style.transform = `translate3d(0, ${((1 - v) * 0.14).toFixed(3)}em, 0)`;
  });
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

onMounted(() => {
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
.about { padding: clamp(112px, 13vw, 184px) 0 clamp(96px, 11vw, 150px); }
.statement-wrap { position: relative; display: flex; flex-direction: column; align-items: flex-start; }
.statement {
  width: 100%; margin-top: 32px; max-width: 21em;
  font-family: var(--serif); font-weight: 400;
  font-size: clamp(2rem, 4.4vw, 4.1rem); line-height: 1.14; letter-spacing: -0.022em; color: var(--ink);
}
.w { display: inline-block; margin-right: .24em; transition: opacity .3s linear, transform .6s var(--ease); }
.statement-sub { margin-top: clamp(48px, 7vw, 104px); font-size: clamp(17px, 1.6vw, 22px); line-height: 1.5; color: var(--ink-80); }
@media (min-width: 1000px) {
  .statement-wrap > .label { position: absolute; top: 1.6em; }
  .statement { margin-top: 0; margin-left: 260px; width: calc(100% - 260px); max-width: 17.5em; }
  .statement-sub { margin-left: 260px; }
}

.panel {
  position: relative; margin-top: clamp(96px, 11vw, 160px); padding-top: clamp(40px, 4vw, 56px);
  display: grid; gap: clamp(36px, 4vw, 64px); grid-template-columns: 1fr;
}
.panel-rule { position: absolute; top: 0; left: 0; right: 0; height: 1px; background: var(--line-2); }
@media (min-width: 1000px) {
  .panel { grid-template-columns: 1.15fr 1fr; grid-template-areas: "copy facts" "stats facts"; }
  .panel-copy { grid-area: copy; } .facts { grid-area: facts; } .stats { grid-area: stats; }
}
.panel-copy p { margin-top: 22px; max-width: 34rem; color: var(--muted); font-size: 16.5px; line-height: 1.7; }
.panel-copy p:first-of-type { margin-top: 32px; }

.facts { background: var(--surface); border-radius: var(--radius); padding: 8px 28px; }
.fact { padding: 18px 0; border-bottom: 1px solid var(--line); }
.fact:last-child { border-bottom: 0; }
.fact dt { font-size: 11px; color: var(--faint); }
.fact dd { margin-top: 8px; font-size: 16.5px; color: var(--ink); font-weight: 500; transition: color .3s var(--ease-state), transform .5s var(--ease); }
.fact:hover dd { color: var(--clay); transform: translateX(6px); }

.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-self: end; }
.stat {
  min-height: 176px; border-radius: var(--radius); padding: 22px; background: var(--surface-2);
  display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
  transition: transform .6s var(--ease);
}
.stat:hover { transform: translateY(-5px); }
.stat--light { background: var(--ink); color: var(--bg); }
.stat-n { font-family: var(--serif); font-size: clamp(48px, 5.4vw, 72px); line-height: .9; letter-spacing: -0.03em; }
.stat-l { font-size: 13.5px; line-height: 1.45; max-width: 18ch; color: var(--muted); }
.stat--light .stat-l { color: #3c4a42; }
</style>
