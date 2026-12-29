<template>
  <section id="life" class="sec" aria-labelledby="life-title">
    <div class="wrap">
      <header class="sec-head">
        <span class="rule reveal r-rule" aria-hidden="true"></span>
        <p class="label reveal r-fade">Beyond work</p>
        <div>
          <h2 id="life-title" class="h2 reveal r-mask"><span>Off the clock</span></h2>
          <p class="sec-lede reveal" style="--d:.12s">The things that keep me curious and balanced when I step away from the keyboard.</p>
        </div>
      </header>

      <div class="feature-grid">
        <article v-for="(h, i) in featured" :key="h.title" class="feature reveal" :style="`--d:${i * 0.1}s`">
          <h3 class="feature-title">{{ h.title }}</h3>
          <p class="feature-desc">{{ h.desc }}</p>
        </article>
      </div>

      <ul class="pursuits">
        <li v-for="(h, i) in pursuits" :key="h.title" class="pursuit reveal" :style="`--d:${i * 0.07}s`">
          <h3 class="pursuit-title">{{ h.title }}</h3>
          <p class="pursuit-desc">{{ h.desc }}</p>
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
.feature-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 900px) { .feature-grid { grid-template-columns: 1fr 1fr; } }
.feature {
  position: relative; overflow: hidden; background: var(--surface); border-radius: var(--radius);
  padding: clamp(28px, 3.4vw, 48px); min-height: 300px; display: flex; flex-direction: column; justify-content: flex-end;
  transition: transform .7s var(--ease), background-color .4s var(--ease-state);
}
.feature:nth-child(2) { background: var(--surface-2); }
.feature::after {
  content: ""; position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: var(--claret-hi);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .8s var(--ease);
}
.feature:hover { transform: translateY(-6px); }
.feature:hover::after { transform: scaleX(1); }
.feature-title { font-family: var(--serif); font-weight: 400; font-size: clamp(32px, 3.6vw, 50px); line-height: 1.02; letter-spacing: -0.025em; color: var(--ink); }
.feature-desc { margin-top: 16px; max-width: 34rem; color: var(--muted); font-size: 16px; line-height: 1.65; }

.pursuits { list-style: none; margin: clamp(56px, 6vw, 88px) 0 0; padding: 0; display: grid; grid-template-columns: 1fr; column-gap: 28px; }
@media (min-width: 700px) { .pursuits { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .pursuits { grid-template-columns: repeat(5, 1fr); } }
.pursuit { position: relative; padding: 24px 0 32px; border-top: 1px solid var(--line-2); }
.pursuit::before {
  content: ""; position: absolute; left: 0; top: -1px; height: 1px; width: 100%; background: var(--clay);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .7s var(--ease);
}
.pursuit:hover::before { transform: scaleX(1); }
.pursuit-title { font-family: var(--serif); font-weight: 400; font-size: 25px; letter-spacing: -0.015em; line-height: 1.15; color: var(--ink); transition: transform .6s var(--ease); }
.pursuit:hover .pursuit-title { transform: translateX(8px); }
.pursuit-desc { margin-top: 10px; color: var(--muted); font-size: 15px; line-height: 1.6; max-width: 34ch; }
</style>
