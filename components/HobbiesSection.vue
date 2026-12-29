<template>
  <section id="life" class="sec">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="label"><span class="sec-index"><b>05</b></span>&nbsp;/&nbsp;Beyond work</p>
        <div>
          <h2 class="h2">Off <span class="serif">the clock</span></h2>
          <p class="sec-lede">The things that keep me curious and balanced when I step away from the keyboard.</p>
        </div>
      </header>

      <div class="hobby-grid">
        <article class="hobby reveal hobby--wide" style="--d:0.06s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2.5M14 2v2.5M6 2v2.5"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg></span>
            <span class="hobby-no">01</span>
          </div>
          <h3 class="hobby-title">Coffee &amp; home barista</h3>
          <p class="hobby-desc">Dialing in beans, chasing the perfect espresso, slowly getting better at latte art. A small daily ritual I genuinely love.</p>
        </article>
        <article class="hobby reveal hobby--wide" style="--d:0.12s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 4 6 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-6-4-9.5s1.4-6.9 4-9.5Z"/></svg></span>
            <span class="hobby-no">02</span>
          </div>
          <h3 class="hobby-title">Travelling</h3>
          <p class="hobby-desc">Easily my favourite way to recharge. From spontaneous road trips to far-flung cities: new places, new cultures and new perspectives.</p>
        </article>
        <article class="hobby reveal" style="--d:0.00s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4.5c3-1.6 6 1.4 9 0 1.6-.7 3.2-.7 4.5-.2v8c-1.3-.5-2.9-.5-4.5.2-3 1.4-6-1.6-9 0"/></svg></span>
            <span class="hobby-no">03</span>
          </div>
          <h3 class="hobby-title">Formula 1</h3>
          <p class="hobby-desc">I rarely miss a race weekend: the engineering, the strategy, the tenths of a second. And yes, my heart's with Ferrari.</p>
        </article>
        <article class="hobby reveal" style="--d:0.06s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m12 7 4.1 3-1.6 4.8H9.5L7.9 10z"/></svg></span>
            <span class="hobby-no">04</span>
          </div>
          <h3 class="hobby-title">Football</h3>
          <p class="hobby-desc">On the pitch myself, and a loyal Fortuna Düsseldorf &amp; AC Milan fan. Forza!</p>
        </article>
        <article class="hobby reveal" style="--d:0.12s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="1.6"/><path d="M4 17l5 1 .9-1.8"/><path d="M15 21v-4l-4-3 1-6"/><path d="M7 12V9l5-1 3 3 3 1"/></svg></span>
            <span class="hobby-no">05</span>
          </div>
          <h3 class="hobby-title">Running</h3>
          <p class="hobby-desc">Clearing my head, one kilometer at a time.</p>
        </article>
        <article class="hobby reveal" style="--d:0.00s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg></span>
            <span class="hobby-no">06</span>
          </div>
          <h3 class="hobby-title">Road cycling</h3>
          <p class="hobby-desc">Long rides and endless horizons.</p>
        </article>
        <article class="hobby reveal" style="--d:0.06s">
          <div class="hobby-top">
            <span class="hobby-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M5.5 5.5a10 10 0 0 1 0 13"/><path d="M18.5 5.5a10 10 0 0 0 0 13"/></svg></span>
            <span class="hobby-no">07</span>
          </div>
          <h3 class="hobby-title">Padel tennis</h3>
          <p class="hobby-desc">Fast rallies, sharp angles, good company on court.</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hobby-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 700px) and (max-width: 1099px) { .hobby-grid { grid-template-columns: repeat(2, 1fr); } .hobby:last-child { grid-column: span 2; } }
@media (min-width: 1100px) { .hobby-grid { grid-template-columns: repeat(6, 1fr); } .hobby { grid-column: span 2; } .hobby--wide, .hobby:nth-last-child(-n+2) { grid-column: span 3; } }
.hobby {
  background: var(--surface); border-radius: 12px; padding: 26px 26px 30px; min-height: 220px;
  display: flex; flex-direction: column;
  box-shadow: inset 0 0 0 1px var(--line);
  transition: transform .4s var(--ease), box-shadow .3s var(--ease-state);
}
.hobby:hover { transform: translateY(-4px); box-shadow: inset 0 0 0 1px var(--line-2); }
.hobby--wide { background: var(--surface-2); }
.hobby-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: auto; padding-bottom: 36px; }
.hobby-icon { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--line-2); color: var(--accent); }
.hobby-no { font-size: 11.5px; letter-spacing: .16em; color: var(--faint); font-variant-numeric: tabular-nums; }
.hobby-title { font-size: 20px; font-weight: 500; letter-spacing: -0.025em; color: var(--ink); }
.hobby--wide .hobby-title { font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 30px; letter-spacing: -0.01em; }
.hobby-desc { margin-top: 8px; color: var(--muted); font-size: 15px; line-height: 1.55; max-width: 34ch; }
</style>
