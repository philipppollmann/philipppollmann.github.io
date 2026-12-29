<template>
  <section id="experience" class="sec" aria-labelledby="cv-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade">Experience</p>
        <h2 id="cv-title" class="h2 reveal r-mask"><span>Career so far</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">Deutsche Telekom since 2021: from dual student across several units to owning and leading a platform.</p>
      </header>

      <div class="tl">
        <span class="tl-rail reveal r-draw" aria-hidden="true"></span>
        <ol class="tl-ol">
          <li v-for="(item, i) in jobs" :key="item.title + item.date" class="tl-row reveal" :class="{ now: item.now }" :style="`--d:${Math.min(i, 3) * 0.05}s`">
            <span class="tl-date tnum">{{ item.date }}</span>
            <span class="tl-node" aria-hidden="true"></span>
            <div class="tl-main">
              <h3 class="tl-title">{{ item.title }}</h3>
              <p class="tl-org">{{ item.org }}</p>
              <p v-if="item.text" class="tl-text">{{ item.text }}</p>
              <p v-if="item.tags" class="tl-tags">{{ item.tags.join(' · ') }}</p>
              <ul v-if="item.subs" class="subs">
                <li v-for="s in item.subs" :key="s.t" class="sub">
                  <span class="sub-date tnum">{{ s.date }}</span>
                  <span class="sub-t">{{ s.t }}</span>
                  <span class="sub-d">{{ s.d }}</span>
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </div>

      <div id="education" class="edu">
        <div class="edu-col">
          <h3 class="edu-h reveal r-fade">Education</h3>
          <ul class="edu-list">
            <li v-for="(e, i) in education" :key="e.t" class="edu-row reveal" :style="`--d:${i * 0.06}s`">
              <span class="edu-t">{{ e.t }}</span>
              <span class="edu-o">{{ e.o }}</span>
              <span class="edu-m tnum">{{ e.date }}<template v-if="e.note"> · {{ e.note }}</template></span>
            </li>
          </ul>
        </div>
        <div class="edu-col">
          <h3 class="edu-h reveal r-fade">Certification</h3>
          <ul class="edu-list">
            <li class="edu-row reveal">
              <span class="edu-t">AWS Certified Cloud Practitioner</span>
              <span class="edu-o">Amazon Web Services</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const jobs = [
  { now: true, date: 'Jan 2025 – Present', title: 'Product Owner & Platform Engineer, Innovation Platform', org: 'Deutsche Telekom · GSUS, Real Estate & Procurement · Cologne / Bonn',
    text: 'Own architecture, roadmap and feature planning for a cloud-agnostic internal developer platform on Kubernetes (AKS/Azure), used by about 30 projects and 600 users. Lead a team of 11 internal and external engineers, from team setup to 1:1s, while staying hands-on.',
    tags: ['Kubernetes', 'ArgoCD', 'Kyverno', 'Keycloak', 'Backstage', 'Terraform / OpenTofu', 'vLLM', 'MLflow'] },
  { date: 'Oct 2021 – Dec 2024', title: 'Dual Student, Business Informatics', org: 'Deutsche Telekom',
    text: 'Software and cloud engineering across several units and locations.',
    subs: [
      { date: 'Jul 2023 – Dec 2024', t: 'GSUS Real Estate & Procurement', d: 'Microservices and cloud deployments on Azure and Kubernetes.' },
      { date: 'Jul – Aug 2023', t: 'Magyar Telekom, Budapest', d: 'IoT sensor configuration, automation and compliance.' },
      { date: 'Feb – Jul 2023', t: 'T-Systems, AWS Powerhouse', d: 'Microservices and cloud deployments on AWS with Terraform.' },
      { date: 'Oct 2021 – Feb 2023', t: 'GSUS Real Estate Management', d: 'Microservices and data tooling with C#, Python and Azure.' }
    ] },
  { date: 'Jan 2017', title: 'Internship', org: 'PeopleWare (formerly Invision AG)', text: 'First steps in software development with Ruby and TypeScript.' }
];
const education = [
  { t: 'M.Sc. AI & Business Analytics', o: 'FOM University of Applied Sciences, Cologne', date: 'Sep 2025 – Feb 2028', note: 'in progress' },
  { t: 'B.Sc. Business Informatics', o: 'FOM University of Applied Sciences, Cologne', date: 'Oct 2021 – Dec 2024', note: 'final grade 1.8' },
  { t: 'Fachhochschulreife (university of applied sciences entrance qualification)', o: 'Leo-Statz-Berufskolleg, Düsseldorf', date: '2018 – 2021' }
];
</script>

