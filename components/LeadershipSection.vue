<template>
  <section id="leadership" class="sec" aria-labelledby="leadership-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade">How I work</p>
        <h2 id="leadership-title" class="h2 reveal r-mask"><span>How I lead a platform team</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">Three things that guide how I make decisions and how I run the team.</p>
      </header>

      <ul class="principles">
        <li v-for="(p, i) in principles" :key="p.t" class="principle reveal" :style="`--d:${i * 0.1}s`">
          <span class="p-rule reveal r-rule" :style="`--d:${0.1 + i * 0.1}s`" aria-hidden="true"></span>
          <h3 class="p-title">{{ p.t }}</h3>
          <p class="p-text">{{ p.d }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const principles = [
  { t: 'Make complex systems simple', d: 'A platform succeeds when it feels simple, reliable and pleasant to use. That is the bar for every decision, from architecture to the developer portal.' },
  { t: 'Decide close to the code', d: 'I stay hands-on in the platform, because good platform decisions need to be made close to the code, not only in planning documents.' },
  { t: 'Build the team and the community', d: 'Platforms are made by people. I care about building the team that runs it and the community of engineers around it, and I share what we learn as open source.' }
];
</script>

<style scoped>
.principles { list-style: none; margin: 0; padding: 0; display: grid; gap: 48px 32px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .principles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.principle { position: relative; padding-top: 32px; }
.p-rule { position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--ink); }
.p-title { font-size: clamp(24px, 2.2vw, 30px); font-weight: 600; letter-spacing: -0.03em; line-height: 1.15; color: var(--ink); text-wrap: balance; }
.p-text { margin-top: 16px; font-size: 17px; line-height: 1.65; color: var(--muted); max-width: 26rem; }
</style>
