/* ============================================================
   BALKAN KRIPTO — REGISTAR SVIH INTERAKTIVNIH KURSEVA
   Svaki kurs: { meta:{badge,h1,title,intro}, units:[{title,sub,icon,lessons:[...]}] }
   Tipovi koraka: info | choice | truefalse | multi | order | match | sim
   ============================================================ */
window.BK_COURSES = {

  /* ===================================================== POČETNICI ===== */
  pocetnici: {
    meta: {
      badge: 'Za početnike',
      title: 'Kripto za apsolutne početnike',
      h1: 'Kripto za apsolutne <em>početnike</em>',
      intro: 'Nauči osnove kripta <strong style="color:#fff">korak po korak, kroz vežbe</strong> — bez žargona i bez pritiska. Svaka lekcija traje par minuta.'
    },
    units: [
      {
        title: 'Osnove: šta je uopšte kripto?', sub: 'Novac, kriptovalute i zašto sve ovo postoji', icon: '💰',
        lessons: [
          { id: 'l1', xp: 20, title: 'Šta je novac?', desc: 'Zašto papir ima vrednost', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '💸', title: 'Novac je — dogovor', body: 'Papirna novčanica sama po sebi je samo papir. Vrednost ima jer smo se <strong>svi složili</strong> da je prihvatamo u zamenu za robu i usluge. Novac je u suštini <span class="hl">zajedničko poverenje</span>.' },
            { type: 'choice', q: 'Zašto novčanica od 1000 dinara ima vrednost?', options: ['Jer je papir od koga je napravljena skup', 'Jer smo se svi dogovorili da je prihvatamo', 'Jer u sebi sadrži zlato'], answer: 1, explain: 'Vrednost dolazi iz zajedničkog dogovora i poverenja, ne iz samog materijala.' },
            { type: 'info', visual: '🏦', title: 'Ali ima problema', body: 'Današnjim novcem upravljaju <strong>posrednici</strong> — banke i države. Oni mogu da štampaju nov novac (inflacija), naplate naknade, ili čak <span class="hl">zamrznu tvoj račun</span>.', callout: { icon: '💡', text: 'Iz želje da se to reši nastala je ideja o novcu kojim niko ne može sam da upravlja.' } },
            { type: 'truefalse', q: 'Banka tehnički može da zamrzne ili blokira tvoj račun.', answer: true, explain: 'Pošto banka kontroliše tvoj račun, ima i moć da ga ograniči.' }
          ]},
          { id: 'l2', xp: 20, title: 'Šta je kriptovaluta?', desc: 'Digitalni novac interneta', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '🪙', title: 'Novac rođen na internetu', body: 'Kriptovaluta je <strong>digitalni novac</strong> koji postoji samo na internetu i radi <span class="hl">bez banke ili države</span> u sredini. Pravila su zapisana u kodu.' },
            { type: 'info', title: 'Gotovina vs. kripto', analogy: { left: { emo: '💵', h: 'Gotovina', p: 'Fizička, predaješ je iz ruke u ruku' }, eq: '→', right: { emo: '🪙', h: 'Kripto', p: 'Digitalna, šalješ je preko interneta bilo kome' } } },
            { type: 'choice', q: 'Koja je glavna razlika kripta u odnosu na novac u banci?', options: ['Kripto je uvek vredniji', 'Kriptom upravljaš sam, bez posrednika', 'Kripto se nikada ne može izgubiti'], answer: 1, explain: 'Ključna ideja je da ti sam kontrolišeš svoja sredstva.' },
            { type: 'multi', q: 'Označi sve koje su kriptovalute:', options: ['Bitcoin', 'Ethereum', 'Dinar', 'Euro'], answers: [0, 1], explain: 'Bitcoin i Ethereum su kriptovalute; dinar i euro su tradicionalne (fiat) valute.' }
          ]},
          { id: 'l3', xp: 25, title: 'Centralizovano vs. decentralizovano', desc: 'Ko vodi evidenciju', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '🏦', title: 'Centralizovano', body: 'Kod banke postoji <strong>jedna evidencija</strong> na jednom mestu i jedna institucija koja njome upravlja. Ako ona padne ili odluči — svi zavise od nje.' },
            { type: 'info', visual: '🌐', title: 'Decentralizovano', body: 'Kod blockchaina, <strong>ista kopija evidencije</strong> postoji na hiljadama računara istovremeno. <span class="hl">Niko je ne poseduje</span>.' },
            { type: 'match', q: 'Spoji pojam sa opisom:', pairs: [['Banka', 'Jedna institucija vodi evidenciju'], ['Blockchain', 'Hiljade računara čuva istu kopiju'], ['Centralizovano', 'Jedna tačka kontrole (i kvara)'], ['Decentralizovano', 'Nema vlasnika, teško ga je oboriti']] },
            { type: 'choice', q: 'Zašto je decentralizacija toliko važna?', options: ['Da bi kripto bio brži od kartice', 'Da niko sam ne može da kontroliše ili ugasi mrežu', 'Da bi se izbegli svi porezi'], answer: 1, explain: 'Otpornost na kontrolu jedne strane je suština cele ideje.' }
          ]}
        ]
      },
      {
        title: 'Blockchain — kako to radi?', sub: 'Blokovi, lanac i zašto se ne može falsifikovati', icon: '⛓️',
        lessons: [
          { id: 'l4', xp: 25, title: 'Šta je blockchain?', desc: 'Blokovi povezani u lanac', steps: [
            { type: 'info', kicker: 'Lekcija 4', visual: '📦', title: 'Blok = grupa transakcija', body: 'Kada ljudi šalju kripto, transakcije se skupljaju u <strong>blok</strong> — kao stranica u velikoj knjizi.' },
            { type: 'info', visual: '⛓️', title: 'Lanac blokova', body: 'Svaki novi blok se <strong>povezuje sa prethodnim</strong> i tako nastaje lanac — <span class="hl">blockchain</span>. Zato je redosled fiksiran.' },
            { type: 'order', q: 'Poređaj kako nastaje blockchain:', items: ['Korisnici naprave transakcije', 'Transakcije se grupišu u blok', 'Blok se poveže sa prethodnim', 'Lanac blokova raste dalje'], explain: 'Transakcije → blok → povezivanje → rast lanca.' },
            { type: 'truefalse', q: 'Jednom upisana transakcija u blockchain ne može se lako promeniti.', answer: true, explain: 'Ta „nepromenljivost“ čini blockchain pouzdanim.' }
          ]},
          { id: 'l5', xp: 25, title: 'Ko upravlja mrežom?', desc: 'Rudari, validatori i konsenzus', steps: [
            { type: 'info', kicker: 'Lekcija 5', visual: '⛏️', title: 'Rudari i validatori', body: 'Posebni učesnici (<strong>rudari</strong> ili <strong>validatori</strong>) proveravaju transakcije i dodaju blokove, a za to dobijaju nagradu.' },
            { type: 'info', visual: '🤝', title: 'Konsenzus = dogovor većine', body: 'Da bi blok bio prihvaćen, <span class="hl">većina mreže mora da se složi</span> da je ispravan.' },
            { type: 'choice', q: 'Ko odlučuje koje transakcije ulaze u blockchain?', options: ['Vlada zemlje', 'Mreža rudara/validatora, po poznatim pravilima', 'Vlasnik Bitcoina'], answer: 1, explain: 'Pravila su javna, a mreža ih sprovodi zajedno.' },
            { type: 'truefalse', q: 'Postoji jedna firma koja poseduje i kontroliše Bitcoin mrežu.', answer: false, explain: 'Bitcoin nema vlasnika — održava ga distribuirana mreža.' }
          ]},
          { id: 'l6', xp: 30, title: 'Zašto se ne može falsifikovati', desc: 'Kopije kod svih', steps: [
            { type: 'info', kicker: 'Lekcija 6', visual: '🔒', title: 'Hiljade kopija = sigurnost', body: 'Pošto <strong>svaki računar ima istu kopiju</strong>, da bi neko lažirao podatke morao bi da prevari ogromnu većinu njih istovremeno.' },
            { type: 'info', title: 'Razmisli ovako', analogy: { left: { emo: '📓', h: 'Sveska kod jednog đaka', p: 'Lako je promeniti ocenu' }, eq: 'vs', right: { emo: '👥', h: 'Kopija kod svih', p: 'Da slažeš, moraš prevariti baš sve odjednom' } } },
            { type: 'choice', q: 'Šta bi bilo potrebno da neko uspešno lažira blockchain?', options: ['Da promeni svoj telefon', 'Da istovremeno prevari većinu računara u mreži', 'Da pošalje email mreži'], answer: 1, explain: 'Upravo zato je to praktično neizvodljivo na velikim mrežama.' }
          ]}
        ]
      },
      {
        title: 'Novčanik i ključevi', sub: 'Kako čuvaš i kontrolišeš svoja sredstva', icon: '🔑',
        lessons: [
          { id: 'l7', xp: 25, title: 'Šta je novčanik (wallet)?', desc: 'Ne čuva kovanice — čuva ključeve', steps: [
            { type: 'info', kicker: 'Lekcija 7', visual: '👛', title: 'Novčanik ne drži kovanice', body: 'Kripto novčanik <strong>ne čuva kovanice</strong>. One „žive“ na blockchainu. Novčanik čuva tvoje <span class="hl">ključeve</span> — dokaz da su tvoje.' },
            { type: 'choice', q: 'Šta se zapravo čuva u kripto novčaniku?', options: ['Same kovanice, kao u kasici', 'Tvoji ključevi koji dokazuju vlasništvo', 'Tvoja lična karta'], answer: 1, explain: 'Novčanik = svežanj ključeva, a sredstva su na blockchainu.' },
            { type: 'info', visual: '📬', title: 'Adresa = tvoj broj računa', body: 'Svaki novčanik ima <strong>adresu</strong> — niz znakova koji slobodno deliš da bi ti neko poslao kripto.' }
          ]},
          { id: 'l8', xp: 35, title: 'Javni i privatni ključ + seed fraza', desc: 'Najvažnija lekcija o sigurnosti', steps: [
            { type: 'info', kicker: 'Lekcija 8 · ključno', visual: '🔑', title: 'Dva ključa', body: 'Imaš <strong>javni ključ</strong> (adresu) koji deliš, i <strong>privatni ključ</strong> koji je tajna i daje kontrolu nad sredstvima.' },
            { type: 'info', title: 'Najlakše je zapamtiti ovako', analogy: { left: { emo: '📧', h: 'Javni ključ', p: 'Kao email adresa — deliš je da primiš' }, eq: '+', right: { emo: '🔒', h: 'Privatni ključ', p: 'Kao lozinka — nikada je ne deliš' } } },
            { type: 'match', q: 'Spoji pojam sa ulogom:', pairs: [['Javni ključ / adresa', 'Deliš je da bi primio sredstva'], ['Privatni ključ', 'Tajna — daje punu kontrolu'], ['Seed fraza', '12–24 reči za oporavak novčanika'], ['PIN aplikacije', 'Štiti pristup na uređaju']] },
            { type: 'truefalse', q: '„Podrška“ ti piše i traži seed frazu da reši problem. Treba da je pošalješ.', answer: false, explain: 'NIKADA. Niko legitiman ne traži seed frazu. Ko je ima — uzima sva sredstva.' },
            { type: 'choice', q: 'Ko ima punu kontrolu nad sredstvima?', options: ['Onaj ko zna seed frazu / privatni ključ', 'Onaj ko zna samo tvoju adresu', 'Uvek berza'], answer: 0, explain: '„Not your keys, not your coins“ — ko drži ključeve, drži sredstva.' }
          ]},
          { id: 'l9', xp: 30, title: 'Vrste novčanika', desc: 'Hot, cold, custodial, non-custodial', steps: [
            { type: 'info', kicker: 'Lekcija 9', visual: '🌡️', title: 'Hot vs. Cold', body: '<strong>Hot wallet</strong> je povezan s internetom (aplikacija) — praktičan. <strong>Cold wallet</strong> je offline uređaj — najsigurniji za veće iznose.' },
            { type: 'info', visual: '🤲', title: 'Ko drži ključeve?', body: '<strong>Custodial</strong>: berza čuva ključeve umesto tebe. <strong>Non-custodial</strong>: <span class="hl">ti si jedini vlasnik</span> ključeva.' },
            { type: 'match', q: 'Spoji tip novčanika sa opisom:', pairs: [['Hot wallet', 'Povezan s internetom, za svakodnevno'], ['Cold wallet', 'Offline uređaj, za veće iznose'], ['Custodial', 'Berza čuva tvoje ključeve'], ['Non-custodial', 'Samo ti držiš svoje ključeve']] },
            { type: 'choice', q: 'Za čuvanje veće ušteđevine najsigurnije je:', options: ['Hot wallet na telefonu', 'Cold (hardverski) wallet', 'Ostaviti sve na berzi'], answer: 1, explain: 'Offline čuvanje drastično smanjuje rizik od hakovanja.' }
          ]}
        ]
      },
      {
        title: 'Transakcije u praksi', sub: 'Kako se kripto šalje i kako da ostaneš bezbedan', icon: '💸',
        lessons: [
          { id: 'l10', xp: 30, title: 'Kako izgleda transakcija', desc: 'Adresa, iznos, naknada, potvrde', steps: [
            { type: 'info', kicker: 'Lekcija 10', visual: '🧾', title: 'Delovi transakcije', body: 'Svaka transakcija ima: <strong>adresu primaoca</strong>, <strong>iznos</strong>, <strong>mrežnu naknadu</strong> i <strong>potvrde</strong>.' },
            { type: 'match', q: 'Spoji deo transakcije sa značenjem:', pairs: [['Adresa primaoca', 'Gde šalješ sredstva'], ['Iznos', 'Koliko šalješ'], ['Mrežna naknada', 'Plaćaš mreži da obradi'], ['Potvrde', 'Mreža je upisala i osigurala']] },
            { type: 'truefalse', q: 'Ako pošalješ kripto na pogrešnu adresu, banka može da vrati novac.', answer: false, explain: 'Nema banke ni „undo“ dugmeta. Transakcije su nepovratne.' }
          ]},
          { id: 'l11', xp: 40, title: 'Vežba: pošalji kripto', desc: 'Bezbedna simulacija slanja', steps: [
            { type: 'info', kicker: 'Lekcija 11 · vežba', visual: '🎮', title: 'Probaj sam — bezbedno', body: 'Sada ćeš proći kroz <strong>simulaciju slanja</strong>. Nije pravi novac — vežbamo korake i naviku da sve proveriš.' },
            { type: 'sim' },
            { type: 'truefalse', q: 'Pre svakog slanja treba proveriti adresu i ispravnu mrežu.', answer: true, explain: 'Dve sekunde provere mogu da spasu sva tvoja sredstva.' }
          ]},
          { id: 'l12', xp: 40, title: 'Sigurnost i prevare', desc: 'Prepoznaj zamke i zaštiti se', steps: [
            { type: 'info', kicker: 'Lekcija 12', visual: '🛡️', title: 'Tri zlatna pravila', body: '1) <strong>Nikad</strong> ne deli seed frazu. 2) <strong>Uvek</strong> proveri adresu. 3) Ako neko obećava <span class="hl">zagarantovan profit</span> — to je prevara.' },
            { type: 'multi', q: 'Označi sve crvene zastavice prevare:', options: ['„Zagarantovan profit bez rizika“', 'Traže tvoju seed frazu', 'Edukacija sa upozorenjima o riziku', '„Uloži ODMAH, ističe za 5 min“'], answers: [0, 1, 3], explain: 'Pritisak, obećanja bez rizika i traženje seed fraze su klasični znaci prevare.' },
            { type: 'choice', q: 'Neko nudi da „udvostruči“ tvoj BTC ako prvo pošalješ njemu. To je:', options: ['Sjajna prilika', 'Klasična prevara — nikad ne šalji', 'Normalna usluga berze'], answer: 1, explain: 'Ne postoji legitimno „udvostručavanje“ — to je krađa.' },
            { type: 'truefalse', q: 'Transakcije na blockchainu su nepovratne.', answer: true, explain: 'Zato je pažnja pre slanja najvažnija navika.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== BEZBEDNOST ===== */
  bezbednost: {
    meta: { badge: 'Sigurnost', title: 'Bezbednost i zaštita sredstava', h1: 'Bezbednost i <em>zaštita sredstava</em>', intro: 'Nauči da <strong style="color:#fff">zaštitiš svoja sredstva</strong> — seed fraza, hladni novčanici, 2FA i prepoznavanje prevara pre nego što izgubiš novac.' },
    units: [
      {
        title: 'Tvoji ključevi, tvoja sredstva', sub: 'Najvažnije pravilo u kriptu', icon: '🔑',
        lessons: [
          { id: 'l1', xp: 25, title: 'Seed fraza je sve', desc: 'Glavni ključ tvog novčanika', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '📝', title: 'Seed fraza = master ključ', body: 'Seed fraza (12–24 reči) može da <strong>oporavi ceo tvoj novčanik</strong>. Ko god je ima, ima i sva tvoja sredstva — bez lozinke i bez pitanja.' },
            { type: 'truefalse', q: 'Ako neko zna tvoju seed frazu, može da uzme sva tvoja sredstva.', answer: true, explain: 'Seed fraza je potpuna kontrola — čuvaj je kao najveću tajnu.' },
            { type: 'multi', q: 'Gde je BEZBEDNO čuvati seed frazu?', options: ['Napisana na papiru u sefu', 'Screenshot u galeriji telefona', 'Ugravirana u metalnu pločicu', 'U email poruci samom sebi'], answers: [0, 2], explain: 'Offline (papir, metal) je bezbedno. Sve što je online (screenshot, email) može da se hakuje.' },
            { type: 'choice', q: 'Koliko ljudi treba da zna tvoju seed frazu?', options: ['Niko osim tebe', 'Tvoja banka', 'Podrška berze'], answer: 0, explain: 'Niko. Nijedna legitimna usluga je nikada neće tražiti.' }
          ]},
          { id: 'l2', xp: 25, title: 'Hladni vs topli novčanik', desc: 'Gde čuvati koliko', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '🧊', title: 'Hot za sitno, cold za krupno', body: '<strong>Hot wallet</strong> (online) je za svakodnevne, manje iznose. <strong>Cold wallet</strong> (offline/hardver) je za <span class="hl">veću ušteđevinu</span>.' },
            { type: 'match', q: 'Spoji tip čuvanja sa namenom:', pairs: [['Hot wallet', 'Svakodnevna upotreba, manji iznosi'], ['Cold / hardverski', 'Offline, veći iznosi na duži rok'], ['Custodial (berza)', 'Berza drži ključeve umesto tebe'], ['Non-custodial', 'Ti si jedini vlasnik ključeva']] },
            { type: 'choice', q: 'Veliku ušteđevinu najbolje je držati na:', options: ['Hardverskom (cold) novčaniku', 'Telefonu', 'Berzi „za svaki slučaj“'], answer: 0, explain: 'Hardverski novčanik drži ključeve offline, van domašaja hakera.' }
          ]}
        ]
      },
      {
        title: 'Prepoznaj prevaru', sub: 'Najčešće zamke i kako da ih izbegneš', icon: '🎣',
        lessons: [
          { id: 'l3', xp: 30, title: 'Phishing i lažni sajtovi', desc: 'Kako kradu tvoje podatke', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '🎣', title: 'Phishing', body: 'Phishing su <strong>lažne stranice i poruke</strong> koje izgledaju zvanično, a cilj im je da ukradu tvoje podatke ili seed frazu.' },
            { type: 'choice', q: 'Email kaže: „Nalog blokiran, klikni i unesi seed frazu“. Ti:', options: ['Klikneš i uneseš', 'Ignorišeš i obrišeš', 'Odgovoriš sa frazom'], answer: 1, explain: 'Zvanične usluge nikad ne traže seed frazu. To je klasičan phishing.' },
            { type: 'truefalse', q: 'Adresu sajta uvek treba proveriti slovo po slovo.', answer: true, explain: 'Prevaranti koriste skoro identične domene (npr. zamenjeno jedno slovo).' },
            { type: 'order', q: 'Koraci kad sumnjaš na phishing:', items: ['Ne klikći na link iz poruke', 'Otvori sajt ručno kucajući adresu', 'Proveri da li je to zvanični domen', 'Prijavi pokušaj prevare'], explain: 'Nikad ne veruj linku iz poruke — uvek idi ručno na pravi sajt.' }
          ]},
          { id: 'l4', xp: 30, title: 'Klasične šeme', desc: 'Giveaway, udvostručavanje, pump', steps: [
            { type: 'multi', q: 'Označi crvene zastavice prevare:', options: ['„Zagarantovan prinos“', '„Pošalji 1 BTC, vrati ti 2“', 'Pritisak da uložiš odmah', 'Edukacija koja upozorava na rizik'], answers: [0, 1, 2], explain: 'Obećanja bez rizika, udvostručavanje i pritisak su sigurni znaci prevare.' },
            { type: 'choice', q: '„Influenser“ deli giveaway: pošalji kripto i dobićeš duplo. To je:', options: ['Prilika', 'Prevara', 'Normalan airdrop'], answer: 1, explain: 'Niko ozbiljan ne traži da prvo pošalješ da bi „dobio više“.' }
          ]}
        ]
      },
      {
        title: 'Bezbedne navike', sub: 'Mala rutina koja te štiti zauvek', icon: '🛡️',
        lessons: [
          { id: 'l5', xp: 25, title: '2FA i lozinke', desc: 'Dodatni slojevi zaštite', steps: [
            { type: 'info', kicker: 'Lekcija 5', visual: '🔐', title: 'Dvostruka zaštita', body: '<strong>2FA</strong> dodaje drugi korak pri prijavi. Aplikacija za 2FA (authenticator) je sigurnija od SMS koda, koji se može presresti.' },
            { type: 'choice', q: 'Najbolja druga zaštita naloga je:', options: ['SMS kod', 'Aplikacija za 2FA (authenticator)', 'Bez 2FA'], answer: 1, explain: 'Authenticator aplikacija je otpornija na presretanje od SMS-a.' },
            { type: 'truefalse', q: 'Istu lozinku treba koristiti na svim berzama da je lakše pamtiš.', answer: false, explain: 'Jedinstvene, jake lozinke (uz menadžer lozinki) sprečavaju lančanu štetu.' }
          ]},
          { id: 'l6', xp: 35, title: 'Provera pre slanja', desc: 'Vežba bezbednog slanja', steps: [
            { type: 'order', q: 'Bezbedni koraci pre slanja većeg iznosa:', items: ['Proveri da je adresa tačna (svaki znak)', 'Proveri ispravnu mrežu', 'Pošalji mali probni iznos', 'Tek onda pošalji ceo iznos'], explain: 'Provera adrese i mreže, pa probni iznos, pa ostatak.' },
            { type: 'sim' },
            { type: 'truefalse', q: 'Transakcije su nepovratne, pa je provera ključna.', answer: true, explain: 'Nema povraćaja — tvoja pažnja je jedina zaštita.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== BITCOIN ===== */
  bitcoin: {
    meta: { badge: 'Bitcoin', title: 'Bitcoin: digitalno zlato', h1: 'Bitcoin: <em>digitalno zlato</em>', intro: 'Zašto Bitcoin postoji, kako radi <strong style="color:#fff">halving i oskudnost</strong>, i koja je njegova uloga u modernom portfoliju.' },
    units: [
      {
        title: 'Zašto Bitcoin postoji', sub: 'Problem koji rešava', icon: '₿',
        lessons: [
          { id: 'l1', xp: 25, title: 'Problem koji rešava', desc: 'Novac bez centralne kontrole', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '₿', title: 'Rođen 2009.', body: 'Bitcoin je nastao nakon finansijske krize 2008. kao <strong>novac kojim niko ne upravlja centralno</strong> — bez banke, bez države.' },
            { type: 'choice', q: 'Bitcoin je stvoren da bude:', options: ['Brza platna kartica', 'Novac kojim niko ne upravlja centralno', 'Aplikacija jedne banke'], answer: 1, explain: 'Cilj je novac otporan na kontrolu i cenzuru.' },
            { type: 'truefalse', q: 'Bitcoin je napravila jedna poznata vlada.', answer: false, explain: 'Napravio ga je anonimni autor (Satoshi Nakamoto), a održava ga otvorena mreža.' }
          ]},
          { id: 'l2', xp: 30, title: 'Ograničena ponuda', desc: 'Zašto je „digitalno zlato“', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '🪙', title: 'Samo 21 milion', body: 'Postojaće najviše <strong>21 milion</strong> bitkoina. Ta <span class="hl">oskudnost</span> je razlog zašto ga porede sa zlatom.' },
            { type: 'choice', q: 'Koliko BTC će ikada postojati?', options: ['Neograničeno', '21 milion', '100 miliona'], answer: 1, explain: 'Maksimum je fiksiran u kodu na 21 milion.' },
            { type: 'multi', q: 'Sličnosti Bitcoina sa zlatom:', options: ['Ograničena količina', 'Teško se „iskopa“', 'Kontroliše ga centralna banka', 'Čuvar vrednosti'], answers: [0, 1, 3], explain: 'Oskudnost, „rudarenje“ i uloga čuvara vrednosti — ali za razliku od zlata, nijedna banka ne kontroliše Bitcoin.' }
          ]}
        ]
      },
      {
        title: 'Kako radi', sub: 'Rudarenje, halving i čuvanje', icon: '⛏️',
        lessons: [
          { id: 'l3', xp: 30, title: 'Rudarenje i halving', desc: 'Kako se obezbeđuje mreža', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '⛏️', title: 'Rudari i nagrada', body: 'Rudari troše energiju da obezbede mrežu i potvrde blokove, a za to dobijaju nagradu u BTC. Na svake ~4 godine ta nagrada se <strong>polovi</strong> — to je <span class="hl">halving</span>.' },
            { type: 'match', q: 'Spoji pojam sa značenjem:', pairs: [['Rudar', 'Obezbeđuje mrežu i potvrđuje blokove'], ['Halving', 'Prepolovljavanje nagrade ~4 godine'], ['21 milion', 'Maksimalna ponuda'], ['Blok', 'Nastaje otprilike svakih 10 minuta']] },
            { type: 'order', q: 'Šta se dešava na halvingu:', items: ['Protekne otprilike 4 godine', 'Nagrada po bloku se prepolovi', 'Priliv novih BTC se smanjuje', 'Oskudnost raste'], explain: 'Manje novih BTC ulazi u opticaj → veća oskudnost.' }
          ]},
          { id: 'l4', xp: 25, title: 'Čuvanje BTC', desc: 'Ko drži ključeve', steps: [
            { type: 'choice', q: 'Najsigurnije čuvanje većeg iznosa BTC:', options: ['Hardverski (cold) wallet', 'Na berzi', 'Screenshot ključa u galeriji'], answer: 0, explain: 'Hardverski novčanik drži ključeve offline.' },
            { type: 'truefalse', q: '„Not your keys, not your coins“ — ako berza drži ključeve, ne kontrolišeš u potpunosti svoj BTC.', answer: true, explain: 'Dok su na berzi, zavisiš od nje. Self-custody = puna kontrola.' }
          ]}
        ]
      },
      {
        title: 'Bitcoin u praksi', sub: 'Pametan pristup za početnika', icon: '🧭',
        lessons: [
          { id: 'l5', xp: 30, title: 'Da li je kasno?', desc: 'Volatilnost, DCA i strpljenje', steps: [
            { type: 'info', kicker: 'Lekcija 5', visual: '📈', title: 'Misli dugoročno', body: 'Cena BTC je <strong>veoma volatilna</strong> na kratak rok. Mnogi koriste <span class="hl">DCA</span> — kupovinu malih iznosa redovno, bez pokušaja da pogode dno.' },
            { type: 'choice', q: 'Pametan pristup za početnika je:', options: ['Uložiti sve odjednom na vrhu', 'Postepeno (DCA) i samo višak novca', 'Pozajmiti novac da uložiš'], answer: 1, explain: 'DCA smanjuje rizik lošeg tajminga, a ulaže se samo ono što možeš da priuštiš.' },
            { type: 'truefalse', q: 'Treba ulagati samo novac koji možeš da priuštiš da izgubiš.', answer: true, explain: 'Zlatno pravilo — nikad pozajmljen ili nužan novac.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== TEHNIČKA ANALIZA ===== */
  ta: {
    meta: { badge: 'Tehnička analiza', title: 'Tehnička analiza od nule', h1: 'Tehnička analiza <em>od nule</em>', intro: 'Nauči da <strong style="color:#fff">čitaš grafikon</strong> — sveće, trendove, podršku i otpor, i osnovne indikatore, bez komplikovanog žargona.' },
    units: [
      {
        title: 'Osnovni alati grafikona', sub: 'Sveće i trend', icon: '🕯️',
        lessons: [
          { id: 'l1', xp: 25, title: 'Sveće (candlestick)', desc: 'Kako se čita jedna sveća', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '🕯️', title: 'Jedna sveća = ceo period', body: 'Sveća pokazuje četiri stvari za neki period: cenu na <strong>otvaranju i zatvaranju</strong> (telo) i <strong>najvišu/najnižu</strong> (fitilji).' },
            { type: 'choice', q: 'Zelena sveća najčešće znači:', options: ['Cena je pala u tom periodu', 'Cena je porasla u tom periodu', 'Nije bilo trgovine'], answer: 1, explain: 'Zeleno = zatvaranje iznad otvaranja (rast).' },
            { type: 'match', q: 'Spoji deo sveće sa značenjem:', pairs: [['Telo sveće', 'Cena na otvaranju i zatvaranju'], ['Fitilj (senka)', 'Najviša i najniža cena'], ['Zelena sveća', 'Rast u periodu'], ['Crvena sveća', 'Pad u periodu']] }
          ]},
          { id: 'l2', xp: 25, title: 'Trend', desc: 'Smer u kome se cena kreće', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '📈', title: 'Tri stanja tržišta', body: '<strong>Uzlazni</strong> (viši vrhovi i dna), <strong>silazni</strong> (niži vrhovi i dna) i <strong>bočni</strong> (cena se kreće u rasponu).' },
            { type: 'choice', q: 'Niz viših vrhova i viših dna je:', options: ['Silazni trend', 'Uzlazni trend', 'Bočni trend'], answer: 1, explain: 'To je definicija uzlaznog (bull) trenda.' },
            { type: 'truefalse', q: 'Trgovanje u smeru trenda je obično manje rizično od trgovanja protiv njega.', answer: true, explain: '„Trend is your friend“ — ići uz struju je lakše.' }
          ]}
        ]
      },
      {
        title: 'Nivoi i indikatori', sub: 'Gde cena reaguje', icon: '📊',
        lessons: [
          { id: 'l3', xp: 30, title: 'Podrška i otpor', desc: 'Ključni nivoi cene', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '📏', title: 'Pod i plafon', body: '<strong>Podrška</strong> je nivo gde kupci obično ulaze i zaustavljaju pad. <strong>Otpor</strong> je nivo gde prodavci pritiskaju i zaustavljaju rast.' },
            { type: 'match', q: 'Spoji pojam sa opisom:', pairs: [['Podrška', 'Nivo gde kupci ulaze'], ['Otpor', 'Nivo gde prodavci pritiskaju'], ['Proboj', 'Cena probije nivo'], ['Retest', 'Povratak na probijeni nivo']] },
            { type: 'choice', q: 'Otpor je nivo gde cena obično:', options: ['Nailazi na prodaju i usporava rast', 'Uvek nastavlja da raste', 'Nema nikakav značaj'], answer: 0, explain: 'Na otporu se rast često zaustavlja jer prodavci preuzimaju.' }
          ]},
          { id: 'l4', xp: 30, title: 'RSI i preopterećenost', desc: 'Jednostavan indikator', steps: [
            { type: 'info', kicker: 'Lekcija 4', visual: '📉', title: 'RSI 0–100', body: 'RSI meri „brzinu“ kretanja cene. Iznad <strong>70</strong> = prekupljeno (moguć predah), ispod <strong>30</strong> = preprodato.' },
            { type: 'choice', q: 'RSI iznad 70 sugeriše da je tržište:', options: ['Preprodato', 'Prekupljeno — oprez', 'Bez ikakvog signala'], answer: 1, explain: 'Visok RSI znači mogući kratkoročni predah ili korekciju.' },
            { type: 'truefalse', q: 'Indikatori daju verovatnoće, ne sigurne signale.', answer: true, explain: 'Nijedan indikator nije proročište — koriste se kao deo šire slike.' }
          ]}
        ]
      },
      {
        title: 'Disciplina', sub: 'Najvažniji deo trgovanja', icon: '🧠',
        lessons: [
          { id: 'l5', xp: 30, title: 'Plan i rizik', desc: 'Kako preživeti na tržištu', steps: [
            { type: 'multi', q: 'Dobra praksa u tehničkoj analizi:', options: ['Postaviti stop-loss', 'Trgovati bez plana', 'Upravljati veličinom pozicije', 'Ulaziti zbog FOMO-a'], answers: [0, 2], explain: 'Stop-loss i upravljanje pozicijom čuvaju kapital; plan pobeđuje impuls.' },
            { type: 'choice', q: 'Najveći neprijatelj tradera je obično:', options: ['Sam grafikon', 'Sopstvene emocije', 'Mrežna naknada'], answer: 1, explain: 'Strah i pohlepa ruše više naloga nego loš grafikon.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== RIZIK & PSIHOLOGIJA ===== */
  rizik: {
    meta: { badge: 'Rizik & psihologija', title: 'Upravljanje rizikom i psihologija', h1: 'Upravljanje rizikom i <em>psihologija</em>', intro: 'Veličina pozicije, stop-loss, DCA i kako da <strong style="color:#fff">kontrolišeš emocije</strong> koje uništavaju portfolije.' },
    units: [
      {
        title: 'Upravljanje rizikom', sub: 'Kako da te jedna greška ne sruši', icon: '⚖️',
        lessons: [
          { id: 'l1', xp: 25, title: 'Veličina pozicije', desc: 'Nikad sve na jednu kartu', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '⚖️', title: 'Mali deo, ne sve', body: 'Iskusni ulagači rizikuju <strong>samo mali deo</strong> kapitala po ideji. Tako nijedna pojedinačna greška ne može da ih izbaci iz igre.' },
            { type: 'choice', q: 'Koliki deo portfolija rizikovati na jednu ideju (početnik)?', options: ['Sve, da bude vredno', 'Mali procenat', 'Pozajmljen novac'], answer: 1, explain: 'Mali procenat čuva te od katastrofalnog gubitka.' },
            { type: 'truefalse', q: 'Diversifikacija smanjuje rizik od jedne greške.', answer: true, explain: 'Raspoređivanje smanjuje uticaj bilo koje pojedinačne pozicije.' }
          ]},
          { id: 'l2', xp: 30, title: 'Stop-loss i DCA', desc: 'Alati koji te čuvaju', steps: [
            { type: 'match', q: 'Spoji alat sa funkcijom:', pairs: [['Stop-loss', 'Automatski izlaz da ograničiš gubitak'], ['DCA', 'Kupovina na rate kroz vreme'], ['Take-profit', 'Unapred isplaniran izlaz u profit'], ['Risk/reward', 'Odnos rizika i potencijalne nagrade']] },
            { type: 'order', q: 'Kako funkcioniše DCA strategija:', items: ['Odrediš fiksni iznos', 'Kupuješ u redovnim intervalima', 'Ignorišeš kratkoročnu buku', 'Prosečna cena se izglađuje'], explain: 'DCA uklanja pritisak da pogodiš savršen trenutak.' }
          ]}
        ]
      },
      {
        title: 'Psihologija tržišta', sub: 'Najteži protivnik si — ti', icon: '🧠',
        lessons: [
          { id: 'l3', xp: 30, title: 'FOMO i strah', desc: 'Emocije koje skupo koštaju', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '😰', title: 'FOMO, panika, pohlepa', body: '<strong>FOMO</strong> (strah da propustiš) tera te da kupuješ na vrhu; panika te tera da prodaš na dnu. Tržište kažnjava impulsivnost.' },
            { type: 'choice', q: 'Cena naglo raste i svi pričaju o tome. Zdrav potez:', options: ['Uđi odmah svim novcem', 'Drži se svog plana', 'Pozajmi i uđi'], answer: 1, explain: 'Plan napravljen „na hladno“ pobeđuje euforiju trenutka.' },
            { type: 'multi', q: 'Emocije koje uništavaju odluke:', options: ['FOMO', 'Panična prodaja', 'Pohlepa', 'Strpljenje'], answers: [0, 1, 2], explain: 'Strpljenje je vrlina; ostala tri su zamke.' }
          ]},
          { id: 'l4', xp: 25, title: 'Disciplina pobeđuje', desc: 'Plan iznad impulsa', steps: [
            { type: 'truefalse', q: 'Plan napravljen unapred bolji je od odluke u panici.', answer: true, explain: 'Odluke „na hladno“ su racionalnije od onih u afektu.' },
            { type: 'choice', q: 'Najbolji trenutak da odlučiš kada prodaješ je:', options: ['U panici', 'Pre nego što uđeš (kao deo plana)', 'Nikad, samo držiš'], answer: 1, explain: 'Izlaznu strategiju definišeš pre ulaska, dok si miran.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== DEFI ===== */
  defi: {
    meta: { badge: 'DeFi', title: 'DeFi: decentralizovane finansije', h1: 'DeFi: <em>decentralizovane finansije</em>', intro: 'Likvidnost, lending, staking i prinosi — kako funkcioniše <strong style="color:#fff">nova finansijska infrastruktura</strong> bez banaka.' },
    units: [
      {
        title: 'Šta je DeFi', sub: 'Finansije bez posrednika', icon: '🏦',
        lessons: [
          { id: 'l1', xp: 25, title: 'Finansije bez banke', desc: 'Pametni ugovori umesto posrednika', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '🏦', title: 'Banka zamenjena kodom', body: 'DeFi su finansijske usluge (pozajmice, trgovina, štednja) koje rade na blockchainu preko <strong>pametnih ugovora</strong> — bez banke u sredini.' },
            { type: 'choice', q: 'DeFi prvenstveno zamenjuje:', options: ['Internet', 'Posrednike poput banaka', 'Mobilne telefone'], answer: 1, explain: 'Umesto institucije, pravila izvršava kod.' },
            { type: 'truefalse', q: 'Pametni ugovor je kod koji se izvršava sam, po unapred zadatim pravilima.', answer: true, explain: 'Kad su uslovi ispunjeni, ugovor se izvrši automatski.' }
          ]},
          { id: 'l2', xp: 25, title: 'Pojmovnik DeFi-ja', desc: 'Osnovni termini', steps: [
            { type: 'match', q: 'Spoji pojam sa značenjem:', pairs: [['Pametni ugovor', 'Samoizvršavajući kod'], ['DApp', 'Aplikacija na blockchainu'], ['Gas', 'Naknada za izvršenje transakcije'], ['Token', 'Digitalna imovina na mreži']] }
          ]}
        ]
      },
      {
        title: 'Glavni servisi', sub: 'Trgovina, pozajmice, prinosi', icon: '🔁',
        lessons: [
          { id: 'l3', xp: 30, title: 'DEX i likvidnost', desc: 'Trgovina bez menjačnice', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '🔁', title: 'Berza bez posrednika', body: 'DEX (decentralizovana berza) omogućava trgovinu <strong>direktno iz novčanika</strong>. Cene drže <span class="hl">likvidnosni pulovi</span> u koje korisnici ulažu sredstva.' },
            { type: 'choice', q: 'Na DEX-u trguješ:', options: ['Preko banke', 'Direktno iz novčanika, preko pametnog ugovora', 'U fizičkoj menjačnici'], answer: 1, explain: 'Nema posrednika — ugovor spaja kupce i prodavce.' },
            { type: 'truefalse', q: 'Pružaoci likvidnosti mogu zaraditi deo naknada od trgovine.', answer: true, explain: 'Zato ljudi ulažu u pulove — ali postoji i rizik (npr. impermanent loss).' }
          ]},
          { id: 'l4', xp: 30, title: 'Lending, staking i prinos', desc: 'Kako se zarađuje u DeFi-ju', steps: [
            { type: 'match', q: 'Spoji uslugu sa opisom:', pairs: [['Lending', 'Pozajmljuješ i zarađuješ kamatu'], ['Borrowing', 'Pozajmljuješ uz zalog'], ['Yield farming', 'Prinos pružanjem likvidnosti'], ['Staking', 'Zaključavanje radi nagrade']] },
            { type: 'multi', q: 'Realni rizici DeFi-ja:', options: ['Greška/bag u pametnom ugovoru', 'Prevarni projekti (rug pull)', 'Depozit osiguran kao u banci', 'Volatilnost cena'], answers: [0, 1, 3], explain: 'U DeFi-ju nema osiguranja depozita — rizici su stvarni i na tebi.' }
          ]}
        ]
      },
      {
        title: 'Bezbednost u DeFi', sub: 'Lako je pogrešiti — budi oprezan', icon: '🛡️',
        lessons: [
          { id: 'l5', xp: 30, title: 'Odobrenja i oprez', desc: 'Pre nego što povežeš novčanik', steps: [
            { type: 'info', kicker: 'Lekcija 5', visual: '🔏', title: 'Token approvals', body: 'Kada koristiš DApp, daješ mu <strong>odobrenje</strong> da troši tvoje tokene. Loš ugovor može to da zloupotrebi — zato odobrenja treba proveravati i po potrebi povući (revoke).' },
            { type: 'choice', q: 'Pre korišćenja nepoznatog DApp-a treba da:', options: ['Odobriš sve bez provere', 'Istražiš projekat i ugovor', 'Pošalješ seed frazu'], answer: 1, explain: 'Istraži tim, revizije i reputaciju pre nego što povežeš sredstva.' },
            { type: 'truefalse', q: 'U DeFi-ju ne postoji podrška koja vraća sredstva ako pogrešiš.', answer: true, explain: 'Sam upravljaš — nema „reklamacije“. Oprez je obavezan.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== STAKING ===== */
  staking: {
    meta: { badge: 'Staking', title: 'Staking i pasivni prihod', h1: 'Staking i <em>pasivni prihod</em>', intro: 'Kako sigurno zaraditi na držanju kripta — <strong style="color:#fff">validatori, delegacija, rizici</strong> i realni prinosi.' },
    units: [
      {
        title: 'Šta je staking', sub: 'Odakle dolazi prinos', icon: '🪙',
        lessons: [
          { id: 'l1', xp: 25, title: 'Kako nastaje prinos', desc: 'Pomažeš mreži, dobijaš nagradu', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '🪙', title: 'Proof of Stake', body: 'Kod mreža sa <strong>Proof of Stake</strong>, korisnici zaključavaju (stakuju) svoje coine da bi pomogli da mreža radi i bila sigurna — i za to dobijaju nagradu.' },
            { type: 'choice', q: 'Staking nagrada dolazi jer:', options: ['Banka plaća kamatu', 'Pomažeš da mreža funkcioniše (validacija)', 'Neko ti poklanja novac'], answer: 1, explain: 'Nagrada je naknada za doprinos sigurnosti mreže.' },
            { type: 'truefalse', q: 'Staking obično podrazumeva zaključavanje sredstava na neko vreme.', answer: true, explain: 'Često postoji period u kome ne možeš odmah da povučeš sredstva.' }
          ]},
          { id: 'l2', xp: 25, title: 'Validator vs delegacija', desc: 'Dva načina da učestvuješ', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '🖥️', title: 'Sam ili preko drugog', body: 'Možeš biti <strong>validator</strong> (vodiš čvor) ili <strong>delegirati</strong> svoj ulog pouzdanom validatoru i deliti nagradu.' },
            { type: 'match', q: 'Spoji pojam sa značenjem:', pairs: [['Validator', 'Vodi čvor i potvrđuje transakcije'], ['Delegacija', 'Poveravaš ulog validatoru'], ['APR / APY', 'Godišnji prinos'], ['Unstaking period', 'Vreme do oslobađanja sredstava']] }
          ]}
        ]
      },
      {
        title: 'Rizici i realnost', sub: 'Nije besplatan novac', icon: '⚠️',
        lessons: [
          { id: 'l3', xp: 30, title: 'Nije bez rizika', desc: 'Šta može da pođe naopako', steps: [
            { type: 'multi', q: 'Realni rizici stakinga:', options: ['Pad cene stakovanog tokena', 'Slashing (kazna za grešku validatora)', 'Zaključan pristup tokom perioda', 'Zagarantovan profit'], answers: [0, 1, 2], explain: 'Cena može pasti, validator može biti kažnjen, a sredstva su privremeno zaključana. „Zagarantovan profit“ ne postoji.' },
            { type: 'choice', q: 'Prinos (APY) od 1000% najčešće znači:', options: ['Sjajnu priliku', 'Visok rizik ili moguću prevaru', 'Normalan staking'], answer: 1, explain: 'Nerealno visok prinos je crvena zastavica.' }
          ]},
          { id: 'l4', xp: 25, title: 'Custodial vs self', desc: 'Gde stakovati', steps: [
            { type: 'choice', q: 'Najveću kontrolu nad sredstvima daje:', options: ['Staking preko berze', 'Self-staking iz svog novčanika', 'Da uopšte ne stakuješ'], answer: 1, explain: 'Self-staking znači da ti držiš ključeve; preko berze zavisiš od nje.' },
            { type: 'truefalse', q: 'Pre stakinga treba razumeti unstaking (period oslobađanja) period.', answer: true, explain: 'Da ne ostaneš zaključan kad ti sredstva zatrebaju.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== ON-CHAIN ===== */
  onchain: {
    meta: { badge: 'On-chain', title: 'On-chain analiza i ciklusi', h1: 'On-chain analiza i <em>ciklusi</em>', intro: 'Čitanje mreže: aktivne adrese, protok na berze, MVRV i kako prepoznati <strong style="color:#fff">vrhove i dna ciklusa</strong>.' },
    units: [
      {
        title: 'Šta je on-chain', sub: 'Podaci direktno sa blockchaina', icon: '🔗',
        lessons: [
          { id: 'l1', xp: 30, title: 'Čitanje mreže', desc: 'Blockchain je javan', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '🔗', title: 'Sve je vidljivo', body: 'Blockchain je <strong>javan</strong> — svaka transakcija je vidljiva. On-chain analiza koristi te podatke da razume šta učesnici stvarno rade.' },
            { type: 'choice', q: 'On-chain analiza se oslanja na:', options: ['Nagađanje i osećaj', 'Javne podatke direktno sa blockchaina', 'Samo naslove vesti'], answer: 1, explain: 'Reč je o merljivim podacima sa same mreže.' },
            { type: 'truefalse', q: 'Svaka transakcija na javnom blockchainu je vidljiva svima.', answer: true, explain: 'Adrese su pseudonimne, ali transakcije su transparentne.' }
          ]},
          { id: 'l2', xp: 30, title: 'Ključne metrike', desc: 'Šta pratiti', steps: [
            { type: 'match', q: 'Spoji metriku sa značenjem:', pairs: [['Aktivne adrese', 'Koliko se mreža koristi'], ['Protok na berze', 'Potencijalna prodaja'], ['MVRV', 'Odnos tržišne i realizovane vrednosti'], ['Hešrejt', 'Sigurnost mreže']] }
          ]}
        ]
      },
      {
        title: 'Tržišni ciklusi', sub: 'Kako se ponavlja psihologija', icon: '🔄',
        lessons: [
          { id: 'l3', xp: 30, title: 'Faze ciklusa', desc: 'Od akumulacije do euforije', steps: [
            { type: 'info', kicker: 'Lekcija 3', visual: '🔄', title: 'Četiri faze', body: 'Tržišta se kreću u ciklusima: <strong>akumulacija → rast → euforija (vrh) → pad</strong>. Psihologija mase se ponavlja iznova.' },
            { type: 'order', q: 'Poređaj tipičan tržišni ciklus:', items: ['Akumulacija (tiho kupovanje)', 'Rast (bull tržište)', 'Euforija i vrh', 'Pad (bear tržište)'], explain: 'Posle euforije skoro uvek dolazi korekcija.' },
            { type: 'choice', q: 'Veliki priliv coina NA berze često ukazuje na:', options: ['Nameru prodaje', 'Nameru dugoročnog čuvanja', 'Ništa značajno'], answer: 0, explain: 'Coini se često prebacuju na berzu da bi se prodali.' }
          ]},
          { id: 'l4', xp: 30, title: 'Vrhovi i dna', desc: 'Sentiment kao kontra-signal', steps: [
            { type: 'info', kicker: 'Lekcija 4', visual: '🌡️', title: 'Ekstremi sentimenta', body: 'Vrhovi se često poklapaju sa <strong>ekstremnom pohlepom</strong>, a dna sa <strong>ekstremnim strahom</strong>. Zato se sentiment koristi kao kontra-indikator.' },
            { type: 'choice', q: 'Istorijski, ekstremni strah je češće bio blizu:', options: ['Vrha tržišta', 'Dna tržišta (prilika)', 'Bez veze sa cenom'], answer: 1, explain: 'Kad su svi uplašeni, prodaja je često već iza nas.' },
            { type: 'truefalse', q: 'On-chain daje kontekst, ali ne garantuje budućnost.', answer: true, explain: 'To je alat za verovatnoće, ne kristalna kugla.' }
          ]}
        ]
      }
    ]
  },

  /* ===================================================== PREVARE ===== */
  prevare: {
    meta: { badge: 'Sigurnost', title: 'Prepoznaj prevaru za 5 minuta', h1: 'Prepoznaj <em>prevaru</em> za 5 minuta', intro: 'Najčešće šeme na Balkanu — lažni „investitori“, phishing, rug pull — i kako da <strong style="color:#fff">ostaneš zaštićen</strong>.' },
    units: [
      {
        title: 'Najčešće prevare', sub: 'Nauči da ih prepoznaš na prvi pogled', icon: '🚨',
        lessons: [
          { id: 'l1', xp: 25, title: 'Giveaway i udvostručavanje', desc: 'Najstarija šema u knjizi', steps: [
            { type: 'info', kicker: 'Lekcija 1', visual: '🎁', title: '„Pošalji pa dobij duplo“', body: 'Klasična prevara: traže da <strong>prvo pošalješ</strong> kripto uz obećanje da ćeš dobiti više nazad. Novac jednostavno nestane.' },
            { type: 'choice', q: '„Pošalji 0.1 BTC, vratim ti 0.2“ je:', options: ['Prilika', 'Prevara', 'Usluga berze'], answer: 1, explain: 'Niko legitiman ne traži da prvo pošalješ da bi „dobio više“.' },
            { type: 'truefalse', q: 'Niko legitiman ne traži da prvo pošalješ da bi „dobio više“.', answer: true, explain: 'Ako traže uplatu unapred uz obećanje dobitka — beži.' }
          ]},
          { id: 'l2', xp: 30, title: 'Phishing', desc: 'Lažni sajtovi i poruke', steps: [
            { type: 'info', kicker: 'Lekcija 2', visual: '🎣', title: 'Lažno, a izgleda zvanično', body: 'Phishing poruke imitiraju berze i podršku. Cilj je da klikneš na lažan link i uneseš podatke ili seed frazu.' },
            { type: 'order', q: 'Kad dobiješ sumnjiv link:', items: ['Ne klikći na link', 'Otvori sajt ručno (ukucaj adresu)', 'Proveri da je domen zvaničan', 'Prijavi pokušaj prevare'], explain: 'Nikad ne veruj linku iz poruke — idi ručno na pravi sajt.' },
            { type: 'multi', q: 'Znaci phishinga:', options: ['Hitnost („uradi odmah“)', 'Traže tvoju seed frazu', 'Sitne greške u adresi sajta', 'Zvanična podrška koja NIKAD ne traži frazu'], answers: [0, 1, 2], explain: 'Hitnost, traženje fraze i lažan domen su znaci prevare.' }
          ]}
        ]
      },
      {
        title: 'Zaštita', sub: 'Tvoja odbrana je skepsa', icon: '🛡️',
        lessons: [
          { id: 'l3', xp: 25, title: 'Zlatna pravila', desc: 'Navike koje te čuvaju', steps: [
            { type: 'multi', q: 'Šta uvek treba raditi:', options: ['Čuvati seed frazu offline', 'Proveriti adresu pre slanja', 'Sumnjati u „zagarantovan profit“', 'Deliti frazu sa „podrškom“'], answers: [0, 1, 2], explain: 'Prve tri su zlatna pravila; frazu ne deliš nikada ni sa kim.' },
            { type: 'choice', q: 'Ako te neko požuruje da uložiš ODMAH:', options: ['To je dobar znak', 'To je tipična taktika prevare', 'Sasvim normalno'], answer: 1, explain: 'Pritisak vremenom sprečava trezveno razmišljanje — namerno.' }
          ]},
          { id: 'l4', xp: 25, title: 'Test budnosti', desc: 'Da li si spreman?', steps: [
            { type: 'truefalse', q: '„Garantovan prinos bez rizika“ je uvek crvena zastavica.', answer: true, explain: 'U investicijama nema garancija — naročito ne bez rizika.' },
            { type: 'choice', q: 'Najbolja odbrana od prevara je:', options: ['Brzina i delovanje', 'Skepsa i provera', 'Poverenje u DM poruke'], answer: 1, explain: 'Stani, proveri, posumnjaj — to ruši većinu prevara.' }
          ]}
        ]
      }
    ]
  }

};
