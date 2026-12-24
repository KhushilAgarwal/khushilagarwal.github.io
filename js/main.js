(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.SITE, root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), store = (s, k, v) => { try { return v === undefined ? s.getItem(k) : s.setItem(k, v); } catch (e) { return null; } };
  const jump = y => window.scrollTo({ top: y, behavior: 'instant' });
  const arrow = '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

  /* ---------- build the page from content.js ---------- */
  $('#menu').innerHTML = [['#home', 'Home'], ...D.rooms.map(r => ['#/' + r.id, r.nav]), ['#story', 'My story'], ['#contact', 'Contact']].map(l => `<a href="${l[0]}">${l[1]}</a>`).join('');
  $('#footWork').innerHTML = D.rooms.map(r => `<li><a href="#/${r.id}">${r.title}</a></li>`).join('');
  $('#doorRow').innerHTML = D.rooms.map((r, i) => `
    <a class="door" href="#/${r.id}" data-id="${r.id}" data-i="${i}" aria-label="Open ${r.title.replace('&', 'and')}" style="--c1:${r.c1};--c2:${r.c2};transition-delay:${i * 90}ms">
      <span class="frame"></span><span class="hollow"></span>
      <span class="leaf"><span class="plate">${r.plate}</span><span class="knob2"><i></i></span><span class="keyh"></span></span>
    </a>`).join('') + D.rooms.map((r, i) => `
    <div class="about" aria-hidden="true" style="${i < 2 ? `left:calc((100% + 42*var(--h))/4*${i + 1} + 50*var(--h))` : `right:calc((100% + 42*var(--h))/4*${4 - i} + 20*var(--h));width:auto`};--a1:${r.accent};--a2:${r.c2}"><h3>${r.title}</h3><p class="mono">${r.tag}</p><ul>${r.list.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  $('#storyList').innerHTML = D.story.map(s => `<li class="item"><p class="mono">${s.range}</p><h3>${s.role}</h3><p class="at">${s.at}</p><ul>${s.points.map(p => `<li>${p}</li>`).join('')}</ul></li>`).join('');
  $('#storyAll').textContent = String(D.story.length).padStart(2, '0');
  $('#year').textContent = new Date().getFullYear();
  $$('.words').forEach(h => h.innerHTML = h.textContent.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' '));

  /* ---------- loader ---------- */
  const ready = () => root.classList.add('ready');
  const ld = $('#loader');
  if (still || location.hash.startsWith('#/') || store(sessionStorage, 'seen')) setTimeout(ready, 60);
  else {
    ld.classList.add('on'); root.classList.add('locked');
    const msgs = ['Warming up the connection pool', 'Building indexes', 'Unlocking the doors']; const t0 = performance.now();
    const tick = () => {
      const k = clamp((performance.now() - t0) / 1500), e = 1 - Math.pow(1 - k, 2.2);
      $('#loaderNum').textContent = String(Math.round(e * 100)).padStart(3, '0'); $('#loaderBar').style.transform = `scaleX(${e})`;
      $('#loaderMsg').textContent = msgs[Math.min(2, Math.floor(e * 3))];
      if (k < 1) return setTimeout(tick, 16);
      ld.classList.add('done'); root.classList.remove('locked'); setTimeout(ready, 250); setTimeout(() => ld.classList.remove('on'), 1000); store(sessionStorage, 'seen', 1);
    }; tick();
  }

  /* ---------- clock (India time) ---------- */
  const clock = () => { const n = new Date(), z = { timeZone: 'Asia/Kolkata' }; $('#time').textContent = n.toLocaleTimeString('en-US', { ...z, hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '').toLowerCase(); $('#date').textContent = n.toLocaleDateString('en-GB', { ...z, day: 'numeric', month: 'long', year: 'numeric' }); };
  clock(); setInterval(clock, 10000);

  /* ---------- flip calendar ---------- */
  const flip = $('#flip'), page = $('#flipPage'), roles = D.roles; let role = 0;
  $('.flip-rings').innerHTML = '<i></i>'.repeat(12);
  const setPage = i => { page.firstChild.textContent = roles[i]; page.lastChild.textContent = `${String(i + 1).padStart(2, '0')} / ${String(roles.length).padStart(2, '0')}`; };
  setPage(0);
  const next = () => {
    if (document.hidden || root.classList.contains('in-room')) return;
    const leaf = document.createElement('div'); leaf.className = 'flip-leaf'; leaf.innerHTML = '<div class="f"><b></b></div><div class="r"></div>'; $('b', leaf).textContent = roles[role];
    role = (role + 1) % roles.length; setPage(role); flip.insertBefore(leaf, $('.flip-rings')); setTimeout(() => leaf.remove(), 960);
  };
  if (!still) setInterval(next, 2700);

  /* ---------- theme and the pull cord ---------- */
  const rope = $('#rope'), knob = $('.knob', rope);
  const setTheme = () => {
    const to = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => { root.dataset.theme = to; store(localStorage, 'ka-look', to); $('meta[name=theme-color]').content = to === 'dark' ? '#171615' : '#e8e4de'; };
    if (!document.startViewTransition || still) return apply();
    const b = knob.getBoundingClientRect(), x = b.left + 12, y = Math.min(b.top + 20, innerHeight), r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  };
  const base = () => innerWidth < 980 ? 128 : clamp(innerHeight * .31, 150, 300 * Math.max(1, innerWidth / 1512));
  let ang = 0, av = 0, ext = 0, ev = 0, drag = null, run = false, moved = false;
  const paint = () => { rope.style.transform = `rotate(${-ang}rad)`; rope.style.setProperty('--len', base() + ext + 'px'); };
  const swing = () => {
    if (!drag) { av += -ang * .018; av *= .965; ang += av; ev += -ext * .16; ev *= .8; ext += ev; }
    paint();
    if (drag || Math.abs(ang) + Math.abs(av) + Math.abs(ext) * .01 + Math.abs(ev) * .01 > .0012) requestAnimationFrame(swing); else { run = false; ang = av = ext = ev = 0; paint(); }
  };
  const kick = () => { if (!run && !still) { run = true; requestAnimationFrame(swing); } };
  paint(); addEventListener('resize', paint);
  knob.addEventListener('pointerdown', e => { e.preventDefault(); knob.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, ang, ext }; moved = false; kick(); });
  knob.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 5) moved = true; const L = base() + 20; ang = clamp(drag.ang + Math.atan2(dx, L + Math.max(dy, -40)), -.8, .8); ext = clamp(dy * .75, -20, 130); av = ev = 0; });
  const drop = () => { if (!drag) return; const pulled = ext > 30; drag = null; if (pulled) setTheme(); else if (!moved) tug(); };
  const tug = () => { ev = 15; av += .012; kick(); setTimeout(setTheme, still ? 0 : 130); };
  knob.addEventListener('pointerup', drop); knob.addEventListener('pointercancel', () => drag = null);
  rope.addEventListener('click', e => { if (e.detail === 0) tug(); });

  /* ---------- scrolling ---------- */
  const nav = $('#nav'), room = $('#room'), top = $('#totop'), ring = $('#topRing'), story = $('#story'), rail = $('.rail'), items = $$('.item');
  const dial = $('#dial'); dial.innerHTML = [92, 128, 168, 214, 268].map((r, j) => { let d = ''; const n = 24 + j * 12; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, l = i % 6 ? 5 : 17; d += `M${Math.cos(a) * r} ${Math.sin(a) * r}L${Math.cos(a) * (r + l)} ${Math.sin(a) * (r + l)}`; } return `<g><circle r="${r}" opacity=".35"/><path d="${d}"/></g>`; }).join('');
  const odo = $('#odo'); odo.innerHTML = '<span>' + [...'0123456789'].map(n => `<i>${n}</i>`).join('') + '</span>'; odo.innerHTML = odo.innerHTML.repeat(4);
  let active = -1, last = 0;
  const setStory = i => { if (i === active) return; active = i; const s = D.story[i]; items.forEach((e, j) => e.classList.toggle('on', i === j)); [...String(s.year)].forEach((n, j) => odo.children[j].style.transform = `translateY(${-n}em)`); $('#storyRange').textContent = s.range; $('#storyNow').textContent = String(i + 1).padStart(2, '0'); ['a', 'b'].forEach((k, j) => { const g = $('.story-glow.' + k).style; g.setProperty('--g', s.glow[j]); g.setProperty('--gl', s.glowLight[j]); }); };
  const onScroll = () => {
    const inRoom = !room.hidden, y = scrollY, vh = innerHeight, sc = inRoom ? room : root;
    nav.classList.toggle('solid', inRoom ? room.scrollTop > 20 : y > 40);
    const k = sc.scrollTop / Math.max(1, sc.scrollHeight - vh); top.classList.toggle('on', sc.scrollTop > vh * .8); ring.style.strokeDashoffset = 1 - k;
    if (inRoom) return stack();
    rope.style.opacity = innerWidth < 980 && y > 160 ? 0 : ''; rope.style.pointerEvents = innerWidth < 980 && y > 160 ? 'none' : '';
    if (Math.abs(y - last) > 2) { av += clamp((y - last) * .00004, -.004, .004); kick(); } last = y;
    const sr = story.getBoundingClientRect();
    if (sr.top < vh && sr.bottom > 0) {
      const mid = vh * .5, rr = rail.getBoundingClientRect(), p = clamp((mid - rr.top) / rr.height); $('#railFill').style.transform = `scaleY(${p})`; $('#railDot').style.transform = `translateY(${p * rr.height}px)`; $('#storyBar').style.transform = `scaleX(${p})`;
      let a = 0; items.forEach((e, i) => { if (e.getBoundingClientRect().top < vh * .56) a = i; }); setStory(a); story.style.setProperty('--gy', clamp(mid - sr.top, vh * .3, sr.height - vh * .3) + 'px');
      if (!still) $$('g', dial).forEach((g, i) => g.setAttribute('transform', `rotate(${(sr.top * .05 * (i % 2 ? 1 : -1.3)) / (1 + i * .25)})`));
    }
    const cur = $('#contact').getBoundingClientRect().top < vh * .5 ? '#contact' : sr.top < vh * .5 ? '#story' : y < vh * .5 ? '#home' : ''; mark(cur);
  };
  const mark = h => $$('#menu a').forEach(a => { const on = a.getAttribute('href') === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  let tk = false; const req = () => { if (!tk) { tk = true; requestAnimationFrame(() => { tk = false; onScroll(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); room.addEventListener('scroll', req, { passive: true });
  top.addEventListener('click', () => (room.hidden ? window : room).scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' }));
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); setTimeout(() => e.target.style.transitionDelay = '', 1300); } }), { threshold: .12 });
  $$('.words,.door').forEach(e => seen.observe(e));

  /* ---------- doors ---------- */
  const row = $('#doorRow'), pill = $('#pill'), abouts = $$('.about');
  $$('.door').forEach((d, i) => {
    const on = v => { row.classList.toggle('hot', v); d.classList.toggle('hov', v); abouts[i].classList.toggle('on', v); };
    d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { on(true); pill.classList.add('on'); } });
    d.addEventListener('pointerleave', () => { on(false); pill.classList.remove('on'); });
    d.addEventListener('pointermove', e => pill.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-150%)`);
    d.addEventListener('focus', () => d.matches(':focus-visible') && on(true)); d.addEventListener('blur', () => on(false));
    d.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); if (room.hidden && !d.classList.contains('open')) { d.classList.add('open'); pill.classList.remove('on'); row.classList.remove('hot'); abouts[i].classList.remove('on'); setTimeout(() => location.hash = '/' + d.dataset.id, still ? 0 : 420); } });
  });

  /* ---------- portrait: colour follows the pointer, then fades back to black and white ---------- */
  (() => {
    const box = $('.portrait'), cv = $('#tint'), g = cv.getContext('2d'), mask = document.createElement('canvas'), m = mask.getContext('2d'), pic = new Image();
    const HOLD = 450, FADE = 1100; let dots = [], last = null, over = false, raf = 0;
    const draw = now => {
      raf = 0; const w = box.clientWidth, h = box.clientHeight, d = Math.min(2, devicePixelRatio || 1), R = w * .34;
      if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); mask.width = Math.round(w / 2); mask.height = Math.round(h / 2); }
      if (over && last) last.t = now;                       // stay in colour where the pointer rests
      dots = dots.filter(p => now - p.t < HOLD + FADE);
      m.clearRect(0, 0, mask.width, mask.height);
      for (const p of dots) {
        const k = 1 - clamp((now - p.t - HOLD) / FADE), a = k * k * (3 - 2 * k), r = R * (.8 + .2 * a) / 2, x = p.x / 2, y = p.y / 2, q = m.createRadialGradient(x, y, 0, x, y, r);
        q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(.45, `rgba(0,0,0,${a * .8})`); q.addColorStop(1, 'rgba(0,0,0,0)');
        m.fillStyle = q; m.fillRect(x - r, y - r, r * 2, r * 2);
      }
      g.globalCompositeOperation = 'copy'; g.drawImage(mask, 0, 0, cv.width, cv.height);
      g.globalCompositeOperation = 'source-in'; g.drawImage(pic, 0, 0, cv.width, cv.height);
      if (dots.length) raf = requestAnimationFrame(draw);
    };
    const paint = e => {
      if (!pic.complete || !pic.naturalWidth) return;
      const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, now = performance.now(), gap = b.width * .07;
      const n = last && now - last.t < 200 ? Math.min(12, Math.floor(Math.hypot(x - last.x, y - last.y) / gap)) : 0, from = last;
      if (last && !n && Math.hypot(x - last.x, y - last.y) < gap && now - last.t < 200) last.t = now;
      else { for (let i = 1; i <= n; i++) dots.push({ x: from.x + (x - from.x) * i / (n + 1), y: from.y + (y - from.y) * i / (n + 1), t: now }); dots.push(last = { x, y, t: now }); }
      if (dots.length > 90) dots.splice(0, dots.length - 90);
      raf = raf || requestAnimationFrame(draw);
    };
    box.addEventListener('pointermove', e => { over = e.pointerType === 'mouse'; paint(e); });
    box.addEventListener('pointerdown', paint);
    box.addEventListener('pointerleave', () => { over = false; });
    const load = () => { pic.src = $('.portrait img').dataset.color; };
    document.readyState === 'complete' ? load() : addEventListener('load', load);
  })();

  /* ---------- rooms ---------- */
  let scenes = [], cards = [], busy = null;
  const doorClip = id => { const h = $(`.door[data-id="${id}"] .hollow`).getBoundingClientRect(), w = h.width / 2; return `inset(${h.top}px ${innerWidth - h.right}px ${innerHeight - h.bottom}px ${h.left}px round ${w}px ${w}px 0px 0px)`; };
  const FULL = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)';
  const fill = r => {
    scenes.forEach(s => s.stop()); const n = D.rooms[(D.rooms.indexOf(r) + 1) % D.rooms.length];
    $('#roomBody').innerHTML = `<div class="wrap" style="--acc:${r.accent};--acc-d:${r.c2}">
      <div class="room-head"><h1 id="roomTitle">${r.title}</h1><p>${r.intro}</p></div>
      <div class="stack">${r.projects.map((p, i) => `<article class="proj${i % 2 ? ' alt' : ''}" style="--n:${i}"><div class="proj-text"><p class="mono">${p.label}</p><h2>${p.name}</h2><p class="sub">${p.sub}</p><p class="txt">${p.text}</p>
        <div class="stat"><div><s>${p.stat[0]}</s>${arrow}<span>${p.stat[1]}</span></div><p>${p.stat[2]}</p></div><ul class="chips">${p.chips.map(c => `<li>${c}</li>`).join('')}</ul></div>
        <div class="monitor"><div class="screen"><canvas role="img" aria-label="Animated illustration for ${p.name}" data-s="${p.scene}"></canvas></div><div class="stand"></div></div></article>`).join('')}</div>
      <p class="room-note">The screens are illustrations I made for this site. The numbers come from the real work. Client names, code and data stay private.</p>
      <a class="next" href="#/${n.id}" style="--c1:${n.c1};--c2:${n.c2}"><span><small>Next door</small><strong>${n.title}</strong></span>${arrow}</a></div>`;
    // Stats that are "number + unit" read better without the arrow.
    $$('.stat', room).forEach((s, i) => { if (/^(services|event types|documents|database tests)$/.test(r.projects[i].stat[1])) { $('svg', s).remove(); $('s', s).style.color = 'inherit'; } });
    cards = $$('.proj', room); scenes = $$('canvas', room).map(c => window.mountScene(c, c.dataset.s, r.accent)); room.scrollTop = 0; document.title = `${r.title} | Khushil Agarwal`; mark('#/' + r.id);
  };
  const sticky = matchMedia('(min-width:980px) and (min-height:720px)');
  const stack = () => cards.forEach((c, i) => { const n = cards[i + 1]; if (!n || !sticky.matches || still) { c.style.transform = c.style.filter = ''; return; } const a = c.getBoundingClientRect(), p = clamp(1 - (n.getBoundingClientRect().top - a.top) / c.offsetHeight); c.style.transform = p > .001 ? `scale(${1 - p * .05})` : ''; c.style.filter = p > .001 ? `brightness(${1 - p * .3})` : ''; });
  const lock = v => { root.classList.toggle('locked', v); root.classList.toggle('in-room', v); $('#main').inert = v; $('#contact').inert = v; $('#back').hidden = !v; };
  let now = null;
  const openRoom = id => {
    const r = D.rooms.find(x => x.id === id); if (!r) return; if (busy) { busy.cancel(); busy = null; }
    const door = $(`.door[data-id="${id}"]`), via = door.classList.contains('open') && !still, was = !room.hidden; now = id;
    room.hidden = false; fill(r);
    if (via) { busy = room.animate({ clipPath: [doorClip(id), FULL] }, { duration: 950, easing: 'cubic-bezier(.72,0,.16,1)' }); const inn = $('.doors-in'), h = door.getBoundingClientRect(), b = inn.getBoundingClientRect(); inn.style.transformOrigin = `${h.left + h.width / 2 - b.left}px ${h.top + h.height * .55 - b.top}px`; inn.animate({ transform: ['none', 'scale(1.7)'] }, { duration: 950, easing: 'cubic-bezier(.72,0,.16,1)' }); busy.onfinish = () => { busy = null; door.classList.remove('open'); }; }
    else if (!still) room.animate({ opacity: [was ? .2 : 0, 1] }, { duration: 380 });
    lock(true); room.focus({ preventScroll: true }); onScroll();
  };
  const closeRoom = hash => {
    if (room.hidden) return; const id = now, door = $(`.door[data-id="${id}"]`), toDoor = hash === '#work'; if (busy) { busy.cancel(); busy = null; } door.classList.remove('open');
    lock(false); document.title = 'Khushil Agarwal | Backend Software Engineer';
    const tgt = $(hash) || $('#work'); jump(tgt.getBoundingClientRect().top + scrollY);
    $$('.words,.door').forEach(e => e.classList.add('in'));
    const end = () => { busy = null; room.hidden = true; scenes.forEach(s => s.stop()); scenes = []; onScroll(); if (toDoor) door.focus({ preventScroll: true }); };
    if (still) return end();
    if (toDoor) { door.classList.add('open'); busy = room.animate({ clipPath: [FULL, doorClip(id)] }, { duration: 800, easing: 'cubic-bezier(.72,0,.16,1)', fill: 'forwards' }); busy.onfinish = () => { const a = busy; end(); a.cancel(); setTimeout(() => door.classList.remove('open'), 60); }; }
    else { busy = room.animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' }); busy.onfinish = () => { const a = busy; end(); a.cancel(); }; }
  };
  const route = () => { menu(false); const h = location.hash; if (h.startsWith('#/')) openRoom(h.slice(2)); else closeRoom(h || '#home'); };
  addEventListener('hashchange', route);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { menu(false); if (a.hash.startsWith('#/')) room.scrollTo({ top: 0, behavior: 'smooth' }); } });

  /* ---------- menu ---------- */
  const burger = $('#burger'), menu = v => { nav.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));

  /* ---------- ability card ---------- */
  const view = $('#cardview'), card = $('#card3d'), cv = $('#embers'), rest = ['#nav', '#main', '#contact', '#rope', '#totop'];
  let rx = 0, ry = 0, sx = 1, trx = 0, tryy = 0, spin = 0, hold = null, craf = 0, sparks = [];
  { let g = ''; const pt = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; g += `M${pt(a, 96)}L${pt(a, i % 4 ? 102 : 110)}`; } let s = ''; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `M${pt(a - .13, 62)}L${pt(a, 90)}L${pt(a + .13, 62)}`; }
    $('#cardBack').innerHTML = `<g stroke-width="1.6"><circle r="112"/><circle r="94"/><circle r="60"/><circle r="55" stroke-width=".8"/><path d="${g}"/><path d="${s}"/><path d="M0-206v42M0 206v-42M-26-150Q0-178 26-150M-26 150Q0 178 26 150"/><path d="M-9-185 0-194 9-185 0-176zM-9 185 0 176 9 185 0 194z"/></g><g stroke-width="5"><path d="M-30-22v44M-6-22l-22 22 22 22"/><path d="M4 22 19-22 34 22M10 7h18"/></g>`; }
  const cardLoop = t => {
    rx += (trx - rx) * .1; ry += (tryy + spin - ry) * .085; sx += (1 - sx) * .09; card.style.transform = `perspective(1300px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${sx})`;
    const f = ((ry % 360) + 360) % 360; card.classList.toggle('flipped', f > 90 && f < 270); card.style.setProperty('--fx', 50 + Math.sin(f * Math.PI / 180) * 130 + '%'); card.style.setProperty('--fy', 50 + rx * 3 + '%'); card.style.setProperty('--fo', clamp(.12 + Math.abs(Math.sin(f * Math.PI / 180)) * 1.1, 0, .75));
    const x = cv.getContext('2d'), w = cv.width, h = cv.height; x.clearRect(0, 0, w, h);
    sparks.forEach(p => { p.y -= p.v; p.x += Math.sin(t / 900 + p.s) * .35; if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; } x.globalAlpha = p.a * (.6 + .4 * Math.sin(t / 420 + p.s)); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); });
    craf = requestAnimationFrame(cardLoop);
  };
  const openCard = () => {
    view.hidden = false; root.classList.add('locked'); rest.forEach(s => $(s).inert = true); cv.width = innerWidth; cv.height = innerHeight;
    sparks = Array.from({ length: still ? 0 : Math.min(70, innerWidth / 14) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, v: .2 + Math.random() * .8, r: .8 + Math.random() * 3.4, a: .2 + Math.random() * .6, s: Math.random() * 9, c: Math.random() < .8 ? '#e8862e' : '#f7d68a' }));
    spin = 0; trx = 0; tryy = still ? 0 : -9; rx = 0; ry = still ? 0 : -200; sx = still ? 1 : .55; craf = requestAnimationFrame(cardLoop); $('#closeCard').focus();
  };
  const closeCard = () => { if (view.hidden) return; view.hidden = true; cancelAnimationFrame(craf); root.classList.remove('locked'); rest.forEach(s => $(s).inert = false); $('#openCard').focus({ preventScroll: true }); };
  $('#openCard').addEventListener('click', openCard); $('#closeCard').addEventListener('click', closeCard);
  view.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); $('#closeCard').focus(); } if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') spin += e.key === 'ArrowRight' ? 180 : -180; });
  view.addEventListener('pointermove', e => { if (hold) { spin = hold.spin + (e.clientX - hold.x) * .55; trx = clamp((hold.y - e.clientY) * .12, -24, 24); } else if (e.pointerType === 'mouse') { tryy = (e.clientX / innerWidth - .5) * 34; trx = (.5 - e.clientY / innerHeight) * 22; } });
  card.addEventListener('pointerdown', e => { hold = { x: e.clientX, y: e.clientY, spin }; card.setPointerCapture(e.pointerId); });
  let tap = 0; // two quick taps or clicks turn the card over
  const let_go = e => { if (!hold) return; const still_there = Math.hypot(e.clientX - hold.x, e.clientY - hold.y) < 8; if (e.type === 'pointercancel') tap = 0; else if (spin = hold.spin, !still_there) { spin += (e.clientX - hold.x) * .55; tap = 0; } else if (e.timeStamp - tap < 380) { spin += 180; tap = 0; } else tap = e.timeStamp; hold = null; spin = Math.round(spin / 180) * 180; trx = 0; }; card.addEventListener('pointerup', let_go); card.addEventListener('pointercancel', let_go);
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!view.hidden) closeCard(); else if (nav.classList.contains('open')) menu(false); else if (!room.hidden) location.hash = 'work'; });

  setStory(0); if (location.hash.startsWith('#/')) route(); onScroll();
})();
