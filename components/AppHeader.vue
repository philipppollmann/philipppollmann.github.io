<template>
  <header class="hdr" :class="{ 'is-scrolled': scrolled }">
    <a href="#home" class="hdr-mark" aria-label="Philipp Pollmann, back to top">
      <span class="mark-glyph" aria-hidden="true">P</span>
      <span class="mark-word">Pollmann</span>
    </a>

    <nav class="seg glass" aria-label="Primary" @mouseleave="moveTo(activeIdx)">
      <span class="seg-pill" aria-hidden="true" :style="pillStyle"></span>
      <a v-for="(item, i) in navItems"
         :key="item.id"
         :ref="el => { if (el) linkEls[i] = el }"
         :href="`#${item.id}`"
         class="seg-link"
         :class="{ active: activeIdx === i }"
         :aria-current="activeIdx === i ? 'true' : undefined"
         @mouseenter="moveTo(i)"
         @focus="moveTo(i)">{{ item.label }}</a>
    </nav>

    <a href="#contact" class="btn btn-solid hdr-cta" aria-label="Get in touch">
      <span class="hdr-cta-label">Get in touch</span>
      <span class="arrow-disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
    </a>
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
const scrolled = ref(false);
const pill = reactive({ x: 0, w: 0, show: false });
const pillStyle = computed(() => `transform: translateX(${pill.x}px); width: ${pill.w}px; opacity: ${pill.show ? 1 : 0}`);

function moveTo(i) {
  const el = linkEls[i];
  if (i < 0 || !el) { pill.show = false; return; }
  pill.x = el.offsetLeft;
  pill.w = el.offsetWidth;
  pill.show = true;
}

function onScroll() {
  scrolled.value = window.scrollY > 40;
  let idx = -1;
  navItems.forEach((n, i) => {
    const s = document.getElementById(n.id);
    if (!s) return;
    const r = s.getBoundingClientRect();
    if (r.top <= 160 && r.bottom >= 160) idx = i;
  });
  if (idx !== activeIdx.value) { activeIdx.value = idx; moveTo(idx); }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
});
</script>

<style scoped>
.hdr {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 20px var(--edge);
  animation: navIn .9s var(--ease) both;
  transition: padding .3s var(--ease-state);
}
.hdr::before {
  content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0;
  background: linear-gradient(180deg, rgba(10, 9, 8, 0.85), rgba(10, 9, 8, 0));
  transition: opacity .3s var(--ease-state);
}
.hdr.is-scrolled { padding-top: 14px; padding-bottom: 14px; }
.hdr.is-scrolled::before { opacity: 1; }
@keyframes navIn { from { opacity: 0; transform: translateY(-14px); } }

.hdr-mark { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 500; letter-spacing: -0.02em; }
.mark-glyph {
  width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
  font-family: var(--serif); font-style: italic; font-size: 20px; line-height: 1;
  border: 1px solid var(--line-2); color: var(--accent); padding-bottom: 2px;
}

.seg { position: relative; display: flex; align-items: center; padding: 4px; border-radius: 999px; }
.seg-pill {
  position: absolute; top: 4px; bottom: 4px; left: 0; border-radius: 999px; background: var(--ink);
  transition: transform .45s var(--ease), width .45s var(--ease), opacity .25s var(--ease-state);
}
.seg-link {
  position: relative; z-index: 1; padding: 9px 16px; border-radius: 999px;
  font-size: 13.5px; font-weight: 500; color: var(--ink-80);
  transition: color .3s var(--ease-state);
}
.seg-link:hover, .seg-link.active { color: #0a0908; }
.seg:not(:hover) .seg-link.active { color: #0a0908; }

.hdr-cta { min-height: 42px; }

@media (max-width: 760px) {
  .hdr { padding: 14px 16px; }
  .mark-word { display: none; }
  .mark-glyph { width: 40px; height: 40px; }
  .seg-link { padding: 9px 11px; font-size: 13px; }
  .hdr-cta { padding: 4px; min-height: 40px; }
  .hdr-cta-label { display: none; }
  .hdr-cta .arrow-disc { background: transparent; color: #0a0908; }
}
@media (max-width: 360px) { .seg-link { padding: 9px 8px; } }
</style>
