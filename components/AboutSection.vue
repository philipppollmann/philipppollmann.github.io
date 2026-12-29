<template>
  <section id="about" class="about">
    <!-- Manifesto: words fill from grey to ivory as you scroll -->
    <div class="wrap statement-wrap">
      <p class="label reveal"><span class="sec-index"><b>01</b></span>&nbsp;/&nbsp;About</p>
      <p ref="statementEl" class="statement" :aria-label="statement">
        <span v-for="(w, i) in words" :key="i" class="w" aria-hidden="true">{{ w }}</span>
      </p>
      <p class="statement-sub reveal">
        Product owner of the Innovation Platform at GSUS.<br>
        <span class="muted">Leading seven DevOps engineers, and staying hands-on.</span>
      </p>
    </div>

    <!-- Panel -->
    <div class="wrap">
      <div class="panel reveal">
        <div class="panel-copy">
          <h2 class="h2">A bit<br><span class="serif">about me</span></h2>
          <p>
            I'm a platform engineer at Deutsche Telekom and product owner of the Innovation Platform,
            a cloud-agnostic platform engineering platform at GSUS. Day to day that means an internal
            developer platform on Kubernetes, from GitOps and policy automation to running open-source
            AI models in production.
          </p>
          <p>
            On the side I'm finishing a master's in AI &amp; Business Analytics. Outside of work you'll
            usually find me running, on my road bike, or dialing in an espresso at home.
          </p>
        </div>

        <dl class="facts">
          <div v-for="f in facts" :key="f.k" class="fact">
            <dt class="label">{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>

        <div class="stats">
          <div class="stat stat--light">
            <span class="stat-n">7</span>
            <span class="stat-l">DevOps engineers, led hands-on</span>
          </div>
          <div class="stat">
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
  const edge = 3;
  const head = p * (n + edge);
  spans.forEach((s, i) => {
    const v = Math.min(1, Math.max(0, (head - i) / edge));
    s.style.opacity = (0.26 + 0.74 * v).toFixed(3);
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
.about { padding: clamp(112px, 13vw, 176px) 0 clamp(96px, 11vw, 150px); }
.statement-wrap { text-align: center; display: flex; flex-direction: column; align-items: center; }
.statement {
  width: 100%;
  margin-top: 36px; max-width: 54rem;
  font-size: clamp(1.75rem, 3.6vw, 3.25rem); line-height: 1.28; letter-spacing: -0.03em; font-weight: 400; color: var(--ink);
}
.w { display: inline-block; margin-right: .26em; opacity: 1; transition: opacity .25s linear; }
.statement-sub { margin-top: clamp(56px, 8vw, 120px); font-size: clamp(17px, 1.6vw, 22px); line-height: 1.45; letter-spacing: -0.015em; color: var(--ink-80); }

.panel {
  margin-top: clamp(96px, 11vw, 160px);
  border: 1px solid var(--line-2); border-radius: 14px; padding: clamp(24px, 3.4vw, 48px);
  display: grid; gap: clamp(32px, 4vw, 56px);
  grid-template-columns: 1fr;
}
@media (min-width: 1000px) {
  .panel { grid-template-columns: 1.15fr 1fr; grid-template-areas: "copy facts" "stats facts"; }
  .panel-copy { grid-area: copy; } .facts { grid-area: facts; } .stats { grid-area: stats; }
}
.panel-copy p { margin-top: 22px; max-width: 34rem; color: var(--muted); font-size: 16px; line-height: 1.65; }
.panel-copy p:first-of-type { margin-top: 32px; }

.facts { background: var(--surface); border-radius: 10px; padding: 8px 28px; }
.fact { padding: 18px 0; border-bottom: 1px solid var(--line); }
.fact:last-child { border-bottom: 0; }
.fact dt { font-size: 10.5px; color: var(--faint); }
.fact dd { margin-top: 8px; font-size: 16px; color: var(--ink); font-weight: 500; letter-spacing: -0.015em; transition: color .25s var(--ease-state); }
.fact:hover dd { color: var(--accent); }

.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-self: end; }
.stat {
  min-height: 168px; border-radius: 10px; padding: 20px; background: var(--surface-2);
  display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
  transition: transform .4s var(--ease);
}
.stat:hover { transform: translateY(-4px); }
.stat--light { background: #d9d3c7; color: #0a0908; }
.stat-n { font-size: clamp(44px, 5vw, 64px); line-height: .9; font-weight: 300; letter-spacing: -0.04em; }
.stat-l { font-size: 13px; line-height: 1.4; max-width: 18ch; color: var(--muted); }
.stat--light .stat-l { color: #4a463f; }
</style>
