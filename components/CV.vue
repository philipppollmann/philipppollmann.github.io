<template>
  <section id="cv" class="sec" aria-labelledby="cv-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade"><span class="n">02</span> Career</p>
        <h2 id="cv-title" class="h2 reveal r-mask"><span>Experience &amp; education</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">Where I've worked, what I've studied, and what I've built along the way.</p>
      </header>

      <div v-for="group in groups" :key="group.title" class="cv-group">
        <h3 class="cv-group-title reveal r-fade"><span>{{ group.title }}</span><span class="cv-count mono">{{ String(group.items.length).padStart(2, '0') }}</span></h3>
        <div class="cv-list">
          <span class="cv-rail reveal r-draw" aria-hidden="true"></span>
          <ol class="cv-ol">
          <li v-for="(item, i) in group.items" :key="item.title + item.date" class="cv-row reveal"
              :class="{ sub: item.sub, now: item.date.includes('Present') }" :style="`--d:${Math.min(i, 3) * 0.04}s`">
            <span class="cv-date mono">{{ item.date }}</span>
            <span class="cv-node" aria-hidden="true"></span>
            <div class="cv-main">
              <h4 class="cv-title">{{ item.title }}<span v-if="item.date.includes('Present')" class="badge mono"><i aria-hidden="true"></i>Current</span></h4>
              <p v-if="item.org" class="cv-org">{{ item.org }}</p>
              <p class="cv-text">{{ item.text }}</p>
              <ul v-if="item.tags" class="cv-tags">
                <li v-for="t in item.tags" :key="t" class="chip">{{ t }}</li>
              </ul>
            </div>
          </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const groups = [
  {
    title: 'Professional experience',
    items: [
      { date: 'Jan 2025 – Present', title: 'Product Owner & Platform Engineer', org: 'Deutsche Telekom AG · GSUS',
        text: 'Product owner of the Innovation Platform, a cloud-agnostic platform engineering platform. Leading a team of seven DevOps engineers while staying hands-on: an internal developer platform on Kubernetes with GitOps, policy automation and open-source AI models in production.',
        tags: ['Kubernetes', 'ArgoCD', 'Terraform / OpenTofu', 'Kyverno', 'Helm', 'Spotify Backstage', 'vLLM', 'MLflow', 'Keycloak', 'Grafana', 'Traefik', 'Vue & Nuxt', 'Team Lead'] },
      { date: 'Oct 2021 – Dec 2024', title: 'Dual Student', org: 'Deutsche Telekom AG',
        text: 'Development and project work across different departments and locations.' },
      { sub: true, date: 'Jul 2023 – Dec 2024', title: 'GSUS REM & Procurement', text: 'Developing microservices and deploying to cloud platforms.', tags: ['Azure', 'Python', 'Kubernetes', 'Docker'] },
      { sub: true, date: 'Jul 2023 – Aug 2023', title: 'Magyar Telekom, Budapest', text: 'IoT sensor configuration, automation and compliance.', tags: ['IoT', 'Python', 'Terraform', 'Security'] },
      { sub: true, date: 'Feb 2023 – Jul 2023', title: 'AWS Powerhouse', org: 'T-Systems', text: 'Building microservices and deploying to cloud platforms.', tags: ['AWS', 'Terraform', 'Python & Django', 'Docker'] },
      { sub: true, date: 'Oct 2021 – Feb 2023', title: 'GSUS Real Estate Management', text: 'Building microservices and data tooling.', tags: ['C#', 'Python', 'Azure'] },
      { date: 'Jan 2017', title: 'Internship', org: 'PeopleWare (formerly Invision AG)',
        text: 'First steps in programming with Ruby and TypeScript, and a taste of UI/UX design.', tags: ['Ruby', 'TypeScript', 'Docker', 'UI/UX'] }
    ]
  },
  {
    title: 'Education',
    items: [
      { date: 'Sep 2025 – Feb 2028', title: 'M.Sc. AI & Business Analytics', org: 'FOM University of Applied Sciences, Cologne', text: 'Focus: artificial intelligence, mathematics, business requirements and MLOps.' },
      { date: 'Oct 2021 – Dec 2024', title: 'B.Sc. Business Informatics', org: 'FOM University of Applied Sciences, Cologne', text: 'Focus: AI, software development, project management and cloud infrastructure.' },
      { date: 'Aug 2018 – Jul 2023', title: 'A-levels', org: 'Leo-Statz-Berufskolleg, Düsseldorf', text: 'Focus: web development and design.' }
    ]
  },
  {
    title: 'Certifications',
    items: [
      { date: 'AWS', title: 'AWS Certified Cloud Practitioner', text: 'Foundational knowledge of AWS services, cloud security, architecture and pricing.' }
    ]
  }
];
</script>

