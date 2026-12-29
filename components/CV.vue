<template>
  <section id="cv" class="sec" aria-labelledby="cv-title">
    <div class="wrap sec-grid">
      <header class="sec-head"><div class="sec-head-in">
        <h2 id="cv-title" class="sec-title">Career</h2>
        <p class="sec-note">Experience, education and certifications.</p>
      </div></header>
      <div class="sec-body">
        <template v-for="group in groups" :key="group.title">
          <h3 class="sub-title">{{ group.title }}</h3>
          <ol>
            <li v-for="item in group.items" :key="item.title + item.date" class="cv-row" :class="{ 'cv-row--sub': item.sub }">
              <p class="cv-date">{{ item.date }}</p>
              <div class="cv-main">
                <h4 class="cv-title">{{ item.title }}<span v-if="item.org" class="cv-org">{{ item.org }}</span></h4>
                <p class="cv-text">{{ item.text }}</p>
                <p v-if="item.tags" class="cv-tags">{{ item.tags.join(', ') }}</p>
              </div>
            </li>
          </ol>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
const groups = [
  {
    title: 'Professional experience',
    items: [
      { date: 'Jan 2025 – present', title: 'Product Owner & Platform Engineer', org: 'Deutsche Telekom AG · GSUS',
        text: 'Product owner of the Innovation Platform, a cloud-agnostic platform engineering platform. Leading a team of seven DevOps engineers while staying hands-on: an internal developer platform on Kubernetes with GitOps, policy automation and open-source AI models in production.',
        tags: ['Kubernetes', 'ArgoCD', 'Terraform / OpenTofu', 'Kyverno', 'Helm', 'Spotify Backstage', 'vLLM', 'MLflow', 'Keycloak', 'Grafana', 'Traefik', 'Vue & Nuxt', 'Team lead'] },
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
