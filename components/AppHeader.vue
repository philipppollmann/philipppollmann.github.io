<template>
  <a href="#main" class="skip">Skip to content</a>
  <header class="hdr" :class="{ 'is-solid': solid, 'is-hidden': hidden }" @focusin="hidden = false">
    <a href="#home" class="hdr-mark" aria-label="Philipp Pollmann, back to top">
      <span class="mark-full" aria-hidden="true">Philipp Pollmann</span>
      <span class="mark-short" aria-hidden="true">P<i>P</i></span>
    </a>

    <nav class="nav" aria-label="Primary" @mouseleave="moveTo(activeIdx)">
      <a v-for="(item, i) in navItems"
         :key="item.id"
         :ref="el => { if (el) linkEls[i] = el }"
         :href="`#${item.id}`"
         class="nav-link"
         :class="{ active: activeIdx === i }"
         :aria-current="activeIdx === i ? 'true' : undefined"
         @mouseenter="moveTo(i)"
         @focus="moveTo(i)">{{ item.label }}</a>
      <span class="nav-line" aria-hidden="true" :style="lineStyle"></span>
    </nav>

    <a href="#contact" class="btn btn-accent hdr-cta" aria-label="Get in touch">
      <span class="hdr-cta-label">Get in touch</span>
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
    </a>
    <span class="hdr-progress" aria-hidden="true" :style="`transform: scaleX(${progress})`"></span>
  </header>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'cv', label: 'Career' },
  { id: 'projects', label: 'Code' },
  { id: 'life', label: 'Life' }
];

const linkEls = [];
const activeIdx = ref(-1);
const solid = ref(false);
const hidden = ref(false);
const progress = ref(0);
const line = reactive({ x: 0, w: 0, show: false });
const lineStyle = computed(() => `transform: translateX(${line.x}px) scaleX(${line.show ? 1 : 0}); width: ${line.w}px`);

function moveTo(i) {
  const el = linkEls[i];
  if (i < 0 || !el) { line.show = false; return; }
  const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
  line.x = el.offsetLeft + pad;
  line.w = Math.max(0, el.offsetWidth - pad * 2);
  line.show = true;
}

let lastY = 0;
let raf = 0;
function update() {
  raf = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  solid.value = y > vh * 0.6;
  lastY = y;
  const max = document.documentElement.scrollHeight - vh;
  progress.value = max > 0 ? Math.min(1, y / max) : 0;
  let idx = -1;
  navItems.forEach((n, i) => {
    const s = document.getElementById(n.id);
    if (!s) return;
    const r = s.getBoundingClientRect();
    if (r.top <= 160 && r.bottom >= 160) idx = i;
  });
  if (idx !== activeIdx.value) { activeIdx.value = idx; moveTo(idx); }
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  cancelAnimationFrame(raf);
});
</script>

<style scoped>
.hdr {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 22px var(--edge);
  border-bottom: 1px solid transparent;
  animation: navIn 1.1s .15s var(--ease) both;
  transition: transform .6s var(--ease), padding .45s var(--ease), background-color .45s var(--ease-state), border-color .45s var(--ease-state);
}
/* solid, opaque bar once you leave the hero: nothing shows through */
.hdr.is-solid { background: var(--bg); border-bottom-color: var(--line); padding-top: 12px; padding-bottom: 12px; animation: dropIn .8s var(--ease) both; }
@keyframes dropIn { from { transform: translate3d(0, -100%, 0); } }
.hdr.is-hidden { transform: translate3d(0, -110%, 0); }
@keyframes navIn { from { opacity: 0; transform: translate3d(0, -100%, 0); } }

.hdr-progress {
  position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--clay);
  transform-origin: 0 50%; opacity: 0; transition: opacity .4s var(--ease-state);
}
.hdr.is-solid .hdr-progress { opacity: .85; }

.hdr-mark { display: inline-flex; align-items: center; min-height: 44px; font-family: var(--serif); font-size: 21px; letter-spacing: -0.01em; color: var(--ink); }
.mark-short { display: none; font-size: 23px; letter-spacing: -0.06em; }
.mark-short i { font-style: normal; color: var(--clay); }

.nav { position: relative; display: flex; align-items: center; }
.nav-link {
  position: relative; padding: 12px; min-height: 44px; display: inline-flex; align-items: center;
  font-size: 14.5px; font-weight: 500; color: var(--ink-80); letter-spacing: .01em;
  transition: color .3s var(--ease-state);
}
.nav-link:hover, .nav-link.active { color: var(--ink); }
.nav-line {
  position: absolute; left: 0; bottom: 7px; height: 1px; background: var(--clay); transform-origin: 0 50%;
  transition: transform .55s var(--ease), width .55s var(--ease);
}

.hdr-cta { min-height: 44px; padding: 10px 18px; }

@media (max-width: 760px) {
  .hdr { padding: 12px 14px; }
  .hdr.is-solid { padding-top: 8px; padding-bottom: 8px; }
  .mark-full { display: none; }
  .mark-short { display: inline; }
  .nav-link { padding: 12px 9px; font-size: 14px; }
  .hdr-cta { width: 44px; padding: 0; }
  .hdr-cta-label { display: none; }
}
@media (max-width: 360px) { .nav-link { padding: 12px 6px; } }
</style>
