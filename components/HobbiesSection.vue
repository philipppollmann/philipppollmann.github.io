<template>
  <section id="life" class="sec" aria-labelledby="life-title">
    <div class="wrap sec-grid">
      <header class="sec-head"><div class="sec-head-in">
        <h2 id="life-title" class="sec-title">Off the clock</h2>
        <p class="sec-note">What keeps me curious away from the keyboard.</p>
      </div></header>
      <div class="sec-body">
        <dl class="life">
          <div v-for="h in hobbies" :key="h.t">
            <dt>{{ h.t }}</dt>
            <dd>{{ h.d }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script setup>
const hobbies = [
  { t: 'Formula 1', d: "I rarely miss a race weekend: the engineering, the strategy, the tenths of a second. And yes, my heart's with Ferrari." },
  { t: 'Football', d: 'On the pitch myself, and a loyal Fortuna Düsseldorf & AC Milan fan. Forza!' },
  { t: 'Coffee & home barista', d: 'Dialing in beans, chasing the perfect espresso, slowly getting better at latte art. A small daily ritual I genuinely love.' },
  { t: 'Travelling', d: 'Easily my favourite way to recharge. From spontaneous road trips to far-flung cities: new places, new cultures and new perspectives.' },
  { t: 'Running', d: 'Clearing my head, one kilometer at a time.' },
  { t: 'Road cycling', d: 'Long rides and endless horizons.' },
  { t: 'Padel tennis', d: 'Fast rallies, sharp angles, good company on court.' }
];
</script>
