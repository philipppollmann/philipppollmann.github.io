<template>
  <section id="projects" class="sec" aria-labelledby="projects-title">
    <div class="wrap sec-grid">
      <header class="sec-head"><div class="sec-head-in">
        <h2 id="projects-title" class="sec-title">Built on the side</h2>
        <p class="sec-note">Tools and plugins that scratch my own itches, then get shared.</p>
      </div></header>
      <div class="sec-body">
        <ul>
          <li v-for="repo in repos" :key="repo.name" class="repo">
            <h3 class="repo-name"><a :href="`https://github.com/philipppollmann/${repo.name}`" target="_blank" rel="noopener noreferrer">{{ repo.name }}</a></h3>
            <p class="repo-meta">{{ repo.language }}<template v-if="repo.stars"> · {{ repo.stars }} stars</template></p>
            <p class="repo-desc">{{ repo.description }}</p>
          </li>
        </ul>
        <p class="more">More on <a class="u" href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer">GitHub</a> and <a class="u" href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer">Codeberg</a>.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const repos = [
  { name: 'backstage-plugin-azure-resources', description: 'A Spotify Backstage plugin that brings Azure resources right into your Backstage catalog.', language: 'TypeScript', stars: 0 },
  { name: 'tfdiff', description: 'A small Go CLI that makes Terraform plan output readable at a glance.', language: 'Go', stars: 0 },
  { name: 'obsidian-gpx', description: 'An Obsidian plugin to view GPX tracks from runs, rides and trips directly in your notes.', language: 'TypeScript', stars: 0 },
  { name: 'obsidian-strava-sync', description: 'Syncs Strava activities into Obsidian: training log meets second brain.', language: 'TypeScript', stars: 0 },
  { name: 'QR-Code-Generator', description: 'A fast, no-nonsense QR code generator built with Vue.', language: 'Vue', stars: 4 },
  { name: 'Backstage-Template', description: 'A ready-to-run Spotify Backstage template with deployment baked in.', language: 'TypeScript', stars: 0 }
];
</script>
