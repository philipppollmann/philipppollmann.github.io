<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <div class="hero-media" aria-hidden="true">
      <video ref="vid" class="hero-video" :class="{ ready }"
             src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4"
             autoplay muted loop playsinline preload="auto"
             @loadeddata="ready = true"></video>
    </div>
    <div class="hero-scrim" aria-hidden="true"></div>

    <div class="hero-inner wrap">
      <div class="hero-top">
        <p class="label rise" style="--d:.25s"><span class="dot"></span>Open to new projects</p>
        <p class="label rise hero-clock" style="--d:.32s">Cologne, Germany<span class="clock" aria-label="Local time in Cologne">{{ time }}</span></p>
      </div>

      <h1 id="hero-title" class="hero-title">
        <span class="line"><span style="--d:.35s">Philipp</span></span>
        <span class="line"><span class="serif" style="--d:.47s">Pollmann</span></span>
      </h1>

      <div class="hero-body">
        <p class="hero-lede rise" style="--d:.7s">
          Platform engineer at Deutsche Telekom. I build internal developer platforms and run
          open-source AI on Kubernetes, and care as much about how things <em class="serif">feel</em> as how they work.
        </p>
        <div class="hero-ctas rise" style="--d:.85s">
          <a href="#contact" class="btn btn-solid">Get in touch<span class="arrow-disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></span></a>
          <a href="#cv" class="btn btn-ghost">View my CV</a>
        </div>
      </div>

      <div class="hero-bar rise" style="--d:1s">
        <span class="label">Product Owner &amp; Platform Engineer</span>
        <a href="#about" class="scroll-cue" aria-label="Scroll to About">
          <span class="label">Scroll</span>
          <span class="cue-disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span>
        </a>
        <span class="label hero-bar-right">Deutsche Telekom AG <span class="muted-2">· GSUS</span></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const ready = ref(false);
const time = ref('');
const vid = ref(null);
let timer;

const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' }).format(new Date());

onMounted(() => {
  time.value = fmt();
  timer = setInterval(() => { time.value = fmt(); }, 20000);
  const v = vid.value;
  if (v && v.readyState >= 2) ready.value = true;
  if (v && window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.hero { position: relative; min-height: 100vh; min-height: 100dvh; display: flex; overflow: hidden; isolation: isolate; }
.hero-media {
  position: absolute; top: 0; bottom: 0; left: 28%; right: -6%; z-index: -2;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 34%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 34%);
}
.hero-video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 72%;
  opacity: 0;
}
.hero-video.ready { animation: vidIn 1.8s var(--ease) both; }
@keyframes vidIn { from { opacity: 0; transform: scale(1.06); } to { opacity: .92; transform: scale(1); } }
.hero-scrim {
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background:
    linear-gradient(90deg, rgba(10, 9, 8, .72) 0%, rgba(10, 9, 8, .25) 55%, rgba(10, 9, 8, 0) 100%),
    linear-gradient(180deg, rgba(10, 9, 8, .5) 0%, rgba(10, 9, 8, 0) 26%, rgba(10, 9, 8, 0) 74%, #0a0908 100%);
}

.hero-inner { display: flex; flex-direction: column; padding-top: 112px; padding-bottom: 28px; min-height: inherit; }
.hero-top { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.clock { margin-left: 10px; color: var(--faint); font-variant-numeric: tabular-nums; min-width: 5ch; }

.hero-title {
  margin-top: clamp(40px, 9vh, 96px);
  font-size: clamp(3.6rem, 13vw, 10.5rem); line-height: .9; letter-spacing: -0.05em; font-weight: 500;
  text-shadow: 0 16px 38px rgba(0, 0, 0, .32);
}
.hero-title .line { display: block; overflow: hidden; padding: 0 .06em .08em 0; margin-bottom: -.08em; }
.hero-title .line > span { display: inline-block; animation: lineUp 1.05s var(--ease) both; animation-delay: var(--d); }
.hero-title .serif { color: var(--muted); letter-spacing: -0.03em; padding-left: .04em; }
@keyframes lineUp { from { transform: translateY(112%); } }

.hero-body { margin-top: clamp(28px, 4vh, 44px); display: flex; flex-direction: column; gap: 28px; max-width: 30rem; }
.hero-lede { font-size: clamp(16px, 1.25vw, 18px); line-height: 1.55; color: var(--ink-80); text-shadow: 0 2px 18px rgba(0, 0, 0, .42); }
.hero-lede .serif { color: var(--ink); font-size: 1.12em; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 10px; }

.hero-bar {
  margin-top: auto; padding-top: 20px; border-top: 1px solid var(--line);
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px;
}
.hero-bar-right { justify-self: end; }
.muted-2 { color: var(--faint); margin-left: .4em; }
.scroll-cue { display: inline-flex; align-items: center; gap: 12px; padding: 4px; border-radius: 999px; }
.cue-disc { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--ink); color: #0a0908; transition: transform .3s var(--ease); }
.scroll-cue:hover .cue-disc { transform: translateY(3px); }

.rise { animation: rise .9s var(--ease) both; animation-delay: var(--d, 0s); }
@keyframes rise { from { opacity: 0; transform: translateY(22px); filter: blur(8px); } }

@media (max-width: 760px) {
  .hero-inner { padding-top: 96px; padding-bottom: 22px; }
  .hero-media { left: -55%; right: -55%; top: 44%; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 30%); mask-image: linear-gradient(180deg, transparent 0%, #000 30%); }
  .hero-video { object-position: 50% 60%; }
  .hero-scrim { background: linear-gradient(180deg, rgba(10, 9, 8, .55) 0%, rgba(10, 9, 8, .15) 40%, rgba(10, 9, 8, .1) 70%, #0a0908 100%); }
  .hero-title { margin-top: 48px; font-size: clamp(3.4rem, 18vw, 5rem); }
  .hero-clock { display: none; }
  .hero-bar { grid-template-columns: 1fr auto; }
  .hero-bar > .label:first-child { display: none; }
  .scroll-cue { order: 2; }
  .hero-bar-right { justify-self: start; font-size: 10.5px; }
}
</style>
