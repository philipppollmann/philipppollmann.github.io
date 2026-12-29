<template>
  <section id="cv" class="sec" aria-labelledby="cv-title">
    <div class="wrap">
      <header class="sec-head">
        <span class="rule reveal r-rule" aria-hidden="true"></span>
        <p class="label reveal r-fade">Career</p>
        <div>
          <h2 id="cv-title" class="h2 reveal r-mask"><span>Experience &amp; education</span></h2>
          <p class="sec-lede reveal" style="--d:.12s">Where I've worked, what I've studied, and what I've built along the way.</p>
        </div>
      </header>

      <div v-for="group in groups" :key="group.title" class="cv-group">
        <h3 class="label cv-group-title reveal r-fade">{{ group.title }}</h3>
        <ol class="cv-list">
          <li v-for="item in group.items" :key="item.title + item.date" class="cv-row reveal" :class="{ 'cv-row--sub': item.sub }">
            <span class="cv-date">{{ item.date }}</span>
            <div class="cv-main">
              <h4 class="cv-title">{{ item.title }}<span v-if="item.org" class="cv-org">{{ item.org }}</span></h4>
              <p class="cv-text">{{ item.text }}</p>
              <p v-if="item.tags" class="cv-tags">{{ item.tags.join(' · ') }}</p>
            </div>
          </li>
        </ol>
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
.cv-group + .cv-group { margin-top: clamp(56px, 7vw, 96px); }
.cv-group-title { padding-bottom: 18px; border-bottom: 1px solid var(--line-2); width: 100%; color: var(--clay); }
.cv-list { list-style: none; margin: 0; padding: 0; }
.cv-row {
  position: relative; display: grid; grid-template-columns: 1fr; gap: 8px; padding: 30px 0; border-bottom: 1px solid var(--line);
}
/* hover: a claret hairline grows down the left edge, the entry steps in */
.cv-row::before {
  content: ""; position: absolute; left: 0; top: 30px; bottom: 30px; width: 2px; background: var(--claret-hi);
  transform: scaleY(0); transform-origin: 50% 0; transition: transform .6s var(--ease);
}
.cv-row:hover::before { transform: scaleY(1); }
.cv-main, .cv-date { transition: transform .6s var(--ease); }
.cv-row:hover .cv-main, .cv-row:hover .cv-date { transform: translateX(14px); }
@media (min-width: 900px) { .cv-row { grid-template-columns: 260px 1fr; gap: 0; } }
.cv-row--sub .cv-main { padding-left: 22px; border-left: 1px solid var(--line-2); }
.cv-row--sub .cv-title { font-size: 19px; }
.cv-date { font-size: 13.5px; color: var(--muted); font-variant-numeric: tabular-nums; padding-top: 6px; }
.cv-title { font-family: var(--serif); font-weight: 400; font-size: clamp(22px, 2.1vw, 28px); letter-spacing: -0.015em; line-height: 1.2; color: var(--ink); }
.cv-org { display: block; margin-top: 6px; font-family: var(--sans); font-size: 14.5px; font-weight: 500; letter-spacing: .01em; color: var(--muted); }
.cv-text { margin-top: 12px; max-width: 42rem; color: var(--muted); font-size: 15.5px; line-height: 1.65; }
.cv-tags { margin-top: 12px; max-width: 44rem; font-size: 13px; letter-spacing: 0.02em; color: var(--faint); line-height: 1.7; }
</style>
