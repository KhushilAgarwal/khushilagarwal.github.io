/* Animated screens. Each scene is a pure function of time, drawn on a 640 x 400 canvas. */
(() => {
  const W = 640, H = 400, TAU = Math.PI * 2;
  const C = { bg: '#101013', ink: '#ece8df', mute: '#8f8b84', faint: '#3a393c', line: '#26262a', panel: '#19191d', good: '#7ed39b', bad: '#f0716a', warn: '#efc164' };
  const SANS = 'Onest,system-ui,sans-serif', MONO = '"JetBrains Mono",monospace';
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const out = x => 1 - Math.pow(1 - x, 3);
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const mix = (a, b, k) => a + (b - a) * k;
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const num = n => Math.round(n).toLocaleString('en-US');

  let c;
  const T = (s, x, y, o = {}) => { c.globalAlpha = o.a ?? 1; c.fillStyle = o.c || C.ink; c.font = `${o.w || 500} ${o.s || 15}px ${o.m ? MONO : SANS}`; c.textAlign = o.al || 'left'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); c.globalAlpha = 1; };
  const R = (x, y, w, h, r, f, a = 1, st) => { c.globalAlpha = a; c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = 1.5; c.stroke(); } c.globalAlpha = 1; };
  const D = (x, y, r, f, a = 1) => { c.globalAlpha = a; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fillStyle = f; c.fill(); c.globalAlpha = 1; };
  const L = (p, col, w = 2, a = 1, dash) => { c.globalAlpha = a; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; };
  const head = (l, r, col) => { T(l, 28, 38, { s: 15, w: 600, c: C.mute }); if (r) T(r, W - 28, 38, { s: 15, w: 650, c: col || C.ink, al: 'right' }); L([[28, 56], [W - 28, 56]], C.line, 1); };

  const S = {};

  S.cluster = [10, (t, A) => {
    const slow = t < 5.2, k = slow ? seg(t, .3, 4.8) : 1, m = io(seg(t, 5.6, 6.8)), h = out(seg(t, 6.5, 7.5));
    head(slow ? 'Compare every pair' : 'Remove duplicates, then cluster', slow ? 'before' : 'after', slow ? C.bad : C.good);
    const ctr = [[105, 150], [262, 118], [190, 262], [345, 236], [95, 330]];
    for (let x = 28; x < 410; x += 38) L([[x, 74], [x, 372]], C.line, 1, .55);
    for (let y = 74; y < 380; y += 38) L([[28, y], [408, y]], C.line, 1, .55);
    if (h > 0) ctr.forEach(p => { D(p[0], p[1], 46 * h, A, .16); c.globalAlpha = .8 * h; c.beginPath(); c.arc(p[0], p[1], 46 * h, 0, TAU); c.strokeStyle = A; c.lineWidth = 1.5; c.stroke(); c.globalAlpha = 1; });
    const P = i => { const q = ctr[i % 5], g = i % 13, a = rnd(g * 7 + i % 5) * TAU, r = 9 + rnd(g * 3 + 5 + i % 5) * 32; return [q[0] + Math.cos(a) * r + (rnd(i) - .5) * 13 * (1 - m), q[1] + Math.sin(a) * r + (rnd(i + 99) - .5) * 13 * (1 - m)]; };
    if (slow && k < 1) for (let j = 0; j < 26; j++) { const f = Math.floor(t * 14) * 31 + j; L([P(Math.floor(rnd(f) * 180)), P(Math.floor(rnd(f + 500) * 180))], C.bad, 1, .32); }
    for (let i = 0; i < 180; i++) { const p = P(i); D(p[0], p[1], mix(2.6, 3.4, m), slow ? C.ink : A, slow ? .75 : .9); }
    T('Query time', 440, 104, { c: C.mute });
    T((slow ? k * 34 : .6).toFixed(1) + ' s', 438, 154, { s: 48, w: 700, c: slow ? C.bad : C.good });
    T('Before', 440, 214, { c: C.mute, s: 14 }); R(440, 224, 172, 12, 6, C.line); R(440, 224, 172 * k, 12, 6, C.bad);
    T('After', 440, 272, { c: C.mute, s: 14 }); R(440, 282, 172, 12, 6, C.line); if (!slow) R(440, 282, 7 * out(seg(t, 5.3, 5.6)), 12, 6, C.good);
    T('about 59× faster', 440, 344, { s: 20, w: 650, a: out(seg(t, 7, 7.6)) });
  }];

  S.memory = [9, (t, A) => {
    head('Memory while exporting', t < 3.6 ? 'load everything' : 'stream in batches', t < 3.6 ? C.bad : C.good);
    const x0 = 56, x1 = 604, y0 = 286, y1 = 96;
    for (let i = 0; i < 5; i++) L([[x0, y1 + i * 47.5], [x1, y1 + i * 47.5]], C.line, 1);
    L([[x0, 112], [x1, 112]], C.warn, 1.5, .8, [6, 6]); T('memory limit', x1, 104, { s: 13, c: C.warn, al: 'right' });
    const a = seg(t, .3, 2.7), old = t > 3.6 ? .28 : 1, p = [];
    for (let i = 0; i <= 60 * a; i++) { const u = i / 60; p.push([x0 + u * 270, y0 - 6 - 168 * Math.pow(u, 1.25) - (rnd(i) * 5)]); }
    if (p.length > 1) L(p, C.bad, 3.5, old);
    if (t > 2.7) { const b = out(seg(t, 2.7, 3)); D(x0 + 270, 112, 7 * b, C.bad, old); T('out of memory at 150,000 rows', x0 + 286, 142, { s: 15, w: 600, c: C.bad, a: b * old }); }
    const g = seg(t, 3.9, 7.2), q = [];
    for (let i = 0; i <= 120 * g; i++) q.push([x0 + i / 120 * (x1 - x0), y0 - 24 - (i % 8) * 2.6]);
    if (q.length > 1) { L(q, C.good, 3.5); const e = q[q.length - 1]; D(e[0], e[1], 5, C.good); }
    T('Rows written', 56, 330, { s: 14, c: C.mute }); T(num(t < 3.6 ? 150000 * a : 300000 * g), 56, 366, { s: 30, w: 700 });
    T('Peak memory', 330, 330, { s: 14, c: C.mute }); T(t < 3.6 ? (t > 2.7 ? 'crashed' : 'climbing') : '53 MB', 330, 366, { s: 30, w: 700, c: t < 3.6 ? C.bad : C.good });
  }];

  S.queries = [9, (t, A) => {
    const a = t < 5, n = 22652 * Math.pow(seg(t, .2, 4.4), 1.6);
    head('SQL log', a ? 'eager list' : 'projection', a ? C.bad : C.good);
    c.save(); c.beginPath(); c.rect(28, 66, 584, 226); c.clip();
    if (a) { const off = t * 120; for (let i = 0; i < 12; i++) { const id = Math.floor(off / 24) + i, y = 82 + i * 24 - off % 24; T('select', 28, y, { m: 1, s: 15, c: A }); T('* from risk_item where parent_id =', 92, y, { m: 1, s: 15, c: C.mute }); T(String(1040 + id), 410, y, { m: 1, s: 15, c: C.ink }); } }
    else { const lines = [['select', ' r.id, r.name, r.value, r.region'], ['from', ' risk r'], ['where', ' r.schedule_id = ?']]; lines.forEach((l, i) => { const k = seg(t, 5.2 + i * .35, 5.6 + i * .35); if (k) { T(l[0], 28, 112 + i * 34, { m: 1, s: 19, c: A, a: k }); T(l[1], 28 + l[0].length * 11.4, 112 + i * 34, { m: 1, s: 19, a: k }); } }); T('Only the columns the page needs.', 28, 246, { s: 17, c: C.mute, a: seg(t, 6.5, 7) }); }
    c.restore(); R(28, 302, 584, 72, 12, C.panel);
    if (a) { T('Queries fired', 48, 344, { c: C.mute, s: 16 }); T(num(n), 592, 350, { s: 36, w: 700, al: 'right', c: C.bad }); }
    else { T('✓', 48, 346, { c: C.good, s: 22, w: 700, a: seg(t, 6.8, 7.1) }); T('Page loads without the flood', 78, 345, { s: 18, w: 600, a: seg(t, 6.8, 7.2) }); }
  }];

  S.latency = [8, (t, A) => {
    const k = io(seg(t, 2.6, 4.6)); head('How long reports take', k > .5 ? 'with indexes and views' : 'full table scans', k > .5 ? C.good : C.bad);
    const bell = (x, m, s) => Math.exp(-Math.pow((x - m) / s, 2) / 2), pr = out(seg(t, 0, 1));
    for (let i = 0; i < 46; i++) { const u = i / 45, x = 40 + i * 12.2, b = bell(u, .45, .17) + .28 * bell(u, .78, .1), n = 1.32 * bell(u, .2, .08) + .16 * bell(u, .38, .06), h = mix(b, n, k) * 150 * pr; if (k > .02) R(x, 312 - b * 150, 8.5, b * 150, 3, null, .5 * k, C.faint); R(x, 312 - h, 8.5, h, 3, k > .5 ? C.good : A, .9); }
    L([[36, 313], [604, 313]], C.faint, 1.5); T('fast', 40, 338, { s: 14, c: C.mute }); T('slow', 600, 338, { s: 14, c: C.mute, al: 'right' });
    const x = mix(492, 266, k); L([[x, 92], [x, 312]], C.ink, 2, pr, [5, 5]); R(x - 27, 72, 54, 26, 8, C.ink, pr); T('p95', x, 90, { s: 15, w: 700, c: '#111', al: 'center', a: pr });
    T('p95 latency down about 50%', 320, 376, { s: 20, w: 650, al: 'center', a: seg(t, 4.6, 5.2) });
  }];

  S.alerts = [9, (t, A) => {
    head('16 services, one alert channel', '');
    const bad = [5, 10, 3], st = [.8, 2.1, 3.4];
    for (let i = 0; i < 16; i++) { const x = 28 + i % 4 * 42, y = 84 + Math.floor(i / 4) * 42, j = bad.indexOf(i), e = j >= 0 ? seg(t, st[j], st[j] + .25) * (1 - seg(t, 7.6, 8.4)) : 0; R(x, y, 34, 34, 8, C.panel, 1, C.line); D(x + 17, y + 17, 5, e > .5 ? C.bad : C.good, e > .5 ? 1 : .75); if (e) R(x, y, 34, 34, 8, null, e, C.bad); }
    T('services', 28, 276, { s: 14, c: C.mute });
    [[228, 'SQS', 'queue'], [326, 'Lambda', 'sorts it']].forEach((b, i) => { const on = st.some(s => t > s + .75 + i * .55 && t < s + 1.15 + i * .55); R(b[0], 136, 78, 62, 12, on ? A : C.panel, on ? .9 : 1, on ? A : C.faint); T(b[1], b[0] + 39, 173, { s: 16, w: 700, al: 'center', c: on ? '#111' : C.ink }); T(b[2], b[0] + 39, 220, { s: 13, c: C.mute, al: 'center' }); });
    L([[200, 167], [224, 167]], C.faint, 2); L([[308, 167], [324, 167]], C.faint, 2); L([[406, 167], [424, 167]], C.faint, 2);
    bad.forEach((i, j) => { const s = st[j], a = [45 + i % 4 * 42, 101 + Math.floor(i / 4) * 42], p = [[...a, s + .2], [267, 167, s + .8], [365, 167, s + 1.35], [436, 167, s + 1.8]]; for (let q = 0; q < 3; q++) if (t >= p[q][2] && t < p[q + 1][2]) { const k = io(seg(t, p[q][2], p[q + 1][2])); D(mix(p[q][0], p[q + 1][0], k), mix(p[q][1], p[q + 1][1], k), 6, C.bad); } });
    R(428, 78, 184, 212, 14, C.panel); T('# alerts', 444, 104, { s: 15, w: 700 });
    ['service 06', 'service 11', 'service 04'].forEach((n, j) => { const k = out(seg(t, st[j] + 1.8, st[j] + 2.15)); if (k) { const y = 118 + j * 56 + (1 - k) * 14; R(440, y, 160, 48, 8, '#222227', k); R(440, y, 4, 48, 2, C.bad, k); T('Failed message', 454, y + 20, { s: 14, w: 650, a: k }); T(n, 454, y + 38, { s: 13, c: C.mute, a: k }); } });
    T('Time to detect', 28, 332, { s: 14, c: C.mute }); const f = seg(t, 5.4, 6.2); T('~1 day', 28, 368, { s: 30, w: 700, c: f > .5 ? C.faint : C.bad }); T('→  under 2 hours', 136, 368, { s: 30, w: 700, c: C.good, a: f });
  }];

  S.reload = [9, (t, A) => {
    head('One change, five services', t > 6.6 ? 'all up to date' : 'rolling out', t > 6.6 ? C.good : C.warn);
    const o = [320, 214], ps = [[116, 128], [524, 128], [86, 288], [554, 288], [320, 344]];
    ps.forEach((p, i) => {
      L([o, p], C.faint, 2, 1, [4, 6]); const s = 1 + i * .22, fail = i === 3, v = fail ? t > 6.2 : t > s + 1.1, bad = fail && t > s + 1 && t < 6.2;
      const go = a => { const k = io(seg(t, a, a + 1)); if (k > 0 && k < 1) D(mix(o[0], p[0], k), mix(o[1], p[1], k), 6, A); }; go(s); if (fail) go(5.1);
      R(p[0] - 62, p[1] - 27, 124, 54, 13, C.panel, 1, v ? C.good : bad ? C.bad : C.faint); T('service ' + (i + 1), p[0], p[1] - 3, { s: 14, al: 'center', c: C.mute }); T(v ? 'config v42' : 'config v41', p[0], p[1] + 16, { s: 15, w: 700, al: 'center', c: v ? C.good : C.ink });
      if (bad) T('fetch failed, keeps v41', p[0] + 58, p[1] + 48, { s: 14, w: 600, al: 'right', c: C.bad });
    });
    const b = 1 + .06 * Math.sin(seg(t, .5, 1) * Math.PI); D(o[0], o[1], 47 * b, A); T('config', o[0], o[1] - 2, { s: 14, w: 600, al: 'center', c: '#111' }); T(t > .7 ? 'v42' : 'v41', o[0], o[1] + 20, { s: 22, w: 800, al: 'center', c: '#111' });
  }];

  S.events = [10, (t, A) => {
    head('Incoming claim events', 'signature checked', C.good);
    [['claim.created', 'delivered', C.good], ['payment.updated', 'delivered', C.good], ['claim.created', 'duplicate, skipped', C.mute], ['document.added', '', C.good], ['claim.closed', '', C.good]].forEach((r, i) => {
      const s = .4 + i * .9, k = out(seg(t, s, s + .4)); if (!k) return; const y = 72 + i * 61 + (1 - k) * 16; R(28, y, 584, 51, 11, C.panel, k);
      T(r[0], 48, y + 32, { m: 1, s: 16, a: k }); T('✓ signed', 262, y + 31, { s: 14, c: C.good, a: seg(t, s + .3, s + .5) });
      let m = r[1], col = r[2]; if (i === 3) { m = t < s + 1 ? 'failed' : t < s + 1.9 ? 'retry 1' : t < s + 3.3 ? 'retry 2, waiting longer' : 'delivered'; col = t < s + 1 ? C.bad : t < s + 3.3 ? C.warn : C.good; } if (i === 4) { m = t < s + 1.6 ? 'rejected' : t < s + 2.8 ? 'replaying' : 'delivered'; col = t < s + 1.6 ? C.bad : t < s + 2.8 ? C.warn : C.good; }
      const a = seg(t, s + .6, s + .8); D(592, y + 26, 5, col, a); T(m, 576, y + 31, { s: 15, w: 650, al: 'right', c: col, a });
    });
  }];

  S.upgrade = [8, (t, A) => {
    const n = clamp(Math.floor((t - .8) / .42) + 1, 0, 10); head('Platform upgrade', n + ' of 10 services', n === 10 ? C.good : C.ink);
    for (let i = 0; i < 10; i++) { const k = seg(t, .8 + i * .42, 1.3 + i * .42), x = 28 + i % 5 * 119, y = 80 + Math.floor(i / 5) * 116, f = Math.abs(Math.cos(k * Math.PI)), nw = k > .5; c.save(); c.translate(x + 54, y + 50); c.scale(1, Math.max(.03, f)); R(-54, -50, 108, 100, 14, nw ? A : C.panel, 1, nw ? A : C.faint); T('Java', 0, -14, { s: 14, al: 'center', c: nw ? '#222' : C.mute }); T(nw ? '21' : '11', 0, 26, { s: 40, w: 750, al: 'center', c: nw ? '#111' : C.ink }); c.restore(); }
    R(28, 326, 584, 10, 5, C.line); R(28, 326, 584 * n / 10, 10, 5, n === 10 ? C.good : A); T('Spring Boot 2  →  3', 28, 368, { s: 18, w: 650 }); T('one shared CI/CD template', 612, 368, { s: 15, c: C.mute, al: 'right' });
  }];

  S.sensors = [9, (t, A) => {
    const K = [['healthy', C.good], ['offline', '#77747c'], ['stale', C.warn], ['stuck', '#6fa5f0'], ['invalid', C.bad]]; head('Every sensor gets a verdict', 'refreshed hourly');
    const sx = 28 + seg(t, .5, 5) * 430; R(28, 74, 420, 298, 14, C.panel);
    for (let f = 0; f < 7; f++) { if (f) L([[44, 74 + f * 42.6], [432, 74 + f * 42.6]], C.line, 1.5); for (let i = 0; i < 12; i++) { const x = 60 + i * 32.4, y = 95 + f * 42.6, r = rnd(f * 17 + i * 5 + 3), s = r < .74 ? 0 : r < .81 ? 1 : r < .88 ? 2 : r < .94 ? 3 : 4, seen = x < sx; const p = seen && s ? 1 + .22 * Math.sin(t * 4 + i) : 1; D(x, y, 7.5 * p, seen ? K[s][1] : C.faint, seen ? 1 : .8); } }
    if (t > .5 && t < 5) { const g = c.createLinearGradient(sx - 70, 0, sx, 0); g.addColorStop(0, 'transparent'); g.addColorStop(1, A); c.save(); c.beginPath(); c.roundRect(28, 74, 420, 298, 14); c.clip(); c.globalAlpha = .28; c.fillStyle = g; c.fillRect(sx - 70, 74, 70, 298); c.restore(); L([[sx, 78], [sx, 368]], A, 2); }
    K.forEach((k, i) => { const a = out(seg(t, 1.2 + i * .7, 1.6 + i * .7)), y = 108 + i * 52; D(484, y - 5, 8, k[1], a); T(k[0], 504, y, { s: 18, w: 600, a }); });
  }];

  S.stream = [10, (t, A) => {
    const w = io(seg(t, 4.2, 5.4)), late = t > 4.8; head('Late readings', 'window: ' + Math.round(mix(5, 240, w)) + ' s', late ? C.good : C.bad);
    const gate = mix(210, 470, w); R(28, 82, gate - 28, 160, 12, late ? C.good : A, .13); L([[gate, 74], [gate, 250]], late ? C.good : A, 2.5); T('accepted', 40, 104, { s: 14, c: C.mute }); T('too late', 612, 104, { s: 14, c: C.mute, al: 'right' });
    for (let i = 0; i < 30; i++) { const b = i * .32, a = t - b; if (a < 0 || a > 2.6) continue; const r = rnd(i + 4), x = r < .5 ? 60 + r * 260 : 250 + (r - .5) * 400, y = 126 + rnd(i * 3 + 1) * 96, ok = x < gate, k = out(seg(a, 0, .8)), d = Math.pow(seg(a, .9, 2.4), 2); D(mix(640, x, k), y + (ok ? 0 : d * 130), 7, a < .8 ? C.ink : ok ? C.good : C.bad, ok ? 1 - seg(a, 1.7, 2.6) : 1 - d); }
    T('Missing data', 28, 316, { s: 14, c: C.mute }); T(mix(11.6, 2.2, w).toFixed(1) + '%', 28, 362, { s: 44, w: 700, c: w > .5 ? C.good : C.bad }); R(232, 334, 380, 14, 7, C.line); R(232, 334, 380 * mix(11.6, 2.2, w) / 12.5, 14, 7, w > .5 ? C.good : C.bad); T('measured in DEV on one gateway', 612, 372, { s: 14, c: C.mute, al: 'right' });
  }];

  S.race = [8, (t, A) => {
    const k = io(seg(t, 2.8, 4.2)); head('Slow queries', k > .5 ? 'after' : 'before', k > .5 ? C.good : C.bad);
    [['The slowest query', 1, '128.7 s', '0.61 s', .018], ['Next slowest', .3, '14 to 33 s', '0.54 to 0.59 s', .014], ['The rest', .2, '11 to 25 s', '3 to 7 ms', .008]].forEach((r, i) => { const y = 86 + i * 86, g = out(seg(t, .3 + i * .25, 2 + i * .25)); T(r[0], 28, y + 14, { s: 17, w: 600 }); T(k > .5 ? r[3] : r[2], 612, y + 15, { s: 20, w: 700, al: 'right', c: k > .5 ? C.good : C.bad, a: g }); R(28, y + 28, 584, 18, 9, C.line); if (k > .02) R(28, y + 28, 584 * r[1], 18, 9, C.bad, .16); R(28, y + 28, Math.max(12, 584 * mix(r[1], r[4], k) * g), 18, 9, k > .5 ? C.good : C.bad); });
    T('Partial indexes and set-based SQL, measured in DEV', 28, 368, { s: 16, c: C.mute, a: seg(t, 4.2, 4.8) });
  }];

  S.poll = [9, (t, A) => {
    R(0, 0, W, H, 0, '#1a1d21'); R(28, 28, 40, 40, 10, A); T('S', 48, 56, { s: 23, w: 800, al: 'center', c: '#1a1210' }); T('SmartMeal', 82, 45, { s: 17, w: 700 }); T('What should we order for lunch today?', 82, 66, { s: 16, c: '#c9c6c0' });
    const v = [27, 19, 15, 9]; let sum = 0;
    ['Paneer bowl', 'Veg biryani', 'Rajma chawal', 'Masala dosa'].forEach((n, i) => { const k = seg(t, .5 + i * .2, 5 + i * .15), q = Math.round(v[i] * k), y = 88 + i * 57, win = i === 0 && t > 5.6; sum += q; R(28, y, 584, 47, 10, '#24272c', 1, win ? A : null); R(28, y, 584 * q / 34, 47, 10, A, win ? .55 : .24); T(n, 46, y + 30, { s: 17, w: 600 }); T(String(q), 594, y + 30, { s: 18, w: 700, al: 'right' }); });
    T(sum + ' votes', 28, 356, { s: 18, w: 650, c: C.mute }); const a = out(seg(t, 5.8, 6.3)); R(376, 328, 236, 44, 10, C.good, a); T('✓  Order counted', 494, 356, { s: 17, w: 700, al: 'center', c: '#10200f', a });
  }];

  S.agent = [10, (t, A) => {
    head('Root-cause agent', t > 6.8 ? 'done' : 'investigating', t > 6.8 ? C.good : C.warn);
    [['Read CloudWatch logs', 'timeouts found'], ['Follow the stack trace', 'points to one service'], ['Open the source code', 'query runs in a loop'], ['Compare log and code', 'the timings match']].forEach((r, i) => { const s = .4 + i * 1.5, k = out(seg(t, s, s + .3)); if (!k) return; const y = 98 + i * 45, d = t > s + 1.2; if (d) T('✓', 28, y, { s: 19, w: 800, c: C.good }); else { c.beginPath(); c.arc(36, y - 6, 7, t * 6, t * 6 + 4); c.strokeStyle = A; c.lineWidth = 2.5; c.stroke(); } T(r[0], 60, y, { s: 18, w: 600, a: k }); T(r[1], 612, y, { s: 16, c: C.mute, al: 'right', a: seg(t, s + 1, s + 1.3) }); });
    const a = out(seg(t, 6.7, 7.2)); R(28, 276 + (1 - a) * 18, 584, 98, 14, A, a); T('Likely root cause', 50, 308 + (1 - a) * 18, { s: 14, w: 650, c: '#3b1f10', a }); T('A query inside a loop is', 50, 334 + (1 - a) * 18, { s: 19, w: 700, c: '#170b04', a }); T('holding connections open.', 50, 358 + (1 - a) * 18, { s: 19, w: 700, c: '#170b04', a });
  }];

  S.gateway = [10, (t, A) => {
    const r = t < 5 ? 0 : 1, u = t % 5, ok = r === 0; head('Does the name match the policy?', ok ? 'document 1' : 'document 2', C.mute);
    const n = (x, y, w, h, s, on, col) => { R(x, y, w, h, 13, on ? col : C.panel, 1, on ? col : C.faint); T(s, x + w / 2, y + h / 2 + 6, { s: 16, w: 700, al: 'center', c: on ? '#131313' : C.ink }); };
    L([[128, 205], [176, 205]], C.faint, 2); L([[294, 205], [336, 205]], C.faint, 2); L([[432, 192], [476, 134]], C.faint, 2); L([[432, 218], [476, 276]], C.faint, 2);
    R(28, 142, 100, 126, 10, '#efeadf'); for (let i = 0; i < 6; i++) R(42, 160 + i * 16, i % 3 === 2 ? 44 : 72, 5, 2, i === 1 ? A : '#c5beb0');
    n(178, 172, 116, 66, 'Gateway', u > .9 && u < 1.5, A); n(338, 172, 94, 66, 'LLM', u > 1.7 && u < 2.7, A);
    n(478, 102, 134, 64, 'Passed', ok && u > 3.3, C.good); n(478, 244, 134, 64, 'A person', !ok && u > 3.3, C.warn);
    const m = (a, b, p, q) => { const k = io(seg(u, a, b)); if (k > 0 && k < 1) D(mix(p[0], q[0], k), mix(p[1], q[1], k), 7, C.ink); }; m(.4, .9, [128, 205], [178, 205]); m(1.4, 1.8, [294, 205], [338, 205]); m(2.7, 3.3, [432, 205], ok ? [478, 134] : [478, 276]);
    const a = seg(u, 3.3, 3.7); T(ok ? 'Names match. No one needs to look.' : 'Not sure. A person decides.', 320, 362, { s: 19, w: 650, al: 'center', c: ok ? C.good : C.warn, a });
  }];

  S.migrate = [8, (t, A) => {
    const g = seg(t, .4, 6); head('HTML files', 'Confluence', C.ink);
    for (let i = 5; i >= 0; i--) { R(46 + i * 5, 106 + i * 6, 118, 150, 9, i ? '#2a2a2f' : '#34343a', 1, C.faint); } T('<html>', 105, 188, { m: 1, s: 18, al: 'center', c: A });
    const cols = [A, C.good, '#6fa5f0', C.warn];
    for (let i = 0; i < 24; i++) { const s = .4 + i * .23, k = io(seg(t, s, s + 1)); if (!k) continue; const x = 388 + i % 6 * 38, y = 92 + Math.floor(i / 6) * 48, px = mix(110, x, k), py = mix(170, y, k) - Math.sin(k * Math.PI) * 46; R(px, py, 30, 38, 5, k > .97 ? cols[i % 4] : C.ink, 1); R(px + 6, py + 9, 18, 3, 1, '#111', .5); R(px + 6, py + 16, 13, 3, 1, '#111', .5); }
    T('Moved', 28, 326, { s: 14, c: C.mute }); T(num(500 * g) + (g === 1 ? '+' : ''), 28, 368, { s: 38, w: 700 }); T('Sorted by topic', 290, 326, { s: 14, c: C.mute }); T('99% accurate', 290, 366, { s: 24, w: 700, a: seg(t, 5.8, 6.3) }); T('Nothing lost', 612, 366, { s: 24, w: 700, al: 'right', c: C.good, a: seg(t, 6.2, 6.7) });
  }];

  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  window.mountScene = (cv, name, accent) => {
    const x = cv.getContext('2d'), [dur, fn] = S[name]; let on = false, t0 = 0, raf = 0, at = 0;
    const size = () => { const d = Math.min(2.5, devicePixelRatio || 1), w = cv.clientWidth || 560; cv.width = Math.round(w * d); cv.height = Math.round(w * .625 * d); draw(at); };
    const draw = t => { at = t; c = x; const k = cv.width / W; x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = C.bg; x.fillRect(0, 0, W, H); fn(t, accent); };
    const loop = n => { if (!on) return; draw(((n - t0) / 1000) % (dur + .8) > dur ? dur : ((n - t0) / 1000) % (dur + .8)); raf = requestAnimationFrame(loop); };
    const io2 = new IntersectionObserver(e => { const v = e[0].isIntersecting; if (still) return draw(dur * .93); if (v && !on) { on = true; t0 = performance.now(); raf = requestAnimationFrame(loop); } else if (!v) { on = false; cancelAnimationFrame(raf); } }, { threshold: .25 });
    const ro = new ResizeObserver(size); ro.observe(cv); io2.observe(cv); if (still) at = dur * .93;
    return { draw, stop() { on = false; cancelAnimationFrame(raf); io2.disconnect(); ro.disconnect(); } };
  };
  window.SCENES = S;
})();
