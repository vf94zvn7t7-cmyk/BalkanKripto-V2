/* ============================================================
   KRIPTO ZA APSOLUTNE POČETNIKE — INTERAKTIVNI KURS
   Engine + kurikulum (Duolingo/Brilliant stil)
   ============================================================ */
(function () {
  'use strict';

  /* ===================== KURIKULUM ===================== */
  const COURSE = {
    units: [
      {
        title: 'Osnove: šta je uopšte kripto?',
        sub: 'Novac, kriptovalute i zašto sve ovo postoji',
        icon: '💰',
        lessons: [
          {
            id: 'l1', xp: 20, title: 'Šta je novac?', desc: 'Zašto papir ima vrednost',
            steps: [
              { type: 'info', kicker: 'Lekcija 1', visual: '💸', title: 'Novac je — dogovor',
                body: 'Papirna novčanica sama po sebi je samo papir. Vrednost ima jer smo se <strong>svi složili</strong> da je prihvatamo u zamenu za robu i usluge. Novac je u suštini <span class="hl">zajedničko poverenje</span>.' },
              { type: 'choice', q: 'Zašto novčanica od 1000 dinara ima vrednost?',
                options: ['Jer je papir od koga je napravljena skup', 'Jer smo se svi dogovorili da je prihvatamo', 'Jer u sebi sadrži zlato'],
                answer: 1, explain: 'Tačno — vrednost dolazi iz zajedničkog dogovora i poverenja, ne iz samog materijala.' },
              { type: 'info', visual: '🏦', title: 'Ali ima problema',
                body: 'Današnjim novcem upravljaju <strong>posrednici</strong> — banke i države. Oni mogu da štampaju nov novac (inflacija smanjuje vrednost), naplate naknade, ili čak <span class="hl">zamrznu tvoj račun</span>.',
                callout: { icon: '💡', text: 'Upravo iz želje da se to reši nastala je ideja o novcu kojim niko ne može sam da upravlja.' } },
              { type: 'truefalse', q: 'Banka tehnički može da zamrzne ili blokira tvoj račun.',
                answer: true, explain: 'Tačno. Pošto banka kontroliše tvoj račun, ona ima i moć da ga ograniči.' }
            ]
          },
          {
            id: 'l2', xp: 20, title: 'Šta je kriptovaluta?', desc: 'Digitalni novac interneta',
            steps: [
              { type: 'info', kicker: 'Lekcija 2', visual: '🪙', title: 'Novac rođen na internetu',
                body: 'Kriptovaluta je <strong>digitalni novac</strong> koji postoji samo na internetu i radi <span class="hl">bez banke ili države</span> u sredini. Pravila su zapisana u kodu, a mrežu održavaju hiljade računara širom sveta.' },
              { type: 'info', title: 'Gotovina vs. kripto',
                analogy: { left: { emo: '💵', h: 'Gotovina', p: 'Fizička, predaješ je iz ruke u ruku' }, eq: '→', right: { emo: '🪙', h: 'Kripto', p: 'Digitalna, šalješ je preko interneta bilo kome' } } },
              { type: 'choice', q: 'Koja je glavna razlika kripta u odnosu na novac u banci?',
                options: ['Kripto je uvek vredniji', 'Kriptom upravljaš sam, bez posrednika', 'Kripto se nikada ne može izgubiti'],
                answer: 1, explain: 'Tako je. Ključna ideja je da ti sam kontrolišeš svoja sredstva.' },
              { type: 'multi', q: 'Označi sve koje su kriptovalute:',
                options: ['Bitcoin', 'Ethereum', 'Dinar', 'Euro'], answers: [0, 1],
                explain: 'Bitcoin i Ethereum su kriptovalute. Dinar i euro su tradicionalne (fiat) valute kojima upravljaju centralne banke.' }
            ]
          },
          {
            id: 'l3', xp: 25, title: 'Centralizovano vs. decentralizovano', desc: 'Ko vodi evidenciju',
            steps: [
              { type: 'info', kicker: 'Lekcija 3', visual: '🏦', title: 'Centralizovano',
                body: 'Kod banke postoji <strong>jedna evidencija</strong> na jednom mestu i jedna institucija koja njome upravlja. Ako ona padne, pogreši ili odluči — svi zavise od nje.' },
              { type: 'info', visual: '🌐', title: 'Decentralizovano',
                body: 'Kod blockchaina, <strong>ista kopija evidencije</strong> postoji na hiljadama računara istovremeno. <span class="hl">Niko je ne poseduje</span>, i niko je ne može sam izmeniti ili ugasiti.' },
              { type: 'match', q: 'Spoji pojam sa opisom:',
                pairs: [['Banka', 'Jedna institucija vodi evidenciju'], ['Blockchain', 'Hiljade računara čuva istu kopiju'], ['Centralizovano', 'Jedna tačka kontrole (i kvara)'], ['Decentralizovano', 'Nema vlasnika, teško ga je oboriti']] },
              { type: 'choice', q: 'Zašto je decentralizacija toliko važna?',
                options: ['Da bi kripto bio brži od kartice', 'Da niko sam ne može da kontroliše ili ugasi mrežu', 'Da bi se izbegli svi porezi'],
                answer: 1, explain: 'Upravo tako — otpornost na kontrolu jedne strane je suština cele ideje.' }
            ]
          }
        ]
      },
      {
        title: 'Blockchain — kako to radi?',
        sub: 'Blokovi, lanac i zašto se ne može falsifikovati',
        icon: '⛓️',
        lessons: [
          {
            id: 'l4', xp: 25, title: 'Šta je blockchain?', desc: 'Blokovi povezani u lanac',
            steps: [
              { type: 'info', kicker: 'Lekcija 4', visual: '📦', title: 'Blok = grupa transakcija',
                body: 'Kada ljudi šalju kripto, te transakcije se skupljaju u <strong>blok</strong> — kao stranica u velikoj knjizi računovodstva.' },
              { type: 'info', visual: '⛓️', title: 'Lanac blokova',
                body: 'Svaki novi blok se <strong>povezuje sa prethodnim</strong> i tako nastaje lanac — <span class="hl">blockchain</span>. Zato je redosled fiksiran: ne možeš promeniti stari blok a da ne pokvariš sve posle njega.' },
              { type: 'order', q: 'Poređaj kako nastaje blockchain:',
                items: ['Korisnici naprave transakcije', 'Transakcije se grupišu u blok', 'Blok se poveže sa prethodnim', 'Lanac blokova raste dalje'],
                explain: 'Tačan redosled: transakcije → blok → povezivanje → rast lanca.' },
              { type: 'truefalse', q: 'Jednom upisana transakcija u blockchain ne može se lako promeniti.',
                answer: true, explain: 'Tačno. Upravo ta „nepromenljivost" čini blockchain pouzdanim.' }
            ]
          },
          {
            id: 'l5', xp: 25, title: 'Ko upravlja mrežom?', desc: 'Rudari, validatori i konsenzus',
            steps: [
              { type: 'info', kicker: 'Lekcija 5', visual: '⛏️', title: 'Rudari i validatori',
                body: 'Posebni učesnici (<strong>rudari</strong> ili <strong>validatori</strong>) proveravaju transakcije i dodaju nove blokove. Za taj rad dobijaju nagradu u kriptovaluti.' },
              { type: 'info', visual: '🤝', title: 'Konsenzus = dogovor većine',
                body: 'Da bi blok bio prihvaćen, <span class="hl">većina mreže mora da se složi</span> da je ispravan. Tako nijedan pojedinac ne može da nametne lažne podatke.' },
              { type: 'choice', q: 'Ko odlučuje koje transakcije ulaze u blockchain?',
                options: ['Vlada zemlje', 'Mreža rudara/validatora, po unapred poznatim pravilima', 'Vlasnik Bitcoina'],
                answer: 1, explain: 'Tako je — pravila su javna, a mreža ih sprovodi zajedno.' },
              { type: 'truefalse', q: 'Postoji jedna firma koja poseduje i kontroliše Bitcoin mrežu.',
                answer: false, explain: 'Netačno. Bitcoin nema vlasnika — održava ga distribuirana mreža širom sveta.' }
            ]
          },
          {
            id: 'l6', xp: 30, title: 'Zašto se ne može falsifikovati', desc: 'Kopije kod svih',
            steps: [
              { type: 'info', kicker: 'Lekcija 6', visual: '🔒', title: 'Hiljade kopija = sigurnost',
                body: 'Pošto <strong>svaki računar u mreži ima istu kopiju</strong> blockchaina, da bi neko lažirao podatke morao bi istovremeno da prevari ogromnu većinu njih — što je praktično nemoguće.' },
              { type: 'info', title: 'Razmisli ovako',
                analogy: { left: { emo: '📓', h: 'Sveska kod jednog đaka', p: 'Lako je promeniti ocenu — niko ne proverava' }, eq: 'vs', right: { emo: '👥', h: 'Kopija kod svih đaka', p: 'Da slažeš, moraš prevariti baš sve odjednom' } } },
              { type: 'choice', q: 'Šta bi bilo potrebno da neko uspešno lažira blockchain?',
                options: ['Da promeni svoj telefon', 'Da istovremeno prevari većinu računara u mreži', 'Da pošalje email mreži'],
                answer: 1, explain: 'Tačno — i upravo zato je to praktično neizvodljivo na velikim mrežama.' }
            ]
          }
        ]
      },
      {
        title: 'Novčanik i ključevi',
        sub: 'Kako čuvaš i kontrolišeš svoja sredstva',
        icon: '🔑',
        lessons: [
          {
            id: 'l7', xp: 25, title: 'Šta je novčanik (wallet)?', desc: 'Ne čuva kovanice — čuva ključeve',
            steps: [
              { type: 'info', kicker: 'Lekcija 7', visual: '👛', title: 'Novčanik ne drži kovanice',
                body: 'Iznenađenje: kripto novčanik <strong>ne čuva tvoje kovanice</strong>. Sve kovanice „žive" na blockchainu. Novčanik čuva tvoje <span class="hl">ključeve</span> — dokaz da su baš tvoje.' },
              { type: 'choice', q: 'Šta se zapravo čuva u kripto novčaniku?',
                options: ['Same kovanice, kao u kasici', 'Tvoji ključevi koji dokazuju vlasništvo', 'Tvoja lična karta'],
                answer: 1, explain: 'Tako je — novčanik = svežanj ključeva, a sredstva su na blockchainu.' },
              { type: 'info', visual: '📬', title: 'Adresa = tvoj „broj računa"',
                body: 'Svaki novčanik ima <strong>adresu</strong> — niz znakova koji slobodno deliš da bi ti neko poslao kripto. Slično broju tekućeg računa.' }
            ]
          },
          {
            id: 'l8', xp: 35, title: 'Javni i privatni ključ + seed fraza', desc: 'Najvažnija lekcija o sigurnosti',
            steps: [
              { type: 'info', kicker: 'Lekcija 8 · ključno', visual: '🔑', title: 'Dva ključa',
                body: 'Imaš <strong>javni ključ</strong> (adresu) koji deliš, i <strong>privatni ključ</strong> koji je tajna i daje kontrolu nad sredstvima.' },
              { type: 'info', title: 'Najlakše je zapamtiti ovako',
                analogy: { left: { emo: '📧', h: 'Javni ključ', p: 'Kao email adresa — deliš je da primiš poruku' }, eq: '+', right: { emo: '🔒', h: 'Privatni ključ', p: 'Kao lozinka — nikada je ne deliš ni sa kim' } } },
              { type: 'match', q: 'Spoji pojam sa ulogom:',
                pairs: [['Javni ključ / adresa', 'Deliš je da bi primio sredstva'], ['Privatni ključ', 'Tajna — daje punu kontrolu nad sredstvima'], ['Seed fraza', '12–24 reči za oporavak celog novčanika'], ['PIN aplikacije', 'Štiti pristup na samom uređaju']] },
              { type: 'truefalse', q: '„Podrška" ti je pisala i traži tvoju seed frazu da reši problem. Treba da je pošalješ.',
                answer: false, explain: 'NIKADA! Niko legitiman nikada ne traži seed frazu. Ko je ima — uzima sva tvoja sredstva.' },
              { type: 'choice', q: 'Ko ima punu kontrolu nad sredstvima u novčaniku?',
                options: ['Onaj ko zna seed frazu / privatni ključ', 'Onaj ko zna samo tvoju adresu', 'Uvek berza preko koje si kupio'],
                answer: 0, explain: 'Tačno: „Not your keys, not your coins" — ko drži ključeve, drži sredstva.' }
            ]
          },
          {
            id: 'l9', xp: 30, title: 'Vrste novčanika', desc: 'Hot, cold, custodial, non-custodial',
            steps: [
              { type: 'info', kicker: 'Lekcija 9', visual: '🌡️', title: 'Hot vs. Cold',
                body: '<strong>Hot wallet</strong> je povezan sa internetom (aplikacija na telefonu) — praktičan za svakodnevno. <strong>Cold wallet</strong> je offline uređaj — najsigurniji za veće iznose.' },
              { type: 'info', visual: '🤲', title: 'Ko drži ključeve?',
                body: '<strong>Custodial</strong>: berza čuva ključeve umesto tebe (lakše, ali zavisiš od nje). <strong>Non-custodial</strong>: <span class="hl">ti si jedini vlasnik</span> ključeva i potpune kontrole.' },
              { type: 'match', q: 'Spoji tip novčanika sa opisom:',
                pairs: [['Hot wallet', 'Povezan s internetom, za svakodnevnu upotrebu'], ['Cold wallet', 'Offline uređaj, za veće iznose na duži rok'], ['Custodial', 'Berza čuva tvoje ključeve'], ['Non-custodial', 'Samo ti držiš svoje ključeve']] },
              { type: 'choice', q: 'Za čuvanje veće ušteđevine na duži rok najsigurnije je:',
                options: ['Hot wallet na telefonu', 'Cold (hardverski) wallet', 'Ostaviti sve na berzi'],
                answer: 1, explain: 'Tačno — offline čuvanje drastično smanjuje rizik od hakovanja.' }
            ]
          }
        ]
      },
      {
        title: 'Transakcije u praksi',
        sub: 'Kako se kripto šalje — i kako da ostaneš bezbedan',
        icon: '💸',
        lessons: [
          {
            id: 'l10', xp: 30, title: 'Kako izgleda transakcija', desc: 'Adresa, iznos, naknada, potvrde',
            steps: [
              { type: 'info', kicker: 'Lekcija 10', visual: '🧾', title: 'Delovi transakcije',
                body: 'Svaka transakcija ima: <strong>adresu primaoca</strong>, <strong>iznos</strong>, <strong>mrežnu naknadu</strong> (plaćaš mreži da je obradi) i <strong>potvrde</strong> (koliko puta je mreža osigurala).' },
              { type: 'match', q: 'Spoji deo transakcije sa značenjem:',
                pairs: [['Adresa primaoca', 'Gde šalješ sredstva'], ['Iznos', 'Koliko šalješ'], ['Mrežna naknada', 'Plaćaš mreži da obradi transakciju'], ['Potvrde', 'Mreža je upisala i osigurala transakciju']] },
              { type: 'truefalse', q: 'Ako pošalješ kripto na pogrešnu adresu, banka može da vrati novac.',
                answer: false, explain: 'Netačno — nema banke ni „undo" dugmeta. Transakcije su nepovratne, zato se adresa proverava pažljivo.' }
            ]
          },
          {
            id: 'l11', xp: 40, title: 'Vežba: pošalji kripto', desc: 'Bezbedna simulacija slanja',
            steps: [
              { type: 'info', kicker: 'Lekcija 11 · vežba', visual: '🎮', title: 'Probaj sam — bezbedno',
                body: 'Sada ćeš proći kroz <strong>simulaciju slanja</strong> kripta. Nije pravi novac — samo vežbamo korake i naviku da sve proveriš.' },
              { type: 'sim' },
              { type: 'truefalse', q: 'Pre svakog slanja treba proveriti adresu i da li je izabrana ispravna mreža.',
                answer: true, explain: 'Apsolutno. Dve sekunde provere mogu da spasu sva tvoja sredstva.' }
            ]
          },
          {
            id: 'l12', xp: 40, title: 'Sigurnost i prevare', desc: 'Prepoznaj zamke i zaštiti se',
            steps: [
              { type: 'info', kicker: 'Lekcija 12', visual: '🛡️', title: 'Tri zlatna pravila',
                body: '1) <strong>Nikad</strong> ne deli seed frazu. 2) <strong>Uvek</strong> proveri adresu pre slanja. 3) Ako neko obećava <span class="hl">zagarantovan profit</span> — to je prevara.' },
              { type: 'multi', q: 'Označi sve crvene zastavice prevare:',
                options: ['„Zagarantovan profit bez rizika"', 'Traže tvoju seed frazu', 'Zvanična edukacija sa upozorenjima o riziku', '„Uloži ODMAH, ponuda ističe za 5 min"'],
                answers: [0, 1, 3], explain: 'Pritisak, obećanja bez rizika i traženje seed fraze su klasični znaci prevare.' },
              { type: 'choice', q: 'Neko ti u poruci nudi da „udvostruči" tvoj BTC ako prvo pošalješ njemu. To je:',
                options: ['Sjajna prilika, iskoristi je', 'Klasična prevara — nikad ne šalji', 'Normalna usluga berze'],
                answer: 1, explain: 'Tačno. Ne postoji legitimno „udvostručavanje" — to je čista krađa.' },
              { type: 'order', q: 'Poređaj bezbedne korake pre slanja većeg iznosa:',
                items: ['Proveri da je adresa tačna (svaki znak)', 'Proveri da je izabrana ispravna mreža', 'Pošalji mali probni iznos', 'Tek onda pošalji ceo iznos'],
                explain: 'Provera adrese i mreže, pa probni iznos, pa ostatak — tako rade i profesionalci.' },
              { type: 'truefalse', q: 'Transakcije na blockchainu su nepovratne.',
                answer: true, explain: 'Tačno. Zato je pažnja pre slanja najvažnija navika koju možeš da stekneš.' }
            ]
          }
        ]
      }
    ]
  };

  /* ===================== DOM REFERENCE ===================== */
  const player = document.getElementById('player');
  const overviewEl = document.getElementById('overview');
  if (!player || !overviewEl) return;
  const stageInner = document.getElementById('stageInner');
  const bottom = document.getElementById('playerBottom');
  const fb = document.getElementById('feedback');
  const btn = document.getElementById('playerBtn');
  const progressFill = document.getElementById('playerProgressFill');
  const stepCount = document.getElementById('playerStepCount');
  const closeBtn = document.getElementById('playerClose');

  /* ===================== FLAT LIST + PROGRESS ===================== */
  const flat = [];
  COURSE.units.forEach((u, ui) => u.lessons.forEach(l => flat.push({ u, ui, l })));
  const STORE = 'bk_pocetnici_v1';
  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || { done: [], xp: 0 }; } catch (e) { return { done: [], xp: 0 }; } }
  function save() { localStorage.setItem(STORE, JSON.stringify(progress)); }
  let progress = load();
  const isDone = id => progress.done.indexOf(id) !== -1;
  const isUnlocked = idx => idx === 0 || isDone(flat[idx - 1].l.id);
  function currentIdx() { for (let i = 0; i < flat.length; i++) { if (!isDone(flat[i].l.id) && isUnlocked(i)) return i; } return -1; }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const esc = s => s;

  /* ===================== OVERVIEW ===================== */
  function renderOverview() {
    progress = load();
    const totalL = flat.length, doneL = progress.done.length;
    const pct = Math.round(doneL / totalL * 100);
    const curIdx = currentIdx();
    const circ = 2 * Math.PI * 28;
    let html = '';
    // banner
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
      row.addEventListener('click', () => {
        if (row.dataset.locked === 'true') return;
        openLesson(row.dataset.id);
      });
    });
    const rp = document.getElementById('resetProg');
    if (rp) rp.addEventListener('click', () => { if (confirm('Resetovati sav napredak u kursu?')) { progress = { done: [], xp: 0 }; save(); renderOverview(); } });
    // re-trigger reveal
    overviewEl.querySelectorAll('.reveal').forEach(e => e.classList.add('visible'));
  }

  /* ===================== PLAYER CORE ===================== */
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
      '<p>Sjajno napreduješ. Svaki mali korak te približava samostalnosti.</p>' +
      '<div class="complete-stats">' +
      '<div class="complete-stat"><div class="num">+' + S.lesson.xp + '</div><div class="lbl">XP osvojeno</div></div>' +
      '<div class="complete-stat"><div class="num">' + S.correct + '/' + S.total + '</div><div class="lbl">Tačnih</div></div>' +
      '<div class="complete-stat"><div class="num">' + acc + '%</div><div class="lbl">Preciznost</div></div>' +
      '</div></div>';
    setBtn('Završi', true, closePlayer);
  }

  /* ===================== STEP RENDERERS ===================== */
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

  function rTF(step, wrap) {
    rChoice({ q: step.q, options: ['Tačno', 'Netačno'], answer: step.answer ? 0 : 1, explain: step.explain }, wrap);
  }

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
    let h = '<div class="q-text">' + step.q + '</div><div class="order-target" id="ordTarget"></div><div class="order-bank" id="ordBank"></div>';
    wrap.innerHTML = h;
    const target = wrap.querySelector('#ordTarget'), bank = wrap.querySelector('#ordBank');
    let answered = false;
    bankItems.forEach(it => {
      const chip = document.createElement('button');
      chip.className = 'order-chip'; chip.dataset.pos = it.pos;
      chip.innerHTML = '<span class="seq">≡</span><span>' + it.t + '</span>';
      chip.addEventListener('click', () => {
        if (answered) return;
        if (chip.parentElement === bank) { target.appendChild(chip); } else { bank.appendChild(chip); }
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
    let h = '<div class="q-text">' + step.q + '</div><div class="match-grid"><div class="match-col" id="mL"></div><div class="match-col" id="mR"></div></div>';
    wrap.innerHTML = h;
    const L = wrap.querySelector('#mL'), R = wrap.querySelector('#mR');
    left.forEach(o => { const b = document.createElement('button'); b.className = 'match-item'; b.dataset.id = o.id; b.dataset.side = 'L'; b.textContent = o.txt; L.appendChild(b); });
    right.forEach(o => { const b = document.createElement('button'); b.className = 'match-item'; b.dataset.id = o.id; b.dataset.side = 'R'; b.textContent = o.txt; R.appendChild(b); });
    let selL = null, matched = 0;
    setBtn('Nastavi', false, advance);
    function clearSel() { [].slice.call(L.children).forEach(c => c.classList.remove('sel')); }
    L.addEventListener('click', e => { const b = e.target.closest('.match-item'); if (!b || b.classList.contains('matched')) return; clearSel(); b.classList.add('sel'); selL = b; });
    R.addEventListener('click', e => {
      const b = e.target.closest('.match-item'); if (!b || b.classList.contains('matched') || !selL) return;
      if (b.dataset.id === selL.dataset.id) {
        b.classList.add('matched'); selL.classList.add('matched'); selL.classList.remove('sel'); selL = null; matched++;
        if (matched === step.pairs.length) { S.correct++; setFeedback(true, 'Sve spojeno!', 'Odlično — svi pojmovi tačno povezani.'); setBtn('Nastavi', true, advance); }
      } else {
        const wrongB = b, wrongL = selL;
        wrongB.classList.add('flash-wrong'); wrongL.classList.add('flash-wrong');
        setTimeout(() => { wrongB.classList.remove('flash-wrong'); wrongL.classList.remove('flash-wrong', 'sel'); }, 500);
        selL = null;
      }
    });
  }

  /* ===================== SEND SIMULATION ===================== */
  function rSim(step, wrap) {
    S.total++;
    const CORRECT = 'bk1q92f4kx7a3';
    const OPTS = shuffle([CORRECT, 'bk1q92f4kx7o3', 'bk1q29f4kx7a3']);
    const BAL = 0.2500, FEE = 0.00012;
    let addr = null, amount = 0, sub = 'addr';
    render();
    setBtn('Nastavi', false, advance);

    function render() {
      if (sub === 'addr') {
        let h = '<div class="step-kicker">Korak 1 od 3</div><div class="q-text">Izaberi adresu primaoca</div>' +
          '<div class="sim-wallet"><div class="sim-bal-label">Tvoje stanje</div><div class="sim-bal">0,2500 <span>BTC</span></div></div>' +
          '<div class="info-callout" style="margin-top:0;margin-bottom:18px"><div class="ic">📩</div><p>Marko ti je poslao svoju adresu: <strong>' + CORRECT + '</strong><br>Izaberi tačno tu adresu (proveri svaki znak!).</p></div>' +
          '<div class="sim-addr-opts">';
        OPTS.forEach(o => { h += '<button class="choice sim-addr" data-a="' + o + '"><span class="pick"></span><span>' + o + '</span></button>'; });
        h += '</div><div class="sim-warn" id="simWarn"></div><button class="player-btn" id="simNext" style="width:100%;margin-top:10px" disabled>Dalje →</button>';
        wrap.innerHTML = h;
        let pick = null;
        const opts = [].slice.call(wrap.querySelectorAll('.sim-addr'));
        opts.forEach(c => c.addEventListener('click', () => { pick = c.dataset.a; opts.forEach(x => x.classList.toggle('selected', x === c)); wrap.querySelector('#simNext').disabled = false; }));
        wrap.querySelector('#simNext').addEventListener('click', () => {
          if (pick !== CORRECT) { wrap.querySelector('#simWarn').textContent = '⚠️ Adresa se ne poklapa — uporedi svaki znak sa Markovom!'; return; }
          addr = pick; sub = 'amount'; render();
        });
      } else if (sub === 'amount') {
        wrap.innerHTML = '<div class="step-kicker">Korak 2 od 3</div><div class="q-text">Unesi iznos</div>' +
          '<div class="sim-wallet"><div class="sim-bal-label">Dostupno</div><div class="sim-bal">0,2500 <span>BTC</span></div></div>' +
          '<div class="sim-field"><label>Primalac</label><input class="sim-input" value="' + addr + '" readonly></div>' +
          '<div class="sim-field"><label>Iznos (BTC)</label><input class="sim-input" id="simAmt" type="number" step="0.0001" placeholder="npr. 0,05"></div>' +
          '<div class="sim-warn" id="simWarn"></div><button class="player-btn" id="simNext" style="width:100%;margin-top:6px">Dalje →</button>';
        wrap.querySelector('#simNext').addEventListener('click', () => {
          const v = parseFloat((wrap.querySelector('#simAmt').value || '').replace(',', '.'));
          const w = wrap.querySelector('#simWarn');
          if (isNaN(v) || v <= 0) { w.textContent = '⚠️ Unesi ispravan iznos veći od nule.'; return; }
          if (v + FEE > BAL) { w.textContent = '⚠️ Nemaš dovoljno sredstava (stanje 0,2500 BTC + naknada).'; return; }
          amount = v; sub = 'review'; render();
        });
      } else if (sub === 'review') {
        const total = (amount + FEE);
        wrap.innerHTML = '<div class="step-kicker">Korak 3 od 3</div><div class="q-text">Pregledaj pre slanja</div>' +
          '<div class="sim-wallet">' +
          '<div class="sim-row"><span>Primalac</span><strong>' + addr.slice(0, 8) + '…' + addr.slice(-3) + '</strong></div>' +
          '<div class="sim-row"><span>Iznos</span><strong>' + amount.toFixed(4).replace('.', ',') + ' BTC</strong></div>' +
          '<div class="sim-row"><span>Mrežna naknada</span><strong>' + FEE.toFixed(5).replace('.', ',') + ' BTC</strong></div>' +
          '<div class="sim-row" style="border:none"><span>Ukupno</span><strong style="color:var(--accent)">' + total.toFixed(5).replace('.', ',') + ' BTC</strong></div>' +
          '</div>' +
          '<div class="info-callout" style="margin-top:0"><div class="ic">🔍</div><p>Profesionalci uvek još jednom pogledaju adresu i mrežu baš ovde — slanje je nepovratno.</p></div>' +
          '<button class="player-btn" id="simSend" style="width:100%;margin-top:14px">Potvrdi i pošalji →</button>';
        wrap.querySelector('#simSend').addEventListener('click', () => { sub = 'done'; render(); });
      } else {
        wrap.innerHTML = '<div class="sim-done step-anim"><div class="sim-check">✓</div>' +
          '<div class="step-title" style="font-size:1.5rem">Transakcija poslata!</div>' +
          '<div class="step-body">Poslao si <strong>' + amount.toFixed(4).replace('.', ',') + ' BTC</strong>. Mreža sada potvrđuje transakciju.</div>' +
          '<div class="sim-wallet" style="margin-top:18px;text-align:left"><div class="sim-row" style="border:none"><span>TX ID</span><strong style="font-family:monospace;font-size:0.78rem">0x7af3…e21b</strong></div></div></div>';
        S.correct++;
        setFeedback(true, 'Bravo!', 'Uspešno si prošao kroz ceo proces slanja — pažljivo i korak po korak.');
        setBtn('Nastavi', true, advance);
      }
    }
  }

  /* ===================== INIT ===================== */
  renderOverview();
  // Allow deep-link/auto-open via ?lesson=lX
  const qp = new URLSearchParams(location.search).get('lesson');
  if (qp && flat.some(f => f.l.id === qp)) openLesson(qp);
})();
