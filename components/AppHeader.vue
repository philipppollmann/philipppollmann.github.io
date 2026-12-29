<template>
  <header class="hdr">
    <a href="#main" class="skip">Skip to content</a>
    <div class="wrap hdr-inner">
      <a href="#top" class="hdr-name" aria-label="Philipp Pollmann, back to top"><span class="full">Philipp Pollmann</span><span class="short" aria-hidden="true">P. Pollmann</span></a>
      <nav class="hdr-nav" aria-label="Primary">
        <a v-for="(item, i) in navItems" :key="item.id" :href="`#${item.id}`"
           :aria-current="activeIdx === i ? 'true' : undefined">{{ item.label }}</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'cv', label: 'Career' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' }
];
const activeIdx = ref(-1);

function onScroll() {
  let idx = -1;
  navItems.forEach((n, i) => {
    const s = document.getElementById(n.id);
    if (!s) return;
    const r = s.getBoundingClientRect();
    if (r.top <= 140 && r.bottom >= 140) idx = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = navItems.length - 1;
  activeIdx.value = idx;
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
