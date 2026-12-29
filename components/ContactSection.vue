<template>
  <section id="contact" class="sec contact" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="c-grid">
        <div>
          <h2 id="contact-title" class="c-title">
            <span class="r-mask reveal"><span>Let’s talk.</span></span>
          </h2>
          <p class="c-lede reveal" style="--d:.1s">
            Open to conversations about platform engineering, engineering leadership and AI/MLOps,
            in the Cologne/Düsseldorf region and remote.
          </p>
        </div>
        <div class="c-side reveal" style="--d:.16s">
          <a href="mailto:contact@philipppollmann.de" class="c-mail">contact@philipppollmann.de</a>
          <div class="c-btns">
            <a href="mailto:contact@philipppollmann.de" class="btn btn-invert">
              Write an email
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <a href="https://de.linkedin.com/in/philipp-pollmann-5a3754206" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
            <a href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { background: var(--accent); }
.contact::before { display: none; }
.contact a:focus-visible { outline-color: #fff; }
.btn-invert { background: #fff; color: var(--accent); }
.btn-invert:hover { background: #eaf0fd; }
.btn-ghost { color: #fff; border: 1px solid rgba(255, 255, 255, .45); }
.btn-ghost:hover { border-color: #fff; background: rgba(255, 255, 255, .08); }
.c-grid { display: grid; gap: 40px 32px; grid-template-columns: minmax(0, 1fr); align-items: end; }
@media (min-width: 1000px) { .c-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); } .c-grid > div:first-child { grid-column: 1 / 8; } .c-side { grid-column: 8 / 13; } }
.c-title { font-weight: 600; font-size: clamp(3rem, 7.6vw, 7rem); line-height: 1; letter-spacing: -0.05em; color: #fff; }
.c-lede { margin-top: 24px; max-width: 34rem; color: #dbe5fb; font-size: clamp(17px, 1.45vw, 20px); line-height: 1.6; }
.c-mail {
  display: inline-block; font-weight: 600; font-size: clamp(1.2rem, 2vw, 1.6rem); letter-spacing: -0.025em; color: #fff; padding-bottom: 6px; overflow-wrap: anywhere;
  background: linear-gradient(#fff, #fff) 0 100% / 0% 2px no-repeat, linear-gradient(rgba(255,255,255,.45), rgba(255,255,255,.45)) 0 100% / 100% 1px no-repeat;
  transition: background-size .5s var(--ease);
}
.c-mail:hover, .c-mail:focus-visible { background-size: 100% 2px, 100% 1px; }
.c-btns { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px; }
</style>
