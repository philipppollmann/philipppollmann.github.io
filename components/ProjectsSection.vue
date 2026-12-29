<template>
  <section id="projects" class="sec" aria-labelledby="projects-title">
    <div class="wrap">
      <header class="sec-head">
        <span class="rule reveal r-rule" aria-hidden="true"></span>
        <p class="label reveal r-fade">Open source</p>
        <div>
          <h2 id="projects-title" class="h2 reveal r-mask"><span>Built on the side</span></h2>
          <p class="sec-lede reveal" style="--d:.12s">Tools and plugins I build in my spare time: scratching my own itches, then sharing them.</p>
        </div>
      </header>

      <ul class="repo-list">
        <li v-for="(repo, i) in repos" :key="repo.name" class="reveal" :style="`--d:${(i % 2) * 0.06}s`">
          <a :href="`https://github.com/philipppollmann/${repo.name}`" target="_blank" rel="noopener noreferrer" class="repo">
            <span class="repo-name">{{ repo.name }}</span>
            <span class="repo-desc">{{ repo.description }}</span>
            <span class="repo-meta">{{ repo.language }}<template v-if="repo.stars"> · {{ repo.stars }} stars</template></span>
            <span class="repo-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
            <span class="sr-only">(opens GitHub in a new tab)</span>
          </a>
        </li>
      </ul>

      <div class="reveal repo-all">
        <a href="https://github.com/philipppollmann?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          View all repositories
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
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
  position: relative; isolation: isolate; display: grid; align-items: baseline; gap: 8px 24px;
  grid-template-columns: minmax(0, 1fr) 44px; grid-template-areas: "name arrow" "desc desc" "meta meta";
  padding: 28px 0; border-bottom: 1px solid var(--line);
}
@media (min-width: 1000px) {
  .repo { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.3fr) 120px 44px; grid-template-areas: "name desc meta arrow"; padding: 34px 0; }
}
/* hover: a surface sweeps in from the left, the row steps forward */
.repo::before {
  content: ""; position: absolute; inset: 0 calc(var(--gutter) * -0.5); z-index: -1; background: var(--surface);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .7s var(--ease);
}
.repo:hover::before, .repo:focus-visible::before { transform: scaleX(1); }
.repo-name, .repo-desc, .repo-meta { transition: transform .6s var(--ease), color .3s var(--ease-state); }
.repo:hover .repo-name { transform: translateX(14px); color: var(--clay); }
.repo:hover .repo-desc { transform: translateX(8px); }
.repo-name { grid-area: name; font-family: var(--serif); font-weight: 400; font-size: clamp(22px, 2.2vw, 30px); letter-spacing: -0.015em; line-height: 1.2; color: var(--ink); overflow-wrap: anywhere; }
.repo-desc { grid-area: desc; color: var(--muted); font-size: 15.5px; line-height: 1.6; }
.repo-meta { grid-area: meta; font-size: 13px; color: var(--faint); letter-spacing: .02em; }
.repo-arrow {
  grid-area: arrow; justify-self: end; align-self: center; width: 44px; height: 44px; border-radius: var(--radius);
  display: grid; place-items: center; border: 1px solid var(--line-2); color: var(--ink);
  transition: transform .6s var(--ease), background-color .3s var(--ease-state), color .3s var(--ease-state), border-color .3s var(--ease-state);
}
.repo:hover .repo-arrow, .repo:focus-visible .repo-arrow { background: var(--claret); border-color: var(--claret); color: var(--ink); transform: rotate(45deg); }
.repo-all { margin-top: 48px; }
</style>
