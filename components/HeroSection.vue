<template>
  <section id="home" ref="root" class="hero" aria-labelledby="hero-title">
    <div class="hero-media" aria-hidden="true">
      <video ref="vid" class="hero-video" :class="{ ready }"
             src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261029_082855_33e4e0ed-977a-4046-8463-3e4e2a1d12ce.mp4"
             autoplay muted loop playsinline preload="auto"
             @loadeddata="ready = true" @canplay="ready = true"></video>
      <div class="hero-tint"></div>
    </div>
    <div class="hero-scrim" aria-hidden="true"></div>

    <div class="hero-inner wrap">
      <p class="label rise" style="--d:.35s">Cologne, Germany</p>

      <h1 id="hero-title" class="hero-title">
        <span class="line"><span style="--d:.45s">Philipp</span></span>
        <span class="line line-2"><span style="--d:.62s">Pollmann</span></span>
      </h1>

      <div class="hero-body">
        <p class="hero-lede rise" style="--d:.95s">
          Platform engineer at Deutsche Telekom. I build internal developer platforms and run
          open-source AI on Kubernetes, and care as much about how things feel as how they work.
        </p>
        <div class="hero-ctas rise" style="--d:1.1s">
          <a href="#contact" class="btn btn-solid">Get in touch<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
          <a href="#cv" class="btn btn-ghost">View my CV</a>
        </div>
      </div>

      <div class="hero-bar rise" style="--d:1.25s">
        <span class="label">Product Owner &amp; Platform Engineer</span>
        <a href="#about" class="scroll-cue" aria-label="Scroll to About">
          <span class="cue-line" aria-hidden="true"></span>
        </a>
        <span class="label hero-bar-right">Deutsche Telekom AG <span class="faint">· GSUS</span></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const ready = ref(false);
const vid = ref(null);
const root = ref(null);
let raf = 0;

function paint() {
  raf = 0;
  const el = root.value;
  if (!el) return;
  const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
  el.style.setProperty('--p', p.toFixed(4));
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

onMounted(() => {
  const v = vid.value;
  if (v && v.readyState >= 2) ready.value = true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { if (v) v.pause(); return; }
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onUnmounted(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); });
</script>

<style scoped>
.hero { --p: 0; position: relative; min-height: 100vh; min-height: 100dvh; display: flex; overflow: hidden; isolation: isolate; background: var(--bg); }

/* media: slow parallax on scroll, slow drift while idle */
.hero-media {
  position: absolute; inset: -4% 0; z-index: -3;
  transform: translate3d(0, calc(var(--p) * 16vh), 0);
  will-change: transform;
}
.hero-video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 46%;
  opacity: 0; transform: scale(1.14);
  filter: saturate(.55) brightness(.6) contrast(1.08);
}
.hero-video.ready { animation: vidIn 2.8s var(--ease) both, drift 36s 2.8s ease-in-out infinite alternate; }
@keyframes vidIn { from { opacity: 0; transform: scale(1.14); } to { opacity: 1; transform: scale(1.04); } }
@keyframes drift { from { transform: scale(1.04); } to { transform: scale(1.1) translate3d(-1.2%, 0, 0); } }
/* bottle-green colour grade over the grey lake */
.hero-tint { position: absolute; inset: 0; background: #12382a; mix-blend-mode: color; opacity: .55; }
.hero-scrim {
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background:
    linear-gradient(90deg, rgba(12, 21, 17, .78) 0%, rgba(12, 21, 17, .35) 48%, rgba(12, 21, 17, .05) 100%),
    linear-gradient(180deg, rgba(12, 21, 17, .55) 0%, rgba(12, 21, 17, 0) 22%, rgba(12, 21, 17, .2) 60%, #0c1511 100%);
}

.hero-inner {
  display: flex; flex-direction: column; padding-top: 124px; padding-bottom: 28px; min-height: inherit;
  opacity: calc(1 - var(--p) * 1.25);
  transform: translate3d(0, calc(var(--p) * -7vh), 0);
}

.hero-title {
  margin-top: auto;
  font-family: var(--serif); font-weight: 400;
  font-size: clamp(4rem, 12.6vw, 11.6rem); line-height: .9; letter-spacing: -0.035em;
  text-shadow: 0 18px 48px rgba(0, 0, 0, .35);
}
.hero-title .line { display: block; overflow: hidden; padding: 0 .06em .1em 0; margin-bottom: -.1em; }
.hero-title .line > span { display: inline-block; animation: lineUp 1.4s var(--ease) both; animation-delay: var(--d); }
.hero-title .line-2 { padding-left: .9em; }
@keyframes lineUp { from { transform: translate3d(0, 112%, 0) rotate(1.5deg); } }

.hero-body { margin-top: clamp(28px, 4vh, 48px); display: grid; grid-template-columns: 1fr; gap: 28px; align-items: end; }
@media (min-width: 1000px) { .hero-body { grid-template-columns: minmax(0, 31rem) 1fr; } .hero-ctas { justify-self: end; } }
.hero-lede { font-size: clamp(16.5px, 1.3vw, 19px); line-height: 1.6; color: var(--ink-80); text-shadow: 0 2px 18px rgba(0, 0, 0, .45); }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 10px; }

.hero-bar {
  margin-top: clamp(32px, 5vh, 56px); padding-top: 20px; border-top: 1px solid var(--line-2);
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px;
}
.hero-bar-right { justify-self: end; }
.faint { color: var(--faint); margin-left: .35em; }

/* scroll cue: a hairline that keeps falling */
.scroll-cue { display: block; width: 44px; height: 44px; position: relative; }
.cue-line { position: absolute; left: 50%; top: 4px; bottom: 4px; width: 1px; background: var(--line-2); overflow: hidden; }
.cue-line::after { content: ""; position: absolute; left: 0; top: 0; width: 1px; height: 40%; background: var(--ink); animation: fall 2.4s var(--ease-soft) infinite; }
@keyframes fall { from { transform: translateY(-110%); } to { transform: translateY(260%); } }

.rise { animation: rise 1.1s var(--ease) both; animation-delay: var(--d, 0s); }
@keyframes rise { from { opacity: 0; transform: translate3d(0, 18px, 0); filter: blur(6px); } }

@media (max-width: 760px) {
  .hero-inner { padding-top: 104px; padding-bottom: 20px; }
  .hero-video { object-position: 58% 50%; }
  .hero-scrim { background: linear-gradient(180deg, rgba(12, 21, 17, .6) 0%, rgba(12, 21, 17, .1) 30%, rgba(12, 21, 17, .45) 62%, #0c1511 100%); }
  .hero-title { font-size: clamp(3.5rem, 19vw, 5.4rem); }
  .hero-title .line-2 { padding-left: .5em; }
  .hero-bar { grid-template-columns: 1fr auto; }
  .hero-bar > .label:first-child { display: none; }
  .scroll-cue { order: 2; }
  .hero-bar-right { justify-self: start; font-size: 11px; }
  .hero-ctas .btn { flex: 1 1 auto; }
}
</style>
