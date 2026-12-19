/* pro.js*/
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');

  const root = document.documentElement;
  const tb = document.createElement('button');
  tb.className = 'theme-btn';
  tb.setAttribute('aria-label', 'Toggle dark mode');
  $('#panel').append(tb);
  const setTheme = d => {
    root.dataset.theme = d ? 'dark' : 'light';
    tb.innerHTML = `<i class="fa-solid fa-${d ? 'sun' : 'moon'}"></i>`;
    try { localStorage.setItem('ev-theme', d ? 'dark' : 'light'); } catch {}
  };
  let saved = null;
  try { saved = localStorage.getItem('ev-theme'); } catch {}
  setTheme(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  tb.onclick = () => setTheme(root.dataset.theme !== 'dark');


  $('.menu').insertAdjacentHTML('beforeend', '<li><a href="#subjects">Subjects</a></li><li><a href="#study">Study</a></li>');
  $('.hero').insertAdjacentHTML('beforeend', '<a class="hint" href="#subjects" aria-label="Scroll down"><span></span></a>');


  const subj = [
    ['fa-square-root-variable', 'Mathematics', '#e53935', '#f8961e'],
    ['fa-flask', 'Science', '#2e8b57', '#90be6d'],
    ['fa-code', 'Coding', '#6a5acd', '#3aa0ff'],
    ['fa-book-open', 'English & Hindi', '#f8961e', '#e53935'],
    ['fa-landmark', 'History', '#a0522d', '#f8961e'],
    ['fa-palette', 'Art & Craft', '#d63384', '#f8961e'],
    ['fa-music', 'Music', '#1f7a8c', '#2e8b57'],
    ['fa-earth-asia', 'Geography', '#1f7a8c', '#90be6d']
  ];
  const steps = [
    ['fa-user-plus', 'Sign up', 'Create your free account in under a minute.'],
    ['fa-compass', 'Explore', 'Browse resources, live classes and study rooms.'],
    ['fa-share-nodes', 'Share', 'Post your notes and teach someone else.']
  ];
  $('.about').insertAdjacentHTML('afterend', `
    <section class="pro-sec" id="subjects"><div class="wrap">
      <h2 class="title">Pick Your Subject</h2>
      <div class="subj">${subj.map(([i, n, a, b]) => `<a href="#blog" style="--c1:${a};--c2:${b}"><i class="fa-solid ${i}"></i><h3>${n}</h3><small>Explore →</small></a>`).join('')}</div>
    </div></section>
    <section class="pro-sec how"><div class="wrap">
      <h2 class="title">How It Works</h2>
      <div class="steps">${steps.map(([i, t, d]) => `<div class="step"><b><i class="fa-solid ${i}"></i></b><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    </div></section>`);


  $('.video').insertAdjacentHTML('beforebegin', `
    <section class="pro-sec focus" id="study"><div class="wrap">
      <div>
        <h2>Study with EduVibe</h2>
        <p>Stay in the zone with a built-in focus timer. Deep work, short breaks, repeat.</p>
        <div class="tip" id="tip"></div>
        <div class="mode"><button class="on" data-m="25" data-l="Focus">Focus 25</button><button data-m="5" data-l="Break">Break 5</button><button data-m="15" data-l="Long break">Long 15</button></div>
      </div>
      <div>
        <div class="ring"><svg viewBox="0 0 120 120"><defs><linearGradient id="tg"><stop offset="0" stop-color="#f8961e"/><stop offset="1" stop-color="#90be6d"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="54"/><circle class="fg" id="fg" cx="60" cy="60" r="54" stroke="url(#tg)"/></svg>
          <div class="time"><span id="tm">25:00</span><small id="tl">Focus</small></div></div>
        <div class="ctl"><button class="btn btn-green" id="go">Start</button><button class="btn btn-red" id="rs">Reset</button></div>
      </div>
    </div></section>
    <section class="pro-sec" id="live"><div class="wrap">
      <h2 class="title">Next Live Class</h2>
      <p class="sub" id="lv"></p>
      <div class="count"><div><b id="cd">0</b>Days</div><div><b id="ch">0</b>Hours</div><div><b id="cm">0</b>Minutes</div><div><b id="cs">0</b>Seconds</div></div>
    </div></section>`);

  const tips = ['Put your phone in another room.', 'Write down one goal before you start.', 'Drink some water between sessions.', 'Teach what you learned to someone else.', 'Take the break. Your brain needs it.'];
  let ti = 0;
  const tip = $('#tip'); tip.textContent = tips[0];
  setInterval(() => { tip.style.opacity = 0; setTimeout(() => { tip.textContent = tips[++ti % tips.length]; tip.style.opacity = 1; }, 400); }, 6000);

  const fg = $('#fg'), tm = $('#tm'), tl = $('#tl'), go = $('#go'), C = 2 * Math.PI * 54, title0 = document.title;
  let len = 1500, left = len, iv = null, end = 0;
  fg.style.strokeDasharray = C;
  const draw = () => {
    tm.textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
    fg.style.strokeDashoffset = C * (1 - left / len);
    document.title = iv ? `${tm.textContent} · EduVibe` : title0;
  };
  const stop = () => { clearInterval(iv); iv = null; go.textContent = left === len ? 'Start' : 'Resume'; draw(); };
  const beep = () => {
    try {
      const a = new AudioContext(), o = a.createOscillator(), g = a.createGain();
      o.connect(g); g.connect(a.destination); o.frequency.value = 660; g.gain.setValueAtTime(.2, a.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .8); o.start(); o.stop(a.currentTime + .8);
    } catch {}
  };
  go.onclick = () => {
    if (iv) return stop();
    end = Date.now() + left * 1000; go.textContent = 'Pause';
    iv = setInterval(() => {
      left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (!left) { stop(); go.textContent = 'Start'; left = len; tl.textContent = 'Done! 🎉'; beep(); }
      draw();
    }, 250);
  };
  $('#rs').onclick = () => { stop(); left = len; go.textContent = 'Start'; tl.textContent = $('.mode .on').dataset.l; draw(); };
  document.querySelectorAll('.mode button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.mode button').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); stop(); len = left = b.dataset.m * 60; tl.textContent = b.dataset.l; go.textContent = 'Start'; draw();
  });
  draw();


  const nextSat = () => {
    const d = new Date(); d.setHours(18, 0, 0, 0);
    d.setDate(d.getDate() + (6 - d.getDay() + 7) % 7);
    if (d < new Date()) d.setDate(d.getDate() + 7);
    return d;
  };
  const target = nextSat();
  $('#lv').textContent = target.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ' at 6:00 PM';
  const cdTick = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    $('#cd').textContent = Math.floor(s / 86400); $('#ch').textContent = pad(Math.floor(s % 86400 / 3600));
    $('#cm').textContent = pad(Math.floor(s % 3600 / 60)); $('#cs').textContent = pad(s % 60);
  };
  cdTick(); setInterval(cdTick, 1000);

  $('#posts').insertAdjacentHTML('beforebegin', '<div class="search"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="q" placeholder="Search resources… (press /)" aria-label="Search resources"></div>');
  $('#posts').insertAdjacentHTML('afterend', '<p class="empty" id="em">No resources match your search.</p>');
  $('#q').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase(); let n = 0;
    document.querySelectorAll('#posts .post').forEach(p => { const ok = p.textContent.toLowerCase().includes(q); p.style.display = ok ? '' : 'none'; n += ok; });
    $('#em').style.display = n ? 'none' : 'block';
  });
  addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
  });

  if (!rm) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll('.pro-sec .title,.subj a,.step,.count div,.focus .wrap>div,.search').forEach(el => { el.classList.add('rv'); io.observe(el); });
  }


  document.head.insertAdjacentHTML('beforeend', '<meta name="theme-color" content="#f8961e"><script type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'EduVibe',
    url: location.origin + location.pathname, description: $('meta[name=description]').content, email: 'softwarelabschd@gmail.com'
  }) + '</script>');
})();
