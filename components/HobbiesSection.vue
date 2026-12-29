<template>
  <section id="life" class="sec" aria-labelledby="life-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade"><span class="n">05</span> Beyond work</p>
        <h2 id="life-title" class="h2 reveal r-mask"><span>Off the clock</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">The things that keep me curious and balanced when I step away from the keyboard.</p>
      </header>

      <div class="feature-grid">
        <div v-for="(h, i) in featured" :key="h.title" class="reveal" :style="`--d:${i * 0.07}s`">
          <article class="card hov feature">
            <span class="feature-n mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="feature-title">{{ h.title }}</h3>
            <p class="feature-desc">{{ h.desc }}</p>
          </article>
        </div>
      </div>

      <ul class="pursuits">
        <li v-for="(h, i) in pursuits" :key="h.title" class="reveal" :style="`--d:${i * 0.05}s`">
          <article class="card hov pursuit">
            <h3 class="pursuit-title">{{ h.title }}</h3>
            <p class="pursuit-desc">{{ h.desc }}</p>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const featured = [
  { title: 'Coffee & home barista', desc: 'Dialing in beans, chasing the perfect espresso, slowly getting better at latte art. A small daily ritual I genuinely love.' },
  { title: 'Travelling', desc: 'Easily my favourite way to recharge. From spontaneous road trips to far-flung cities: new places, new cultures and new perspectives.' }
];
const pursuits = [
  { title: 'Formula 1', desc: "I rarely miss a race weekend: the engineering, the strategy, the tenths of a second. And yes, my heart's with Ferrari." },
  { title: 'Football', desc: 'On the pitch myself, and a loyal Fortuna Düsseldorf & AC Milan fan. Forza!' },
  { title: 'Running', desc: 'Clearing my head, one kilometer at a time.' },
  { title: 'Road cycling', desc: 'Long rides and endless horizons.' },
  { title: 'Padel tennis', desc: 'Fast rallies, sharp angles, good company on court.' }
];
</script>

<style scoped>
.feature-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
@media (min-width: 900px) { .feature-grid { grid-template-columns: 1fr 1fr; } }
.feature { padding: clamp(24px, 3vw, 36px); min-height: 280px; display: flex; flex-direction: column; }
.feature-n { font-size: 12px; color: var(--faint); }
.feature-title { margin-top: auto; padding-top: 40px; font-weight: 600; font-size: clamp(28px, 3vw, 40px); line-height: 1.05; letter-spacing: -0.045em; color: var(--ink); }
.feature-desc { margin-top: 14px; max-width: 32rem; color: var(--muted); font-size: 16px; line-height: 1.6; }

.pursuits { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
@media (min-width: 600px) { .pursuits { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .pursuits { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
.pursuit { padding: 20px; min-height: 168px; }
/* hover: an orange hairline draws across the top */
.feature::after, .pursuit::after {
  content: ""; position: absolute; left: 0; top: 0; height: 2px; width: 100%; background: var(--accent);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .5s var(--ease);
}
.feature:hover::after, .pursuit:hover::after { transform: scaleX(1); }
.pursuit-title { font-weight: 600; font-size: 18px; letter-spacing: -0.025em; line-height: 1.2; color: var(--ink); }
.pursuit-desc { margin-top: 8px; color: var(--muted); font-size: 14.5px; line-height: 1.55; }
</style>
