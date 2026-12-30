<template>
  <section id="about" class="sec about" aria-labelledby="about-title">
    <div class="wrap">
      <h2 id="about-title" class="eyebrow reveal r-fade">About</h2>
      <!-- words fill from pale to ink as you scroll -->
      <p ref="statementEl" class="statement" :aria-label="statement">
        <span v-for="(w, i) in words" :key="i" class="w" aria-hidden="true">{{ w }}</span>
      </p>

      <div class="ab-grid">
        <p class="reveal">
          About 30 projects and 600 users depend on it, with applications from across the Telekom organisation.
          I decide with our department and others which problems the platform should solve, plan the roadmap
          and lead the engineers who deliver it.
        </p>
        <p class="reveal" style="--d:.08s">
          I joined Telekom as a dual student in 2021 and took on this role straight after my bachelor’s degree.
          I still work on the platform myself, and I’m studying for an M.Sc. in AI &amp; Business Analytics
          alongside the job.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const statement = "I’m responsible for the platform that Deutsche Telekom’s real-estate and procurement organisation builds its applications on.";
const words = statement.split(' ');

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
  const end = vh * 0.4;
  const p = Math.min(1, Math.max(0, (start - r.top) / ((start - end) + r.height * 0.6)));
  const n = spans.length;
  const edge = 3;
  const head = p * (n + edge);
  spans.forEach((s, i) => {
    const v = Math.min(1, Math.max(0, (head - i) / edge));
    s.style.color = `rgba(18, 20, 23, ${(0.2 + 0.8 * v).toFixed(3)})`;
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
.statement {
  margin-top: 28px; max-width: 22em;
  font-weight: 500; font-size: clamp(1.85rem, 3.9vw, 3.4rem); line-height: 1.14; letter-spacing: -0.035em; color: var(--ink);
}
.w { display: inline; transition: color .3s linear; }
.w::after { content: " "; }
.ab-grid { margin-top: clamp(48px, 6vw, 80px); display: grid; gap: 24px 32px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .ab-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); } .ab-grid p:first-child { grid-column: 1 / 6; } .ab-grid p:last-child { grid-column: 7 / 12; } }
.ab-grid p { color: var(--muted); font-size: 17.5px; line-height: 1.7; max-width: 34rem; }
</style>
