/* ============================================================
   BALKAN KRIPTO — VESTI UŽIVO (RSS sa odabranih izvora)
   Kuriran izbor pouzdanih izvora (po mom kriterijumu):
   CoinDesk, Cointelegraph, Decrypt, Bitcoin Magazine.
   RSS se čita preko CORS proxy-ja i parsira u pregledaču;
   klik na vest otvara originalni članak na izvoru.
   Ako mreža/proxy padne — ostaje statički feed kao rezerva.
   ============================================================ */
(function () {
  'use strict';
  const feed = document.getElementById('newsFeed');
  const featured = document.querySelector('.news-featured');
  if (!feed || !featured) return;

  const PROXY = 'https://corsproxy.io/?url=';
  const FEEDS = [
    { name: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/' },
    { name: 'Cointelegraph', url: 'https://cointelegraph.com/rss' },
    { name: 'Decrypt', url: 'https://decrypt.co/feed' },
    { name: 'Bitcoin Magazine', url: 'https://bitcoinmagazine.com/feed' }
  ];

  /* ---------- PREVOD (EN→SR) + transliteracija u latinicu ---------- */
  const CYR = { 'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Ђ': 'Đ', 'Е': 'E', 'Ж': 'Ž', 'З': 'Z', 'И': 'I', 'Ј': 'J', 'К': 'K', 'Л': 'L', 'Љ': 'Lj', 'М': 'M', 'Н': 'N', 'Њ': 'Nj', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'Ћ': 'Ć', 'У': 'U', 'Ф': 'F', 'Х': 'H', 'Ц': 'C', 'Ч': 'Č', 'Џ': 'Dž', 'Ш': 'Š', 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ђ': 'đ', 'е': 'e', 'ж': 'ž', 'з': 'z', 'и': 'i', 'ј': 'j', 'к': 'k', 'л': 'l', 'љ': 'lj', 'м': 'm', 'н': 'n', 'њ': 'nj', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'ћ': 'ć', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'č', 'џ': 'dž', 'ш': 'š' };
  function translit(s) { let o = ''; for (let i = 0; i < s.length; i++) { o += (CYR[s[i]] !== undefined ? CYR[s[i]] : s[i]); } return o; }
  const MEM = {};
  function trGet(s) { if (MEM[s] != null) return MEM[s]; try { const v = localStorage.getItem('tr:' + s); if (v != null) { MEM[s] = v; return v; } } catch (e) {} return null; }
  function trSet(s, v) { MEM[s] = v; try { localStorage.setItem('tr:' + s, v); } catch (e) {} }
  function gtrans(text) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=sr&dt=t&q=' + encodeURIComponent(text);
    return fetch(url).then(r => r.json()).then(d => (d[0] || []).map(s => s[0]).join('')).catch(() => text);
  }
  function translateAll(arr) {
    const out = new Array(arr.length); const need = [], needIdx = [];
    arr.forEach((s, i) => { const c = trGet(s); if (c != null) out[i] = c; else { need.push(s); needIdx.push(i); } });
    if (!need.length) return Promise.resolve(out);
    const chunks = []; let cur = [], len = 0;
    need.forEach(s => { if (len + s.length > 1100 && cur.length) { chunks.push(cur); cur = []; len = 0; } cur.push(s); len += s.length + 1; });
    if (cur.length) chunks.push(cur);
    return Promise.all(chunks.map(chunk =>
      gtrans(chunk.join('\n')).then(res => {
        const parts = res.split('\n');
        if (parts.length === chunk.length) return chunk.map((s, j) => ({ s: s, t: translit(parts[j]) }));
        return Promise.all(chunk.map(s => gtrans(s).then(t => ({ s: s, t: translit(t) }))));
      })
    )).then(groups => {
      const map = {}; groups.forEach(g => g.forEach(p => { map[p.s] = p.t; trSet(p.s, p.t); }));
      needIdx.forEach((idx, k) => { out[idx] = map[need[k]] != null ? map[need[k]] : need[k]; });
      return out;
    });
  }

  function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function strip(html) { const d = document.createElement('div'); d.innerHTML = html || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function clip(s, n) { s = strip(s); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; }
  function timeAgo(ms) {
    if (!ms) return '';
    const s = Math.floor((Date.now() - ms) / 1000);
    if (s < 3600) return 'pre ' + Math.max(1, Math.floor(s / 60)) + ' min';
    if (s < 86400) return 'pre ' + Math.floor(s / 3600) + ' h';
    return 'pre ' + Math.floor(s / 86400) + ' d';
  }
  function mapCat(cats) {
    cats = (cats || '').toLowerCase();
    if (/regulat|policy|legal|tax|sec |law/.test(cats)) return ['regulativa', 'Regulativa', 'tag-blue'];
    if (/tech|blockchain|mining|wallet|web3|protocol/.test(cats)) return ['tehnologija', 'Tehnologija', 'tag-purple'];
    if (/defi|fintech|stablecoin/.test(cats)) return ['defi', 'DeFi', 'tag-green'];
    if (/market|trading|price|business|bitcoin|ethereum|finance/.test(cats)) return ['trziste', 'Tržište', 'tag-accent'];
    return ['trziste', 'Vesti', 'tag-accent'];
  }
  function attr(node, names, a) {
    for (let i = 0; i < names.length; i++) { const el = node.getElementsByTagName(names[i])[0]; if (el && el.getAttribute(a)) return el.getAttribute(a); }
    return '';
  }
  function tagText(node, name) { const el = node.getElementsByTagName(name)[0]; return el ? el.textContent : ''; }
  function getImg(item, html) {
    let u = attr(item, ['media:content', 'media:thumbnail'], 'url');
    if (!u) { const enc = item.getElementsByTagName('enclosure')[0]; if (enc && /image/i.test(enc.getAttribute('type') || '') ) u = enc.getAttribute('url'); }
    if (!u && html) { const m = html.match(/<img[^>]+src=["']([^"']+)["']/i); if (m) u = m[1]; }
    return u || '';
  }

  function parseFeed(xml, source) {
    const doc = new DOMParser().parseFromString(xml, 'text/xml');
    if (doc.querySelector('parsererror')) return [];
    let nodes = [].slice.call(doc.getElementsByTagName('item'));
    const atom = !nodes.length;
    if (atom) nodes = [].slice.call(doc.getElementsByTagName('entry'));
    return nodes.map(it => {
      const title = strip(tagText(it, 'title'));
      let link = '';
      if (atom) { const l = it.getElementsByTagName('link')[0]; link = l ? (l.getAttribute('href') || l.textContent) : ''; }
      else link = (tagText(it, 'link') || '').trim();
      const pub = tagText(it, 'pubDate') || tagText(it, 'published') || tagText(it, 'updated');
      const html = tagText(it, 'content:encoded') || tagText(it, 'description') || tagText(it, 'summary') || tagText(it, 'content');
      const cats = [].slice.call(it.getElementsByTagName('category')).map(c => c.textContent || c.getAttribute('term') || '').join(' ');
      const ms = pub ? new Date(pub).getTime() : 0;
      return { title: title, link: link, ms: ms || 0, img: getImg(it, html), body: clip(html, 160), cats: cats, source: source };
    }).filter(a => a.title && a.link);
  }

  function fetchFeed(f) {
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 9000);
    return fetch(PROXY + encodeURIComponent(f.url), { signal: ctrl.signal, cache: 'no-store' })
      .then(r => r.text()).then(t => { clearTimeout(to); return parseFeed(t, f.name); })
      .catch(() => { clearTimeout(to); return []; });
  }

  Promise.all(FEEDS.map(fetchFeed)).then(lists => {
    let items = [];
    lists.forEach(l => { items = items.concat(l.slice(0, 8)); });
    // dedupe + sort najnovije
    const seen = {};
    items = items.filter(a => { const k = a.title.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
    items.sort((a, b) => b.ms - a.ms);
    if (items.length < 4) return; // ostaje statički feed

    // prevod naslova + sažetaka na srpski (latinica) pre prikaza
    const top = items.slice(0, 10);
    Promise.all([translateAll(top.map(i => i.title)), translateAll(top.map(i => i.body))])
      .then(([T, B]) => { top.forEach((it, i) => { it.title = T[i] || it.title; it.body = B[i] || it.body; }); render(items); })
      .catch(() => render(items));
  });

  function render(items) {
    const f = items[0], fc = mapCat(f.cats), fimg = f.img || 'assets/logo.svg';
    featured.setAttribute('href', f.link); featured.setAttribute('target', '_blank'); featured.setAttribute('rel', 'noopener'); featured.dataset.cat = fc[0];
    featured.innerHTML =
      '<img class="news-featured-img" src="' + fimg + '" alt="" onerror="this.src=\'assets/logo.svg\';this.style.objectFit=\'contain\';this.style.padding=\'60px\'" />' +
      '<div class="news-featured-overlay"></div>' +
      '<div class="news-featured-content">' +
      '<div style="display:flex;align-items:center;gap:10px"><span class="live-badge"><span class="live-dot"></span>Najnovije</span><span class="tag ' + fc[2] + '">' + fc[1] + '</span></div>' +
      '<h2>' + esc(f.title) + '</h2><p>' + esc(f.body) + '</p>' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:16px;font-size:0.8rem;color:rgba(255,255,255,0.65)"><span class="news-source">' + esc(f.source) + '</span><span style="width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,0.4)"></span><span>' + timeAgo(f.ms) + '</span></div></div>';

    feed.innerHTML = items.slice(1, 10).map(a => {
      const c = mapCat(a.cats), img = a.img || 'assets/logo.svg';
      return '<a class="news-item reveal visible" href="' + a.link + '" target="_blank" rel="noopener" data-cat="' + c[0] + '">' +
        '<div class="news-thumb"><img src="' + img + '" alt="" loading="lazy" onerror="this.src=\'assets/logo.svg\';this.style.objectFit=\'contain\';this.style.padding=\'24px\'" /></div>' +
        '<div class="news-content"><div class="news-meta"><span class="tag ' + c[2] + '">' + c[1] + '</span><span class="dot"></span><span class="news-source">' + esc(a.source) + '</span><span class="dot"></span><span>' + timeAgo(a.ms) + '</span></div>' +
        '<h3>' + esc(a.title) + '</h3><p>' + esc(a.body) + '</p></div></a>';
    }).join('');

    const trend = document.querySelectorAll('.trending-item');
    if (trend.length) {
      trend[0].parentNode.innerHTML = items.slice(0, 5).map((a, i) =>
        '<a class="trending-item" href="' + a.link + '" target="_blank" rel="noopener" style="text-decoration:none"><div class="trending-rank">' + (i + 1) + '</div><div><div class="trending-title">' + esc(clip(a.title, 70)) + '</div><div class="trending-cat">' + esc(a.source) + '</div></div></a>'
      ).join('');
    }

    const col = feed.parentNode;
    if (col && !document.getElementById('liveSrcNote')) {
      const note = document.createElement('div');
      note.id = 'liveSrcNote'; note.className = 'live-src-note';
      note.innerHTML = '<span class="live-badge"><span class="live-dot"></span>Uživo</span> <span>Vesti uživo · izvori: <b>CoinDesk, Cointelegraph, Decrypt, Bitcoin Magazine</b> · klik otvara originalni članak</span>';
      col.insertBefore(note, col.firstChild);
    }
    const pag = document.querySelector('.news-layout .pagination');
    if (pag) pag.style.display = 'none';
  }
})();
