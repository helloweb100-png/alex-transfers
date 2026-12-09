/* =========================================================
   ALEX TRANSFERS · script.js
   Vanilla JS, sin librerías. Cada módulo va protegido con safe():
   si uno falla, el resto de la página sigue funcionando.
   ========================================================= */

/* ÚNICA definición del número de WhatsApp (formato internacional sin "+"). */
const WHATSAPP_NUMBER = "526241658459";

(function () {
  'use strict';
  window.__atOK = true;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const TAU = Math.PI * 2;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const safe = (fn, name) => { try { fn(); } catch (e) { console.warn('[AT] módulo con error:', name || fn.name, e); } };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const onReady = (fn) => {
    if (document.body.classList.contains('ready')) fn();
    else document.addEventListener('at:ready', fn, { once: true });
  };
  const watch = (el, cb) => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver((es) => cb(es[0].isIntersecting), { threshold: 0 }).observe(el);
  };

  /* Idioma: texto en español (por defecto) o su traducción de i18n.js. Si i18n.js no cargó, queda en español. */
  const T = (key, es) => (window.ATi18n ? window.ATi18n.t(key, es) : es);

  /* Enlace de WhatsApp con mensaje */
  function waLink(texto) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texto);
  }

  /* Hora de Los Cabos */
  let tzFmt = null;
  try {
    tzFmt = new Intl.DateTimeFormat('es-MX', { timeZone: 'America/Mazatlan', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch (e) { tzFmt = null; }
  function tzHMS(d) {
    d = d || new Date();
    let h, m, s;
    if (tzFmt) {
      const o = {};
      tzFmt.formatToParts(d).forEach((p) => { o[p.type] = p.value; });
      h = (+o.hour) % 24; m = +o.minute; s = +o.second;
    } else { h = d.getHours(); m = d.getMinutes(); s = d.getSeconds(); }
    const z = (n) => String(n).padStart(2, '0');
    return { h, m, s, str: z(h) + ':' + z(m) + ':' + z(s) };
  }

  /* ---------- WhatsApp: enlaces y botón flotante ---------- */
  safe(function initWA() {
    const has = !!WHATSAPP_NUMBER;
    const links = () => $$('[data-wa]').forEach((a) => {
      if (!has) { a.hidden = true; return; }
      a.href = waLink(a.dataset.wa || T('wa.info', 'Hola Alex Transfers, quiero información de un traslado.'));
      a.target = '_blank';
      a.rel = 'noopener';
    });
    links();
    /* Al cambiar de idioma el mensaje (data-wa) ya viene traducido: se rehace el enlace */
    document.addEventListener('at:lang', links);
    if (!has) {
      const send = $('#f-send');
      if (send) send.hidden = true;
      return;
    }
    const wa = $('#wa-float');
    if (wa) setTimeout(() => wa.classList.add('open'), 6000);
  }, 'wa');

  /* ---------- Cargador ---------- */
  safe(function initLoader() {
    const L = $('#loader');
    const n = $('#ld-n');
    const t0 = performance.now();
    const DUR = 1650;
    (function tick(now) {
      const k = clamp((now - t0) / DUR);
      if (n) n.textContent = String(Math.round(k * 100)).padStart(3, '0');
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    setTimeout(() => {
      if (L) L.classList.add('is-done');
      document.body.classList.add('ready');
      document.dispatchEvent(new Event('at:ready'));
    }, 1700);
    setTimeout(() => { if (L) L.remove(); }, 2350);
  }, 'loader');

  /* ---------- Separar texto en palabras ---------- */
  function wrapWords(root, make) {
    let idx = 0;
    (function walk(node) {
      Array.from(node.childNodes).forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(' '));
            else frag.appendChild(make(p, idx++));
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) walk(ch);
      });
    })(root);
    return idx;
  }
  safe(function splitHeadings() {
    const splitEl = (el) => {
      if (el.hasAttribute('data-split')) {
        wrapWords(el, (txt, i) => {
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.className = 'wi';
          s.style.setProperty('--i', i); s.textContent = txt;
          w.appendChild(s); return w;
        });
      } else if (el.hasAttribute('data-words')) {
        const total = el.textContent.trim().split(/\s+/).length;
        wrapWords(el, (txt, i) => {
          const s = document.createElement('span'); s.className = 'mw';
          s.style.setProperty('--t', ((i / total) * 0.42).toFixed(3)); s.textContent = txt; return s;
        });
      } else if (el.hasAttribute('data-letters')) {
        const txt = el.textContent.trim();
        el.textContent = '';
        Array.from(txt).forEach((c, i) => {
          const s = document.createElement('span');
          if (c === ' ') { s.className = 'sp'; } else { s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = c; }
          s.setAttribute('aria-hidden', 'true');
          el.appendChild(s);
        });
      }
    };
    $$('[data-split],[data-words],[data-letters]').forEach(splitEl);
    /* i18n.js lo usa para volver a partir un título cuando cambia su texto de idioma */
    window.__atSplit = splitEl;
  }, 'split');

  /* ---------- Revelado al scroll (IO + respaldo por geometría) ---------- */
  safe(function initReveal() {
    const els = $$('[data-reveal],[data-split],[data-letters]');
    const show = (el) => el.classList.add('in');
    const geo = () => {
      const vh = innerHeight;
      els.forEach((el) => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) show(el);
      });
    };
    let ticking = false;
    const req = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; geo(); }); };
    onReady(() => {
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => {
          es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
        els.forEach((el) => io.observe(el));
      }
      geo();
      addEventListener('scroll', req, { passive: true });
      addEventListener('resize', req);
      setTimeout(geo, 2000);
      setTimeout(geo, 4000);
    });
    /* Seguro extra: a los 6 s nada puede seguir oculto en la ventana. */
    setTimeout(geo, 6000);
  }, 'reveal');

  /* ---------- Motor de escenas (scroll suavizado → --p) ---------- */
  const sceneCB = {};
  safe(function initScenes() {
    const list = $$('[data-scene]').map((el) => ({
      el, mode: el.dataset.scene, min: +el.dataset.pinMin || 0, s: null, w: -1,
    }));
    const target = (sc, vh) => {
      const r = sc.el.getBoundingClientRect();
      let mode = sc.mode;
      if (mode === 'pin' && innerWidth < sc.min) mode = 'view';
      if (mode === 'pin') { const tot = r.height - vh; return tot > 0 ? clamp(-r.top / tot) : 0; }
      if (mode === 'line') return clamp((vh * 0.6 - r.top) / Math.max(1, r.height));
      return clamp((vh - r.top) / (vh + r.height));
    };
    function frame() {
      const vh = innerHeight;
      const ps = list.map((sc) => target(sc, vh));
      list.forEach((sc, i) => {
        const p = ps[i];
        if (sc.s === null || reduce) sc.s = p;
        else { sc.s += (p - sc.s) * 0.1; if (Math.abs(p - sc.s) < 0.0004) sc.s = p; }
        const v = sc.s.toFixed(4);
        if (v !== sc.w) {
          sc.w = v;
          sc.el.style.setProperty('--p', v);
          const cb = sceneCB[sc.el.id];
          if (cb) cb(sc.s, p);
        }
      });
      requestAnimationFrame(frame);
    }
    frame();
  }, 'scenes');

  /* ---------- Encabezado, progreso, volver arriba ---------- */
  safe(function initHeader() {
    const hdr = $('#hdr');
    const root = document.documentElement;
    let tick = false;
    const upd = () => {
      tick = false;
      const y = scrollY;
      if (hdr) hdr.classList.toggle('scrolled', y > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      root.style.setProperty('--sp', max > 0 ? clamp(y / max).toFixed(4) : 0);
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd);
    upd();
    const top = $('#totop');
    if (top) top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }, 'header');

  /* ---------- Menú móvil ---------- */
  safe(function initMenu() {
    const btn = $('#burger'), menu = $('#menu'), hdr = $('#hdr');
    if (!btn || !menu) return;
    const outside = ['main', 'footer', '#wa-float'].map((s) => $(s)).filter(Boolean);
    const links = () => [btn, ...$$('a', menu)];
    const label = (open) => btn.setAttribute('aria-label', open ? T('menu.close', 'Cerrar menú') : T('menu.open', 'Abrir menú'));
    document.addEventListener('at:lang', () => label(btn.getAttribute('aria-expanded') === 'true'));
    const set = (open) => {
      btn.setAttribute('aria-expanded', open);
      label(open);
      menu.classList.toggle('open', open);
      menu.toggleAttribute('inert', !open);
      menu.setAttribute('aria-hidden', !open);
      outside.forEach((o) => o.toggleAttribute('inert', open));
      if (hdr) hdr.classList.toggle('menu-open', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) setTimeout(() => { const a = $('a', menu); if (a) a.focus(); }, 80);
      else btn.focus({ preventScroll: true });
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => { set(false); }));
    document.addEventListener('keydown', (e) => {
      if (btn.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') { set(false); return; }
      if (e.key === 'Tab') {
        const l = links(); const first = l[0], last = l[l.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    matchMedia('(min-width:1024px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }, 'menu');

  /* ---------- Reloj en vivo (hero) ---------- */
  safe(function initHudClock() {
    const c = $('#hud-clock');
    if (!c) return;
    const t = () => { c.textContent = tzHMS().str; };
    t(); setInterval(t, 1000);
  }, 'hud');

  /* ---------- Partículas bokeh (reutilizable) ---------- */
  function makeBokeh(cv, count, warm) {
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return null;
    let w = 1, h = 1, dpr = 1;
    const P = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 3, a: 0.08 + Math.random() * 0.22,
      v: 0.004 + Math.random() * 0.014, f: 0.4 + Math.random() * 1.2, ph: Math.random() * TAU,
      c: (warm || Math.random() < 0.6) ? '203,170,106' : '242,244,247',
    }));
    function size() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = cv.width = Math.max(1, Math.round(r.width * dpr));
      h = cv.height = Math.max(1, Math.round(r.height * dpr));
    }
    function draw(t, dt) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of P) {
        p.y -= p.v * dt;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        const a = p.a * (0.55 + 0.45 * Math.sin(t * p.f + p.ph));
        const R = p.r * dpr * (warm ? 2.4 : 1.7);
        const x = p.x * w, y = p.y * h;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R * 3);
        g.addColorStop(0, 'rgba(' + p.c + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + p.c + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, R * 3, 0, TAU); ctx.fill();
      }
    }
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(cv); else addEventListener('resize', size);
    return { draw };
  }

  /* ---------- HERO: guilloché + bokeh + parallax 3D ---------- */
  safe(function initHero() {
    const hero = $('#inicio'), cv = $('#guilloche'), bkCv = $('#bokeh-hero');
    if (!hero || !cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const bokeh = bkCv ? makeBokeh(bkCv, 40, false) : null;
    const tilt = $('#halo-tilt'), photo = $('#hero-photo'), copy = $('#hero-copy');
    const N = innerWidth < 768 ? 160 : 240, N2 = 90;
    let dpr = 1;
    function size() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
    }
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(cv); else addEventListener('resize', size);

    function draw(t) {
      const W = cv.width, H = cv.height;
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const cx = W / 2, cy = H / 2, R = W * 0.46;
      const rot = (t * TAU) / 150;
      const s = Math.sin(t * 0.045);
      const m = 2 + 5 * (0.5 + 0.5 * s);
      ctx.lineWidth = 0.6 * dpr;
      /* anillo exterior */
      ctx.strokeStyle = 'rgba(201,207,214,.16)';
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const a1 = rot + (i / N) * TAU;
        const j = (i * m) % N;
        const a2 = rot + (j / N) * TAU;
        ctx.moveTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1));
        ctx.lineTo(cx + R * Math.cos(a2), cy + R * Math.sin(a2));
      }
      ctx.stroke();
      /* anillo interior, contra-rotación y multiplicador inverso */
      const m2 = 2 + 5 * (0.5 - 0.5 * s);
      const r2 = R * 0.56, off2 = -rot * 1.7;
      ctx.strokeStyle = 'rgba(242,244,247,.12)';
      ctx.beginPath();
      for (let i = 0; i < N2; i++) {
        const a1 = off2 + (i / N2) * TAU;
        const j = (i * m2) % N2;
        const a2 = off2 + (j / N2) * TAU;
        ctx.moveTo(cx + r2 * Math.cos(a1), cy + r2 * Math.sin(a1));
        ctx.lineTo(cx + r2 * Math.cos(a2), cy + r2 * Math.sin(a2));
      }
      ctx.stroke();
      /* destello champán que recorre 12 acordes */
      const k = Math.floor(t * 14) % N;
      ctx.strokeStyle = 'rgba(203,170,106,.5)';
      ctx.lineWidth = 1.1 * dpr;
      ctx.beginPath();
      for (let q = 0; q < 12; q++) {
        const i = (k + q) % N;
        const a1 = rot + (i / N) * TAU;
        const j = (i * m) % N;
        const a2 = rot + (j / N) * TAU;
        ctx.moveTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1));
        ctx.lineTo(cx + R * Math.cos(a2), cy + R * Math.sin(a2));
      }
      ctx.stroke();
      /* círculo fino */
      ctx.lineWidth = 0.8 * dpr;
      ctx.strokeStyle = 'rgba(201,207,214,.14)';
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    }

    if (reduce) { draw(40); if (bokeh) bokeh.draw(10, 0); return; }

    let vis = true, nx = 0, ny = 0, cx = 0, cy = 0, last = 0;
    const t0 = performance.now();
    watch(hero, (v) => { vis = v; });
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      nx = (e.clientX - r.left) / r.width * 2 - 1;
      ny = (e.clientY - r.top) / r.height * 2 - 1;
    });
    hero.addEventListener('pointerleave', () => { nx = 0; ny = 0; });
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!vis || document.hidden) return;
      cx += (nx - cx) * 0.06; cy += (ny - cy) * 0.06;
      if (fine) {
        if (tilt) tilt.style.transform = 'rotateX(' + (-cy * 5).toFixed(2) + 'deg) rotateY(' + (cx * 5).toFixed(2) + 'deg)';
        if (photo) photo.style.transform = 'translate3d(' + (-cx * 12).toFixed(1) + 'px,' + (-cy * 12).toFixed(1) + 'px,0)';
        if (copy) copy.style.transform = 'translate3d(' + (cx * 4).toFixed(1) + 'px,' + (cy * 4).toFixed(1) + 'px,0)';
      }
      if (now - last < 22) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const t = (now - t0) / 1000;
      draw(t + 40);
      if (bokeh) bokeh.draw(t, dt);
    })(t0);
  }, 'hero');

  /* ---------- Manifiesto: ya lo mueve CSS con --p ---------- */

  /* ---------- LA RUTA ---------- */
  safe(function initRuta() {
    const path = $('#ruta-path'), car = $('#ruta-car');
    const nodes = $$('#ruta-nodes .rnode');
    const slides = $$('#ruta-frame .slide');
    const ests = $$('.est');
    if (!path || !car) return;
    const L = path.getTotalLength();
    /* nodos repartidos por el trazo */
    nodes.forEach((n, i) => {
      const pt = path.getPointAtLength(L * (i / (nodes.length - 1)));
      n.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
    });
    path.style.strokeDasharray = L;
    let cur = -1, prev = -1;
    function setStation(i) {
      if (i === cur) return;
      prev = cur; cur = i;
      ests.forEach((e, k) => e.classList.toggle('on', k === i));
      slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('prev', k === prev && k !== i); });
    }
    sceneCB['ruta'] = (s) => {
      if (innerWidth < 1024) { path.style.strokeDashoffset = 0; return; }
      path.style.strokeDashoffset = (L * (1 - s)).toFixed(1);
      const len = L * s;
      const a = path.getPointAtLength(Math.max(0, len - 1.5));
      const b = path.getPointAtLength(Math.min(L, len + 1.5));
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      const p = path.getPointAtLength(len);
      car.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
      nodes.forEach((n, i) => n.classList.toggle('on', s >= i / (nodes.length - 1) - 0.002));
      setStation(Math.min(3, Math.floor(s * 4)));
    };
    if (innerWidth >= 1024) setStation(0);
  }, 'ruta');

  /* ---------- LA FLOTA: recorrido horizontal + inclinación 3D ---------- */
  safe(function initFlota() {
    const wrap = $('#flota'), track = $('#flota-track');
    if (!wrap || !track) return;
    const measure = () => {
      const max = Math.max(0, track.scrollWidth - innerWidth);
      wrap.style.setProperty('--max', max + 'px');
    };
    measure();
    addEventListener('resize', measure);
    addEventListener('load', measure);
    setTimeout(measure, 1500);
    if (fine && !reduce) {
      $$('[data-tilt]').forEach((card) => {
        const inner = $('.fcard-in', card);
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          inner.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
          inner.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
          inner.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
          inner.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        });
        card.addEventListener('pointerleave', () => {
          inner.style.setProperty('--rx', '0deg'); inner.style.setProperty('--ry', '0deg');
        });
      });
    }
  }, 'flota');

  /* ---------- NOCHE: apertura + bokeh cálido ---------- */
  safe(function initNoche() {
    const sec = $('#noche');
    if (!sec) return;
    sceneCB['noche'] = (s) => { if (s > 0.32) sec.classList.add('is-open'); else if (s < 0.12) sec.classList.remove('is-open'); };
    /* Respaldo por geometría: si ya se avanzó más de ~30 % del recorrido, se abre */
    let rafN = 0;
    const geoN = () => {
      rafN = 0;
      const r = sec.getBoundingClientRect();
      const total = r.height - innerHeight;
      if (total > 0 && -r.top / total > 0.34) sec.classList.add('is-open');
      else if (total <= 0 && r.top < innerHeight * 0.5) sec.classList.add('is-open');
    };
    const reqN = () => { if (!rafN) rafN = requestAnimationFrame(geoN); };
    addEventListener('scroll', reqN, { passive: true });
    addEventListener('resize', reqN);
    setTimeout(geoN, 2000);
    /* Seguro: si el motor de escenas no avisa, se abre al llegar al final */
    const cv = $('#bokeh-noche');
    const b = cv ? makeBokeh(cv, 46, true) : null;
    if (!b) return;
    if (reduce) { b.draw(5, 0); return; }
    let vis = false, last = 0;
    watch(sec, (v) => { vis = v; });
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!vis || document.hidden || now - last < 22) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      b.draw(now / 1000, dt);
    })(0);
  }, 'noche');

  /* ---------- SERVICIOS: acordeón + vista previa que sigue al cursor ---------- */
  safe(function initServicios() {
    const items = $$('.svc-item');
    items.forEach((item) => {
      const btn = $('.svc-btn', item);
      btn.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        items.forEach((i) => { i.classList.remove('open'); $('.svc-btn', i).setAttribute('aria-expanded', 'false'); });
        if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
    const prev = $('#svc-prev'), list = $('#svc-list');
    if (!prev || !list || !fine || reduce || !matchMedia('(min-width:1024px)').matches) return;
    const imgs = $$('img', prev);
    let tx = 0, ty = 0, x = 0, y = 0, running = false, shown = false;
    const loop = () => {
      const dx = tx - x;
      x += dx * 0.12; y += (ty - y) * 0.12;
      const rot = clamp(dx * 0.06, -4, 4);
      prev.style.transform = 'translate3d(' + (x + 30).toFixed(1) + 'px,' + (y - 90).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
      if (shown || Math.abs(dx) > 0.5) requestAnimationFrame(loop); else running = false;
    };
    items.forEach((item, i) => {
      item.addEventListener('pointerenter', (e) => {
        imgs.forEach((im, k) => im.classList.toggle('act', k === i));
        if (!shown) { x = tx = e.clientX; y = ty = e.clientY; }
        shown = true; prev.classList.add('show');
        if (!running) { running = true; requestAnimationFrame(loop); }
      });
    });
    list.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; });
    list.addEventListener('pointerleave', () => { shown = false; prev.classList.remove('show'); });
  }, 'servicios');

  /* ---------- BENTO: foco de luz, reloj, chat ---------- */
  safe(function initBento() {
    $$('[data-spot]').forEach((t) => {
      t.addEventListener('pointermove', (e) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        t.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }, 'spot');

  safe(function initClock() {
    const svg = $('#clock');
    if (!svg) return;
    const ticks = $('#clock-ticks');
    const NS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0;
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', 100); l.setAttribute('x2', 100);
      l.setAttribute('y1', 10); l.setAttribute('y2', big ? 20 : 14);
      l.setAttribute('stroke-width', big ? 1.4 : 0.5);
      l.setAttribute('transform', 'rotate(' + i * 6 + ' 100 100)');
      ticks.appendChild(l);
    }
    const hH = $('#h-hand'), mH = $('#m-hand'), sH = $('#s-hand');
    let vis = true, base = tzHMS(), baseAt = Date.now();
    watch(svg, (v) => { vis = v; });
    const upd = () => {
      if (Date.now() - baseAt > 5000) { base = tzHMS(); baseAt = Date.now(); }
      const ms = Date.now() - baseAt;
      const sec = base.s + ms / 1000;
      const min = base.m + sec / 60;
      const hr = (base.h % 12) + min / 60;
      sH.setAttribute('transform', 'rotate(' + ((sec % 60) * 6).toFixed(2) + ' 100 100)');
      mH.setAttribute('transform', 'rotate(' + ((min % 60) * 6).toFixed(2) + ' 100 100)');
      hH.setAttribute('transform', 'rotate(' + (hr * 30).toFixed(2) + ' 100 100)');
    };
    upd();
    if (reduce) return;
    (function loop() { requestAnimationFrame(loop); if (vis && !document.hidden) upd(); })();
  }, 'clock');

  safe(function initChat() {
    const chat = $('#chat');
    if (!chat) return;
    const [m1, t1, m2] = $$('.bub:not(.typing)', chat);
    const typing = $('#typing');
    if (reduce) { $$('.bub:not(.typing)', chat).forEach((b) => b.classList.add('show')); return; }
    let vis = false;
    watch(chat, (v) => { vis = v; });
    (async function run() {
      for (;;) {
        while (!vis) await wait(400);
        [m1, t1, m2].forEach((b) => b.classList.remove('show'));
        await wait(700); m1.classList.add('show');
        await wait(1000); typing.classList.add('show');
        await wait(1500); typing.classList.remove('show'); t1.classList.add('show');
        await wait(1300); typing.classList.add('show');
        await wait(1000); typing.classList.remove('show'); m2.classList.add('show');
        await wait(3600);
      }
    })();
  }, 'chat');

  /* ---------- GALERÍA: video + lightbox con FLIP ---------- */
  safe(function initVideo() {
    const v = $('#vid'), tile = $('#vid-tile');
    if (!v || !tile) return;
    const fail = () => { tile.classList.remove('ok'); v.hidden = true; };
    v.addEventListener('loadedmetadata', () => {
      if (v.videoWidth && v.videoHeight) {
        tile.style.setProperty('--ar', v.videoWidth + '/' + v.videoHeight);
        tile.classList.add('ok');
      }
    });
    v.addEventListener('error', fail);
    const src = $('source', v);
    if (src) src.addEventListener('error', fail);
    const p = v.play && v.play(); if (p && p.catch) p.catch(() => {});
    watch(tile, (vis) => { if (vis) { const q = v.play(); if (q && q.catch) q.catch(() => {}); } else v.pause(); });
  }, 'video');

  safe(function initLightbox() {
    const dlg = $('#lb'), img = $('#lb-img'), cap = $('#lb-cap');
    const tiles = $$('[data-lb]');
    if (!dlg || !img || !tiles.length || typeof dlg.showModal !== 'function') return;
    let idx = 0;
    const setImg = (i) => {
      idx = (i + tiles.length) % tiles.length;
      const t = tiles[idx];
      img.src = t.dataset.lb; img.alt = t.dataset.alt || ''; cap.textContent = t.dataset.cap || '';
    };
    const flip = (from) => {
      if (reduce || !from || !img.animate) return;
      const f = from.getBoundingClientRect();
      const run = () => {
        const l = img.getBoundingClientRect();
        if (!l.width || !l.height) return;
        img.animate([
          { transformOrigin: 'top left', transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px) scale(' + (f.width / l.width) + ',' + (f.height / l.height) + ')' },
          { transformOrigin: 'top left', transform: 'none' },
        ], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' });
      };
      if (img.complete && img.naturalWidth) requestAnimationFrame(run);
      else img.addEventListener('load', () => requestAnimationFrame(run), { once: true });
    };
    tiles.forEach((t, i) => t.addEventListener('click', () => {
      setImg(i);
      dlg.showModal();
      flip($('img', t));
    }));
    const go = (d) => setImg(idx + d);
    $('#lb-prev').addEventListener('click', () => go(-1));
    $('#lb-next').addEventListener('click', () => go(1));
    $('#lb-x').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    });
    let sx = null;
    dlg.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    dlg.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });
  }, 'lightbox');

  /* ---------- FAQ con apertura animada ---------- */
  safe(function initFaq() {
    $$('.faq details').forEach((d) => {
      const s = $('summary', d), a = $('.ans', d);
      s.addEventListener('click', (e) => {
        if (reduce || !a.animate) return;
        e.preventDefault();
        if (d._a) d._a.cancel();
        const ease = 'cubic-bezier(.16,1,.3,1)';
        if (d.open) {
          const h = a.offsetHeight;
          d._a = a.animate([{ height: h + 'px' }, { height: '0px' }], { duration: 450, easing: ease });
          d._a.onfinish = () => { d.open = false; d._a = null; };
        } else {
          d.open = true;
          const h = a.offsetHeight;
          d._a = a.animate([{ height: '0px' }, { height: h + 'px' }], { duration: 550, easing: ease });
          d._a.onfinish = () => { d._a = null; };
        }
      });
    });
  }, 'faq');

  /* ---------- RESERVA: formulario → WhatsApp + talón vivo ---------- */
  safe(function initForm() {
    const form = $('#form');
    if (!form) return;
    const ticket = $('#ticket');
    const f = (id) => $('#' + id);
    const sign = f('sign-name');
    const stRuta = f('st-ruta'), stFecha = f('st-fecha'), stPax = f('st-pax'), stVeh = f('st-veh');
    const msg = f('form-msg');
    /* Español: 03/12/2026. English: Dec 3, 2026 (sin ambigüedad día/mes al llegarle el mensaje al negocio) */
    const MES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const fmtDate = (v) => {
      if (!v) return '';
      const [y, m, d] = v.split('-');
      if (window.ATi18n && window.ATi18n.lang === 'en') return MES_EN[+m - 1] + ' ' + (+d) + ', ' + y;
      return d + '/' + m + '/' + y;
    };
    const live = () => {
      const n = f('f-nombre').value.trim();
      if (sign) sign.textContent = n ? n : T('form.yourname', 'SU NOMBRE');
      stRuta.textContent = f('f-tipo').value || '—';
      stFecha.textContent = fmtDate(f('f-fecha').value) + (f('f-hora').value ? ' · ' + f('f-hora').value : '') || '—';
      if (!f('f-fecha').value && !f('f-hora').value) stFecha.textContent = '—';
      stPax.textContent = f('f-pax').value || '—';
      stVeh.textContent = f('f-veh').value || T('form.tbd', 'Por definir');
    };
    form.addEventListener('input', live);
    form.addEventListener('change', live);
    live();
    const bad = (id, text) => {
      const el = f(id); const wrap = el.closest('.fld');
      wrap.classList.toggle('bad', !!text);
      f('err-' + id.replace('f-', '')).textContent = text || '';
      el.setAttribute('aria-invalid', text ? 'true' : 'false');
    };
    /* Al cambiar de idioma: el talón se rehace y se limpian los avisos (se vuelven a mostrar al enviar) */
    document.addEventListener('at:lang', () => {
      live();
      bad('f-nombre', ''); bad('f-tipo', '');
      msg.textContent = '';
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!WHATSAPP_NUMBER) return;
      const nombre = f('f-nombre').value.trim(), tipo = f('f-tipo').value;
      bad('f-nombre', nombre ? '' : T('form.err.name', 'Escriba su nombre para armar el pase.'));
      bad('f-tipo', tipo ? '' : T('form.err.type', 'Elija el tipo de traslado.'));
      if (!nombre || !tipo) {
        msg.textContent = T('form.err.summary', 'Faltan dos datos para enviar su solicitud.');
        (nombre ? f('f-tipo') : f('f-nombre')).focus();
        return;
      }
      const line = (k, v) => (v && String(v).trim() ? k + ': ' + String(v).trim() : null);
      const parts = [
        T('wa.book', 'Hola Alex Transfers, quiero reservar un traslado.'),
        line(T('wa.l.name', 'Nombre'), nombre), line(T('wa.l.service', 'Servicio'), tipo), line(T('wa.l.date', 'Fecha'), fmtDate(f('f-fecha').value)),
        line(T('wa.l.time', 'Hora'), f('f-hora').value), line(T('wa.l.pax', 'Pasajeros'), f('f-pax').value), line(T('wa.l.hotel', 'Hotel o destino'), f('f-hotel').value),
        line(T('wa.l.veh', 'Vehículo'), f('f-veh').value), line(T('wa.l.flight', 'Vuelo'), f('f-vuelo').value), line(T('wa.l.notes', 'Notas'), f('f-notas').value),
      ].filter(Boolean);
      const url = waLink(parts.join('\n'));
      window.open(url, '_blank', 'noopener');
      msg.textContent = '';
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = T('form.fallback', 'Si no se abrió WhatsApp, toque aquí.');
      a.style.textDecoration = 'underline';
      msg.append(T('form.opened', 'Se abrirá su WhatsApp con el mensaje listo. '), a);
      if (ticket) { ticket.classList.add('sent'); setTimeout(() => ticket.classList.remove('sent'), 7000); }
    });
  }, 'form');

  /* ---------- Cursor propio y botones magnéticos (solo puntero fino) ---------- */
  safe(function initCursor() {
    if (!fine || reduce) return;
    const c = $('#cursor');
    if (!c) return;
    let tx = -100, ty = -100, x = -100, y = -100;
    addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY; c.classList.add('on');
      const t = e.target.closest ? e.target.closest('a,button,summary,[data-cursor]') : null;
      c.classList.toggle('big', !!t);
      c.classList.toggle('ver', !!(t && t.dataset && t.dataset.cursor === 'ver'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.remove('on'));
    (function loop() {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      c.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      requestAnimationFrame(loop);
    })();
    $$('.btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.setProperty('--tx', clamp(dx * 0.18, -8, 8).toFixed(1) + 'px');
        b.style.setProperty('--ty', clamp(dy * 0.25, -8, 8).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
    });
  }, 'cursor');
})();
