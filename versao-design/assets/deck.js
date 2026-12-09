/* Connecta Day — motor da apresentação (sem dependências, funciona offline via file://) */
(() => {
  const qs = new URLSearchParams(location.search);
  const MODE = qs.has('presenter') ? 'presenter' : qs.has('preview') ? 'preview' : qs.has('print') ? 'print' : 'main';
  document.documentElement.dataset.mode = MODE;

  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const bar = document.querySelector('#progress i');
  const maxStep = s => Math.max(0, +(s.dataset.steps || 0), ...[...s.querySelectorAll('[data-step]')].map(e => +e.dataset.step));
  const MAX = slides.map(maxStep);
  const fmt = n => String(Math.round(n));
  let cur = -1, step = 0;

  /* ---------- contadores ---------- */
  function runCount(el) {
    const to = +el.dataset.count, dur = +(el.dataset.dur || 700), t0 = performance.now();
    cancelAnimationFrame(el._raf);
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) el._raf = requestAnimationFrame(tick);
    };
    el.textContent = '0';
    el._raf = requestAnimationFrame(tick);
  }

  /* ---------- aplica o estado (passo k) de um slide ---------- */
  function applyStep(s, k, animate, prev) {
    s.querySelectorAll('[data-step]').forEach(e => e.classList.toggle('on', +e.dataset.step <= k));
    for (let n = 1; n <= 9; n++) s.classList.toggle('st' + n, k >= n);
    s.querySelectorAll('[data-count]').forEach(c => {
      const own = +(c.closest('[data-step]')?.dataset.step ?? 0);
      cancelAnimationFrame(c._raf);
      if (own > k) c.textContent = '0';
      else if (animate && own > prev) runCount(c);
      else c.textContent = c.dataset.count;
    });
  }

  /* ---------- vídeo ---------- */
  const vslide = document.querySelector('.sv');
  const video = vslide?.querySelector('video.main'), bgv = vslide?.querySelector('video.bgv');
  const live = MODE === 'main';
  // versão em arquivo único: o vídeo vem embutido em base64 e vira um Blob na abertura
  const emb = document.getElementById('video-data');
  if (emb && live && video) {
    const bin = atob(emb.textContent.trim()), buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([buf], { type: 'video/mp4' }));
    video.src = url; bgv.src = url;
  }
  if (video && live) {
    video.addEventListener('ended', () => { vslide.classList.add('ended'); bgv.pause(); });
    video.addEventListener('play', () => { vslide.classList.remove('blocked', 'ended'); bgv.currentTime = video.currentTime; bgv.play().catch(() => {}); });
    video.addEventListener('pause', () => bgv.pause());
  }
  function enterVideo() {
    if (!live) return;
    vslide.classList.remove('ended', 'blocked');
    video.currentTime = 0; video.muted = false; video.volume = 1;
    video.play().catch(() => vslide.classList.add('blocked'));   // navegador bloqueou o som: pede um clique
  }
  function leaveVideo() { if (live && video) { video.pause(); bgv.pause(); } }
  function toggleVideo() {
    if (video.ended || vslide.classList.contains('ended')) return next();
    video.paused ? video.play().catch(() => {}) : video.pause();
  }

  /* ---------- navegação ---------- */
  function show(i, k, opts = {}) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    k = Math.max(0, Math.min(MAX[i], k));
    const animate = live && !opts.instant;
    if (i !== cur) {
      const old = slides[cur], s = slides[i];
      if (old) {
        old.classList.remove('active'); old.classList.add('leaving');
        setTimeout(() => old.classList.remove('leaving'), 620);
        if (old === vslide) leaveVideo();
      }
      const fresh = animate && k === 0;
      s.classList.add('no-anim'); applyStep(s, fresh ? -1 : k, false, k); void s.offsetWidth; s.classList.remove('no-anim');
      s.classList.add('active');
      if (fresh) requestAnimationFrame(() => requestAnimationFrame(() => applyStep(s, 0, true, -1)));
      cur = i; step = k;
      if (s === vslide) enterVideo();
    } else if (k !== step) {
      const prev = step; step = k;
      if (!animate) slides[i].classList.add('no-anim');
      applyStep(slides[i], k, animate, prev);
      if (!animate) { void slides[i].offsetWidth; slides[i].classList.remove('no-anim'); }
    }
    const total = MAX.reduce((a, m) => a + m + 1, 0) - 1;
    const done = MAX.slice(0, cur).reduce((a, m) => a + m + 1, 0) + step;
    if (bar) bar.style.width = (100 * done / total) + '%';
    if (live) { try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {} sync(); }
  }
  const next = () => step < MAX[cur] ? show(cur, step + 1) : show(cur + 1, 0);
  const prev = () => step > 0 ? show(cur, step - 1) : (cur > 0 && show(cur - 1, MAX[cur - 1], { instant: true }));

  /* ---------- escala 16:9 ---------- */
  function fit() {
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${k})`;
  }

  /* ---------- modo apresentador (janela separada, sincronizada por postMessage) ---------- */
  let pres = null;
  const base = location.href.split('#')[0].split('?')[0];
  function sync() { if (pres && !pres.closed) pres.postMessage({ cd: 1, i: cur, step, max: MAX[cur] }, '*'); }
  function openPresenter() {
    pres = window.open(base + '?presenter=1', 'connecta-apresentador', 'width=1360,height=820');
    if (!pres) alert('O navegador bloqueou a janela do apresentador. Permita pop-ups para este arquivo e aperte S de novo.');
  }
  function fullscreen() {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
  }
  function command(c, a) {
    if (c === 'next') next(); else if (c === 'prev') prev();
    else if (c === 'first') show(0, 0); else if (c === 'last') show(slides.length - 1, 0);
    else if (c === 'goto') show(a, 0); else if (c === 'hello') sync();
  }
  const KEYS = { ArrowRight: 'next', ArrowDown: 'next', ' ': 'next', PageDown: 'next', Enter: 'next',
                 ArrowLeft: 'prev', ArrowUp: 'prev', PageUp: 'prev', Backspace: 'prev', Home: 'first', End: 'last' };

  if (MODE === 'main') {
    addEventListener('resize', fit); fit();
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (KEYS[e.key]) { e.preventDefault(); command(KEYS[e.key]); }
      else if (k === 'f') fullscreen();
      else if (k === 's') openPresenter();
    });
    document.getElementById('viewport').addEventListener('click', e => {
      if (e.target.closest('a')) return;
      slides[cur] === vslide ? toggleVideo() : next();
    });
    addEventListener('message', e => { if (e.data && e.data.cd === 1 && e.data.cmd) command(e.data.cmd, e.data.arg); });
    let idle; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add('idle'), 2500); };
    addEventListener('mousemove', wake); wake();
    const start = parseInt(location.hash.slice(1), 10);
    show(start >= 1 && start <= slides.length ? start - 1 : 0, 0);
  }

  if (MODE === 'preview') {
    addEventListener('resize', fit); fit();
    document.documentElement.classList.add('no-anim');
    addEventListener('message', e => { if (e.data && e.data.cd === 1 && 'i' in e.data) show(e.data.i, e.data.step, { instant: true }); });
    show(0, 0, { instant: true });
    parent.postMessage({ cd: 1, ready: 1 }, '*');
  }

  if (MODE === 'print') {
    document.documentElement.classList.add('no-anim');
    slides.forEach((s, i) => applyStep(s, MAX[i], false, MAX[i]));
  }

  if (MODE === 'presenter') {
    const titles = slides.map(s => s.dataset.title || '');
    const notes = slides.map(s => s.querySelector('.notes')?.innerHTML || '');
    const el = document.createElement('div'); el.id = 'presenter';
    el.innerHTML = `
      <header><b>Connecta Day</b><span class="pos"></span><span class="left"></span>
        <span class="clock"></span><span class="timer" title="Clique: iniciar/pausar · R: zerar">00:00</span></header>
      <div class="col"><div class="lab">Na tela agora</div><div class="frame"><iframe class="fc" src="${base}?preview=1"></iframe></div>
        <div class="lab">Fala</div><div class="notesbox"></div></div>
      <div class="col"><div class="lab">Próximo slide</div><div class="frame"><iframe class="fn" src="${base}?preview=1"></iframe></div>
        <div class="nav"><button data-c="prev">← Voltar</button><button data-c="next">Avançar →</button></div>
        <div class="help">Setas ou espaço avançam e voltam (aqui ou na janela principal).<br>Cronômetro: começa no primeiro avanço · clique pausa/retoma · R zera. Meta: 15 a 20 min.<br>Tela cheia: aperte F na janela principal (a que vai para o projetor).</div></div>`;
    document.body.appendChild(el);
    const $ = s => el.querySelector(s), fc = $('.fc'), fn = $('.fn');
    let st = { i: 0, step: 0, max: 0 }, t0 = null, acc = 0, running = false;
    const send = (c, a) => opener && opener.postMessage({ cd: 1, cmd: c, arg: a }, '*');
    function scale() { el.querySelectorAll('.frame').forEach(f => { f.firstElementChild.style.transform = `scale(${f.clientWidth / 1920})`; }); }
    function paint() {
      $('.pos').textContent = `Slide ${st.i + 1} de ${slides.length} — ${titles[st.i]}`;
      const rest = st.max - st.step;
      $('.left').textContent = rest ? `${rest} clique${rest > 1 ? 's' : ''} neste slide` : 'próximo clique troca de slide';
      $('.notesbox').innerHTML = notes[st.i];
      fc.contentWindow.postMessage({ cd: 1, i: st.i, step: st.step }, '*');
      const n = Math.min(slides.length - 1, st.i + 1);
      fn.contentWindow.postMessage({ cd: 1, i: n, step: st.i + 1 >= slides.length ? MAX[n] : 99 }, '*');
    }
    addEventListener('message', e => {
      const d = e.data; if (!d || d.cd !== 1) return;
      if (d.ready) return paint();
      if ('i' in d) {
        if ((d.i !== st.i || d.step !== st.step) && t0 === null && !acc) { t0 = Date.now(); running = true; }
        st = d; paint();
      }
    });
    addEventListener('keydown', e => {
      if (KEYS[e.key]) { e.preventDefault(); send(KEYS[e.key]); }
      else if (e.key.toLowerCase() === 'r') { acc = 0; t0 = null; running = false; }
    });
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.dataset.c); });
    $('.timer').addEventListener('click', () => {
      if (running) { acc += Date.now() - t0; running = false; } else { t0 = Date.now(); running = true; }
    });
    setInterval(() => {
      const ms = acc + (running ? Date.now() - t0 : 0), s = Math.floor(ms / 1000), tm = $('.timer');
      tm.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      tm.classList.toggle('warn', s >= 15 * 60 && s < 20 * 60); tm.classList.toggle('over', s >= 20 * 60);
      $('.clock').textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }, 250);
    addEventListener('resize', scale); scale();
    if (opener) send('hello'); else $('.notesbox').innerHTML = '<p>Abra o <em>index.html</em> e aperte <em>S</em> para usar o modo apresentador.</p>';
  }
})();
