<template>
  <section id="platform" class="sec band-tint" aria-labelledby="platform-title">
    <div class="wrap en">
      <header class="en-head">
        <h2 id="platform-title" class="h2 reveal r-mask"><span>What the platform makes possible</span></h2>
        <p class="en-lede reveal" style="--d:.08s">
          About 30 projects run on the Innovation Platform today. Their teams keep ownership of their
          applications, and we take care of the ground they stand on.
        </p>
      </header>

      <ul class="en-list">
        <li v-for="(o, i) in outcomes" :key="o.t" class="en-item">
          <span class="en-rule reveal r-rule" :style="`--d:${i * 0.06}s`" aria-hidden="true"></span>
          <h3 class="en-t reveal" :style="`--d:${0.06 + i * 0.06}s`">{{ o.t }}</h3>
          <p class="en-d reveal" :style="`--d:${0.1 + i * 0.06}s`">{{ o.d }}</p>
        </li>
      </ul>

      <p class="en-tech reveal">
        Under the hood: Kubernetes on Azure, GitOps with ArgoCD, Backstage, Keycloak and Kyverno.
      </p>
    </div>
  </section>
</template>

<script setup>
const outcomes = [
  { t: 'Teams bring their own apps', d: 'A department with a good idea can build its application and run it on an official Telekom platform, with one team to turn to for help.' },
  { t: 'Shared problems get solved once', d: 'Login, delivery and policies are part of the platform. Teams can spend their time on what their users asked for.' },
  { t: 'Departments learn from each other', d: 'When projects from different units share a platform, their needs become visible in one place, and a solution for one can help the next.' },
  { t: 'AI has a place to run', d: 'We run open-source language models in production, so teams can use them in their own applications.' }
];
</script>

<style scoped>
.en { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px 32px; }
.en-lede { margin-top: 22px; font-size: 18px; line-height: 1.6; color: var(--muted); max-width: 28rem; }
.en-list { list-style: none; margin: 0; padding: 0; }
.en-item { position: relative; padding: 26px 0 32px; }
.en-rule { position: absolute; top: 0; left: 0; right: 0; height: 1px; background: #c3d0ec; }
.en-t { font-size: clamp(22px, 2vw, 27px); font-weight: 600; letter-spacing: -0.03em; line-height: 1.2; color: var(--ink); }
.en-d { margin-top: 10px; font-size: 18px; line-height: 1.6; color: var(--ink-2); max-width: 36rem; }
.en-tech { font-size: 15px; line-height: 1.6; color: var(--muted); }
@media (min-width: 900px) {
  .en { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .en-head { grid-column: 1 / 6; position: sticky; top: 120px; align-self: start; }
  .en-list { grid-column: 7 / 13; }
  .en-tech { grid-column: 7 / 13; }
}
</style>
