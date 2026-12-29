// Adds a `js` class (so reveals only hide content when JS runs), reveals
// elements once as they enter the viewport, and counts [data-to] numbers up once.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    root.classList.add('js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) { el.classList.add('in'); } else { io.observe(el); }
    });

    // count-up: the final value is server-rendered; the animation only enhances it
    const counters = document.querySelectorAll<HTMLElement>('[data-to]');
    const ease = (t: number) => 1 - Math.pow(1 - t, 4);
    const from = (el: HTMLElement) => Math.round(Number(el.dataset.to || 0) * 0.5);
    const run = (el: HTMLElement) => {
      const start = from(el);
      const to = Number(el.dataset.to || 0);
      const delay = Number(el.dataset.delay || 0);
      setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 1600);
          el.textContent = String(Math.round(start + (to - start) * ease(p)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, delay);
    };
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(e.target as HTMLElement); co.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    counters.forEach((el) => { el.textContent = String(from(el)); co.observe(el); });
  });
});
