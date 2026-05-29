/* ============================================================
   BALKAN KRIPTO — PODACI UŽIVO (CoinGecko + Fear&Greed)
   Napomena: CoinMarketCap API zahteva tajni ključ i blokira pozive
   iz pregledača (CORS). CoinGecko nudi iste podatke besplatno i radi
   direktno iz pregledača. Ako mreža padne, ostaju statički podaci.
   ============================================================ */
(function () {
  'use strict';

  const body = document.getElementById('marketBody');
  const updated = document.getElementById('marketUpdated');
  const liveBadge = document.getElementById('liveBadge');
  let marketData = [];
  function publishMarket() { window.BK_MARKET = marketData; document.dispatchEvent(new CustomEvent('bk:market', { detail: marketData })); }

  /* ---------- FORMATIRANJE (srpski stil: . hiljade, , decimale) ---------- */
  const nf = (min, max) => new Intl.NumberFormat('de-DE', { minimumFractionDigits: min, maximumFractionDigits: max });
  function fmtPrice(p) {
    if (p == null) return '—';
    let dec = p >= 1000 ? 0 : p >= 1 ? 2 : p >= 0.01 ? 4 : 6;
    return '$' + nf(dec, dec).format(p);
  }
  function fmtCap(v) {
    if (v == null) return '—';
    if (v >= 1e12) return '$' + nf(2, 2).format(v / 1e12) + 'T';
    if (v >= 1e9) return '$' + nf(0, 0).format(v / 1e9) + 'B';
    if (v >= 1e6) return '$' + nf(0, 0).format(v / 1e6) + 'M';
    return '$' + nf(0, 0).format(v);
  }
  function fmtPct(x) {
    if (x == null || isNaN(x)) return '—';
    const s = x >= 0 ? '+' : '−';
    return s + nf(1, 1).format(Math.abs(x)) + '%';
  }

  function sparkSVG(prices, up) {
    if (!prices || prices.length < 2) return '';
    const w = 100, h = 32, pad = 3;
    let min = Math.min.apply(null, prices), max = Math.max.apply(null, prices);
    const range = (max - min) || 1;
    const n = prices.length;
    const path = prices.map((p, i) => {
      const x = (i / (n - 1) * w).toFixed(2);
      const y = (h - pad - (p - min) / range * (h - pad * 2)).toFixed(2);
      return (i === 0 ? 'M' : 'L') + x + ',' + y;
    }).join(' ');
    const color = up ? '#4ade80' : '#f87171';
    return '<svg viewBox="0 0 100 32" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="' + color + '" stroke-width="1.5"/></svg>';
  }

  /* ---------- TRŽIŠNA TABELA ---------- */
  const MARKET_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&page=1&sparkline=true&price_change_percentage=24h,7d';

  function renderRows(rows) {
    body.innerHTML = rows.map((c, i) => {
      const p24 = c.price_change_percentage_24h_in_currency;
      const p7 = c.price_change_percentage_7d_in_currency;
      const sp = (c.sparkline_in_7d && c.sparkline_in_7d.price) || [];
      return '<tr data-id="' + c.id + '">' +
        '<td>' + (i + 1) + '</td>' +
        '<td><div class="market-coin"><img class="market-coin-icon" src="' + c.image + '" alt="' + c.symbol + '" loading="lazy" style="object-fit:cover" />' +
        '<div><div class="market-coin-name">' + c.name + '</div><div class="market-coin-sym">' + (c.symbol || '').toUpperCase() + '</div></div></div></td>' +
        '<td class="num">' + fmtPrice(c.current_price) + '</td>' +
        '<td class="num market-change ' + (p24 >= 0 ? 'up' : 'down') + '">' + fmtPct(p24) + '</td>' +
        '<td class="num market-change ' + (p7 >= 0 ? 'up' : 'down') + '">' + fmtPct(p7) + '</td>' +
        '<td class="num">' + fmtCap(c.market_cap) + '</td>' +
        '<td class="num"><div class="market-spark">' + sparkSVG(sp, p7 >= 0) + '</div></td>' +
        '</tr>';
    }).join('');
  }

  function setUpdated(ok) {
    if (updated) updated.textContent = ok
      ? 'Poslednje ažuriranje: ' + new Date().toLocaleTimeString('sr-RS')
      : 'Podaci trenutno nedostupni — prikazani su poslednji poznati';
    if (liveBadge) liveBadge.style.opacity = ok ? '1' : '0.5';
  }

  function loadMarket() {
    if (!body) return;
    fetch(MARKET_URL, { cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(rows => {
        if (!Array.isArray(rows) || !rows.length) throw new Error('empty');
        marketData = rows.slice(0, 8);
        renderRows(marketData);
        populateSelector();
        markActiveRow();
        refreshSelectedCoin();
        setUpdated(true);
        publishMarket();
      })
      .catch(() => {
        // fallback: ako još nema pravih podataka, prikaži poslednje poznate (statičke)
        if (!marketData.length) {
          marketData = FALLBACK;
          renderRows(marketData);
          populateSelector();
          publishMarket();
        }
        setUpdated(false);
      });
  }

  // poslednji poznati (statički) podaci — koriste se samo ako mreža padne
  const FALLBACK = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', image: 'assets/logo.svg', current_price: 67842, price_change_percentage_24h_in_currency: 2.4, price_change_percentage_7d_in_currency: 8.1, market_cap: 1.34e12, sparkline_in_7d: { price: [63000, 64000, 63500, 65000, 66000, 65500, 67800] } },
    { id: 'ethereum', name: 'Ethereum', symbol: 'eth', image: 'assets/logo.svg', current_price: 3284, price_change_percentage_24h_in_currency: 1.9, price_change_percentage_7d_in_currency: 5.6, market_cap: 3.94e11, sparkline_in_7d: { price: [3100, 3150, 3120, 3200, 3250, 3230, 3284] } },
    { id: 'solana', name: 'Solana', symbol: 'sol', image: 'assets/logo.svg', current_price: 172.4, price_change_percentage_24h_in_currency: -1.2, price_change_percentage_7d_in_currency: 12.3, market_cap: 8.0e10, sparkline_in_7d: { price: [150, 158, 162, 168, 170, 174, 172] } },
    { id: 'ripple', name: 'XRP', symbol: 'xrp', image: 'assets/logo.svg', current_price: 0.524, price_change_percentage_24h_in_currency: -0.8, price_change_percentage_7d_in_currency: -3.4, market_cap: 2.9e10, sparkline_in_7d: { price: [0.54, 0.535, 0.53, 0.528, 0.525, 0.523, 0.524] } },
    { id: 'binancecoin', name: 'BNB', symbol: 'bnb', image: 'assets/logo.svg', current_price: 598.1, price_change_percentage_24h_in_currency: 0.6, price_change_percentage_7d_in_currency: 4.2, market_cap: 8.7e10, sparkline_in_7d: { price: [575, 580, 585, 590, 595, 592, 598] } },
    { id: 'cardano', name: 'Cardano', symbol: 'ada', image: 'assets/logo.svg', current_price: 0.448, price_change_percentage_24h_in_currency: -2.1, price_change_percentage_7d_in_currency: -6.8, market_cap: 1.5e10, sparkline_in_7d: { price: [0.48, 0.47, 0.465, 0.46, 0.455, 0.45, 0.448] } }
  ];

  /* ---------- IZBOR VALUTE ZA SENTIMENT ---------- */
  function getGauge() { return document.getElementById('fngGauge') || document.querySelector('.gauge[data-value]'); }
  function getSelect() { return document.getElementById('fngSelect'); }

  function populateSelector() {
    const sel = getSelect(); if (!sel) return;
    const cur = sel.value || 'market';
    let html = '<option value="market">Tržište (ukupno)</option>';
    marketData.forEach(c => { html += '<option value="' + c.id + '">' + c.name + ' (' + (c.symbol || '').toUpperCase() + ')</option>'; });
    sel.innerHTML = html;
    sel.value = cur;
  }

  function coinSentiment(c) {
    const sp = (c.sparkline_in_7d && c.sparkline_in_7d.price) || [];
    let pos = 50;
    if (sp.length > 1) {
      const min = Math.min.apply(null, sp), max = Math.max.apply(null, sp), range = (max - min) || 1;
      pos = (c.current_price - min) / range * 100;
    }
    pos = Math.max(0, Math.min(100, pos));
    const m7 = c.price_change_percentage_7d_in_currency || 0;
    const mom = (Math.max(-20, Math.min(20, m7)) + 20) / 40 * 100;
    return Math.round(pos * 0.6 + mom * 0.4);
  }

  function showCoinGauge(c) {
    const gauge = getGauge(); if (!gauge || !c) return;
    const score = coinSentiment(c);
    gauge.dataset.value = score;
    renderGauge(gauge, score, fngLabel(score));
    const note = document.getElementById('fngNote');
    if (note) {
      const m7 = c.price_change_percentage_7d_in_currency;
      note.innerHTML = '<strong style="color:#fff">' + c.name + '</strong> · sentiment <strong style="color:var(--accent)">' + score + '/100</strong> (' + fngLabel(score) + ').<br>Procena na osnovu kretanja cene: 7d ' + fmtPct(m7) + ' i pozicije u 7-dnevnom rasponu.';
    }
    markActiveRow();
  }

  function refreshSelectedCoin() {
    const sel = getSelect();
    if (sel && sel.value !== 'market') {
      const c = marketData.find(x => x.id === sel.value);
      if (c) showCoinGauge(c);
    }
  }

  function markActiveRow() {
    const sel = getSelect(); if (!sel || !body) return;
    [].forEach.call(body.querySelectorAll('tr'), tr => tr.classList.toggle('row-active', sel.value !== 'market' && tr.dataset.id === sel.value));
  }

  function wireSelector() {
    const sel = getSelect(); if (!sel) return;
    sel.addEventListener('change', () => {
      if (sel.value === 'market') { loadFng(); markActiveRow(); }
      else { const c = marketData.find(x => x.id === sel.value); if (c) showCoinGauge(c); }
    });
    if (body) body.addEventListener('click', e => {
      const tr = e.target.closest('tr'); if (!tr || !tr.dataset.id) return;
      sel.value = tr.dataset.id;
      const c = marketData.find(x => x.id === tr.dataset.id);
      if (c) showCoinGauge(c);
    });
  }

  /* ---------- FEAR & GREED ---------- */
  function fngLabel(v) {
    if (v < 25) return 'Ekstremni strah';
    if (v < 45) return 'Strah';
    if (v < 55) return 'Neutralno';
    if (v < 75) return 'Pohlepa';
    return 'Ekstremna pohlepa';
  }
  function renderGauge(gauge, val, label) {
    const cx = 110, cy = 110, r = 90;
    const startA = Math.PI, endA = Math.PI + Math.PI * (val / 100);
    function arc(a0, a1, color, width) {
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      return '<path d="M' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x1 + ',' + y1 + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>';
    }
    const svg = '<svg viewBox="0 0 220 130">' +
      arc(Math.PI, 2 * Math.PI, 'rgba(255,255,255,0.06)', 14) +
      '<defs><linearGradient id="ggrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f87171"/><stop offset="0.5" stop-color="#FF8A1D"/><stop offset="1" stop-color="#4ade80"/></linearGradient></defs>' +
      arc(startA, endA, 'url(#ggrad2)', 14) +
      '<circle cx="' + (cx + r * Math.cos(endA)) + '" cy="' + (cy + r * Math.sin(endA)) + '" r="8" fill="#fff"/>' +
      '</svg>';
    const oldSvg = gauge.querySelector('svg');
    if (oldSvg) oldSvg.remove();
    gauge.insertAdjacentHTML('afterbegin', svg);
    const num = gauge.querySelector('.gauge-num'); if (num) num.textContent = val;
    const lab = gauge.querySelector('.gauge-label'); if (lab) lab.textContent = label;
  }
  function loadFng() {
    const gauge = getGauge();
    if (!gauge) return;
    fetch('https://api.alternative.me/fng/?limit=1')
      .then(r => { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(d => {
        const v = parseInt(d.data[0].value, 10);
        if (isNaN(v)) return;
        gauge.dataset.value = v;
        renderGauge(gauge, v, fngLabel(v));
        const note = document.getElementById('fngNote');
        if (note) note.innerHTML = 'Indeks raspoloženja za <strong style="color:#fff">celo tržište</strong>: <strong style="color:var(--accent)">' + v + '/100</strong> (' + fngLabel(v) + ').<br>Koristi se kao kontra-indikator — ekstremni strah je istorijski bio prilika, ekstremna pohlepa povod za oprez.';
      })
      .catch(() => {});
  }

  /* ---------- SKELETON DOK SE NE UČITA ---------- */
  function showSkeleton() {
    if (!body) return;
    let rows = '';
    for (let i = 0; i < 6; i++) {
      rows += '<tr>' +
        '<td><div class="skeleton sk-line" style="width:14px"></div></td>' +
        '<td><div class="market-coin"><div class="skeleton" style="width:34px;height:34px;border-radius:50%"></div><div><div class="skeleton sk-line" style="width:80px;margin-bottom:6px"></div><div class="skeleton sk-line" style="width:40px;height:9px"></div></div></div></td>' +
        '<td class="num"><div class="skeleton sk-line" style="width:64px;margin-left:auto"></div></td>' +
        '<td class="num"><div class="skeleton sk-line" style="width:44px;margin-left:auto"></div></td>' +
        '<td class="num"><div class="skeleton sk-line" style="width:44px;margin-left:auto"></div></td>' +
        '<td class="num"><div class="skeleton sk-line" style="width:60px;margin-left:auto"></div></td>' +
        '<td class="num"><div class="skeleton sk-line" style="width:100px;height:28px;margin-left:auto"></div></td>' +
        '</tr>';
    }
    body.innerHTML = rows;
  }

  /* ---------- POKRETANJE ---------- */
  showSkeleton();
  wireSelector();
  loadMarket();
  loadFng();
  // osveži tržište na svakih 60s
  setInterval(loadMarket, 60000);
})();