<style scoped>
.tl { position: relative; --rail-x: 5px; }
.tl-ol { list-style: none; margin: 0; padding: 0; }
.tl-rail { position: absolute; top: 8px; bottom: 8px; left: var(--rail-x); width: 1px; background: var(--line-2); }
.js .reveal.r-draw { opacity: 1; transform: scaleY(0); transform-origin: 50% 0; transition: transform 1.8s var(--ease-soft); }
.js .reveal.r-draw.in { transform: scaleY(1); }

.tl-row { position: relative; display: grid; grid-template-columns: 22px minmax(0, 1fr); column-gap: 14px; row-gap: 6px; padding: 0 0 48px; }
.tl-date { grid-column: 2; grid-row: 1; font-size: 15px; color: var(--muted); }
.tl-node { grid-column: 1; grid-row: 1 / 3; position: relative; z-index: 1; width: 11px; height: 11px; margin-top: 6px; border-radius: 50%; background: var(--bg); border: 1.5px solid var(--faint); }
.tl-main { grid-column: 2; grid-row: 2; }
@media (min-width: 900px) {
  .tl { --rail-x: 260px; }
  .tl-row { grid-template-columns: 228px minmax(0, 1fr); column-gap: 64px; padding-bottom: 64px; }
  .tl-date { grid-column: 1; grid-row: 1; padding-top: 4px; }
  .tl-main { grid-column: 2; grid-row: 1; }
  .tl-node { position: absolute; left: calc(var(--rail-x) - 5px); top: 3px; margin: 0; }
}
.tl-row.now .tl-node { background: var(--accent); border-color: var(--accent); }
.tl-title { font-weight: 600; font-size: clamp(21px, 2vw, 26px); letter-spacing: -0.025em; line-height: 1.25; color: var(--ink); text-wrap: balance; }
.tl-org { margin-top: 6px; font-size: 16px; font-weight: 500; color: var(--muted); }
.tl-text { margin-top: 14px; max-width: 44rem; color: var(--ink-2); font-size: 17px; line-height: 1.65; }
.tl-tags { margin-top: 14px; max-width: 44rem; color: var(--faint); font-size: 15px; line-height: 1.6; }
.subs { list-style: none; margin: 24px 0 0; padding: 0; max-width: 46rem; }
.sub { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px 24px; padding: 14px 0; border-top: 1px solid var(--line); }
@media (min-width: 640px) { .sub { grid-template-columns: 11rem minmax(0, 1fr); } .sub-d { grid-column: 2; } }
.sub-date { font-size: 14.5px; color: var(--faint); padding-top: 1px; }
.sub-t { font-weight: 600; font-size: 16.5px; color: var(--ink); letter-spacing: -0.01em; }
.sub-d { font-size: 15.5px; color: var(--muted); line-height: 1.55; }

.edu { margin-top: clamp(40px, 5vw, 72px); display: grid; gap: 48px 32px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .edu { grid-template-columns: repeat(12, minmax(0, 1fr)); } .edu-col:first-child { grid-column: 1 / 8; } .edu-col:last-child { grid-column: 9 / 13; } .edu { padding-left: 0; } }
.edu-h { font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--accent); padding-bottom: 16px; border-bottom: 1px solid var(--line-2); }
.edu-list { list-style: none; margin: 0; padding: 0; }
.edu-row { display: grid; gap: 4px; padding: 20px 0; border-bottom: 1px solid var(--line); }
.edu-t { font-weight: 600; font-size: 19px; letter-spacing: -0.02em; line-height: 1.3; color: var(--ink); }
.edu-o { font-size: 16px; color: var(--muted); }
.edu-m { font-size: 15px; color: var(--faint); }
</style>
