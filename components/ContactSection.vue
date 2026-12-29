<template>
  <section id="contact" class="sec contact" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="panel reveal r-fade">
        <div class="panel-dots" aria-hidden="true"></div>
        <p class="eyebrow eb-dark"><span class="n">06</span> Get in touch</p>
        <h2 id="contact-title" class="contact-title">
          <span class="r-mask reveal"><span>Let's make something</span></span>
          <span class="r-mask reveal second" style="--d:.08s"><span>thoughtful together.</span></span>
        </h2>
        <p class="contact-lede reveal" style="--d:.14s">
          Always happy to talk about cloud, platforms, AI, or just trade coffee tips.
          Drop me a line and I'll get back to you.
        </p>
        <div class="mail-row reveal" style="--d:.2s">
          <a href="mailto:contact@philipppollmann.de" class="big-mail">contact@philipppollmann.de</a>
          <button type="button" class="copy mono" @click="copy">
            <svg v-if="!copied" viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>
            <svg v-else viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
            <span>{{ copied ? 'Copied' : 'Copy' }}</span><span class="sr-only"> email address</span>
          </button>
        </div>
        <div class="socials reveal" style="--d:.26s">
          <a href="mailto:contact@philipppollmann.de" class="btn btn-line"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/></svg>Send me a mail</a>
          <a href="https://de.linkedin.com/in/philipp-pollmann-5a3754206" target="_blank" rel="noopener noreferrer" class="btn btn-line"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>LinkedIn</a>
          <a href="https://github.com/philipppollmann" target="_blank" rel="noopener noreferrer" class="btn btn-line"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>GitHub</a>
          <a href="https://codeberg.org/PhilippPollmann" target="_blank" rel="noopener noreferrer" class="btn btn-line"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" transform="scale(.6667)"><circle cx="12" cy="12" r="10.25"/><path d="M3 17.5 11.4 6.9a.75.75 0 0 1 1.2 0L21 17.5"/></g></svg>Codeberg</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
const copied = ref(false);
let t = 0;
async function copy() {
  try { await navigator.clipboard.writeText('contact@philipppollmann.de'); copied.value = true; }
  catch (e) { window.location.href = 'mailto:contact@philipppollmann.de'; return; }
  clearTimeout(t); t = setTimeout(() => { copied.value = false; }, 1800);
}
</script>

<style scoped>
.contact { padding-bottom: clamp(72px, 8vw, 112px); }
.panel {
  position: relative; isolation: isolate; overflow: hidden; border-radius: 20px; background: var(--ink); color: #fafafa;
  padding: clamp(32px, 6vw, 88px); display: flex; flex-direction: column; align-items: flex-start;
}
.panel-dots {
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, .16) 1px, transparent 1.6px); background-size: 24px 24px; background-repeat: repeat;
  -webkit-mask-image: radial-gradient(80% 90% at 100% 0%, #000, transparent 70%); mask-image: radial-gradient(80% 90% at 100% 0%, #000, transparent 70%);
}
.eb-dark { color: #a8a8b0; }
.eb-dark .n { color: #ff8a4c; }
.contact-title { margin-top: 28px; font-weight: 600; font-size: clamp(2.4rem, 6.4vw, 5.8rem); line-height: 1; letter-spacing: -0.052em; color: #fff; }
.contact-title .second { color: #8e8e98; }
.contact-lede { margin-top: 28px; max-width: 32rem; color: #b4b4bc; font-size: 17px; line-height: 1.6; }
.mail-row { margin-top: 40px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px; max-width: 100%; }
.big-mail {
  font-weight: 600; font-size: clamp(1.3rem, 3vw, 2.3rem); letter-spacing: -0.035em; color: #fff; padding-bottom: 6px; overflow-wrap: anywhere;
  background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0% 2px no-repeat, linear-gradient(rgba(255,255,255,.22), rgba(255,255,255,.22)) 0 100% / 100% 1px no-repeat;
  transition: background-size .5s var(--ease);
}
.big-mail:hover, .big-mail:focus-visible { background-size: 100% 2px, 100% 1px; }
.copy {
  display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 14px; border-radius: 8px; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, .2); background: rgba(255, 255, 255, .06); color: #e4e4e7; font-size: 12.5px;
  transition: background-color .2s, border-color .2s, transform .2s var(--ease);
}
.copy:hover { background: rgba(255, 255, 255, .12); border-color: rgba(255, 255, 255, .34); }
.copy:active { transform: scale(.97); }
.panel :focus-visible { outline-color: #ff8a4c; }
.socials { margin-top: 40px; display: flex; flex-wrap: wrap; gap: 10px; }
.btn-line { border: 1px solid rgba(255, 255, 255, .18); color: #fff; background: rgba(255, 255, 255, .03); }
.btn-line:hover { background: rgba(255, 255, 255, .1); border-color: rgba(255, 255, 255, .34); }
@media (max-width: 760px) { .panel { border-radius: 16px; padding: 28px 22px 32px; } .socials .btn { flex: 1 1 calc(50% - 5px); } }
</style>
