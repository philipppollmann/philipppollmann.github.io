<template>
  <section id="cv" class="sec">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="label"><span class="sec-index"><b>02</b></span>&nbsp;/&nbsp;Career</p>
        <div>
          <h2 class="h2">Experience <span class="serif">&amp; education</span></h2>
          <p class="sec-lede">Where I've worked, what I've studied, and what I've built along the way.</p>
        </div>
      </header>

      <div v-for="group in groups" :key="group.title" class="cv-group">
        <h3 class="label cv-group-title reveal">{{ group.title }}</h3>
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

      <div class="reveal cv-dl">
        <a href="/CV_Philipp_Pollmann.pdf" download class="btn btn-ghost">
          Download full CV
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>
        </a>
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
.cv-group-title { padding-bottom: 18px; border-bottom: 1px solid var(--line-2); width: 100%; }
.cv-list { list-style: none; margin: 0; padding: 0; }
.cv-row {
  display: grid; grid-template-columns: 1fr; gap: 8px; padding: 28px 0; border-bottom: 1px solid var(--line);
}
@media (min-width: 900px) { .cv-row { grid-template-columns: 260px 1fr; gap: 0; } }
.cv-row--sub .cv-main { padding-left: 22px; border-left: 1px solid var(--line-2); }
.cv-row--sub .cv-title { font-size: 17px; }
.cv-date { font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; padding-top: 4px; }
.cv-title { font-size: clamp(19px, 1.8vw, 24px); font-weight: 500; letter-spacing: -0.025em; line-height: 1.25; color: var(--ink); }
.cv-org { display: block; margin-top: 4px; font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 1.02em; letter-spacing: -0.01em; color: var(--muted); }
.cv-text { margin-top: 10px; max-width: 42rem; color: var(--muted); font-size: 15.5px; line-height: 1.6; }
.cv-tags { margin-top: 12px; max-width: 44rem; font-size: 12.5px; letter-spacing: 0.02em; color: var(--faint); line-height: 1.7; }
.cv-dl { margin-top: 56px; }
</style>
