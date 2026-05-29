/* ============================================================
   BALKAN KRIPTO — SHARED INTERACTIVITY
   ============================================================ */
(function () {
  'use strict';

  /* ---------- CUSTOM CURSOR ---------- */
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  const glow = document.getElementById('mouse-glow');
  if (cursor && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
      if (glow) { glow.style.left = mx + 'px'; glow.style.top = my + 'px'; }
    });
    (function loop() {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    const hoverSel = 'a, button, .glass-card, .bento-card, .article-card, .course-card, .news-item, .filter-tab, input, .social-icon, .platform-icon, .market-table tbody tr';
    document.querySelectorAll(hoverSel).forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); ring.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); ring.classList.remove('hover'); });
    });
  }

  /* ---------- NAVBAR ---------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40));
  }
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }

  /* ---------- SMOOTH ANCHORS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    const href = a.getAttribute('href');
    if (href.length <= 1) return;
    a.addEventListener('click', e => {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (mobileNav) mobileNav.classList.remove('open');
      }
    });
  });

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- ANIMATED BARS / PROGRESS ---------- */
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.querySelectorAll('.animated-bar-fill').forEach(b => {
        const w = parseFloat(b.dataset.width || 0.8);
        b.style.transform = 'scaleX(' + w + ')';
      });
      en.target.querySelectorAll('.course-progress-fill').forEach(b => b.classList.add('animated'));
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.bento-card, .course-card').forEach(c => barObserver.observe(c));

  /* ---------- CARD GLOW + TILT ---------- */
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const g = card.querySelector('.card-glow');
      if (g) { g.style.left = (x - 100) + 'px'; g.style.top = (y - 100) + 'px'; }
      const dx = (x - r.width / 2) / (r.width / 2) * 4;
      const dy = (y - r.height / 2) / (r.height / 2) * 4;
      card.style.transform = 'translateY(-4px) perspective(600px) rotateX(' + (-dy) + 'deg) rotateY(' + dx + 'deg)';
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const g = card.querySelector('.bento-card-bg-glow');
      if (g) { g.style.left = (e.clientX - r.left - 150) + 'px'; g.style.top = (e.clientY - r.top - 150) + 'px'; }
    });
  });

  /* ---------- COUNTERS ---------- */
  function animateCounter(el, target, suffix, decimals) {
    const dur = 1500, start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = decimals ? (eased * target).toFixed(decimals) : Math.floor(eased * target).toLocaleString();
      el.innerHTML = val + (suffix || '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      counterObserver.unobserve(en.target);
      const t = parseFloat(en.target.dataset.count);
      const suffix = en.target.dataset.suffix || '';
      const dec = parseInt(en.target.dataset.decimals || '0', 10);
      animateCounter(en.target, t, suffix, dec);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  /* ---------- ACTIVE NAV (home section scroll) ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', () => {
      let cur = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
      navLinks.forEach(l => {
        if (l.getAttribute('href') === '#' + cur) l.classList.add('active');
        else if (l.getAttribute('href').startsWith('#')) l.classList.remove('active');
      });
    });
  }

  /* ---------- HERO PARTICLES ---------- */
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let W, H, parts = [];
    function resize() {
      const host = heroCanvas.parentElement || heroCanvas;
      W = heroCanvas.width = heroCanvas.offsetWidth || host.offsetWidth || window.innerWidth;
      H = heroCanvas.height = heroCanvas.offsetHeight || host.offsetHeight || window.innerHeight;
    }
    resize(); window.addEventListener('resize', resize);
    // re-spread particles whenever the buffer size changes (e.g. fonts/layout settle)
    window.addEventListener('load', () => { resize(); parts.forEach(p => { p.x = Math.random() * W; p.y = Math.random() * H; }); });
    for (let i = 0; i < 110; i++) parts.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.3, o: Math.random() * 0.5 + 0.1,
      accent: Math.random() > 0.6
    });
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent ? 'rgba(255,138,29,' + p.o + ')' : 'rgba(255,255,255,' + (p.o * 0.4) + ')';
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) { p.x = Math.random() * W; p.y = Math.random() * H; }
      });
      for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
        const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(255,138,29,' + ((1 - d / 100) * 0.06) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y); ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ---------- MARKET STATS TICKER (home) ---------- */
  const statsTrack = document.getElementById('statsTrack');
  if (statsTrack) {
    const stats = [
      { l: 'BTC/USDT', v: '€ 62,541.20', c: '+2.35%', d: 'up' },
      { l: 'ETH/USDT', v: '€ 3,421.11', c: '+1.89%', d: 'up' },
      { l: 'Total Market Cap', v: '€ 2.31T', c: '+1.42%', d: 'up' },
      { l: 'BTC Dominance', v: '52.41%', c: '-0.31%', d: 'down' },
      { l: 'Fear & Greed', v: '73 – Greed', c: 'Visok', d: 'up' },
      { l: 'SOL/USDT', v: '€ 182.40', c: '-1.20%', d: 'down' },
      { l: 'BNB/USDT', v: '€ 598.12', c: '+0.84%', d: 'up' }
    ];
    const all = stats.concat(stats);
    statsTrack.innerHTML = all.map(s =>
      '<div class="stat-item"><div class="stat-dot ' + s.d + '"></div>' +
      '<div><div class="stat-label">' + s.l + '</div><div class="stat-value">' + s.v + '</div></div>' +
      '<div class="stat-change ' + s.d + '">' + s.c + '</div></div>' +
      '<div class="ticker-sep">·</div>'
    ).join('');
    setInterval(() => {
      document.querySelectorAll('.stat-value').forEach(el => {
        if (Math.random() > 0.85) { el.style.color = 'var(--accent)'; setTimeout(() => el.style.color = '#fff', 300); }
      });
    }, 2000);
  }

  /* ---------- CANVAS ARTWORK PAINTER ---------- */
  // Any <canvas data-art="wallet|down|up|shield|chart|coins|news|grid|defi"></canvas>
  const ART_THEMES = {
    orange: { bg1: '#1a0800', bg2: '#0d0600', accent: '255,138,29' },
    red: { bg1: '#1a0606', bg2: '#0d0303', accent: '248,113,113' },
    green: { bg1: '#04140a', bg2: '#020a05', accent: '74,222,128' },
    blue: { bg1: '#060d1a', bg2: '#03060d', accent: '98,126,234' },
    purple: { bg1: '#0d0618', bg2: '#06030c', accent: '167,139,250' }
  };
  function paint(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const art = canvas.dataset.art || 'chart';
    const theme = ART_THEMES[canvas.dataset.theme] || ART_THEMES.orange;
    const A = theme.accent;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, theme.bg1); g.addColorStop(1, theme.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'; ctx.lineWidth = 0.5;
    for (let x = 0; x < W; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // glow
    const rg = ctx.createRadialGradient(W * 0.62, H * 0.4, 0, W * 0.62, H * 0.4, W * 0.5);
    rg.addColorStop(0, 'rgba(' + A + ',0.22)'); rg.addColorStop(1, 'transparent');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const stroke = 'rgba(' + A + ',0.65)';
    const fill = 'rgba(' + A + ',0.12)';

    if (art === 'wallet') {
      ctx.beginPath(); ctx.roundRect(W * 0.33, H * 0.27, W * 0.34, H * 0.46, 12);
      ctx.strokeStyle = 'rgba(' + A + ',0.4)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(W * 0.5, H * 0.46, 18, 0, Math.PI * 2);
      ctx.strokeStyle = stroke; ctx.stroke(); ctx.fillStyle = fill; ctx.fill();
      ctx.fillStyle = 'rgba(' + A + ',0.85)'; ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₿', W * 0.5, H * 0.46);
    } else if (art === 'down') {
      ctx.beginPath();
      ctx.moveTo(W * 0.08, H * 0.28); ctx.lineTo(W * 0.25, H * 0.22); ctx.lineTo(W * 0.4, H * 0.42);
      ctx.lineTo(W * 0.55, H * 0.36); ctx.lineTo(W * 0.7, H * 0.62); ctx.lineTo(W * 0.85, H * 0.55); ctx.lineTo(W * 0.95, H * 0.78);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.lineTo(W * 0.95, H); ctx.lineTo(W * 0.08, H); ctx.closePath();
      const fg = ctx.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, 'rgba(' + A + ',0.18)'); fg.addColorStop(1, 'transparent');
      ctx.fillStyle = fg; ctx.fill();
    } else if (art === 'up') {
      ctx.beginPath();
      ctx.moveTo(W * 0.08, H * 0.72); ctx.lineTo(W * 0.25, H * 0.6); ctx.lineTo(W * 0.4, H * 0.66);
      ctx.lineTo(W * 0.55, H * 0.44); ctx.lineTo(W * 0.7, H * 0.5); ctx.lineTo(W * 0.85, H * 0.28); ctx.lineTo(W * 0.95, H * 0.2);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.lineTo(W * 0.95, H); ctx.lineTo(W * 0.08, H); ctx.closePath();
      const fg = ctx.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, 'rgba(' + A + ',0.18)'); fg.addColorStop(1, 'transparent');
      ctx.fillStyle = fg; ctx.fill();
    } else if (art === 'shield') {
      ctx.beginPath();
      ctx.moveTo(W * 0.5, H * 0.18); ctx.lineTo(W * 0.68, H * 0.3); ctx.lineTo(W * 0.68, H * 0.55);
      ctx.quadraticCurveTo(W * 0.5, H * 0.78, W * 0.32, H * 0.55); ctx.lineTo(W * 0.32, H * 0.3); ctx.closePath();
      ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = fill; ctx.fill();
      ctx.beginPath(); ctx.moveTo(W * 0.43, H * 0.45); ctx.lineTo(W * 0.48, H * 0.55); ctx.lineTo(W * 0.6, H * 0.38);
      ctx.strokeStyle = 'rgba(' + A + ',0.9)'; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (art === 'coins') {
      [[0.38, 0.5, 26, '₿'], [0.6, 0.42, 20, 'Ξ'], [0.55, 0.66, 15, '◎']].forEach(c => {
        ctx.beginPath(); ctx.arc(W * c[0], H * c[1], c[2], 0, Math.PI * 2);
        ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = 'rgba(' + A + ',0.85)'; ctx.font = 'bold ' + c[2] + 'px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(c[3], W * c[0], H * c[1]);
      });
    } else if (art === 'defi') {
      // network nodes
      const nodes = [[0.5, 0.5], [0.3, 0.32], [0.7, 0.32], [0.3, 0.68], [0.7, 0.68]];
      ctx.strokeStyle = 'rgba(' + A + ',0.35)'; ctx.lineWidth = 1.2;
      for (let i = 1; i < nodes.length; i++) { ctx.beginPath(); ctx.moveTo(W * nodes[0][0], H * nodes[0][1]); ctx.lineTo(W * nodes[i][0], H * nodes[i][1]); ctx.stroke(); }
      nodes.forEach((n, i) => { ctx.beginPath(); ctx.arc(W * n[0], H * n[1], i === 0 ? 14 : 8, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? stroke : fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.stroke(); });
    } else if (art === 'news') {
      ctx.beginPath(); ctx.roundRect(W * 0.28, H * 0.26, W * 0.44, H * 0.48, 8);
      ctx.strokeStyle = 'rgba(' + A + ',0.4)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = 'rgba(' + A + ',0.6)'; ctx.lineWidth = 3;
      [0.38, 0.48, 0.58].forEach((y, i) => { ctx.beginPath(); ctx.moveTo(W * 0.34, H * y); ctx.lineTo(W * (i === 0 ? 0.66 : 0.6), H * y); ctx.stroke(); });
    } else { // chart (default candles)
      const n = 9, bw = W / (n * 1.6);
      for (let i = 0; i < n; i++) {
        const x = W * 0.1 + i * (W * 0.8 / n);
        const up = Math.random() > 0.4;
        const top = H * (0.2 + Math.random() * 0.3), bot = H * (0.55 + Math.random() * 0.25);
        ctx.strokeStyle = up ? 'rgba(74,222,128,0.7)' : 'rgba(248,113,113,0.7)';
        ctx.fillStyle = up ? 'rgba(74,222,128,0.2)' : 'rgba(248,113,113,0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x + bw / 2, top - 8); ctx.lineTo(x + bw / 2, bot + 8); ctx.stroke();
        ctx.fillRect(x, top, bw, bot - top); ctx.strokeRect(x, top, bw, bot - top);
      }
    }
    // floating particles
    for (let i = 0; i < 16; i++) {
      ctx.beginPath(); ctx.arc(Math.random() * W, Math.random() * H, Math.random() * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.18) + ')'; ctx.fill();
    }
  }
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      this.beginPath(); this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); return this;
    };
  }
  window.BKpaint = paint;
  document.querySelectorAll('canvas[data-art]').forEach(paint);

  /* ---------- SPARKLINES (market table) ---------- */
  document.querySelectorAll('.market-spark').forEach(el => {
    const up = el.dataset.dir !== 'down';
    const pts = []; let v = 50;
    for (let i = 0; i < 20; i++) { v += (Math.random() - (up ? 0.42 : 0.58)) * 14; v = Math.max(10, Math.min(90, v)); pts.push(v); }
    const w = 100, h = 32;
    const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + (i / 19 * w).toFixed(1) + ',' + (h - p / 100 * h).toFixed(1)).join(' ');
    const color = up ? '#4ade80' : '#f87171';
    el.innerHTML = '<svg viewBox="0 0 100 32" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="' + color + '" stroke-width="1.5"/></svg>';
  });

  /* ---------- FEAR & GREED GAUGE ---------- */
  const gauge = document.querySelector('.gauge[data-value]');
  if (gauge) {
    const val = parseInt(gauge.dataset.value, 10);
    const cx = 110, cy = 110, r = 90;
    const startA = Math.PI, endA = Math.PI + Math.PI * (val / 100);
    function arc(a0, a1, color, width, op) {
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      return '<path d="M' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x1 + ',' + y1 + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" opacity="' + (op || 1) + '"/>';
    }
    const svg = '<svg viewBox="0 0 220 130">' +
      arc(Math.PI, 2 * Math.PI, 'rgba(255,255,255,0.06)', 14) +
      '<defs><linearGradient id="ggrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f87171"/><stop offset="0.5" stop-color="#FF8A1D"/><stop offset="1" stop-color="#4ade80"/></linearGradient></defs>' +
      arc(startA, endA, 'url(#ggrad)', 14) +
      '<circle cx="' + (cx + r * Math.cos(endA)) + '" cy="' + (cy + r * Math.sin(endA)) + '" r="8" fill="#fff"/>' +
      '</svg>';
    // prepend svg so the .gauge-value (number + label) inside the markup is preserved
    gauge.insertAdjacentHTML('afterbegin', svg);
  }
})();

