<template>
  <a href="#main" class="skip">Skip to content</a>
  <header class="hdr" :class="{ scrolled }">
    <div class="hdr-in">
      <a href="#home" class="hdr-mark" aria-label="Philipp Pollmann, back to top">
        <span class="mark-box" aria-hidden="true">P</span>
        <span class="mark-full" aria-hidden="true">Philipp Pollmann</span>
      </a>

      <nav class="nav" aria-label="Primary" @mouseleave="moveTo(activeIdx)">
        <a v-for="(item, i) in navItems"
           :key="item.id"
           :ref="el => { if (el) linkEls[i] = el }"
           :href="`#${item.id}`"
           class="nav-link"
           :class="{ active: activeIdx === i }"
           :aria-current="activeIdx === i ? 'true' : undefined"
           :aria-keyshortcuts="String(i + 1)"
           @mouseenter="moveTo(i)"
           @focus="moveTo(i)"><span class="nav-label">{{ item.label }}</span><kbd class="kbd nav-kbd" aria-hidden="true">{{ i + 1 }}</kbd></a>
        <span class="nav-line" aria-hidden="true" :style="lineStyle"></span>
      </nav>

      <a href="#contact" class="btn btn-dark hdr-cta" aria-label="Get in touch" aria-keyshortcuts="c">
        <span class="hdr-cta-label">Get in touch</span>
        <kbd class="kbd kbd-dark hdr-kbd" aria-hidden="true">C</kbd>
        <svg class="hdr-cta-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
      </a>
    </div>
    <span class="hdr-progress" aria-hidden="true" :style="`transform: scaleX(${progress})`"></span>
  </header>
  <div class="toast" :class="{ show: toast.show }" role="status" aria-live="polite">
    <kbd class="kbd kbd-dark">{{ toast.key }}</kbd><span>{{ toast.label }}</span>
  </div>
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
const progress = ref(0);
const line = reactive({ x: 0, w: 0, show: false });
const lineStyle = computed(() => `transform: translateX(${line.x}px) scaleX(${line.show ? 1 : 0}); width: ${line.w}px`);
const toast = reactive({ show: false, key: '', label: '' });
let toastT = 0;

function moveTo(i) {
  const el = linkEls[i];
  if (i < 0 || !el) { line.show = false; return; }
  const label = el.querySelector('.nav-label');
  line.x = el.offsetLeft + (label ? label.offsetLeft : 0);
  line.w = label ? label.offsetWidth : el.offsetWidth;
  line.show = true;
}

let raf = 0;
function update() {
  raf = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  scrolled.value = y > 8;
  const max = document.documentElement.scrollHeight - vh;
  progress.value = max > 0 ? Math.min(1, y / max) : 0;
  let idx = -1;
  navItems.forEach((n, i) => {
    const s = document.getElementById(n.id);
    if (!s) return;
    const r = s.getBoundingClientRect();
    if (r.top <= 140 && r.bottom >= 140) idx = i;
  });
  if (idx !== activeIdx.value) { activeIdx.value = idx; moveTo(idx); }
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

/* signature: the whole page is keyboard-addressable, like a product */
function jump(id, key, label) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  toast.key = key; toast.label = label; toast.show = true;
  clearTimeout(toastT);
  toastT = setTimeout(() => { toast.show = false; }, 1500);
  return true;
}
function onKey(e) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  const t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  const k = (e.key || '').toLowerCase();
  const n = parseInt(k, 10);
  let ok = false;
  if (n >= 1 && n <= navItems.length) ok = jump(navItems[n - 1].id, k, `Jumped to ${navItems[n - 1].label}`);
  else if (k === 'c') ok = jump('contact', 'C', 'Jumped to Contact');
  else if (k === '0') ok = jump('home', '0', 'Back to top');
  if (ok) e.preventDefault();
}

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
  clearTimeout(toastT);
});
</script>

<style scoped>
.hdr {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50; height: 64px;
  background: rgba(250, 250, 250, .9);
  -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px);
  border-bottom: 1px solid transparent;
  animation: navIn .7s .05s var(--ease) both;
  transition: border-color .25s var(--ease-state), background-color .25s var(--ease-state);
}
.hdr.scrolled { border-bottom-color: var(--line); background: rgba(255, 255, 255, .92); }
@keyframes navIn { from { opacity: 0; transform: translate3d(0, -12px, 0); } }
.hdr-in { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 0 var(--edge); }

.hdr-progress {
  position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--accent);
  transform-origin: 0 50%; opacity: 0; transition: opacity .3s var(--ease-state);
}
.hdr.scrolled .hdr-progress { opacity: 1; }

.hdr-mark { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-size: 15.5px; font-weight: 600; letter-spacing: -0.02em; color: var(--ink); }
.hdr-mark .mark-box { transition: transform .35s var(--ease); }
.hdr-mark:hover .mark-box { transform: rotate(-6deg); }

.nav { position: relative; display: flex; align-items: center; }
.nav-link {
  position: relative; display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 11px;
  font-size: 14.5px; font-weight: 500; color: var(--muted); transition: color .2s var(--ease-state);
}
.nav-link:hover, .nav-link.active { color: var(--ink); }
.nav-kbd { min-width: 18px; height: 18px; font-size: 10.5px; opacity: .75; transition: opacity .2s, border-color .2s, color .2s; }
.nav-link:hover .nav-kbd, .nav-link.active .nav-kbd { opacity: 1; color: var(--ink); border-color: #b4b4bc; }
.nav-line {
  position: absolute; left: 0; bottom: 6px; height: 1.5px; border-radius: 2px; background: var(--accent); transform-origin: 0 50%;
  transition: transform .45s var(--ease), width .45s var(--ease);
}

.hdr-cta { min-height: 38px; padding: 6px 8px 6px 14px; font-size: 14px; }
.hdr-cta-icon { display: none; }
.hdr-kbd { height: 20px; }

.toast {
  position: fixed; left: 50%; bottom: 24px; z-index: 60; display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 14px 9px 10px; border-radius: 10px; background: var(--ink); color: #fff; font: 500 13px/1 var(--mono);
  box-shadow: 0 16px 40px -12px rgba(11, 11, 12, .45);
  opacity: 0; transform: translate3d(-50%, 12px, 0) scale(.98); pointer-events: none;
  transition: opacity .2s var(--ease-state), transform .35s var(--ease);
}
.toast.show { opacity: 1; transform: translate3d(-50%, 0, 0); }

@media (hover: none), (max-width: 900px) { .nav-kbd, .hdr-kbd { display: none; } .nav-link { gap: 0; } }
@media (max-width: 760px) {
  .hdr { height: 60px; }
  .hdr-in { padding: 0 16px; gap: 8px; }
  .mark-full { display: none; }
  .nav-link { padding: 0 9px; font-size: 14px; }
  .hdr-cta { width: 44px; min-height: 44px; padding: 0; }
  .hdr-cta-label { display: none; }
  .hdr-cta-icon { display: block; }
}
@media (max-width: 360px) { .nav-link { padding: 0 6px; } }
</style>
