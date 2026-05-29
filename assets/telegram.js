/* ============================================================
   BALKAN KRIPTO — TELEGRAM ZAJEDNICA (read-only)
   Čita javni Telegram preview (t.me/s/<ime>) preko CORS proxy-ja.
   • Za KANALE: prikazuje žive poruke (tekst, slike, linkovi) + lazy-load.
   • Za GRUPE (kao @BalkanIKripto): Telegram javno NE izlaže poruke,
     pa prikazujemo žive podatke grupe (avatar, članovi, online, opis)
     i poziv za pridruživanje. Promeni CHANNEL na javni kanal da se
     poruke automatski učitaju.
   ============================================================ */
(function () {
  'use strict';
  const root = document.getElementById('tgWindow');
  if (!root) return;

  const CHANNEL = 'BalkanIKripto';
  const TG_LINK = 'https://t.me/' + CHANNEL;
  const PROXY = 'https://corsproxy.io/?url=';
  const SRC = 'https://t.me/s/' + CHANNEL;

  const feed = document.getElementById('tgFeed');
  const pinned = document.getElementById('tgPinned');
  let oldestId = null;

  /* ---- helpers ---- */
  function txt(el, sel) { const n = el.querySelector(sel); return n ? n.textContent.trim() : ''; }
  function num(s) { const m = (s || '').replace(/[^\d.,kKmM]/g, ''); return s; }
  function timeAgo(iso) {
    const t = new Date(iso).getTime(); if (!t) return '';
    const s = Math.floor((Date.now() - t) / 1000);
    if (s < 60) return 'upravo sada';
    if (s < 3600) return 'pre ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'pre ' + Math.floor(s / 3600) + ' h';
    if (s < 604800) return 'pre ' + Math.floor(s / 86400) + ' d';
    return new Date(t).toLocaleDateString('sr-RS');
  }
  function bgUrl(el) { const m = (el.getAttribute('style') || '').match(/url\(['"]?(.*?)['"]?\)/); return m ? m[1] : ''; }
  function sanitize(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll('script,style,iframe').forEach(n => n.remove());
    clone.querySelectorAll('*').forEach(el => {
      [].slice.call(el.attributes).forEach(at => { if (/^on/i.test(at.name)) el.removeAttribute(at.name); });
      if (el.tagName === 'A') { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener'); }
    });
    return clone.innerHTML;
  }
  function fetchDoc(url) {
    const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 10000);
    return fetch(PROXY + encodeURIComponent(url), { signal: ctrl.signal, cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error('http'); return r.text(); })
      .then(t => { clearTimeout(to); return new DOMParser().parseFromString(t, 'text/html'); });
  }

  /* ---- meta (radi i za grupu i za kanal) ---- */
  function parseMeta(doc) {
    const title = txt(doc, '.tgme_channel_info_header_title') || txt(doc, '.tgme_page_title') || 'Balkan i Kripto';
    const extra = txt(doc, '.tgme_page_extra');
    let members = '', online = '';
    const counters = [].slice.call(doc.querySelectorAll('.tgme_channel_info_counter'));
    counters.forEach(c => { const v = txt(c, '.counter_value'), t = txt(c, '.counter_type'); if (/member|subscriber/i.test(t)) members = v; });
    const clean = s => ((s || '').match(/\d[\d.\s]*\d|\d/) || [''])[0].replace(/\s/g, '.');
    const mM = extra.match(/([\d.,\s]+)\s*(members|subscribers|član)/i); if (mM && !members) members = clean(mM[1]);
    else if (members) members = clean(members);
    const oM = extra.match(/([\d.,\s]+)\s*online/i); if (oM) online = clean(oM[1]);
    const img = doc.querySelector('.tgme_page_photo_image img, .tgme_page_photo img, .tgme_channel_info_header img');
    const avatar = img ? (img.getAttribute('src') || img.getAttribute('data-src') || '') : '';
    const desc = doc.querySelector('.tgme_page_description') || doc.querySelector('.tgme_channel_info_description');
    return { title: title, members: members, online: online, avatar: avatar, desc: desc ? sanitize(desc) : '' };
  }

  function renderHeader(m) {
    const av = document.getElementById('tgAvatar');
    if (m.avatar) { av.style.background = 'none'; av.innerHTML = '<img src="' + m.avatar + '" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover" onerror="this.remove()" />'; }
    else av.textContent = 'BIK';
    document.getElementById('tgName').innerHTML = m.title + ' <span class="tg-verified" title="Zvanična zajednica">✦</span>';
    document.getElementById('tgMembers').textContent = (m.members || '—') + ' članova';
    const on = document.getElementById('tgOnline');
    if (m.online) on.innerHTML = '<span class="tg-online-dot"></span>' + m.online + ' online'; else on.style.display = 'none';
  }

  /* ---- poruke (kanali) ---- */
  function parseMessages(doc) {
    return [].slice.call(doc.querySelectorAll('.tgme_widget_message')).map(el => {
      const post = el.getAttribute('data-post') || '';
      const id = parseInt((post.split('/')[1] || '0'), 10);
      const textEl = el.querySelector('.tgme_widget_message_text');
      const photo = el.querySelector('.tgme_widget_message_photo_wrap') || el.querySelector('.tgme_widget_message_video_thumb');
      const dateEl = el.querySelector('.tgme_widget_message_date time');
      const link = el.querySelector('a.tgme_widget_message_date');
      return {
        id: id, post: post,
        author: txt(el, '.tgme_widget_message_owner_name') || 'Balkan i Kripto',
        html: textEl ? sanitize(textEl) : '',
        media: photo ? bgUrl(photo) : '',
        time: dateEl ? dateEl.getAttribute('datetime') : '',
        views: txt(el, '.tgme_widget_message_views'),
        link: link ? link.getAttribute('href') : (post ? 'https://t.me/' + post : TG_LINK)
      };
    }).filter(m => m.html || m.media);
  }

  function msgHTML(m) {
    return '<div class="tg-msg">' +
      '<div class="tg-msg-av">BIK</div>' +
      '<div class="tg-bubble">' +
      '<div class="tg-b-head"><span class="tg-author">' + m.author + '</span><span class="tg-time">' + timeAgo(m.time) + '</span></div>' +
      (m.html ? '<div class="tg-text">' + m.html + '</div>' : '') +
      (m.media ? '<a class="tg-media" data-img="' + m.media + '"><img src="' + m.media + '" loading="lazy" alt="" /></a>' : '') +
      '<div class="tg-b-foot">' + (m.views ? '<span class="tg-views">' + m.views + '</span>' : '') + '<a class="tg-open" href="' + m.link + '" target="_blank" rel="noopener">Otvori u Telegramu →</a></div>' +
      '</div></div>';
  }

  function appendMessages(list) {
    feed.insertAdjacentHTML('beforeend', list.map(msgHTML).join(''));
    wireLightbox();
  }

  /* ---- community state (grupa: nema javnih poruka) ---- */
  function renderCommunityState(m) {
    feed.innerHTML =
      '<div class="tg-state">' +
      '<div class="ic">💬</div>' +
      '<h4>Razgovori su uživo u Telegram aplikaciji</h4>' +
      '<p>Ovo je <strong>grupa</strong> — Telegram poruke grupa nisu javno dostupne van aplikacije. Pridruži se besplatno da čitaš i učestvuješ u razgovoru sa <b>' + (m.members || 'preko 380') + '</b> članova.</p>' +
      '<a class="btn-hero-primary" href="' + TG_LINK + '" target="_blank" rel="noopener">Otvori grupu na Telegramu →</a>' +
      '</div>';
    const more = document.getElementById('tgMore'); if (more) more.style.display = 'none';
  }

  function renderPinned(m) {
    if (!pinned) return;
    if (m.desc) {
      pinned.style.display = 'flex';
      pinned.innerHTML = '<div class="pin-ic">📌</div><div><div class="pin-label">Zakačeno · o zajednici</div><div class="pin-body">' + m.desc + '</div></div>';
    } else pinned.style.display = 'none';
  }

  /* ---- lightbox ---- */
  let lb;
  function wireLightbox() {
    if (!lb) { lb = document.createElement('div'); lb.className = 'tg-lightbox'; lb.innerHTML = '<img alt="" />'; document.body.appendChild(lb); lb.addEventListener('click', () => lb.classList.remove('open')); }
    feed.querySelectorAll('.tg-media[data-img]').forEach(a => {
      if (a.dataset.bound) return; a.dataset.bound = '1';
      a.addEventListener('click', e => { e.preventDefault(); lb.querySelector('img').src = a.dataset.img; lb.classList.add('open'); });
    });
  }

  /* ---- error ---- */
  function renderError() {
    feed.innerHTML = '<div class="tg-state"><div class="ic">📡</div><h4>Trenutno ne možemo da učitamo feed</h4><p>Telegram ili mreža nisu dostupni u ovom trenutku. Možeš direktno otvoriti zajednicu na Telegramu.</p><a class="btn-hero-primary" href="' + TG_LINK + '" target="_blank" rel="noopener">Otvori na Telegramu →</a></div>';
  }

  /* ---- init ---- */
  fetchDoc(SRC).then(doc => {
    const meta = parseMeta(doc);
    renderHeader(meta);
    renderPinned(meta);
    const msgs = parseMessages(doc);
    if (msgs.length) {
      msgs.sort((a, b) => b.id - a.id);
      oldestId = msgs[msgs.length - 1].id;
      feed.innerHTML = '';
      appendMessages(msgs);
      const more = document.getElementById('tgMore');
      if (more) {
        more.style.display = 'block';
        more.addEventListener('click', () => {
          more.textContent = 'Učitavanje…'; more.disabled = true;
          fetchDoc(SRC + '?before=' + oldestId).then(d2 => {
            const older = parseMessages(d2).sort((a, b) => b.id - a.id);
            if (older.length) { oldestId = older[older.length - 1].id; appendMessages(older); more.textContent = 'Učitaj starije poruke'; more.disabled = false; }
            else { more.textContent = 'Nema starijih poruka'; }
          }).catch(() => { more.textContent = 'Učitaj starije poruke'; more.disabled = false; });
        });
      }
    } else {
      renderCommunityState(meta);
    }
  }).catch(renderError);
})();
