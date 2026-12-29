<template>
  <section id="contact" class="sec contact">
    <div class="wrap contact-inner">
      <p class="label reveal"><span class="sec-index"><b>06</b></span>&nbsp;/&nbsp;Get in touch</p>
      <h2 class="contact-title reveal">
        Let's make something<br>
        <span class="serif">thoughtful</span> together.
      </h2>
      <p class="contact-lede reveal">
        Always happy to talk about cloud, platforms, AI, or just trade coffee tips.
        Drop me a line and I'll get back to you.
      </p>
      <a href="mailto:contact@philipppollmann.de" class="big-mail reveal">contact@philipppollmann.de</a>
      <div class="socials reveal">
          <a href="mailto:contact@philipppollmann.de" class="btn btn-ghost social"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/></svg>Send me a mail</a>
          <a href="https://de.linkedin.com/in/philipp-pollmann-5a3754206" target="_blank" rel="noopener noreferrer" class="btn btn-ghost social"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>LinkedIn</a>
          <a href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer" class="btn btn-ghost social"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>GitHub</a>
          <a href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer" class="btn btn-ghost social"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" transform="scale(.6667)"><circle cx="12" cy="12" r="10.25"/><path d="M3 17.5 11.4 6.9a.75.75 0 0 1 1.2 0L21 17.5"/></g></svg>Codeberg</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { text-align: center; overflow: hidden; }
.contact::before {
  /* one soft, static light falloff from above, like a lamp over a desk */
  content: ""; position: absolute; left: 50%; top: 0; width: min(1100px, 120vw); height: 70%; transform: translateX(-50%);
  background: radial-gradient(50% 60% at 50% 0%, rgba(196, 167, 122, 0.08), rgba(196, 167, 122, 0) 70%);
  pointer-events: none;
}
.contact-inner { position: relative; display: flex; flex-direction: column; align-items: center; }
.contact-title {
  margin-top: 32px; font-size: clamp(2.6rem, 7vw, 6.2rem); line-height: .98; letter-spacing: -0.045em; font-weight: 500;
}
.contact-title .serif { color: var(--accent); letter-spacing: -0.02em; }
.contact-lede { margin-top: 28px; max-width: 32rem; color: var(--muted); font-size: 17px; line-height: 1.55; }
.big-mail {
  margin-top: 44px; font-size: clamp(1.2rem, 3vw, 2.2rem); letter-spacing: -0.03em; color: var(--ink);
  padding-bottom: 6px; background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0% 1px no-repeat,
  linear-gradient(var(--line-2), var(--line-2)) 0 100% / 100% 1px no-repeat;
  transition: background-size .5s var(--ease); overflow-wrap: anywhere;
}
.big-mail:hover, .big-mail:focus-visible { background-size: 100% 1px, 100% 1px; }
.socials { margin-top: 40px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.social { gap: 10px; }
</style>
