
  /* hero video — instant play + glitch-free fade loop */
  (function(){
    const v = document.querySelector('.hero-video');
    if(!v) return;

    v.muted = true;
    v.setAttribute('playsinline','');
    v.removeAttribute('loop');          /* loop khud handle karenge taa-ke seam smooth ho */

    const FADE = 0.7;                   /* fade in/out seconds */

    const go = () => { const p = v.play(); if(p && p.catch) p.catch(()=>{}); };
    go();
    v.addEventListener('loadedmetadata', go);
    v.addEventListener('canplay', go);
    document.addEventListener('DOMContentLoaded', go);

    /* loop khatam hote hi clean restart */
    v.addEventListener('ended', () => { v.currentTime = 0; go(); });

    /* har frame pe opacity adjust → smooth fade out at end, fade in at start */
    function tick(){
      const d = v.duration;
      if (d && isFinite(d)) {
        const left = d - v.currentTime;
        let op = 1;
        if (left < FADE)               op = left / FADE;            /* aakhir mein fade out */
        else if (v.currentTime < FADE) op = v.currentTime / FADE;  /* shuru mein fade in */
        v.style.opacity = Math.max(0, Math.min(1, op)).toFixed(3);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* equalizer bars */
  (function(){
    const el = document.getElementById('equal');
    if(!el) return;
    for(let i=0;i<28;i++){
      const s = document.createElement('span');
      s.style.animationDelay = (Math.random()*1.4).toFixed(2)+'s';
      s.style.animationDuration = (1+Math.random()*0.9).toFixed(2)+'s';
      el.appendChild(s);
    }
  })();

  /* scroll reveal — repeats every time on scroll up & down */
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('in');
      else e.target.classList.remove('in');
    });
  },{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* animated counters — re-run every time they enter view */
  function runCount(el){
    if(el.dataset.running === '1') return;
    el.dataset.running = '1';
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec||0);
    const dur = 1400; const t0 = performance.now();
    function step(now){
      const p = Math.min((now-t0)/dur,1);
      const eased = 1-Math.pow(1-p,3);
      el.textContent = (target*eased).toFixed(dec);
      if(p<1){ requestAnimationFrame(step); }
      else { el.textContent = target.toFixed(dec); el.dataset.running = '0'; }
    }
    requestAnimationFrame(step);
  }
  const countIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) runCount(e.target);
    });
  },{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>countIO.observe(el));

  /* cursor spotlight on cards */
  document.querySelectorAll('.cap-card').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx',(e.clientX-r.left)+'px');
      card.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });
