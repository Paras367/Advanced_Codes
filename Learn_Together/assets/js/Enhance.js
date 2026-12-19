// Enhance.js


(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $$ = s => document.querySelectorAll(s);


  const pre = document.createElement('div');
  pre.id = 'pre';
  pre.innerHTML = '<b>EduVibe</b><i><span></span><span></span><span></span></i>';
  document.body.prepend(pre);
  const hide = () => setTimeout(() => {
    document.body.classList.add('ready');
    pre.classList.add('done');
    setTimeout(() => pre.remove(), 700);
  }, 350);
  document.readyState === 'complete' ? hide() : addEventListener('load', hide);
  setTimeout(() => document.body.classList.add('ready'), 4000); // safety net


  const hero = document.querySelector('.hero');
  if (hero && !rm) {
    hero.insertAdjacentHTML('afterbegin', '<div class="aurora"><i></i><i></i><i></i></div><div class="floats"></div>');
    const fl = hero.querySelector('.floats');
    ['📚', '✏️', '🎓', '🪔', '⭐', '📖', '🖍️', '💡'].forEach((e, i) => {
      const s = document.createElement('span');
      s.className = 'floaty';
      s.textContent = e;
      s.style.cssText = `--x:${(i * 13 + 7) % 95}%;--d:${12 + i * 2}s;--dl:${-i * 2}s;--s:${1.3 + (i % 3) * .5}rem;--dx:${(i % 2 ? -1 : 1) * (20 + i * 6)}px`;
      fl.append(s);
    });
  }
  const hp = document.querySelector('.hero p');
  if (hp) {
    hp.insertAdjacentHTML('beforebegin', '<div class="rot">Built for <b>students</b></div>');
    const b = document.querySelector('.rot b'), w = ['students', 'teachers', 'curious minds', 'everyone'];
    let k = 0;
    if (!rm) setInterval(() => {
      b.classList.add('out');
      setTimeout(() => { b.textContent = w[++k % w.length]; b.classList.remove('out'); }, 400);
    }, 2400);
  }


  if (fine && !rm) {
    const ring = document.createElement('div'), dot = document.createElement('div');
    ring.className = 'cur'; dot.className = 'cur-dot';
    document.body.append(ring, dot);
    let x = 0, y = 0, rx = 0, ry = 0;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate3d(${x}px,${y}px,0)`; });
    (function loop() {
      rx += (x - rx) * .15; ry += (y - ry) * .15;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', e => ring.classList.toggle('big', !!e.target.closest('a,button,summary,.track img,input,textarea')));

    $$('.btn,.uiverse-btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
      });
      b.addEventListener('pointerleave', () => b.style.translate = '');
    });
  }


  $$('.btn').forEach(b => b.addEventListener('click', e => {
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), el = document.createElement('span');
    el.className = 'rip';
    el.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.append(el);
    setTimeout(() => el.remove(), 600);
  }));


  $$('.quote,.post,.info div').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));


  if (!rm) {
    const cv = document.createElement('canvas'), cx = cv.getContext('2d');
    cv.id = 'cf';
    document.body.append(cv);
    const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
    size(); addEventListener('resize', size);
    let ps = [], run = false;
    const cols = ['#f8961e', '#ffffff', '#2e8b57', '#90be6d', '#e53935'];
    const tick = () => {
      cx.clearRect(0, 0, cv.width, cv.height);
      ps = ps.filter(p => p.l > 0);
      ps.forEach(p => {
        p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= .011;
        cx.save(); cx.globalAlpha = Math.max(p.l, 0); cx.translate(p.x, p.y); cx.rotate(p.r);
        cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
      });
      if (ps.length) requestAnimationFrame(tick); else { run = false; cx.clearRect(0, 0, cv.width, cv.height); }
    };
    const burst = (ox, oy) => {
      for (let i = 0; i < 110; i++) {
        const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 9;
        ps.push({ x: ox, y: oy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % 5], l: 1 });
      }
      if (!run) { run = true; tick(); }
    };
    $$('.uiverse-btn').forEach(b => {
      let was = false;
      new MutationObserver(() => {
        const now = b.classList.contains('sent');
        if (now && !was) { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); }
        was = now;
      }).observe(b, { attributes: true, attributeFilter: ['class'] });
    });
  }
})();
