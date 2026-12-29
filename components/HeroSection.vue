<template>
  <section id="home" ref="root" class="hero" aria-labelledby="hero-title" @pointermove="onMove" @pointerleave="pointer = false">
    <div class="hero-bg" aria-hidden="true">
      <div class="dots"></div>
      <div ref="hi" class="dots dots-hi"></div>
    </div>

    <div class="wrap hero-inner">
      <p class="pill rise" style="--d:.1s"><span class="pulse" aria-hidden="true"></span>Product Owner &amp; Platform Engineer<span class="pill-at">at Deutsche Telekom</span></p>

      <h1 id="hero-title" class="hero-title">
        <span class="line"><span style="--d:.16s">Philipp</span></span>
        <span class="line"><span style="--d:.26s">Pollmann</span></span>
      </h1>

      <div class="hero-foot">
        <p class="hero-lede rise" style="--d:.42s">
          Platform engineer at Deutsche Telekom. I build internal developer platforms and run
          open-source AI on Kubernetes, and care as much about how things feel as how they work.
        </p>
        <div class="hero-ctas rise" style="--d:.5s">
          <a href="#contact" class="btn btn-dark">Get in touch<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
          <a href="#cv" class="btn btn-ghost">View my CV</a>
        </div>
        <p class="hint rise" style="--d:.58s" aria-hidden="true">
          <span>Press</span><kbd class="kbd">1</kbd><span class="hint-dash">–</span><kbd class="kbd">4</kbd><span>to jump around,</span><kbd class="kbd">C</kbd><span>to say hi</span>
        </p>
      </div>

      <div class="term rise" style="--d:.36s" role="img" :aria-label="termLabel">
        <div class="term-bar" aria-hidden="true">
          <span class="term-dots"><i></i><i></i><i></i></span>
          <span class="term-title">philipp@cologne: ~</span>
          <span class="term-shell">zsh</span>
        </div>
        <div class="term-body" aria-hidden="true">
          <div v-for="(row, i) in rows" :key="i" class="term-row" :class="[row.kind, row.tone, { on: isOn(i) }]">
            <template v-if="row.kind === 'cmd'"><span class="ps">$</span> {{ row.text.slice(0, shown[i]) }}<span v-if="active === i" class="caret"></span></template>
            <template v-else>{{ row.text }}</template>
          </div>
          <div class="term-row cmd" :class="{ on: done }"><span class="ps">$</span> <span v-if="done" class="caret blink"></span></div>
        </div>
      </div>
    </div>

    <div class="wrap hero-bar rise" style="--d:.7s">
      <span class="bar-item">Cologne, Germany<span class="bar-dim"> · 50.94° N, 6.96° E</span></span>
      <a href="#about" class="scroll-cue" aria-label="Scroll to About"><span class="cue-line" aria-hidden="true"></span></a>
      <span class="bar-item bar-right">Local time <span class="bar-time">{{ time }}</span></span>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const rows = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'philipp · product owner & platform engineer' },
  { kind: 'cmd', text: 'kubectl get team -n innovation-platform' },
  { kind: 'out', text: 'NAME               READY   MODE', tone: 'dim' },
  { kind: 'out', text: 'devops-engineers   7/7     hands-on' },
  { kind: 'cmd', text: 'echo $LOCATION' },
  { kind: 'out', text: 'Cologne, Germany' },
  { kind: 'cmd', text: 'tfdiff --dev ./env/dev --prod ./env/prod' },
  { kind: 'out', text: 'Comparing dev -> prod', tone: 'hot' }
];
const termLabel = 'Terminal: whoami — Philipp, product owner and platform engineer; a team of seven DevOps engineers; based in Cologne; running tfdiff.';

const shown = ref(rows.map(() => 0));
const active = ref(-1);
const done = ref(false);
const time = ref('--:--');
const root = ref(null);
const hi = ref(null);
const pointer = ref(false);

function isOn(i) { return rows[i].kind === 'cmd' ? (shown.value[i] > 0 || active.value === i) : shown.value[i] > 0; }

let alive = true;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function play() {
  await sleep(900);
  for (let i = 0; i < rows.length && alive; i++) {
    const row = rows[i];
    if (row.kind === 'cmd') {
      active.value = i;
      await sleep(320);
      for (let c = 1; c <= row.text.length && alive; c++) {
        shown.value[i] = c;
        await sleep(22 + Math.random() * 34);
      }
      await sleep(260);
    } else {
      active.value = -1;
      shown.value[i] = 1;
      await sleep(90);
    }
  }
  active.value = -1;
  done.value = true;
}

