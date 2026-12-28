/* The Cursed Era — modulo enciclopedico aggiuntivo.
   Caricato dopo index.html: estende gli archivi esistenti senza introdurre gameplay.
   Le descrizioni sono sintesi originali; i dettagli incerti sono dichiarati come tali. */
(() => {
  const extraTechniques = [
    ["Tecnica della Massa Stellare — Garuda","Yuki Tsukumo","Applicazione della tecnica di Yuki che consente di trattare Garuda come una massa virtuale aggiuntiva e usarlo come supporto offensivo.","Garuda può essere impiegato come shikigami e come strumento di combattimento potenziato dalla massa virtuale.","Non attribuire alla tecnica un aumento illimitato della massa fisica; le condizioni sono quelle mostrate nel manga.","Spoiler manga"],
    ["Tecnica della Costruzione — Yorozu","Yorozu","Tecnica che converte energia maledetta in materia, con un'efficienza che dipende dalla complessità e dal costo di costruzione.","Creazione di oggetti e armature; applicazione avanzata nella Sfera Perfetta.","La costruzione di materia è estremamente dispendiosa; non confondere la versione di Yorozu con quella di Mai.","Spoiler manga"],
    ["Sistema Antigravità","Kaori Itadori / Kenjaku","Tecnica legata alla manipolazione della gravità, utilizzabile anche in forma inversa con effetti differenti.","Può alterare la gravità in un'area circostante; l'applicazione inversa produce un effetto gravitazionale opposto.","Le condizioni esatte e le differenze tra tecnica originale e inversione vanno riferite al contesto del manga.","Spoiler manga"],
    ["Tecnica delle Seance","Ogami","Tecnica che usa un rituale di evocazione per richiamare informazioni o caratteristiche di un defunto attraverso un medium.","Permette di riprodurre caratteristiche corporee o abilità del soggetto evocato, secondo le condizioni rituali.","Non equivale a una resurrezione completa; il risultato dipende dal rituale e dal materiale disponibile.","Anime"],
    ["Tecnica del Miracolo","Haruta Shigemo","Tecnica che accumula piccoli miracoli e li consuma in situazioni di pericolo, alterando l'esito di eventi altrimenti fatali.","Sopravvivenza a situazioni improbabili e protezione contingente.","Non è controllo volontario e illimitato della probabilità; opera attraverso miracoli accumulati.","Anime"],
    ["Tecnica del Nuovo Stile Ombra — Dominio Semplice","Kasumi Miwa, Kusakabe e altri utilizzatori","Tecnica di barriera che crea un'area protettiva attorno all'utilizzatore e contrasta l'effetto garantito di un dominio avversario.","Difesa anti-dominio; può essere combinata con tecniche di spada o altre applicazioni.","Non annulla automaticamente ogni tecnica né rende invulnerabili; la barriera può essere sopraffatta o aggirata.","Anime e manga"],
    ["Tecnica della Risonanza","Nobara Kugisaki","Applicazione della tecnica della bambola di paglia: trasmette danni attraverso un collegamento tra un frammento del bersaglio e il rituale.","Attacco a distanza attraverso un legame simbolico e materiale.","L'efficacia dipende dalla disponibilità di un collegamento valido e dalle caratteristiche del bersaglio.","Anime"],
    ["Hairpin","Nobara Kugisaki","Applicazione della tecnica della bambola di paglia che fa detonare l'energia maledetta caricata nei chiodi piantati.","Esplosione localizzata e attacco a sorpresa.","Dipende dai chiodi preparati e dalla quantità di energia immessa.","Anime"],
    ["Piercing Blood","Noritoshi Kamo e Choso","Applicazione avanzata della Manipolazione del Sangue: il sangue viene compresso e lanciato come un proiettile ad alta velocità.","Attacco lineare a lunga distanza e penetrazione.","Richiede preparazione, controllo e disponibilità di sangue; gli utilizzatori hanno fisiologie e condizioni differenti.","Anime e manga"],
    ["Flowing Red Scale","Noritoshi Kamo e Choso","Tecnica di rinforzo che accelera la circolazione e migliora temporaneamente le prestazioni fisiche tramite la Manipolazione del Sangue.","Potenziamento di velocità, forza e percezione in combattimento.","Il corpo e la gestione del sangue impongono limiti; le applicazioni variano tra gli utilizzatori.","Anime e manga"],
    ["Boogie Woogie — applicazione evoluta","Aoi Todo","Tecnica di scambio di posizione che Todo può attivare con un battito di mani o con condizioni sostitutive sviluppate in seguito.","Disorientamento, riposizionamento e coordinazione con alleati o oggetti dotati di energia maledetta.","La tecnica non è teletrasporto libero: richiede bersagli validi e condizioni di attivazione.","Spoiler manga"],
    ["Tecnica di Hakari — Private Pure Love Train","Kinji Hakari","Tecnica innata che usa elementi narrativi e probabilistici ispirati a una serie romantica immaginaria, integrati nel suo dominio.","Costituisce la base delle regole del dominio e delle sequenze che portano al jackpot.","Le regole specifiche del gioco vanno consultate nella scheda del dominio; non attribuire effetti separati non mostrati.","Spoiler manga"]
  ];

  const extraCurses = [
    ["Kurourushi — sciame","Spirito maledetto di grado speciale","Spirito associato alla paura e alla proliferazione degli insetti; la sua presenza nel Gioco di Eliminazione è documentata nel manga.","Corpo simile a uno scarafaggio e capacità di generare o controllare sciami.","Riproduzione e attacchi biologici; la vulnerabilità dipende dalle condizioni dello scontro.","Spoiler manga"],
    ["Naoya Zen’in (spirito maledetto)","Spirito vendicativo","Dopo la morte, Naoya ritorna come spirito maledetto vendicativo. La sua forma e le sue capacità non vanno confuse con quelle possedute da vivo.","Manifestazione maledetta legata al rancore e alla sua tecnica precedente.","Tecnica della Proiezione in forma evoluta; dettagli e dominio sono manga-only.","Spoiler manga"],
    ["Gusci maledetti / feti maledetti","Categoria di oggetti maledetti","Oggetti maledetti che possono contenere o dare origine a incarnazioni, secondo casi e rituali differenti.","Non hanno un unico aspetto o potere: ogni oggetto va catalogato singolarmente.","Non confondere i Dipinti della Morte con ogni altra forma di feto o oggetto maledetto.","Anime e manga"],
    ["Spirito maledetto del ponte Yasohachi","Spirito maledetto","Entità collegata a un luogo e a una serie di morti; la sua manifestazione è legata a una maledizione locale.","Aspetto e manifestazione sono associati al ponte e al fenomeno che vi si verifica.","Le informazioni sono circoscritte all'arco narrativo in cui compare.","Anime"],
    ["Kuchisake-onna","Spirito maledetto evocato","Spirito evocato da Toji attraverso un oggetto maledetto, ispirato alla figura folklorica della donna dalla bocca tagliata.","Manifestazione con regole di interrogazione e barriera proprie.","Non è un alleato permanente né una maledizione autonoma sotto il controllo di Toji in ogni circostanza.","Anime"]
  ];

  const extraWeapons = [
    ["Playful Cloud — Nube Giocosa","Strumento maledetto speciale","Toji Fushiguro; successivamente impugnato da altri stregoni","Arma a tre sezioni senza tecnica intrinseca nota; il danno dipende dalla forza fisica dell'utilizzatore.","Particolarmente efficace nelle mani di combattenti con capacità fisiche eccezionali.","La sua efficacia non deriva da un effetto garantito automatico."],
    ["Inverted Spear of Heaven — Lancia Invertita del Cielo","Strumento maledetto speciale","Toji Fushiguro","Strumento con effetto di annullamento delle tecniche maledette al contatto, secondo le condizioni mostrate.","Può interrompere tecniche attive e contrastare difese basate su tecniche maledette.","Non è una cancellazione globale e permanente di ogni fenomeno soprannaturale."],
    ["Split Soul Katana — Katana dell'Anima Divisa","Strumento maledetto speciale","Toji Fushiguro; successivamente Maki Zen’in","Arma che colpisce direttamente l'anima e può ignorare la durezza fisica del bersaglio se l'utilizzatore è in grado di percepirne l'anima.","Danni che superano la normale resistenza del corpo.","La piena efficacia richiede le condizioni percettive mostrate nell'opera."],
    ["Black Rope — Corda Nera","Strumento maledetto","Miguel","Corda che disturba e interrompe gli effetti delle tecniche maledette al contatto.","Interferenza con tecniche avversarie.","La corda si consuma con l'utilizzo; non è una risorsa illimitata."],
    ["Chain of a Thousand Miles — Catena delle Mille Miglia","Strumento maledetto","Toji Fushiguro","Catena la cui lunghezza può estendersi a condizione che un'estremità non venga vista dall'avversario.","Estensione e attacchi a distanza.","La condizione di occultamento di un'estremità è essenziale."],
    ["Executioner's Sword — Spada del Boia","Strumento generato da una tecnica","Hiromi Higuruma","Spada associata alla sentenza capitale del dominio di Higuruma.","Può uccidere il bersaglio condannato secondo le regole della tecnica.","Non è un'arma ordinaria disponibile indipendentemente dal dominio e dalla sentenza."]
  ];

  const chronology = [
    ["Era Heian","Epoca storica del jujutsu","Periodo ricordato come apice dell'arte del jujutsu. Sukuna e numerosi stregoni leggendari sono associati a quest'era.","Contesto storico dell'opera; molte biografie sono incomplete o filtrate dai racconti dei personaggi.","Spoiler manga"],
    ["Passato di Gojo e Geto","Arco del passato","Gojo e Geto sono studenti a Tokyo e ricevono l'incarico di proteggere Riko Amanai, recipiente del Plasma Stellare.","Gli eventi cambiano profondamente il rapporto tra i due e il loro modo di vedere il mondo.","Anime"],
    ["Jujutsu Kaisen 0","Evento precedente alla storia principale","Yuta Okkotsu entra nella scuola di Tokyo e affronta la maledizione legata a Rika Orimoto.","Introduce personaggi e conflitti fondamentali per la serie principale.","Anime"],
    ["Inizio della storia di Yuji","Incidente del dito maledetto","Yuji Itadori ingerisce un dito di Sukuna e diventa il suo ricettacolo.","L'evento avvia la trama principale e il conflitto con le autorità del jujutsu.","Anime"],
    ["Evento di Kyoto","Scambio tra le scuole","Gli studenti di Tokyo e Kyoto partecipano a un evento congiunto che viene interrotto da una minaccia esterna.","Sviluppa i rapporti tra studenti e introduce tecniche e antagonisti importanti.","Anime"],
    ["Incidente di Shibuya","Arco di Shibuya","Un piano su larga scala mette in crisi la società degli stregoni e coinvolge numerosi combattenti e civili.","Evento di svolta; contiene rivelazioni e conseguenze importanti.","Anime"],
    ["Gioco di Eliminazione","Arco del Culling Game","Un sistema di colonie e regole vincolanti coinvolge stregoni risvegliati, reincarnati e partecipanti moderni.","La cronologia e i dettagli di ogni colonia sono manga-only.","Spoiler manga"],
    ["Confronto conclusivo","Arco finale del manga","Gli eventi finali coinvolgono gli stregoni rimasti e il destino del mondo del jujutsu.","La sequenza completa e gli esiti sono riservati alla modalità Tutti gli spoiler.","Spoiler manga"]
  ];

  const extraCharacters = [
    ["Kirara Hoshi","Stregone · terzo anno","Studente del terzo anno di Tokyo e collaboratore di Kinji Hakari nella gestione dei combattimenti clandestini.","È la persona più vicina a Hakari e lo accompagna nelle sue attività.","Liceo tecnico di Tokyo","Tecnica Love Rendezvous, basata sulla costellazione della Croce del Sud.","Spoiler manga"],
    ["Naoya Zen’in","Stregone · grado speciale 1","Figlio di Naobito Zen’in e membro influente del clan. La sua ambizione è legata alla successione del capo clan.","Arrogante e legato alla gerarchia tradizionale del clan.","Clan Zen’in","Tecnica della Proiezione; non confondere la sua classificazione con il grado speciale.","Spoiler manga"],
    ["Ogi Zen’in","Stregone · membro del clan","Padre di Maki e Mai e fratello minore di Naobito, ventiseiesimo capo del clan Zen’in.","La sua condotta è segnata dal risentimento verso le figlie e dalle gerarchie familiari.","Clan Zen’in","Le fonti ufficiali non gli attribuiscono qui una tecnica specifica da descrivere come confermata.","Spoiler manga"],
    ["Jinichi Zen’in","Stregone · membro del clan","Membro del clan Zen’in e fratello di Toji Fushiguro.","Le informazioni biografiche disponibili sono limitate; non completare i rapporti familiari oltre quanto confermato.","Clan Zen’in","Capacità di combattimento; tecnica innata non specificata in questa scheda.","Spoiler manga"],
    ["Rin Amai","Stregone risvegliato","Partecipante moderno al Gioco di Eliminazione e conoscente di Yuji proveniente dalla stessa città.","Inizialmente coinvolto come subordinato di giocatori più aggressivi.","Gioco di Eliminazione","Non attribuire una tecnica innata non documentata.","Spoiler manga"],
    ["Remi","Stregone risvegliato","Partecipante moderno al Gioco di Eliminazione che incontra Megumi nella colonia di Tokyo.","Le sue alleanze cambiano in funzione della sopravvivenza nella colonia.","Gioco di Eliminazione","Nessuna tecnica specifica viene attribuita in questa scheda senza una conferma chiara.","Spoiler manga"],
    ["Iori Hazenoki","Stregone reincarnato","Stregone di un'epoca passata reincarnato nel Gioco di Eliminazione.","Combatte al fianco di Reggie e usa la propria tecnica in modo spregiudicato.","Gioco di Eliminazione","La sua tecnica trasforma parti del corpo in ordigni esplosivi.","Spoiler manga"],
    ["Chizuru Hari","Partecipante al Gioco di Eliminazione","Giocatore coinvolto negli eventi della colonia di Tokyo e associato al gruppo di Reggie.","Le informazioni personali sono limitate rispetto ad altri partecipanti.","Gioco di Eliminazione","Non attribuire una tecnica specifica non confermata.","Spoiler manga"],
    ["Kogane","Shikigami del Gioco di Eliminazione","Shikigami assegnato ai partecipanti e usato come interfaccia per comunicare regole, punti e aggiornamenti del gioco.","Non è un normale stregone né uno spirito maledetto ostile.","Sistema del Gioco di Eliminazione","Funzione di interfaccia e comunicazione; non confonderlo con una tecnica innata autonoma.","Spoiler manga"]
  ];

  const extraDomains = [
    ["Womb Profusion","Kenjaku","Dominio aperto mostrato durante il confronto con Yuki Tsukumo. La sua manifestazione richiama una struttura organica e rituale.","L'effetto garantito è legato alla tecnica dell'utilizzatore; la descrizione non attribuisce proprietà ulteriori non esplicitate.","Spoiler manga"],
    ["Threefold Affliction","Yorozu","Espansione del dominio associata alla tecnica della Costruzione e alla Sfera Perfetta.","La relazione tra il dominio e la Sfera Perfetta è mostrata nel manga; evitare di aggiungere regole non confermate.","Spoiler manga"]
  ];

  const extraConcepts = [
    ["Output di energia maledetta","Quantità di energia che uno stregone riesce a rilasciare in un singolo impiego. Non coincide necessariamente con la riserva totale.","Output elevato e riserva elevata sono caratteristiche distinte; gli esempi vanno attribuiti al singolo utilizzatore."],
    ["Efficienza energetica","Capacità di controllare e impiegare l'energia maledetta riducendo gli sprechi.","La precisione del controllo può essere importante quanto la quantità disponibile."],
    ["Rinforzo del corpo","Impiego dell'energia maledetta per aumentare temporaneamente resistenza e potenza fisica.","Non equivale a una guarigione e non elimina i limiti fisiologici."],
    ["Emissione di energia","Proiezione dell'energia maledetta all'esterno del corpo o attraverso attacchi e tecniche.","Le modalità dipendono dalla tecnica e dall'abilità individuale."],
    ["Energia positiva","Energia prodotta attraverso la tecnica maledetta inversa, distinta dall'energia maledetta ordinaria.","La produzione è complessa; non tutti gli stregoni possono generarla o usarla per curare altri."]
  ];

  people.push(...extraCharacters);
  domains.push(...extraDomains);
  concepts.push(...extraConcepts);
  techniques.push(...extraTechniques);
  curses.push(...extraCurses);
  weapons.push(...extraWeapons);
  data.cronologia = chronology;
  titles.cronologia = "Cronologia";
  for (const row of [...extraCharacters,...extraTechniques,...extraDomains,...extraCurses,...chronology]) {
    const tag = row[row.length-1];
    if (typeof spoilerMeta !== "undefined") spoilerMeta.set(row[0],tag);
  }
  for (const row of extraWeapons) {
    // Le schede degli strumenti non contengono spoiler oltre il livello manga.
    if (typeof spoilerMeta !== "undefined") spoilerMeta.set(row[0],"Anime e manga");
  }

  const sidebar = document.getElementById("sidebar");
  if (sidebar && !sidebar.querySelector('[data-page="cronologia"]')) {
    const label = document.createElement("div");
    label.className = "navlabel";
    label.textContent = "APPROFONDIMENTI";
    sidebar.appendChild(label);
    const btn = document.createElement("button");
    btn.className = "navbtn";
    btn.dataset.page = "cronologia";
    btn.innerHTML = '<span class="ico">◷</span>Cronologia';
    sidebar.appendChild(btn);
  }

  const oldRender = render;
  render = function() {
    document.querySelectorAll(".navbtn").forEach(b => b.classList.toggle("active", b.dataset.page === page));
    if (page === "cronologia") {
      const rows = (data.cronologia || []).map((x,i) => ({x,i})).filter(o => spoilerAllowed(o.x[0]));
      content.innerHTML = pageHead("cronologia","Linea temporale sintetica degli archi e delle epoche. Le voci manga-only restano nascoste nella modalità Solo anime.") +
        '<div class="article"><h2>Come leggere la cronologia</h2><p>Le date assolute non sono sempre specificate nell’opera. La sequenza qui sotto privilegia l’ordine narrativo e segnala le epoche senza inventare anni o date.</p></div>' +
        '<div class="grid">' + rows.map(o => card(o.x,"cronologia",o.i)).join("") + '</div>';
    } else {
      oldRender();
    }
    window.scrollTo({top:0,behavior:"smooth"});
  };

  const oldDetail = detail;
  detail = function(k,i) {
    const item = data[k] && data[k][i];
    if (!item) return;
    if (!spoilerAllowed(item[0])) {
      content.innerHTML = '<div class="empty">Questa scheda è nascosta perché supera il livello spoiler selezionato.</div>';
      return;
    }
    if (k === "cronologia") {
      content.innerHTML = '<div class="detail"><button class="btn back" data-page="cronologia">← Torna alla cronologia</button><div class="eyebrow">LINEA TEMPORALE</div><h1>'+esc(item[0])+'</h1><p class="lead">'+esc(item[2])+'</p><div class="detailgrid"><div class="info"><b>Periodo / arco</b><span>'+esc(item[1])+'</span></div><div class="info"><b>Contesto e rilevanza</b><span>'+esc(item[3])+'</span></div><div class="info"><b>Livello spoiler</b><span>'+esc(item[4])+'</span></div></div></div>';
      return;
    }
    oldDetail(k,i);
  };


  // Filtri tematici per il catalogo tecniche: raggruppamenti di consultazione,
  // non nuove classificazioni canoniche dell'opera.
  let techniqueGroup = "Tutte";
  const techniqueGroups = ["Tutte","Innate ed ereditarie","Manipolazione e controllo","Evocazione e shikigami","Barriere e anti-dominio","Supporto e applicazioni avanzate"];
  function inTechniqueGroup(item, group) {
    if (group === "Tutte") return true;
    const t = item.join(" ").toLowerCase();
    if (group === "Innate ed ereditarie") return /innat|ereditar|clan gojo|clan zen|clan kamo|famiglia inumaki/.test(t);
    if (group === "Manipolazione e controllo") return /manipolaz|controll|sangue|corvi|marionett|costruzione|massa stellare|cielo|ghiaccio|gravità/.test(t);
    if (group === "Evocazione e shikigami") return /shikigami|evocaz|dieci ombre|seance|spiriti maledetti/.test(t);
    if (group === "Barriere e anti-dominio") return /barriera|dominio semplice|anti-dominio|amplificazione del dominio|estinzione/.test(t);
    if (group === "Supporto e applicazioni avanzate") return /supporto|inversa|miracolo|risonanza|hairpin|boogie woogie|black flash/.test(t);
    return true;
  }
  const baseRenderList = renderList;
  renderList = function(k) {
    if (k !== "tecniche") { baseRenderList(k); return; }
    const arr = data.tecniche || [];
    const visible = arr.map((x,i)=>({x,i}))
      .filter(o => spoilerAllowed(o.x[0]) && inTechniqueGroup(o.x,techniqueGroup))
      .filter(o => !query || o.x.join(" ").toLowerCase().includes(query.toLowerCase()));
    const filters = techniqueGroups.map(g => '<button class="filter '+(g===techniqueGroup?'active':'')+'" data-tech-filter="'+esc(g)+'">'+esc(g)+'</button>').join("");
    content.innerHTML = pageHead("tecniche","Catalogo organizzato per famiglie di consultazione. Le etichette sono orientative: una tecnica può rientrare in più categorie e non sostituiscono le classificazioni esplicite dell'opera.") +
      '<div class="filters">'+filters+'</div><div class="filters"><span class="filter">Voci visibili: '+visible.length+'</span><span class="filter">Spoiler: '+(spoilerMode==="anime"?"Solo anime":spoilerMode==="manga"?"Anime e manga":"Tutti gli spoiler")+'</span></div>' +
      '<div class="grid">'+(visible.map(o=>card(o.x,"tecniche",o.i)).join("")||'<div class="empty">Nessuna tecnica corrisponde al filtro selezionato.</div>')+'</div>';
  };
  document.addEventListener("click", e => {
    const filter = e.target.closest("[data-tech-filter]");
    if (!filter) return;
    techniqueGroup = filter.dataset.techFilter;
    renderList("tecniche");
  });

  // Aggiorna i contatori della home e rende evidente che si tratta di una wiki, non di un gioco.
  const homeNote = document.createElement("div");
  homeNote.className = "notice";
  homeNote.textContent = "Archivio enciclopedico fan-made: non è un gioco e non contiene combattimenti, missioni giocabili o progressione da avatar. Le voci vengono ampliate per moduli e non sono dichiarate complete finché non sono verificate.";
  const main = document.getElementById("content");
  homeNote.id = "wikiScopeNote";
  if (page === "home") render();
  const refreshedMain = document.getElementById("content");
  if (refreshedMain && !document.getElementById("wikiScopeNote")) refreshedMain.appendChild(homeNote);
})();
