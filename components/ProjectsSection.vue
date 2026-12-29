<template>
  <section id="projects" class="sec">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="label"><span class="sec-index"><b>04</b></span>&nbsp;/&nbsp;Open source</p>
        <div>
          <h2 class="h2">Built <span class="serif">on the side</span></h2>
          <p class="sec-lede">Tools and plugins I build in my spare time: scratching my own itches, then sharing them.</p>
        </div>
      </header>

      <ol class="repo-list">
        <li v-for="(repo, i) in repos" :key="repo.name" class="reveal">
          <a :href="`https://github.com/philipppollmann/${repo.name}`" target="_blank" rel="noopener noreferrer" class="repo">
            <span class="repo-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="repo-name">{{ repo.name }}</span>
            <span class="repo-desc">{{ repo.description }}</span>
            <span class="repo-meta">{{ repo.language }}<template v-if="repo.stars"> · {{ repo.stars }} stars</template></span>
            <span class="repo-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
            <span class="sr-only">(opens GitHub in a new tab)</span>
          </a>
        </li>
      </ol>

      <div class="reveal repo-all">
        <a href="https://github.com/philipppollmann?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          View all repositories
        </a>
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

<style scoped>
.repo-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-2); }
.repo {
  position: relative; display: grid; align-items: baseline; gap: 6px 24px;
  grid-template-columns: 40px 1fr 40px; grid-template-areas: "no name arrow" ". desc desc" ". meta meta";
  padding: 28px 0; border-bottom: 1px solid var(--line);
  transition: background-color .3s var(--ease-state);
}
@media (min-width: 1000px) {
  .repo { grid-template-columns: 56px minmax(0, 1.1fr) minmax(0, 1.3fr) 110px 40px; grid-template-areas: "no name desc meta arrow"; padding: 32px 0; }
}
.repo:hover { background: linear-gradient(90deg, rgba(236, 231, 221, 0.035), rgba(236, 231, 221, 0)); }
.repo-no { grid-area: no; font-size: 11.5px; letter-spacing: .16em; color: var(--faint); font-variant-numeric: tabular-nums; }
.repo-name { grid-area: name; font-size: clamp(19px, 2vw, 26px); font-weight: 500; letter-spacing: -0.03em; line-height: 1.2; color: var(--ink); overflow-wrap: anywhere; transition: color .25s var(--ease-state); }
.repo-desc { grid-area: desc; color: var(--muted); font-size: 15px; line-height: 1.55; }
.repo-meta { grid-area: meta; font-size: 12.5px; color: var(--faint); }
.repo-arrow {
  grid-area: arrow; justify-self: end; align-self: center; width: 40px; height: 40px; border-radius: 50%;
  display: grid; place-items: center; border: 1px solid var(--line-2); color: var(--ink);
  transition: transform .35s var(--ease), background-color .25s var(--ease-state), color .25s var(--ease-state);
}
.repo:hover .repo-arrow, .repo:focus-visible .repo-arrow { background: var(--ink); color: #0a0908; transform: rotate(45deg); }
.repo:hover .repo-name { color: var(--accent); }
.repo-all { margin-top: 48px; }
</style>
