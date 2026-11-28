/* app.js — ścieżka lekcji, odtwarzacz fragmentów (YouTube w stronie albo linki), instrukcja, plan kursu, zasady. */
{
  const TECH = window.TECH || [], LESSONS = window.LESSONS || [], VIDEOS = window.VIDEOS || [];
  const CHAPTERS = window.CHAPTERS || [], PLANS = window.PLANS || {}, RULES = window.RULES || [], LADDER = window.LADDER || [];
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toSec = t => t.split(':').reduce((a, x) => a * 60 + Number(x), 0);
  const fmt = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const yt = (v, t) => `https://www.youtube.com/watch?v=${encodeURIComponent(v)}${t ? `&t=${t}s` : ''}`;
  const VID = Object.fromEntries(VIDEOS.map(v => [v[1], { n: v[0], id: v[1], dur: v[2], sec: toSec(v[2]), en: v[3], pl: v[4], ch: v[5], k: v[6] }]));
  const TAG = { krok: 'Krok', blad: 'Błędy', podsum: 'Przegląd', cwicz: 'Ćwiczenie', zasada: 'Zasada' };
  const KIND = { tech: 'Technika', cwicz: 'Ćwiczenie', zasada: 'Zasady', omow: 'Omówienie', plan: 'Plan i powtórka' };
  const lessonOf = n => LESSONS.find(l => l.n === n);
  const VTECH = {};
  for (const t of TECH) for (const f of t.frags) if (!VTECH[f.v] && VID[f.v] && VID[f.v].k !== 'plan') VTECH[f.v] = t.id;

  /* ---------- pamięć przeglądarki ---------- */
  const KEY = 'bjj-kurs-v1';
  let store = { t: {}, v: {}, f: {}, last: {}, pref: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (s && typeof s === 'object') store = { t: s.t || {}, v: s.v || {}, f: s.f || {}, last: s.last || {}, pref: s.pref || {} }; } catch (e) { /* brak pamięci */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* brak pamięci */ } };
  const pref = Object.assign({ loop: false, auto: false, rate: 1 }, store.pref);
  const savePref = () => { store.pref = pref; save(); };

  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    again: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    ring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>'
  };

  /* ---------- widoki ---------- */
  const VIEWS = [{ id: 'techniki', label: 'Techniki', el: '#v-tech' }, { id: 'plan', label: 'Plan kursu', el: '#v-plan' }, { id: 'zasady', label: 'Zasady i trening', el: '#v-zasady' }];
  $('#tabs').innerHTML = VIEWS.map(v => `<a href="#${v.id}" data-v="${v.id}">${esc(v.label)}</a>`).join('');
  let view = 'techniki';
  function setView(id) {
    view = id;
    for (const v of VIEWS) $(v.el).hidden = v.id !== id;
    document.querySelectorAll('#tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === id ? 'page' : 'false'));
    if (id === 'plan') renderPlan();
    if (id !== 'techniki') P.pause();
  }

  /* ---------- ścieżka lekcji (pas z belkami) ---------- */
  let cur = null, fi = 0;
  const beltHTML = items => `<div class="belt" aria-hidden="true"><span class="cloth"></span><span class="bar">${items.map(t => `<i class="${store.t[t.id] === 2 ? 'on' : ''}"></i>`).join('')}</span></div>`;
  function renderPath() {
    let html = '', lastPart = 0;
    for (const l of LESSONS) {
      const items = TECH.filter(t => t.lesson === l.n);
      if (!items.length) continue;
      if (l.part !== lastPart) { html += `<div class="part">${l.part === 1 ? 'Część 1: twarzą do przeciwnika' : 'Część 2: plecy, obrona, garda'}</div>`; lastPart = l.part; }
      const done = items.filter(t => store.t[t.id] === 2).length;
      html += `<div class="lvl">Lekcja ${l.n}: ${esc(l.short)}<small>${done}/${items.length}</small></div>${beltHTML(items)}` +
        items.map(t => `<button class="titem" data-id="${esc(t.id)}" aria-current="${!!(cur && cur.id === t.id)}"><span class="dot s${store.t[t.id] || 0}" aria-hidden="true"></span><span>${esc(t.name)}</span></button>`).join('');
    }
    $('#path').innerHTML = html;
    const a = $('#path .titem[aria-current=true]');
    if (a && matchMedia('(max-width:900px)').matches) a.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  $('#path').addEventListener('click', e => { const b = e.target.closest('.titem'); if (b) location.hash = b.dataset.id; });

  /* ---------- nagłówek techniki ---------- */
  function renderHead() {
    const t = cur, l = lessonOf(t.lesson), st = store.t[t.id] || 0;
    $('#thead').innerHTML = `<div>
        <div class="dhead"><span class="tag">Lekcja ${l.n}: ${esc(l.name)}</span><span class="tag">· ${esc(t.cat)}</span></div>
        <h2>${esc(t.name)}</h2><div class="en">${esc(t.en)}</div></div>
      <div class="seg" role="group" aria-label="Twój postęp w tej technice">${['Do nauki', 'Ćwiczę', 'Opanowane'].map((x, k) => `<button data-s="${k}" aria-pressed="${st === k}">${x}</button>`).join('')}</div>`;
  }
  $('#thead').addEventListener('click', e => {
    const b = e.target.closest('.seg button'); if (!b) return;
    store.t[cur.id] = +b.dataset.s; save(); renderHead(); renderPath();
  });

  /* ---------- odtwarzacz: YouTube w stronie, a gdy osadzanie jest zablokowane, linki ---------- */
  const ST = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 };
  const P = {
    mode: 'pending', yt: null, ready: false, loaded: null, state: -1, timer: null, want: null,
    init() {
      document.body.dataset.player = 'pending';
      const done = ok => {
        if (this.mode !== 'pending') return;
        this.mode = ok ? 'embed' : 'links';
        document.body.dataset.player = this.mode;
        if (ok) this.create(); else renderScreen();
      };
      if (window.YT && window.YT.Player) { done(true); return; }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); done(true); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
      s.onerror = () => done(false);
      document.head.appendChild(s);
      setTimeout(() => done(!!(window.YT && window.YT.Player)), 7000);
    },
    create() {
      const f = cur ? cur.frags[fi] : null;
      $('#vid').hidden = false;
      this.yt = new YT.Player('ytp', {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        videoId: f ? f.v : '',
        playerVars: Object.assign({ rel: 0, playsinline: 1, modestbranding: 1, iv_load_policy: 3, hl: 'pl' }, f ? { start: f.s, end: f.e } : {}),
        events: {
          onReady: () => { this.ready = true; this.loaded = f ? { v: f.v, s: f.s, e: f.e } : null; if (this.want) { const w = this.want; this.want = null; this.load(w.f, w.play); } renderScreen(); },
          onStateChange: e => this.onState(e.data),
          onError: e => this.onError(e.data)
        }
      });
      renderScreen();
    },
    load(f, play) {
      if (this.mode !== 'embed') return;
      $('#vmsg').hidden = true;
      if (!this.ready) { this.want = { f, play }; return; }
      const arg = { videoId: f.v, startSeconds: f.s, endSeconds: f.e };
      this.loaded = { v: f.v, s: f.s, e: f.e };
      if (play) this.yt.loadVideoById(arg); else this.yt.cueVideoById(arg);
      updateControls(); this.tick();
    },
    toggle() {
      if (this.mode !== 'embed' || !this.ready) return;
      const f = cur.frags[fi];
      if (this.state === ST.PLAYING || this.state === ST.BUFFERING) { this.yt.pauseVideo(); return; }
      const t = this.time();
      const same = this.loaded && this.loaded.v === f.v && this.loaded.s === f.s;
      if (!same || this.state === ST.ENDED || this.state === ST.CUED || t < f.s - 1 || t >= f.e - 0.5) this.load(f, true);
      else this.yt.playVideo();
    },
    restart() { if (this.mode === 'embed') this.load(cur.frags[fi], true); },
    pause() { if (this.mode === 'embed' && this.ready && this.state === ST.PLAYING) this.yt.pauseVideo(); },
    time() { try { return this.yt && this.ready ? this.yt.getCurrentTime() || 0 : 0; } catch (e) { return 0; } },
    onState(s) {
      this.state = s;
      const f = cur.frags[fi];
      if (s === ST.PLAYING) {
        try { if (this.yt.getPlaybackRate() !== pref.rate) this.yt.setPlaybackRate(pref.rate); } catch (e) { /* stara przeglądarka */ }
        if (!this.timer) this.timer = setInterval(() => this.tick(), 250);
      } else { clearInterval(this.timer); this.timer = null; this.tick(); }
      if (s === ST.ENDED && this.loaded && this.loaded.v === f.v && this.loaded.s === f.s) {
        markSeen(fi);
        if (pref.loop) { this.load(f, true); return; }
        if (pref.auto && fi < cur.frags.length - 1) { goFrag(fi + 1, { play: true }); return; }
      }
      updateControls();
    },
    onError(code) {
      const f = cur.frags[fi];
      const m = $('#vmsg');
      m.innerHTML = `<p>Tego filmu nie da się odtworzyć na stronie (kod ${esc(code)}).</p><a class="play" href="${yt(f.v, f.s)}" target="_blank" rel="noopener">${ICON.ext}Otwórz na YouTube od ${fmt(f.s)}</a>`;
      m.hidden = false;
    },
    tick() {
      const f = cur && cur.frags[fi]; if (!f) return;
      const ph = $('#phd'), rng = $('#rngNow');
      const t = this.time();
      const onThis = this.loaded && this.loaded.v === f.v;
      const v = VID[f.v];
      if (ph) { ph.hidden = !(onThis && t > 0 && v); if (!ph.hidden) ph.style.left = Math.min(100, t / v.sec * 100).toFixed(2) + '%'; }
      if (rng) rng.textContent = onThis && t >= f.s - 1 && t <= f.e + 1 ? `${fmt(Math.min(Math.max(t, f.s), f.e) - f.s)} / ${fmt(f.e - f.s)}` : `${f.e - f.s} s`;
      if (onThis && this.state === ST.PLAYING && t >= f.e - 1.5 && !store.f[fkey(fi)]) markSeen(fi);
    }
  };

  /* ---------- ekran fragmentu ---------- */
  const fkey = i => `${cur.id}:${i}`;
  function markSeen(i) { if (!store.f[fkey(i)]) { store.f[fkey(i)] = 1; save(); updateControls(); renderList(); } }
  function renderScreen() {
    const t = cur; if (!t) return;
    const f = t.frags[fi], v = VID[f.v] || { pl: '', en: '', sec: f.e + 30, dur: '' };
    const sameVid = t.frags.map((x, i) => [x, i]).filter(([x]) => x.v === f.v);
    const cues = f.c.map(i => t.cues[i]).filter(Boolean), errs = f.x.map(i => t.errs[i]).filter(Boolean);
    const pct = s => Math.min(100, Math.max(0, s / v.sec * 100));
    const embed = P.mode === 'embed';
    $('#shd').innerHTML = `<b>${esc(v.pl)}</b><span>${esc(v.en)} · ${esc(v.dur)}</span><span class="n">fragment ${fi + 1} z ${t.frags.length}</span>`;
    $('#sbody').innerHTML = `
      <span class="chip ${esc(f.tag)}">${TAG[f.tag] || 'Krok'}</span>
      <h3 class="scap">${esc(f.cap)}</h3>
      ${cues.length ? `<div class="look"><b>Na co patrzeć</b><ul>${cues.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${errs.length ? `<div class="look err"><b>Błąd do wyłapania</b><ul>${errs.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${!cues.length && !errs.length ? `<div class="look">${esc(f.tag === 'cwicz' ? 'Ile minut, w jakich parach i od jakiej pozycji ćwiczyć: szczegóły w zakładce Plan kursu.' : f.tag === 'zasada' ? 'Zasada, która ułatwia całą resztę. Więcej w zakładce Zasady i trening.' : 'Obejrzyj najpierw całość, potem przejdź po kolei przez kroki.')}</div>` : ''}`;
    $('#tl').innerHTML = `
      <span class="mk" style="left:${pct(f.s).toFixed(2)}%">${fmt(f.s)}</span>
      <div class="track">${sameVid.map(([x, i]) => `<button class="sg ${esc(x.tag)} ${i === fi ? 'on' : ''}" data-i="${i}" style="left:${pct(x.s).toFixed(2)}%;width:${Math.max(0.8, pct(x.e) - pct(x.s)).toFixed(2)}%" aria-label="${esc(`${i + 1}. ${x.cap}, od ${fmt(x.s)}`)}"></button>`).join('')}<span class="phd" id="phd" hidden></span></div>
      <div class="ends"><span>0:00</span><span>${esc(v.dur)}</span></div>`;
    $('#sact').innerHTML = embed ? `
      <div class="row">
        <button class="play" id="ppB">${ICON.play}Odtwórz fragment</button>
        <button class="sbtn" id="againB" aria-label="Fragment od początku">${ICON.again}</button>
        <button class="sbtn" id="prevB" aria-label="Poprzedni fragment">${ICON.prev}</button>
        <button class="sbtn" id="nextB" aria-label="Następny fragment">${ICON.next}</button>
        <span class="rng"><span id="rngNow">${f.e - f.s} s</span> · ${fmt(f.s)}–${fmt(f.e)}</span>
      </div>
      <div class="row">
        <div class="sseg" role="group" aria-label="Tempo odtwarzania">${[0.5, 0.75, 1].map(r => `<button data-rate="${r}" aria-pressed="${pref.rate === r}">${String(r).replace('.', ',')}×</button>`).join('')}</div>
        <button class="sbtn tg" id="loopB" aria-pressed="${pref.loop}">Zapętl</button>
        <button class="sbtn tg" id="autoB" aria-pressed="${pref.auto}" title="Po skończeniu fragmentu włącz następny">Autoodtwarzanie</button>
        <span class="sp"></span>
        <button class="sbtn" id="seenB" aria-pressed="false"></button>
        <a class="sbtn" href="${yt(f.v, f.s)}" target="_blank" rel="noopener" aria-label="Otwórz na YouTube">${ICON.ext}</a>
      </div>` : `
      <div class="row">
        <a class="play" id="playA" href="${yt(f.v, f.s)}" target="_blank" rel="noopener">${ICON.play}Oglądaj od ${fmt(f.s)}</a>
        <span class="rng">${fmt(f.s)}–${fmt(f.e)} · ${f.e - f.s} s</span>
        <span class="sp"></span>
        <button class="sbtn" id="seenB" aria-pressed="false"></button>
        <button class="sbtn" id="prevB" aria-label="Poprzedni fragment">${ICON.prev}</button>
        <button class="sbtn" id="nextB" aria-label="Następny fragment">${ICON.next}</button>
      </div>`;
    updateControls();
    P.tick();
  }
  function updateControls() {
    if (!cur) return;
    const seen = !!store.f[fkey(fi)], sb = $('#seenB');
    if (sb) { sb.setAttribute('aria-pressed', seen); sb.title = seen ? 'Kliknij, aby odznaczyć' : 'Oznacz fragment jako obejrzany'; sb.innerHTML = (seen ? ICON.check : ICON.ring) + 'Obejrzany'; }
    const pp = $('#ppB');
    if (pp) {
      const playing = P.state === ST.PLAYING || P.state === ST.BUFFERING;
      const f = cur.frags[fi], here = P.loaded && P.loaded.v === f.v && P.loaded.s === f.s;
      pp.innerHTML = playing && here ? ICON.pause + 'Pauza' : (here && P.state === ST.PAUSED ? ICON.play + 'Wznów' : ICON.play + 'Odtwórz fragment');
      pp.disabled = !P.ready;
    }
  }
  function renderList() {
    const t = cur;
    $('#flist').innerHTML = t.frags.map((f, i) => {
      const v = VID[f.v], other = v && i > 0 && t.frags[i - 1].v !== f.v;
      return `<li><button class="${esc(f.tag)}" data-i="${i}" aria-current="${i === fi}"><span class="bar"></span><span class="no">${i + 1}</span><span class="tx">${esc(f.cap)}${other || i === 0 ? `<small>${esc(v ? v.pl : '')}</small>` : ''}</span><span class="tm">${fmt(f.s)}${store.f[fkey(i)] ? `<i>${ICON.check.replace('<svg', '<svg width="14" height="14"')}</i>` : ''}</span></button></li>`;
    }).join('');
  }
  function goFrag(i, o = {}) {
    const n = cur.frags.length;
    fi = (i + n) % n;
    store.last[cur.id] = fi; save();
    renderScreen(); renderList();
    if (P.mode === 'embed') P.load(cur.frags[fi], !!o.play);
    const b = $(`#flist button[data-i="${fi}"]`);
    if (b) { b.scrollIntoView({ block: 'nearest' }); if (o.focus) b.focus(); }
  }
  $('#flist').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) goFrag(+b.dataset.i, { play: true }); });
  $('#screen').addEventListener('click', e => {
    const sg = e.target.closest('.sg'); if (sg) { goFrag(+sg.dataset.i, { play: P.mode === 'embed' }); return; }
    const rb = e.target.closest('[data-rate]');
    if (rb) { pref.rate = +rb.dataset.rate; savePref(); document.querySelectorAll('[data-rate]').forEach(x => x.setAttribute('aria-pressed', x === rb)); try { if (P.ready) P.yt.setPlaybackRate(pref.rate); } catch (er) { /* brak */ } return; }
    if (e.target.closest('#ppB')) P.toggle();
    else if (e.target.closest('#againB')) P.restart();
    else if (e.target.closest('#prevB')) goFrag(fi - 1, { play: P.mode === 'embed' && P.state === ST.PLAYING });
    else if (e.target.closest('#nextB')) goFrag(fi + 1, { play: P.mode === 'embed' && P.state === ST.PLAYING });
    else if (e.target.closest('#loopB')) { pref.loop = !pref.loop; if (pref.loop) pref.auto = false; savePref(); renderScreen(); }
    else if (e.target.closest('#autoB')) { pref.auto = !pref.auto; if (pref.auto) pref.loop = false; savePref(); renderScreen(); }
    else if (e.target.closest('#seenB')) { const k = fkey(fi); if (store.f[k]) delete store.f[k]; else store.f[k] = 1; save(); updateControls(); renderList(); }
    else if (e.target.closest('#playA')) markSeen(fi);
  });

  /* ---------- instrukcja ---------- */
  function renderDetail() {
    const t = cur, i = TECH.indexOf(t), prev = TECH[i - 1], next = TECH[i + 1];
    const vids = [...new Set(t.frags.map(f => f.v))].map(v => VID[v]).filter(Boolean);
    $('#detail').innerHTML = `
      <p class="sum">${esc(t.sum)}</p>
      <p class="when"><b>Kiedy:</b> ${esc(t.when)}</p>
      <div class="cols">
        <div class="box cue"><h3>Jak to zrobić</h3><ol>${t.cues.map(c => `<li>${esc(c)}</li>`).join('')}</ol></div>
        <div class="box err"><h3>Typowe błędy</h3><ul>${t.errs.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
        <div class="box"><h3>Jak ćwiczyć</h3><ul>${t.drills.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
      </div>
      <div class="next"><b>Kiedy przejść dalej</b>${esc(t.next)}</div>
      <p class="full">Całe filmy: ${vids.map(v => `<a href="${yt(v.id)}" target="_blank" rel="noopener">${esc(v.pl)} (${esc(v.dur)})</a>`).join(' ')}</p>
      <div class="nav2">${prev ? `<a class="btn" href="#${esc(prev.id)}">← ${esc(prev.name)}</a>` : ''}${next ? `<a class="btn" href="#${esc(next.id)}">${esc(next.name)} →</a>` : ''}</div>`;
  }

  function show(id) {
    const t = TECH.find(x => x.id === id) || TECH[0];
    if (!t) return;
    setView('techniki');
    if (cur === t) return;
    cur = t;
    fi = Math.min(store.last[t.id] || 0, t.frags.length - 1);
    renderHead(); renderScreen(); renderList(); renderDetail(); renderPath();
    if (P.mode === 'embed') P.load(t.frags[fi], false);
    window.scrollTo(0, 0);
  }

  /* ---------- plan kursu ---------- */
  function renderPlan() {
    const seenV = VIDEOS.filter(v => store.v[v[1]]).length;
    const mastered = TECH.filter(t => store.t[t.id] === 2).length;
    const allF = TECH.reduce((a, t) => a + t.frags.length, 0), seenF = Object.keys(store.f).filter(k => TECH.some(t => k.startsWith(t.id + ':'))).length;
    const meter = (a, b) => `<div class="meter"><i style="width:${(a / b * 100).toFixed(1)}%"></i></div>`;
    let html = `<div class="page"><header><h2>Plan kursu</h2>
      <p class="lead">69 filmów w 11 rozdziałach: 9 lekcji z technikami, wprowadzenie, półmetek i zakończenie. Odhaczaj obejrzane filmy, a przy każdej lekcji znajdziesz plan treningu z filmu podsumowującego.</p></header>
      <div class="stats">
        <div class="stat"><div class="big">${seenV}/${VIDEOS.length}</div><div class="lab">obejrzane filmy</div>${meter(seenV, VIDEOS.length)}</div>
        <div class="stat"><div class="big">${seenF}/${allF}</div><div class="lab">obejrzane fragmenty technik</div>${meter(seenF, allF)}</div>
        <div class="stat"><div class="big">${mastered}/${TECH.length}</div><div class="lab">techniki oznaczone jako opanowane</div>${meter(mastered, TECH.length)}</div>
      </div>
      <div class="method">
        <div><b>Drilling</b><p>Partner bez oporu, minutnik zamiast liczenia powtórzeń, wolne tempo, każdy krok po kolei. Na początek jedna strona.</p></div>
        <div><b>Sparing ukierunkowany</b><p>Jedna pozycja z oporem. Gdy ktoś osiągnie cel albo wypadnie z pozycji: reset i jeszcze raz.</p></div>
        <div><b>Powtórki</b><p>Po treningu wróć do filmów: wyłap szczegóły, które umknęły, i znów je przećwicz.</p></div>
        <div><b>Rytm</b><p>Kurs zaleca taki trening 2 razy w tygodniu; własne techniki ćwicz też na open macie.</p></div>
      </div>`;
    for (const c of CHAPTERS) {
      const l = c.lesson ? lessonOf(c.lesson) : null;
      const vids = VIDEOS.filter(v => v[5] === c.ch);
      const done = vids.filter(v => store.v[v[1]]).length;
      const title = l ? `Lekcja ${l.n}: ${l.name}` : c.title;
      const plan = l && PLANS[l.n];
      const list = `<ul class="vlist">${vids.map(v => {
        const tid = VTECH[v[1]];
        return `<li><label class="vchk"><input type="checkbox" data-v="${esc(v[1])}" ${store.v[v[1]] ? 'checked' : ''} aria-label="${esc('Obejrzany: ' + v[4])}"></label>
          <span class="vt"><a href="${yt(v[1])}" target="_blank" rel="noopener">${esc(v[4])}</a><small>${v[0]}. ${esc(v[3])}</small></span>
          <span class="k k-${esc(v[6])}">${KIND[v[6]] || ''}</span><span class="d">${esc(v[2])}</span>
          ${tid ? `<a class="go" href="#${esc(tid)}">fragmenty →</a>` : ''}</li>`;
      }).join('')}</ul>`;
      const box = plan ? `<div class="trainbox"><h4>Drilling</h4><table>${plan.d.map(r => `<tr><td>${esc(r[0])}${r[2] ? `<small>${esc(r[2])}</small>` : ''}</td><td class="m">${esc(r[1])}</td></tr>`).join('')}</table>
          <h4>Sparing ukierunkowany</h4><table>${plan.s.map(r => `<tr><td>${esc(r[0])}${r[2] ? `<small>${esc(r[2])}</small>` : ''}</td><td class="m">${esc(r[1])}</td></tr>`).join('')}</table>
          <a href="${yt(plan.v, plan.t)}" target="_blank" rel="noopener">Plan w filmie od ${fmt(plan.t)}</a></div>` : '';
      html += `<section class="chap" id="ch-${c.ch}"><div class="lh"><h3>${esc(title)}</h3><span class="ch">rozdział ${c.ch} playlisty</span><span class="lp">${done}/${vids.length} obejrzanych</span></div>
        <p class="ls">${esc(l ? l.sum : c.sum)}</p>
        ${box ? `<div class="lgrid">${list}${box}</div>` : list}</section>`;
    }
    html += '</div>';
    $('#v-plan').innerHTML = html;
  }
  $('#v-plan').addEventListener('change', e => {
    const c = e.target.closest('input[data-v]'); if (!c) return;
    if (c.checked) store.v[c.dataset.v] = 1; else delete store.v[c.dataset.v];
    save(); const y = window.scrollY; renderPlan(); window.scrollTo(0, y);
  });

  /* ---------- zasady i trening ---------- */
  function renderRules() {
    const link = s => `<a href="${yt(s[0], s[1])}" target="_blank" rel="noopener"><span>${fmt(s[1])}</span> ${esc(s[2])}</a>`;
    const groups = src => { const g = []; for (const s of src) { let x = g.find(y => y.v === s[0]); if (!x) g.push(x = { v: s[0], items: [] }); x.items.push(s); } return g; };
    const ladder = `<ol class="ladder">${LADDER.map(r => `<li class="${r.k}">${esc(r.t)}<small>${esc(r.n)}</small></li>`).join('')}</ol><div class="ladnote"><span>← z dołu wracaj do gardy</span><span>z góry idź wyżej →</span></div>`;
    $('#v-zasady').innerHTML = `<div class="page"><header><h2>Zasady i trening</h2>
      <p class="lead">Wszystko, czego kurs uczy poza samymi technikami: jak trenować, jak bezpiecznie zakładać poddania i jak zachowywać się na macie. Przy każdej zasadzie są fragmenty filmów.</p></header>
      <div class="rules">${RULES.map(r => `<section class="rule ${r.wide ? 'wide' : ''}" id="z-${esc(r.id)}"><h3>${esc(r.title)}</h3>
        ${r.ladder ? ladder : ''}${r.body.map(p => `<p>${p}</p>`).join('')}
        ${groups(r.src).map(g => `<div class="vs"><span class="vn">${esc((VID[g.v] || {}).pl || '')}:</span>${g.items.map(link).join('')}</div>`).join('')}</section>`).join('')}</div></div>`;
  }

  /* ---------- routing i klawiatura ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'plan' || h === 'zasady') { setView(h); window.scrollTo(0, 0); return; }
    show(h === 'techniki' || !h ? (cur ? cur.id : TECH[0].id) : h);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('keydown', e => {
    if (view !== 'techniki' || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select')) return;
    const inList = !!e.target.closest('#flist');
    if (e.key === 'ArrowRight' || (e.key === 'ArrowDown' && inList)) { e.preventDefault(); goFrag(fi + 1, { focus: inList, play: P.mode === 'embed' && P.state === ST.PLAYING }); }
    if (e.key === 'ArrowLeft' || (e.key === 'ArrowUp' && inList)) { e.preventDefault(); goFrag(fi - 1, { focus: inList, play: P.mode === 'embed' && P.state === ST.PLAYING }); }
    if (e.key === ' ' && e.target === document.body && P.mode === 'embed') { e.preventDefault(); P.toggle(); }
  });
  renderRules();
  route();
  P.init();
}