/* the dot field: an orange light that follows the cursor, drifts when idle */
let raf = 0, io = null, visible = true, tick = 0;
let x = 0, y = 0, tx = 0, ty = 0;
function onMove(e) {
  const r = root.value.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top; pointer.value = true;
}
function frame(t) {
  raf = 0;
  const el = root.value;
  if (!el || !visible) return;
  if (!pointer.value) {
    const w = el.offsetWidth, h = el.offsetHeight;
    tx = w * (0.72 + 0.16 * Math.sin(t / 4200));
    ty = h * (0.42 + 0.18 * Math.sin(t / 3100 + 1));
  }
  x += (tx - x) * 0.08; y += (ty - y) * 0.08;
  if (hi.value) { hi.value.style.setProperty('--mx', `${x.toFixed(1)}px`); hi.value.style.setProperty('--my', `${y.toFixed(1)}px`); }
  const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
  el.style.setProperty('--p', p.toFixed(4));
  raf = requestAnimationFrame(frame);
}

function clock() {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
  time.value = f.format(new Date());
}

onMounted(() => {
  clock(); tick = setInterval(clock, 15000);
  const el = root.value;
  x = tx = el.offsetWidth * 0.72; y = ty = el.offsetHeight * 0.42;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = rows.map(r => (r.kind === 'cmd' ? r.text.length : 1));
    done.value = true;
    if (hi.value) { hi.value.style.setProperty('--mx', `${x}px`); hi.value.style.setProperty('--my', `${y}px`); }
    return;
  }
  play();
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
  io.observe(el);
  raf = requestAnimationFrame(frame);
});
onUnmounted(() => { alive = false; cancelAnimationFrame(raf); clearInterval(tick); if (io) io.disconnect(); });
</script>

<style scoped>
.hero { --p: 0; position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; padding-top: 64px; overflow: hidden; isolation: isolate; }

