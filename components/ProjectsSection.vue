<template>
  <section id="projects" class="sec" aria-labelledby="projects-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal r-fade"><span class="n">04</span> Open source</p>
        <h2 id="projects-title" class="h2 reveal r-mask"><span>Built on the side</span></h2>
        <p class="sec-lede reveal" style="--d:.08s">Tools and plugins I build in my spare time: scratching my own itches, then sharing them.</p>
      </header>

      <ul class="repos">
        <li v-for="(repo, i) in repos" :key="repo.name" class="reveal" :class="{ feat: repo.code }" :style="`--d:${(i % 3) * 0.06}s`">
          <a :href="`https://github.com/philipppollmann/${repo.name}`" target="_blank" rel="noopener noreferrer" class="card hov repo">
            <span class="repo-top mono">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
              philipppollmann /
            </span>
            <span class="repo-name">{{ repo.name }}</span>
            <span class="repo-desc">{{ repo.description }}</span>

            <span v-if="repo.code" class="code" aria-hidden="true">
              <span class="code-bar mono"><span>README.md · Usage</span><span class="code-lang">sh</span></span>
              <span class="code-body mono">
                <span v-for="(ln, j) in repo.code" :key="j" class="code-ln" :style="`--l:${j}`"><span v-for="(s, k) in ln" :key="k" :class="s.c">{{ s.t }}</span></span>
              </span>
            </span>

            <span class="repo-foot mono">
              <span class="lang"><i aria-hidden="true"></i>{{ repo.language }}</span>
              <span v-if="repo.stars" class="stars"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>{{ repo.stars }} stars</span>
              <span class="repo-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
            </span>
            <span class="sr-only">(opens GitHub in a new tab)</span>
          </a>
        </li>
      </ul>

      <div class="reveal repo-all">
        <a href="https://github.com/philipppollmann?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          View all repositories
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
/* tfdiff usage + example output, trimmed from the repo's README */
const tfdiff = [
  [{ t: '$ ', c: 'p' }, { t: 'tfdiff --dev ./env/dev --prod ./env/prod' }],
  [{ t: 'Comparing dev -> prod', c: 'd' }],
  [{ t: ' ' }],
  [{ t: 'STATUS     RESOURCE             ATTRIBUTE', c: 'd' }],
  [{ t: 'only prod', c: 'a' }, { t: '  aws_db_instance.db   -' }],
  [{ t: 'only dev ', c: 'a' }, { t: '  aws_s3_bucket.logs   -' }],
  [{ t: 'changed  ', c: 'a' }, { t: '  aws_instance.web     instance_type' }]
];
const repos = [
  { name: 'tfdiff', description: 'A small Go CLI that makes Terraform plan output readable at a glance.', language: 'Go', stars: 0, code: tfdiff },
  { name: 'backstage-plugin-azure-resources', description: 'A Spotify Backstage plugin that brings Azure resources right into your Backstage catalog.', language: 'TypeScript', stars: 0 },
  { name: 'obsidian-gpx', description: 'An Obsidian plugin to view GPX tracks from runs, rides and trips directly in your notes.', language: 'TypeScript', stars: 0 },
  { name: 'obsidian-strava-sync', description: 'Syncs Strava activities into Obsidian: training log meets second brain.', language: 'TypeScript', stars: 0 },
  { name: 'QR-Code-Generator', description: 'A fast, no-nonsense QR code generator built with Vue.', language: 'Vue', stars: 4 },
  { name: 'Backstage-Template', description: 'A ready-to-run Spotify Backstage template with deployment baked in.', language: 'TypeScript', stars: 0 }
];
</script>

<style scoped>
.repos { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); grid-auto-flow: dense; }
.repos > li { min-width: 0; }
@media (min-width: 640px) { .repos { grid-template-columns: repeat(2, minmax(0, 1fr)); } .feat { grid-column: 1 / -1; } }
@media (min-width: 1000px) { .repos { grid-template-columns: repeat(3, minmax(0, 1fr)); } .feat { grid-column: 1 / 3; grid-row: span 2; } }

.repo { display: flex; flex-direction: column; padding: 22px; min-height: 220px; }
.repo-top { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: var(--faint); }
.repo-name { margin-top: 10px; font-size: 20px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.25; color: var(--ink); overflow-wrap: anywhere; transition: color .2s; }
.feat .repo-name { font-size: clamp(26px, 2.6vw, 34px); letter-spacing: -0.04em; }
.repo:hover .repo-name { color: var(--accent-ink); }
.repo-desc { margin-top: 8px; color: var(--muted); font-size: 15px; line-height: 1.55; max-width: 36rem; }

.code { display: block; margin-top: 22px; border: 1px solid var(--line); border-radius: 10px; background: #fcfcfd; overflow: hidden; }
.code-bar { display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; border-bottom: 1px solid var(--line); background: var(--surface-2); font-size: 11.5px; color: var(--muted); }
.code-lang { color: var(--faint); }
.code-body { display: block; padding: 14px 16px 16px; font-size: 12.5px; line-height: 1.8; color: var(--ink-2); overflow-x: auto; }
.code-ln { display: block; white-space: pre; }
.js .reveal .code-ln { opacity: 0; transform: translate3d(-6px, 0, 0); transition: opacity .4s var(--ease), transform .5s var(--ease); transition-delay: calc(.35s + var(--l) * .07s); }
.js .reveal.in .code-ln { opacity: 1; transform: none; }
.p { color: var(--accent-ink); font-weight: 500; }
.d { color: var(--faint); }
.a { color: var(--ink); font-weight: 500; }

.repo-foot { margin-top: auto; padding-top: 22px; display: flex; align-items: center; gap: 16px; font-size: 12px; color: var(--muted); }
.lang { display: inline-flex; align-items: center; gap: 7px; }
.lang i { width: 8px; height: 8px; border-radius: 50%; border: 1.5px solid var(--ink-2); }
.stars { display: inline-flex; align-items: center; gap: 5px; }
.repo-arrow {
  margin-left: auto; width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; border: 1px solid var(--line-2); color: var(--ink);
  transition: transform .35s var(--ease), background-color .2s, color .2s, border-color .2s;
}
.repo:hover .repo-arrow, .repo:focus-visible .repo-arrow { background: var(--ink); border-color: var(--ink); color: #fff; transform: rotate(45deg); }
.repo-all { margin-top: 32px; }
@media (max-width: 760px) {
  .repo { padding: 18px; }
  .code-body { font-size: 10.5px; padding: 12px; }
  .code-bar { padding: 8px 12px; }
}
</style>