<style scoped>
.cv-group + .cv-group { margin-top: clamp(56px, 7vw, 88px); }
.cv-group-title {
  display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid var(--line-2);
  font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink);
}
.cv-count { font-size: 12px; font-weight: 500; color: var(--faint); }
.cv-list { position: relative; --rail-x: 6px; }
.cv-ol { list-style: none; margin: 0; padding: 0; }
.cv-rail { position: absolute; top: 0; bottom: 0; left: var(--rail-x); width: 1px; background: var(--line-2); }
.js .reveal.r-draw { opacity: 1; filter: none; transform: scaleY(0); transform-origin: 50% 0; transition: transform 1.4s var(--ease-soft); }
.js .reveal.r-draw.in { transform: scaleY(1); }

.cv-row {
  position: relative; display: grid; grid-template-columns: 20px minmax(0, 1fr); grid-template-areas: "node date" "node main";
  column-gap: 14px; row-gap: 6px; padding: 26px 0;
}
.cv-row + .cv-row { border-top: 1px solid var(--line); }
@media (min-width: 900px) {
  .cv-list { --rail-x: 230px; }
  .cv-row { grid-template-columns: 210px 40px minmax(0, 1fr); grid-template-areas: "date node main"; column-gap: 0; }
  .cv-row + .cv-row { border-top: 0; }
  .cv-row + .cv-row .cv-main { border-top: 1px solid var(--line); }
  .cv-row { padding: 0; }
  .cv-main { padding: 28px 0; }
  .cv-date { padding-top: 34px; }
}
.cv-date { grid-area: date; font-size: 12.5px; color: var(--muted); font-variant-numeric: tabular-nums; transition: color .2s; }
.cv-node {
  grid-area: node; position: relative; z-index: 1; justify-self: start; width: 13px; height: 13px; margin-top: 3px; border-radius: 50%;
  background: var(--bg); border: 1.5px solid var(--line-2); transition: border-color .2s, background-color .2s, transform .3s var(--ease);
}
@media (min-width: 900px) { .cv-node { justify-self: center; margin-top: 37px; margin-left: -1px; } }
@media (max-width: 899px) { .cv-node { grid-row: 1 / 3; } }
.cv-row.sub .cv-node { width: 9px; height: 9px; margin-left: 2px; }
@media (min-width: 900px) { .cv-row.sub .cv-node { margin-left: -1px; margin-top: 39px; } }
.cv-row.now .cv-node { background: var(--accent); border-color: var(--accent); box-shadow: 0 0 0 4px #ffe3d3; }
.cv-row:hover .cv-node { border-color: var(--ink); transform: scale(1.15); }
.cv-row:hover .cv-date { color: var(--ink); }
.cv-main { grid-area: main; transition: transform .35s var(--ease); }
.cv-row:hover .cv-main { transform: translateX(4px); }
.cv-row.sub .cv-main { padding-left: 18px; }
@media (max-width: 899px) { .cv-row.sub .cv-main { padding-left: 0; } .cv-row.sub { padding-left: 0; } }

.cv-title { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; font-weight: 600; font-size: clamp(19px, 1.8vw, 23px); letter-spacing: -0.025em; line-height: 1.25; color: var(--ink); }
.cv-row.sub .cv-title { font-size: 17px; }
.badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border-radius: 999px; background: #fff1e8; border: 1px solid #ffd2b8; color: #9a3412; font-size: 11px; font-weight: 500; letter-spacing: 0; }
.badge i { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
.cv-org { margin-top: 4px; font-size: 14.5px; font-weight: 500; color: var(--muted); }
.cv-text { margin-top: 10px; max-width: 44rem; color: var(--muted); font-size: 15.5px; line-height: 1.6; }
.cv-tags { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; max-width: 46rem; }
</style>