/* ============================================================
   GLOBALNI SISTEMI — toasts, scroll progress, back-to-top,
   nalog (login modal), newsletter, „uskoro" linkovi
   ============================================================ */
(function () {
  'use strict';
  const BK = window.BK = window.BK || {};

  /* ---------- SCROLL PROGRESS ---------- */
  const sp = document.createElement('div'); sp.id = 'scroll-progress'; document.body.appendChild(sp);
  /* ---------- BACK TO TOP ---------- */
  const btt = document.createElement('button'); btt.id = 'back-to-top'; btt.setAttribute('aria-label', 'Na vrh'); btt.innerHTML = '↑'; document.body.appendChild(btt);
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0;
    sp.style.width = pct + '%';
    btt.classList.toggle('show', (h.scrollTop || document.body.scrollTop) > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- TOASTS ---------- */
  const stack = document.createElement('div'); stack.id = 'toast-stack'; document.body.appendChild(stack);
  BK.toast = function (msg, type) {
    type = type || 'info';
    const t = document.createElement('div'); t.className = 'toast ' + type;
    const ic = type === 'ok' ? '✓' : type === 'err' ? '!' : 'i';
    t.innerHTML = '<div class="t-ic">' + ic + '</div><div>' + msg + '</div>';
    stack.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3800);
  };

  /* ---------- NALOG (localStorage) ---------- */
  const USER_KEY = 'bk_user';
  BK.getUser = function () { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch (e) { return null; } };
  function setUser(u) { localStorage.setItem(USER_KEY, JSON.stringify(u)); renderAccount(); }
  function logout() { localStorage.removeItem(USER_KEY); renderAccount(); BK.toast('Odjavljen/a si.', 'info'); }
  function initials(n) { return (n || '').trim().split(/\s+/).map(w => w[0] || '').slice(0, 2).join('').toUpperCase() || 'U'; }
  function totalXp() {
    let xp = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (/^bk_course_.*_v1$/.test(k)) { try { xp += (JSON.parse(localStorage.getItem(k)) || {}).xp || 0; } catch (e) {} }
    }
    return xp;
  }
  BK.totalXp = totalXp;

  /* streak */
  (function streak() {
    const today = new Date().toISOString().slice(0, 10);
    let s; try { s = JSON.parse(localStorage.getItem('bk_streak')); } catch (e) { s = null; }
    if (!s) s = { last: today, count: 1 };
    else if (s.last !== today) {
      const diff = (new Date(today) - new Date(s.last)) / 86400000;
      s.count = diff === 1 ? s.count + 1 : 1; s.last = today;
    }
    localStorage.setItem('bk_streak', JSON.stringify(s));
  })();

  /* ---------- LOGIN MODAL ---------- */
  let modal;
  function buildModal() {
    modal = document.createElement('div'); modal.className = 'modal-overlay'; modal.id = 'authModal';
    modal.innerHTML =
      '<div class="modal"><div class="modal-glow"></div>' +
      '<button class="modal-close" aria-label="Zatvori">✕</button>' +
      '<h2 id="authTitle">Dobrodošao nazad</h2><div class="sub" id="authSub">Prijavi se da pratiš svoj napredak i XP.</div>' +
      '<div class="modal-tabs"><button class="modal-tab active" data-tab="login">Prijava</button><button class="modal-tab" data-tab="register">Registracija</button></div>' +
      '<form id="authForm" novalidate>' +
      '<div class="field" data-f="name" style="display:none"><label>Ime</label><input type="text" id="aName" placeholder="Tvoje ime" /><span class="err-msg"></span></div>' +
      '<div class="field" data-f="email"><label>Email</label><input type="email" id="aEmail" placeholder="tvoj@email.com" /><span class="err-msg"></span></div>' +
      '<div class="field" data-f="pass"><label>Lozinka</label><input type="password" id="aPass" placeholder="••••••••" /><span class="err-msg"></span></div>' +
      '<button type="submit" class="btn-hero-primary" style="width:100%;justify-content:center;margin-top:8px">Prijavi se →</button>' +
      '</form></div>';
    document.body.appendChild(modal);
    let mode = 'login';
    const close = () => modal.classList.remove('open');
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    modal.querySelectorAll('.modal-tab').forEach(tab => tab.addEventListener('click', () => {
      mode = tab.dataset.tab;
      modal.querySelectorAll('.modal-tab').forEach(t => t.classList.toggle('active', t === tab));
      modal.querySelector('[data-f="name"]').style.display = mode === 'register' ? '' : 'none';
      modal.querySelector('#authTitle').textContent = mode === 'register' ? 'Napravi nalog' : 'Dobrodošao nazad';
      modal.querySelector('#authSub').textContent = mode === 'register' ? 'Kreiraj nalog i počni da skupljaš XP.' : 'Prijavi se da pratiš svoj napredak i XP.';
      modal.querySelector('button[type="submit"]').textContent = mode === 'register' ? 'Kreiraj nalog →' : 'Prijavi se →';
    }));
    const form = modal.querySelector('#authForm');
    function setErr(f, msg) { const el = modal.querySelector('[data-f="' + f + '"]'); el.classList.toggle('invalid', !!msg); el.querySelector('.err-msg').textContent = msg || ''; }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = modal.querySelector('#aName').value.trim();
      const email = modal.querySelector('#aEmail').value.trim();
      const pass = modal.querySelector('#aPass').value;
      let ok = true;
      if (mode === 'register' && !name) { setErr('name', 'Unesi ime'); ok = false; } else setErr('name');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setErr('email', 'Unesi ispravan email'); ok = false; } else setErr('email');
      if (!pass || pass.length < 4) { setErr('pass', 'Najmanje 4 karaktera'); ok = false; } else setErr('pass');
      if (!ok) return;
      const finalName = name || email.split('@')[0];
      setUser({ name: finalName, email: email, since: Date.now() });
      close();
      BK.toast('Dobrodošao/la, ' + finalName.split(' ')[0] + '! 🎉', 'ok');
    });
  }
  BK.openAuth = function () { if (!modal) buildModal(); modal.classList.add('open'); };

  /* ---------- NAVBAR ACCOUNT STATE ---------- */
  function renderAccount() {
    const user = BK.getUser();
    document.querySelectorAll('.nav-actions, .mobile-nav-actions').forEach(container => {
      const old = container.querySelector('.account-wrap'); if (old) old.remove();
      const prijava = [].slice.call(container.querySelectorAll('a.btn-ghost')).find(a => /prijav/i.test(a.textContent));
      if (user) {
        if (prijava) prijava.style.display = 'none';
        const wrap = document.createElement('div'); wrap.className = 'account-wrap';
        wrap.innerHTML = '<button class="account-chip"><span class="account-av">' + initials(user.name) + '</span>' +
          '<span><span class="account-name">' + user.name.split(' ')[0] + '</span> <span class="account-xp">' + totalXp() + ' XP</span></span></button>' +
          '<div class="account-menu"><a href="profil.html">👤 Moj profil</a><a href="edukacija.html">📚 Kursevi</a><button type="button" data-logout>↩ Odjava</button></div>';
        container.insertBefore(wrap, container.firstChild);
        const chip = wrap.querySelector('.account-chip');
        chip.addEventListener('click', e => { e.stopPropagation(); wrap.classList.toggle('open'); });
        wrap.querySelector('[data-logout]').addEventListener('click', logout);
      } else if (prijava) {
        prijava.style.display = '';
        prijava.addEventListener('click', e => { e.preventDefault(); BK.openAuth(); });
      }
    });
  }
  document.addEventListener('click', () => document.querySelectorAll('.account-wrap.open').forEach(w => w.classList.remove('open')));
  renderAccount();

  /* ---------- NEWSLETTER FORMS ---------- */
  document.querySelectorAll('form').forEach(form => {
    if (!form.querySelector('.newsletter-input')) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const email = (input.value || '').trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { BK.toast('Unesi ispravan email.', 'err'); input.focus(); return; }
      try { const subs = JSON.parse(localStorage.getItem('bk_subs') || '[]'); if (subs.indexOf(email) === -1) subs.push(email); localStorage.setItem('bk_subs', JSON.stringify(subs)); } catch (e2) {}
      input.value = '';
      BK.toast('Uspešno prijavljen/a na newsletter! 📬', 'ok');
    });
  });

  /* ---------- „USKORO" LINKOVI (nema mrtvih klikova) ---------- */
  document.querySelectorAll('.footer a[href="#"], .social-icon[href="#"]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); BK.toast('Uskoro dostupno 🚧', 'info'); });
  });

  /* ---------- INJECT „ZAJEDNICA" NAV LINK (site-wide) ---------- */
  (function injectNav() {
    const page = location.pathname.split('/').pop();
    const active = page === 'zajednica.html';
    document.querySelectorAll('.nav-links').forEach(ul => {
      if (ul.querySelector('a[href="zajednica.html"]')) return;
      const li = document.createElement('li');
      li.innerHTML = '<a href="zajednica.html"' + (active ? ' class="active"' : '') + '>Zajednica</a>';
      const onama = [].slice.call(ul.querySelectorAll('li')).find(l => /o\s*nama/i.test(l.textContent));
      if (onama) ul.insertBefore(li, onama); else ul.appendChild(li);
    });
    document.querySelectorAll('.mobile-nav').forEach(mn => {
      if (mn.querySelector('a[href="zajednica.html"]')) return;
      const a = document.createElement('a'); a.href = 'zajednica.html'; a.textContent = 'Zajednica';
      if (active) a.classList.add('active');
      const onama = [].slice.call(mn.querySelectorAll('a')).find(x => /^o\s*nama$/i.test(x.textContent.trim()));
      if (onama) mn.insertBefore(a, onama);
      else { const act = mn.querySelector('.mobile-nav-actions'); if (act) mn.insertBefore(a, act); else mn.appendChild(a); }
    });
  })();
})();
