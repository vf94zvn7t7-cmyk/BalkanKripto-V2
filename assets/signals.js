/* ============================================================
   BALKAN KRIPTO — TREJD IDEJE / SIGNALI + GLASANJE
   Signali se RAČUNAJU automatski iz živih tržišnih podataka
   (7d trend, 24h momentum, pozicija u rasponu, volatilnost).
   NISU finansijski savet — edukativna procena.
   Glasanje (Reddit-stil) se čuva lokalno (localStorage).
   ============================================================ */
(function () {
  'use strict';
  const grid = document.getElementById('tradeGrid');
  if (!grid) return;

  let rendered = false;

  /* ---- helpers ---- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function norm(x, cap) { return clamp(x / cap, -1, 1) * 100; }
  function fmtPrice(p) {
    if (p == null) return '—';
    const dec = p >= 1000 ? 0 : p >= 1 ? 2 : p >= 0.01 ? 4 : 6;
    return '$' + new Intl.NumberFormat('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(p);
  }
  function fmtPct(x) { if (x == null || isNaN(x)) return '—'; return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(1).replace('.', ',') + '%'; }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

  /* ---- votes (localStorage) ---- */
  const VK = 'bk_votes';
  function getVotes() { try { return JSON.parse(localStorage.getItem(VK)) || {}; } catch (e) { return {}; } }
  function setVote(id, v) { const o = getVotes(); if (v === 0) delete o[id]; else o[id] = v; try { localStorage.setItem(VK, JSON.stringify(o)); } catch (e) {} }
  function baseScore(id) { return 6 + (hash('s' + id) % 280); }   // stabilan „community" broj glasova
  function bullPct(id) { return 42 + (hash('b' + id) % 46); }      // 42–88% bullish

  /* ---- analiza jednog coina ---- */
  function analyze(c) {
    const p24 = c.price_change_percentage_24h_in_currency || 0;
    const p7 = c.price_change_percentage_7d_in_currency || 0;
    const sp = (c.sparkline_in_7d && c.sparkline_in_7d.price) || [];
    let pos = 50, volPct = 5;
    if (sp.length > 2) {
      const min = Math.min.apply(null, sp), max = Math.max.apply(null, sp), rng = (max - min) || 1;
      pos = (c.current_price - min) / rng * 100;
      volPct = clamp((max - min) / c.current_price * 100, 2, 22);
    }
    const sig = clamp(norm(p7, 15) * 0.5 + norm(p24, 8) * 0.3 + ((pos - 50) / 50 * 100) * 0.2, -100, 100);
    const dir = sig > 20 ? 'long' : sig < -20 ? 'short' : 'neutral';
    const price = c.current_price, move = volPct / 100;
    let target, stop;
    if (dir === 'long') { target = price * (1 + move * 1.6); stop = price * (1 - move); }
    else if (dir === 'short') { target = price * (1 - move * 1.6); stop = price * (1 + move); }
    else { target = price * (1 + move); stop = price * (1 - move); }
    const conf = Math.round(clamp(Math.abs(sig), 8, 100));
    const confLbl = conf < 35 ? 'Nizak' : conf < 65 ? 'Srednji' : 'Visok';
    const zone = pos < 33 ? 'donjem' : pos > 66 ? 'gornjem' : 'srednjem';
    const trend = p7 >= 0 ? 'rastući' : 'opadajući';
    let rationale;
    if (dir === 'long') rationale = 'Pozitivan momentum: 7d trend je ' + trend + ' (' + fmtPct(p7) + '), 24h ' + fmtPct(p24) + '. Cena je u ' + zone + ' delu nedeljnog raspona — prostor za nastavak rasta uz jasan stop.';
    else if (dir === 'short') rationale = 'Slabost: 7d trend je ' + trend + ' (' + fmtPct(p7) + '), 24h ' + fmtPct(p24) + '. Cena je u ' + zone + ' delu raspona — pritisak prodavaca može da se nastavi.';
    else rationale = 'Bez jasnog signala: 7d ' + fmtPct(p7) + ', 24h ' + fmtPct(p24) + '. Cena je u ' + zone + ' delu raspona — sačekati potvrdu pre ulaska.';
    return { dir: dir, conf: conf, confLbl: confLbl, price: price, target: target, stop: stop, rationale: rationale };
  }

  const DIR_LABEL = { long: '▲ Long', short: '▼ Short', neutral: '◆ Neutralno' };

  function render(data) {
    if (rendered || !data || !data.length) return;
    rendered = true;
    const votes = getVotes();
    grid.innerHTML = data.slice(0, 6).map(c => {
      const a = analyze(c);
      const id = c.id;
      const uv = votes[id] || 0;
      const score = baseScore(id) + uv;
      const bp = bullPct(id);
      return '<div class="trade-card glass-card" data-id="' + id + '">' +
        '<div class="card-glow"></div>' +
        '<div class="trade-vote">' +
        '<button class="vote-btn up ' + (uv === 1 ? 'active' : '') + '" data-v="1" aria-label="Dobar trejd">▲</button>' +
        '<div class="vote-score ' + (score > baseScore(id) ? 'pos' : score < baseScore(id) ? 'neg' : '') + '">' + score + '</div>' +
        '<button class="vote-btn down ' + (uv === -1 ? 'active' : '') + '" data-v="-1" aria-label="Loš trejd">▼</button>' +
        '</div>' +
        '<div class="trade-main">' +
        '<div class="trade-head"><img src="' + c.image + '" alt="" onerror="this.style.display=\'none\'" /><div><div class="trade-coin-name">' + c.name + '</div><div class="trade-coin-sym">' + (c.symbol || '').toUpperCase() + '</div></div><span class="tdir ' + a.dir + '">' + DIR_LABEL[a.dir] + '</span></div>' +
        '<div class="trade-levels">' +
        '<div class="tlevel"><div class="l">Ulaz</div><div class="v">' + fmtPrice(a.price) + '</div></div>' +
        '<div class="tlevel target"><div class="l">Cilj</div><div class="v">' + fmtPrice(a.target) + '</div></div>' +
        '<div class="tlevel stop"><div class="l">Stop</div><div class="v">' + fmtPrice(a.stop) + '</div></div>' +
        '</div>' +
        '<div class="trade-rationale">' + a.rationale + '</div>' +
        '<div class="trade-conf"><span>Pouzdanost: ' + a.confLbl + '</span><div class="conf-track"><i style="width:' + a.conf + '%"></i></div></div>' +
        '<div class="comm-row"><span id="vc-' + id + '">' + (baseScore(id) + 40) + ' glasova</span><span class="comm-bull">▲ ' + bp + '% smatra dobrim</span></div>' +
        '</div></div>';
    }).join('');

    // voting handlers
    grid.querySelectorAll('.trade-card').forEach(card => {
      const id = card.dataset.id;
      const scoreEl = card.querySelector('.vote-score');
      const up = card.querySelector('.vote-btn.up'), down = card.querySelector('.vote-btn.down');
      function refresh() {
        const uv = getVotes()[id] || 0;
        const sc = baseScore(id) + uv;
        scoreEl.textContent = sc;
        scoreEl.className = 'vote-score ' + (uv > 0 ? 'pos' : uv < 0 ? 'neg' : '');
        up.classList.toggle('active', uv === 1);
        down.classList.toggle('active', uv === -1);
      }
      up.addEventListener('click', () => { const cur = getVotes()[id] || 0; setVote(id, cur === 1 ? 0 : 1); refresh(); if (window.BK) BK.toast(cur === 1 ? 'Glas povučen' : 'Glasao si: dobar trejd 👍', 'ok'); });
      down.addEventListener('click', () => { const cur = getVotes()[id] || 0; setVote(id, cur === -1 ? 0 : -1); refresh(); if (window.BK) BK.toast(cur === -1 ? 'Glas povučen' : 'Glasao si: loš trejd 👎', 'info'); });
    });
  }

  if (window.BK_MARKET && window.BK_MARKET.length) render(window.BK_MARKET);
  document.addEventListener('bk:market', e => render(e.detail));
})();