.hero-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; transform: translate3d(0, calc(var(--p) * 10vh), 0); }
.hero-bg::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 30%; background: linear-gradient(180deg, rgba(250, 250, 250, 0), var(--bg)); }
.dots {
  position: absolute; inset: 0;
  background-image: radial-gradient(circle at 1px 1px, #c6c6cd 1px, transparent 1.6px);
  background-size: 24px 24px; background-position: -1px -1px; background-repeat: repeat;
  -webkit-mask-image: radial-gradient(110% 85% at 72% 38%, #000 0%, rgba(0, 0, 0, .5) 45%, transparent 78%);
  mask-image: radial-gradient(110% 85% at 72% 38%, #000 0%, rgba(0, 0, 0, .5) 45%, transparent 78%);
  animation: dotsIn 1.4s .05s var(--ease) both;
}
.dots-hi {
  background-image: radial-gradient(circle at 1px 1px, var(--accent) 1.4px, transparent 1.9px);
  -webkit-mask-image: radial-gradient(240px circle at var(--mx, 70%) var(--my, 40%), #000 0%, rgba(0, 0, 0, .35) 45%, transparent 72%);
  mask-image: radial-gradient(240px circle at var(--mx, 70%) var(--my, 40%), #000 0%, rgba(0, 0, 0, .35) 45%, transparent 72%);
}
@keyframes dotsIn { from { opacity: 0; transform: scale(1.04); } }

.hero-inner {
  flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 450px);
  grid-template-areas: "pill pill" "title term" "foot term";
  column-gap: 56px; align-content: center; padding-top: clamp(32px, 7vh, 88px); padding-bottom: 48px;
  transform: translate3d(0, calc(var(--p) * -5vh), 0);
}

.pill {
  grid-area: pill; justify-self: start; margin-bottom: 28px;
  display: inline-flex; align-items: center; gap: 9px; padding: 6px 13px 6px 11px; border-radius: 999px;
  background: var(--surface); border: 1px solid var(--line-2); box-shadow: var(--shadow-card);
  font: 500 12.5px/1.3 var(--mono); color: var(--ink-2);
}
.pill-at { color: var(--muted); margin-left: -2px; }
.pill-at::before { content: " "; }
.pulse { position: relative; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); flex: none; }
.pulse::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 1.5px solid var(--accent); opacity: 0; animation: ping 2.4s 1.2s var(--ease) infinite; }
@keyframes ping { 0% { opacity: .7; transform: scale(.5); } 70%, 100% { opacity: 0; transform: scale(1.5); } }

.hero-title {
  grid-area: title; align-self: end;
  font-weight: 700; font-size: clamp(3.6rem, 9.6vw, 9.4rem); line-height: .9; letter-spacing: -0.058em; color: var(--ink);
}
.hero-title .line { display: block; overflow: hidden; padding: 0 .08em .1em 0; margin-bottom: -.1em; }
.hero-title .line > span { display: inline-block; animation: lineUp 1s var(--ease) both; animation-delay: var(--d); }
@keyframes lineUp { from { transform: translate3d(0, 105%, 0); } }

.hero-foot { grid-area: foot; margin-top: clamp(28px, 4vh, 44px); }
.hero-lede { max-width: 33rem; font-size: clamp(16.5px, 1.25vw, 18.5px); line-height: 1.55; color: var(--muted); }
.hero-ctas { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 10px; }
.hint { margin-top: 22px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font: 500 12.5px/1.4 var(--mono); color: var(--faint); }
.hint-dash { margin: 0 -2px; }

/* terminal: types his role, line by line */
.term {
  grid-area: term; align-self: center; width: 100%;
  background: var(--surface); border: 1px solid var(--line-2); border-radius: 12px; overflow: hidden;
  box-shadow: 0 1px 0 rgba(11, 11, 12, .03), 0 30px 70px -30px rgba(11, 11, 12, .28), 0 8px 20px -12px rgba(11, 11, 12, .1);
}
.term-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 38px; padding: 0 14px; border-bottom: 1px solid var(--line); background: var(--surface-2); }
.term-dots { display: inline-flex; gap: 6px; }
.term-dots i { width: 10px; height: 10px; border-radius: 50%; background: #d9d9de; }
.term-title { font: 500 12px/1 var(--mono); color: var(--muted); }
.term-shell { justify-self: end; font: 500 11px/1 var(--mono); color: var(--faint); padding: 3px 6px; border: 1px solid var(--line-2); border-radius: 4px; }
.term-body { padding: 16px 18px 18px; font: 400 13px/1.8 var(--mono); color: var(--ink-2); }
.term-row { white-space: pre-wrap; word-break: break-word; min-height: 1.8em; visibility: hidden; }
.term-row.on { visibility: visible; }
.term-row.out { color: var(--muted); }
.term-row.out.on { animation: outIn .3s var(--ease) both; }
.term-row.dim { color: var(--faint); }
.term-row.hot { color: var(--accent-ink); }
.term-row.cmd { color: var(--ink); }
.ps { color: var(--accent-ink); font-weight: 500; }
.caret { display: inline-block; width: .58em; height: 1.15em; margin-left: 1px; vertical-align: -.2em; background: var(--accent); }
.caret.blink { animation: blink 1.05s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
@keyframes outIn { from { opacity: 0; transform: translate3d(-4px, 0, 0); } }

.hero-bar {
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px;
  padding-top: 14px; padding-bottom: 18px; border-top: 1px solid var(--line);
  font: 500 12px/1.4 var(--mono); color: var(--muted);
}
.bar-dim { color: var(--faint); }
.bar-right { justify-self: end; }
.bar-time { color: var(--ink); font-variant-numeric: tabular-nums; }
.scroll-cue { display: block; width: 44px; height: 44px; position: relative; }
.cue-line { position: absolute; left: 50%; top: 6px; bottom: 6px; width: 1px; background: var(--line-2); overflow: hidden; }
.cue-line::after { content: ""; position: absolute; left: 0; top: 0; width: 1px; height: 40%; background: var(--ink); animation: fall 2s var(--ease-soft) infinite; }
@keyframes fall { from { transform: translateY(-110%); } to { transform: translateY(260%); } }

.rise { animation: rise .8s var(--ease) both; animation-delay: var(--d, 0s); }
@keyframes rise { from { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(4px); } }

@media (hover: none) { .hint { display: none; } }
@media (max-width: 999px) {
  .hero-inner { grid-template-columns: minmax(0, 1fr); grid-template-areas: "pill" "title" "foot" "term"; padding-top: 36px; }
  .term { margin-top: 44px; max-width: 560px; }
}
@media (max-width: 760px) {
  .hero { padding-top: 60px; }
  .hero-title { font-size: clamp(3.3rem, 18.5vw, 5.4rem); }
  .pill { font-size: 11.5px; margin-bottom: 22px; }
  .pill-at { display: none; }
  .term-body { font-size: 11.5px; padding: 14px; }
  .hero-ctas .btn { flex: 1 1 auto; }
  .hint { display: none; }
  .hero-bar { grid-template-columns: 1fr auto; font-size: 11px; }
  .bar-dim, .scroll-cue { display: none; }
}
</style>
