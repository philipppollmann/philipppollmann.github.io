<template>
  <a href="#main" class="skip">Skip to content</a>
  <header class="hdr" :class="{ scrolled }">
    <div class="hdr-in">
      <a href="#home" class="hdr-mark" aria-label="Philipp Pollmann, back to top">Philipp Pollmann</a>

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

      <a href="#contact" class="btn btn-primary hdr-cta">Contact</a>
      <button ref="menuBtn" type="button" class="menu-btn" :aria-expanded="open" aria-controls="mobile-menu" @click="open = !open">{{ open ? 'Close' : 'Menu' }}</button>
    </div>
    <nav v-show="open" id="mobile-menu" class="mnav" aria-label="Mobile">
      <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" @click="open = false">{{ item.label }}</a>
      <a href="#contact" @click="open = false">Contact</a>
    </nav>
    <span class="hdr-progress" aria-hidden="true" :style="`transform: scaleX(${progress})`"></span>
  </header>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';

const navItems = [
  { id: 'role', label: 'Responsibilities' },
  { id: 'platform', label: 'Platform' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open source' }
];

const linkEls = [];
const activeIdx = ref(-1);
const scrolled = ref(false);
const open = ref(false);
const menuBtn = ref(null);
const onKey = (e) => { if (e.key === 'Escape' && open.value) { open.value = false; menuBtn.value?.focus(); } };
const progress = ref(0);
const line = reactive({ x: 0, w: 0, show: false });
const lineStyle = computed(() => `transform: translateX(${line.x}px) scaleX(${line.show ? 1 : 0}); width: ${line.w}px`);

function moveTo(i) {
  const el = linkEls[i];
  if (i < 0 || !el) { line.show = false; return; }
  line.x = el.offsetLeft + 12;
  line.w = el.offsetWidth - 24;
  line.show = true;
}

let raf = 0;
function update() {
  raf = 0;
  const y = window.scrollY;
  scrolled.value = y > 8;
  const max = document.documentElement.scrollHeight - window.innerHeight;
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
  window.addEventListener('keydown', onKey);
  update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(activeIdx.value));
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  window.removeEventListener('keydown', onKey);
  cancelAnimationFrame(raf);
});
</script>

<style scoped>
.hdr {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50; height: 72px;
  background: rgba(250, 250, 250, .86);
  -webkit-backdrop-filter: saturate(1.4) blur(14px); backdrop-filter: saturate(1.4) blur(14px);
  border-bottom: 1px solid transparent;
  animation: navIn .9s .1s var(--ease) both;
  transition: border-color .3s var(--ease-state), background-color .3s var(--ease-state);
}
.hdr.scrolled { border-bottom-color: var(--line); background: rgba(255, 255, 255, .9); }
@keyframes navIn { from { opacity: 0; transform: translate3d(0, -10px, 0); } }
.hdr-in { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 0 var(--edge); }

.hdr-progress {
  position: absolute; left: 0; right: 0; bottom: -1px; height: 1.5px; background: var(--accent);
  transform-origin: 0 50%; opacity: 0; transition: opacity .3s var(--ease-state);
}
.hdr.scrolled .hdr-progress { opacity: 1; }

.hdr-mark { display: inline-flex; align-items: center; min-height: 44px; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); }

.nav { position: relative; display: flex; align-items: center; margin-left: auto; }
.nav-link {
  position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px;
  font-size: 15px; font-weight: 500; color: var(--muted); transition: color .2s var(--ease-state);
}
.nav-link:hover, .nav-link.active { color: var(--ink); }
.nav-line {
  position: absolute; left: 0; bottom: 8px; height: 1.5px; background: var(--ink); transform-origin: 0 50%;
  transition: transform .5s var(--ease), width .5s var(--ease);
}
.hdr-cta { min-height: 40px; padding: 8px 16px; font-size: 14.5px; margin-left: 12px; }

.menu-btn, .mnav { display: none; }
@media (max-width: 860px) {
  .nav, .hdr-cta { display: none; }
  .hdr { height: 64px; }
  .menu-btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border: 1px solid var(--line-2); border-radius: var(--r); background: var(--surface); font-size: 15px; font-weight: 600; color: var(--ink); touch-action: manipulation; }
  .mnav { display: grid; position: absolute; top: 100%; left: 0; right: 0; padding: 8px var(--gutter) 20px; background: #fff; border-bottom: 1px solid var(--line-2); box-shadow: 0 24px 40px -28px rgba(18, 20, 23, .35); }
  .mnav a { display: flex; align-items: center; min-height: 52px; font-size: 19px; font-weight: 600; letter-spacing: -0.02em; color: var(--ink); border-top: 1px solid var(--line); }
  .mnav a:first-child { border-top: 0; }
}
</style>
