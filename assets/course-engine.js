/* ============================================================
   BALKAN KRIPTO — UNIVERZALNI ENGINE INTERAKTIVNIH KURSEVA
   Čita aktivni kurs iz window.BK_COURSES preko ?kurs= parametra.
   Podržava korake: info, choice, truefalse, multi, order, match, sim
   ============================================================ */
(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const cid = params.get('kurs') || 'pocetnici';
  const COURSE = (window.BK_COURSES || {})[cid];

  const overviewEl = document.getElementById('overview');
  const player = document.getElementById('player');
  if (!overviewEl || !player) return;

  if (!COURSE) {
    overviewEl.innerHTML = '<div style="text-align:center;padding:60px 0;color:var(--text-muted)">Kurs nije pronađen. <a href="edukacija.html" style="color:var(--accent)">Nazad na kurseve →</a></div>';
    return;
  }

  /* ---------- HERO POPULACIJA ---------- */
  const M = COURSE.meta || {};
  if (M.title) document.title = M.title + ' – Balkan Kripto';
  setHTML('courseTitle', M.h1 || M.title || 'Kurs');
  setHTML('courseIntro', M.intro || '');
  setText('courseCrumb', M.badge || M.title || 'Kurs');

  const flat = [];
  COURSE.units.forEach((u, ui) => u.lessons.forEach(l => flat.push({ u, ui, l })));
  let exCount = 0;
  COURSE.units.forEach(u => u.lessons.forEach(l => l.steps.forEach(s => { if (s.type !== 'info') exCount++; })));
  setText('mUnits', COURSE.units.length);
  setText('mLessons', flat.length);
  setText('mEx', exCount + '+');

  function setHTML(id, v) { const e = document.getElementById(id); if (e) e.innerHTML = v; }
  function setText(id, v) { const e = document.getElementById(id); if (e) e.textContent = v; }

  /* ---------- PROGRESS ---------- */
  const STORE = 'bk_course_' + cid + '_v1';
  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || { done: [], xp: 0 }; } catch (e) { return { done: [], xp: 0 }; } }
  function save() { localStorage.setItem(STORE, JSON.stringify(progress)); }
  let progress = load();
  const isDone = id => progress.done.indexOf(id) !== -1;
  const isUnlocked = idx => idx === 0 || isDone(flat[idx - 1].l.id);
  function currentIdx() { for (let i = 0; i < flat.length; i++) { if (!isDone(flat[i].l.id) && isUnlocked(i)) return i; } return -1; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- DOM REFS ---------- */
  const stageInner = document.getElementById('stageInner');
  const bottom = document.getElementById('playerBottom');
  const fb = document.getElementById('feedback');
  const btn = document.getElementById('playerBtn');
  const progressFill = document.getElementById('playerProgressFill');
  const stepCount = document.getElementById('playerStepCount');
  const closeBtn = document.getElementById('playerClose');

  /* ---------- OVERVIEW ---------- */
  function renderOverview() {
    progress = load();
    const totalL = flat.length, doneL = progress.done.length;
    const pct = Math.round(doneL / totalL * 100);
    const curIdx = currentIdx();
    const circ = 2 * Math.PI * 28;
    let html = '';
    html += '<div class="course-progress-banner reveal">' +
      '<div class="cpb-ring"><svg width="64" height="64">' +
      '<circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6"/>' +
      '<circle cx="32" cy="32" r="28" fill="none" stroke="#FF8A1D" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + (circ * (1 - pct / 100)).toFixed(1) + '"/>' +
      '</svg><div class="cpb-ring-num">' + pct + '%</div></div>' +
      '<div class="cpb-text"><h3>' + (doneL === 0 ? 'Spreman za početak?' : doneL === totalL ? 'Kurs završen! 🎉' : 'Nastavi gde si stao') + '</h3>' +
      '<p>' + doneL + ' od ' + totalL + ' lekcija završeno</p></div>' +
      '<div class="cpb-xp"><div class="cpb-xp-num">' + progress.xp + '</div><div class="cpb-xp-label">XP</div></div>' +
      '</div>';

    let gi = 0;
    COURSE.units.forEach(unit => {
      html += '<div class="unit reveal"><div class="unit-head"><div class="unit-icon">' + unit.icon + '</div>' +
        '<div><h2>' + unit.title + '</h2><div class="unit-sub">' + unit.sub + '</div></div></div><div class="unit-lessons">';
      unit.lessons.forEach(l => {
        const idx = gi++;
        const done = isDone(l.id);
        const unlocked = isUnlocked(idx);
        const isCur = idx === curIdx;
        const cls = done ? 'done' : isCur ? 'current' : unlocked ? '' : 'locked';
        const nodeTxt = done ? '✓' : !unlocked ? '🔒' : (idx + 1);
        const badge = done ? '<span class="lesson-badge done">✓ Završeno</span>' : '<span class="lesson-badge xp">+' + l.xp + ' XP</span>';
        html += '<div class="lesson-row ' + (unlocked ? '' : 'locked') + '" data-id="' + l.id + '" data-locked="' + (!unlocked) + '">' +
          '<div class="lesson-node ' + cls + '">' + nodeTxt + '</div>' +
          '<div class="lesson-info"><h4>' + l.title + '</h4><p>' + l.desc + ' · ' + l.steps.length + ' koraka</p></div>' +
          badge + '</div>';
      });
      html += '</div></div>';
    });

    if (doneL > 0) html += '<div style="text-align:center;margin-top:20px"><button id="resetProg" class="btn-ghost" style="font-size:0.8rem">↺ Resetuj napredak</button></div>';

    overviewEl.innerHTML = html;
    overviewEl.querySelectorAll('.lesson-row').forEach(row => {
      row.addEventListener('click', () => { if (row.dataset.locked === 'true') return; openLesson(row.dataset.id); });
    });
    const rp = document.getElementById('resetProg');
    if (rp) rp.addEventListener('click', () => { if (confirm('Resetovati sav napredak u kursu?')) { progress = { done: [], xp: 0 }; save(); renderOverview(); } });
    overviewEl.querySelectorAll('.reveal').forEach(e => e.classList.add('visible'));
  }

  /* ---------- PLAYER CORE ---------- */
  let S = null;
  function openLesson(id) {
    const f = flat.find(x => x.l.id === id);
    if (!f) return;
    S = { lesson: f.l, steps: f.l.steps, i: 0, correct: 0, total: 0 };
    player.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderStep();
  }
  function closePlayer() { player.classList.remove('open'); document.body.style.overflow = ''; renderOverview(); }
  closeBtn.addEventListener('click', closePlayer);

  function setBtn(label, enabled, handler) { btn.textContent = label; btn.disabled = !enabled; btn.onclick = enabled ? handler : null; }
  function setFeedback(ok, title, text) { bottom.classList.remove('ok', 'no'); bottom.classList.add(ok ? 'ok' : 'no'); fb.querySelector('.fb-icon').textContent = ok ? '✓' : '✕'; fb.querySelector('.fb-text strong').textContent = title; fb.querySelector('.fb-text p').textContent = text || ''; }
  function clearFeedback() { bottom.classList.remove('ok', 'no'); }
  function advance() { S.i++; if (S.i >= S.steps.length) finish(); else renderStep(); }

  function renderStep() {
    clearFeedback();
    progressFill.style.width = (S.i / S.steps.length * 100) + '%';
    stepCount.textContent = (S.i + 1) + ' / ' + S.steps.length;
    const step = S.steps[S.i];
    stageInner.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'step-anim';
    stageInner.appendChild(wrap);
    ({ info: rInfo, choice: rChoice, truefalse: rTF, multi: rMulti, order: rOrder, match: rMatch, sim: rSim }[step.type] || rInfo)(step, wrap);
    stageInner.parentElement.scrollTop = 0;
  }

  function finish() {
    if (!isDone(S.lesson.id)) { progress.done.push(S.lesson.id); progress.xp += S.lesson.xp; save(); }
    progressFill.style.width = '100%';
    stepCount.textContent = 'Gotovo';
    clearFeedback();
    const acc = S.total ? Math.round(S.correct / S.total * 100) : 100;
    stageInner.innerHTML = '<div class="complete step-anim">' +
      '<div class="complete-emblem">🎉</div>' +
      '<h2>Lekcija završena!</h2>' +
      '<p>Sjajno napreduješ. Svaki mali korak te približava cilju.</p>' +
      '<div class="complete-stats">' +
      '<div class="complete-stat"><div class="num">+' + S.lesson.xp + '</div><div class="lbl">XP osvojeno</div></div>' +
      '<div class="complete-stat"><div class="num">' + S.correct + '/' + S.total + '</div><div class="lbl">Tačnih</div></div>' +
      '<div class="complete-stat"><div class="num">' + acc + '%</div><div class="lbl">Preciznost</div></div>' +
      '</div></div>';
    setBtn('Završi', true, closePlayer);
  }

  /* ---------- RENDERERS ---------- */
  function rInfo(step, wrap) {
    let h = '';
    if (step.kicker) h += '<div class="step-kicker">' + step.kicker + '</div>';
    if (step.visual) h += '<div class="concept-visual">' + step.visual + '</div>';
    if (step.title) h += '<div class="step-title">' + step.title + '</div>';
    if (step.body) h += '<div class="step-body">' + step.body + '</div>';
    if (step.analogy) {
      const a = step.analogy;
      h += '<div class="analogy"><div class="analogy-card"><span class="emo">' + a.left.emo + '</span><h5>' + a.left.h + '</h5><p>' + a.left.p + '</p></div>' +
        '<div class="analogy-eq">' + (a.eq || '=') + '</div>' +
        '<div class="analogy-card"><span class="emo">' + a.right.emo + '</span><h5>' + a.right.h + '</h5><p>' + a.right.p + '</p></div></div>';
    }
    if (step.callout) h += '<div class="info-callout"><div class="ic">' + step.callout.icon + '</div><p>' + step.callout.text + '</p></div>';
    wrap.innerHTML = h;
    setBtn('Nastavi', true, advance);
  }

  function rChoice(step, wrap) {
    S.total++;
    let h = '<div class="q-text">' + step.q + '</div>';
    if (step.hint) h += '<div class="q-hint">' + step.hint + '</div>';
    h += '<div class="choices">';
    step.options.forEach((o, i) => { h += '<button class="choice" data-i="' + i + '"><span class="pick"></span><span>' + o + '</span></button>'; });
    h += '</div>';
    wrap.innerHTML = h;
    let sel = -1, answered = false;
    const choices = [].slice.call(wrap.querySelectorAll('.choice'));
    choices.forEach(c => c.addEventListener('click', () => {
      if (answered) return;
      sel = +c.dataset.i;
      choices.forEach(x => x.classList.toggle('selected', x === c));
      setBtn('Proveri', true, check);
    }));
    setBtn('Proveri', false, null);
    function check() {
      answered = true;
      const ok = sel === step.answer;
      if (ok) S.correct++;
      choices.forEach((c, i) => { c.classList.add('locked'); c.classList.remove('selected'); if (i === step.answer) c.classList.add('correct'); else if (i === sel) c.classList.add('wrong'); else c.classList.add('dim'); });
      setFeedback(ok, ok ? 'Tačno!' : 'Skoro!', step.explain);
      setBtn('Nastavi', true, advance);
    }
  }

  function rTF(step, wrap) { rChoice({ q: step.q, options: ['Tačno', 'Netačno'], answer: step.answer ? 0 : 1, explain: step.explain }, wrap); }

  function rMulti(step, wrap) {
    S.total++;
    let h = '<div class="q-text">' + step.q + '</div><div class="q-hint">Može biti više tačnih odgovora.</div><div class="choices">';
    step.options.forEach((o, i) => { h += '<button class="choice" data-i="' + i + '"><span class="pick"></span><span>' + o + '</span></button>'; });
    h += '</div>';
    wrap.innerHTML = h;
    const sel = new Set(); let answered = false;
    const choices = [].slice.call(wrap.querySelectorAll('.choice'));
    choices.forEach(c => c.addEventListener('click', () => {
      if (answered) return;
      const i = +c.dataset.i;
      if (sel.has(i)) { sel.delete(i); c.classList.remove('selected'); } else { sel.add(i); c.classList.add('selected'); }
      setBtn('Proveri', sel.size > 0, check);
    }));
    setBtn('Proveri', false, null);
    function check() {
      answered = true;
      const want = step.answers.slice().sort().join(',');
      const got = [].concat([...sel]).sort().join(',');
      const ok = want === got;
      if (ok) S.correct++;
      choices.forEach((c, i) => {
        c.classList.add('locked'); c.classList.remove('selected');
        if (step.answers.indexOf(i) !== -1) c.classList.add('correct');
        else if (sel.has(i)) c.classList.add('wrong'); else c.classList.add('dim');
      });
      setFeedback(ok, ok ? 'Tačno!' : 'Nije skroz tačno', step.explain);
      setBtn('Nastavi', true, advance);
    }
  }

  function rOrder(step, wrap) {
    S.total++;
    const order = step.items.map((t, i) => ({ t: t, pos: i }));
    const bankItems = shuffle(order);
    wrap.innerHTML = '<div class="q-text">' + step.q + '</div><div class="order-target" id="ordTarget"></div><div class="order-bank" id="ordBank"></div>';
    const target = wrap.querySelector('#ordTarget'), bank = wrap.querySelector('#ordBank');
    let answered = false;
    bankItems.forEach(it => {
      const chip = document.createElement('button');
      chip.className = 'order-chip'; chip.dataset.pos = it.pos;
      chip.innerHTML = '<span class="seq">≡</span><span>' + it.t + '</span>';
      chip.addEventListener('click', () => {
        if (answered) return;
        if (chip.parentElement === bank) target.appendChild(chip); else bank.appendChild(chip);
        renumber(); updateBtn();
      });
      bank.appendChild(chip);
    });
    function renumber() {
      [].slice.call(target.children).forEach((c, i) => { c.querySelector('.seq').textContent = (i + 1); });
      [].slice.call(bank.children).forEach(c => { c.querySelector('.seq').textContent = '≡'; });
    }
    function updateBtn() { setBtn('Proveri', target.children.length === order.length, check); }
    setBtn('Proveri', false, null);
    function check() {
      answered = true;
      const chips = [].slice.call(target.children);
      let allOk = true;
      chips.forEach((c, i) => { const ok = +c.dataset.pos === i; c.classList.add(ok ? 'correct' : 'wrong'); if (!ok) allOk = false; });
      if (allOk) S.correct++;
      setFeedback(allOk, allOk ? 'Tačno poređano!' : 'Pogledaj redosled', step.explain);
      setBtn('Nastavi', true, advance);
    }
  }

  function rMatch(step, wrap) {
    S.total++;
    const left = step.pairs.map((p, i) => ({ id: i, txt: p[0] }));
    const right = shuffle(step.pairs.map((p, i) => ({ id: i, txt: p[1] })));
    wrap.innerHTML = '<div class="q-text">' + step.q + '</div><div class="match-grid"><div class="match-col" id="mL"></div><div class="match-col" id="mR"></div></div>';
    const L = wrap.querySelector('#mL'), R = wrap.querySelector('#mR');
    left.forEach(o => { const b = document.createElement('button'); b.className = 'match-item'; b.dataset.id = o.id; b.textContent = o.txt; L.appendChild(b); });
    right.forEach(o => { const b = document.createElement('button'); b.className = 'match-item'; b.dataset.id = o.id; b.textContent = o.txt; R.appendChild(b); });
    let selL = null, matched = 0;
    setBtn('Nastavi', false, advance);
    function clearSel() { [].slice.call(L.children).forEach(c => c.classList.remove('sel')); }
    L.addEventListener('click', e => { const b = e.target.closest('.match-item'); if (!b || b.classList.contains('matched')) return; clearSel(); b.classList.add('sel'); selL = b; });
    R.addEventListener('click', e => {
      const b = e.target.closest('.match-item'); if (!b || b.classList.contains('matched') || !selL) return;
      if (b.dataset.id === selL.dataset.id) {
        b.classList.add('matched'); selL.classList.add('matched'); selL.classList.remove('sel'); selL = null; matched++;
        if (matched === step.pairs.length) { S.correct++; setFeedback(true, 'Sve spojeno!', step.explain || 'Odlično — svi pojmovi tačno povezani.'); setBtn('Nastavi', true, advance); }
      } else {
        const wb = b, wl = selL;
        wb.classList.add('flash-wrong'); wl.classList.add('flash-wrong');
        setTimeout(() => { wb.classList.remove('flash-wrong'); wl.classList.remove('flash-wrong', 'sel'); }, 500);
        selL = null;
      }
    });
  }

  /* ---------- SEND SIMULACIJA ---------- */
  function rSim(step, wrap) {
    S.total++;
    const sim = step.sim || {};
    const CORRECT = sim.correct || 'bk1q92f4kx7a3';
    const OPTS = shuffle(sim.options || [CORRECT, 'bk1q92f4kx7o3', 'bk1q29f4kx7a3']);
    const friend = sim.friend || 'Marko';
    const balNum = sim.balance != null ? sim.balance : 0.2500;
    const unit = sim.unit || 'BTC';
    const FEE = sim.fee != null ? sim.fee : 0.00012;
    const balStr = balNum.toFixed(4).replace('.', ',');
    let addr = null, amount = 0, sub = 'addr';
    render();
    setBtn('Nastavi', false, advance);

    function render() {
      if (sub === 'addr') {
        let h = '<div class="step-kicker">Korak 1 od 3</div><div class="q-text">Izaberi adresu primaoca</div>' +
          '<div class="sim-wallet"><div class="sim-bal-label">Tvoje stanje</div><div class="sim-bal">' + balStr + ' <span>' + unit + '</span></div></div>' +
          '<div class="info-callout" style="margin-top:0;margin-bottom:18px"><div class="ic">📩</div><p>' + friend + ' ti je poslao svoju adresu: <strong>' + CORRECT + '</strong><br>Izaberi tačno tu adresu (proveri svaki znak!).</p></div>' +
          '<div class="sim-addr-opts">';
        OPTS.forEach(o => { h += '<button class="choice sim-addr" data-a="' + o + '"><span class="pick"></span><span>' + o + '</span></button>'; });
        h += '</div><div class="sim-warn" id="simWarn"></div><button class="player-btn" id="simNext" style="width:100%;margin-top:10px" disabled>Dalje →</button>';
        wrap.innerHTML = h;
        let pick = null;
        const opts = [].slice.call(wrap.querySelectorAll('.sim-addr'));
        opts.forEach(c => c.addEventListener('click', () => { pick = c.dataset.a; opts.forEach(x => x.classList.toggle('selected', x === c)); wrap.querySelector('#simNext').disabled = false; }));
        wrap.querySelector('#simNext').addEventListener('click', () => {
          if (pick !== CORRECT) { wrap.querySelector('#simWarn').textContent = '⚠️ Adresa se ne poklapa — uporedi svaki znak sa originalnom!'; return; }
          addr = pick; sub = 'amount'; render();
        });
      } else if (sub === 'amount') {
        wrap.innerHTML = '<div class="step-kicker">Korak 2 od 3</div><div class="q-text">Unesi iznos</div>' +
          '<div class="sim-wallet"><div class="sim-bal-label">Dostupno</div><div class="sim-bal">' + balStr + ' <span>' + unit + '</span></div></div>' +
          '<div class="sim-field"><label>Primalac</label><input class="sim-input" value="' + addr + '" readonly></div>' +
          '<div class="sim-field"><label>Iznos (' + unit + ')</label><input class="sim-input" id="simAmt" type="number" step="0.0001" placeholder="npr. 0,05"></div>' +
          '<div class="sim-warn" id="simWarn"></div><button class="player-btn" id="simNext" style="width:100%;margin-top:6px">Dalje →</button>';
        wrap.querySelector('#simNext').addEventListener('click', () => {
          const v = parseFloat((wrap.querySelector('#simAmt').value || '').replace(',', '.'));
          const w = wrap.querySelector('#simWarn');
          if (isNaN(v) || v <= 0) { w.textContent = '⚠️ Unesi ispravan iznos veći od nule.'; return; }
          if (v + FEE > balNum) { w.textContent = '⚠️ Nemaš dovoljno sredstava (stanje ' + balStr + ' ' + unit + ' + naknada).'; return; }
          amount = v; sub = 'review'; render();
        });
      } else if (sub === 'review') {
        const total = (amount + FEE);
        wrap.innerHTML = '<div class="step-kicker">Korak 3 od 3</div><div class="q-text">Pregledaj pre slanja</div>' +
          '<div class="sim-wallet">' +
          '<div class="sim-row"><span>Primalac</span><strong>' + addr.slice(0, 8) + '…' + addr.slice(-3) + '</strong></div>' +
          '<div class="sim-row"><span>Iznos</span><strong>' + amount.toFixed(4).replace('.', ',') + ' ' + unit + '</strong></div>' +
          '<div class="sim-row"><span>Mrežna naknada</span><strong>' + FEE.toFixed(5).replace('.', ',') + ' ' + unit + '</strong></div>' +
          '<div class="sim-row" style="border:none"><span>Ukupno</span><strong style="color:var(--accent)">' + total.toFixed(5).replace('.', ',') + ' ' + unit + '</strong></div>' +
          '</div>' +
          '<div class="info-callout" style="margin-top:0"><div class="ic">🔍</div><p>Profesionalci uvek još jednom pogledaju adresu i mrežu baš ovde — slanje je nepovratno.</p></div>' +
          '<button class="player-btn" id="simSend" style="width:100%;margin-top:14px">Potvrdi i pošalji →</button>';
        wrap.querySelector('#simSend').addEventListener('click', () => { sub = 'done'; render(); });
      } else {
        wrap.innerHTML = '<div class="sim-done step-anim"><div class="sim-check">✓</div>' +
          '<div class="step-title" style="font-size:1.5rem">Transakcija poslata!</div>' +
          '<div class="step-body">Poslao si <strong>' + amount.toFixed(4).replace('.', ',') + ' ' + unit + '</strong>. Mreža sada potvrđuje transakciju.</div>' +
          '<div class="sim-wallet" style="margin-top:18px;text-align:left"><div class="sim-row" style="border:none"><span>TX ID</span><strong style="font-family:monospace;font-size:0.78rem">0x7af3…e21b</strong></div></div></div>';
        S.correct++;
        setFeedback(true, 'Bravo!', 'Uspešno si prošao kroz ceo proces slanja — pažljivo i korak po korak.');
        setBtn('Nastavi', true, advance);
      }
    }
  }

  /* ---------- INIT ---------- */
  renderOverview();
  const ql = params.get('lesson');
  if (ql && flat.some(f => f.l.id === ql)) openLesson(ql);
})();
