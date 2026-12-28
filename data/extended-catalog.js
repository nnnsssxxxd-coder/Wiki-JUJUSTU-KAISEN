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


  // Illustrazioni vettoriali originali e dossier editoriali: nessun fotogramma o ritratto ufficiale copiato.
  const characterDossiers = {
    "Yuji Itadori": {
      appearance:"Ragazzo atletico, con capelli rosa chiaro e uniforme scolastica scura. La sua postura e il suo stile di combattimento riflettono una formazione prevalentemente fisica.",
      personality:"Empatico, diretto e ostinatamente disposto a proteggere gli altri. Il suo senso di responsabilità è spesso in conflitto con la brutalità del mondo degli stregoni.",
      history:"La vicenda comincia quando ingerisce un dito maledetto per salvare i compagni. Diventa il ricettacolo di Sukuna e viene inserito nel mondo del jujutsu sotto la supervisione di Gojo.",
      affiliation:"Liceo tecnico di Tokyo, primo anno. Compagni di squadra: Megumi Fushiguro e Nobara Kugisaki.",
      techniques:"Rinforzo con energia maledetta, Divergent Fist e Black Flash. Le applicazioni successive sono da consultare nella modalità manga.",
      strengths:"Capacità fisiche innate, grande resistenza, adattabilità e notevole capacità di apprendere durante gli scontri.",
      limits:"All'inizio della storia non possiede una tecnica innata propria; deve imparare a controllare l'energia maledetta e affronta il rischio legato alla presenza di Sukuna.",
      relations:"Legami centrali con Megumi, Nobara, Gojo e Nanami. Altri legami familiari sono approfonditi solo nelle schede con spoiler manga.",
      events:"L'incidente del dito maledetto, l'addestramento con Gojo, l'evento di scambio tra le scuole e l'incidente di Shibuya."
    },
    "Megumi Fushiguro": {
      appearance:"Studente dai capelli neri, corti e appuntiti, con uniforme scura. Combatte spesso mantenendo distanza e usando gesti manuali per evocare gli shikigami.",
      personality:"Riservato, razionale e severo con sé stesso. È disposto a correre rischi estremi per proteggere le persone che ritiene meritevoli.",
      history:"Viene cresciuto lontano dalle gerarchie del clan Zen’in e seguito da Satoru Gojo. La sua eredità è legata alla Tecnica delle Dieci Ombre.",
      affiliation:"Liceo tecnico di Tokyo, primo anno; legame genealogico con il clan Zen’in.",
      techniques:"Tecnica delle Dieci Ombre: evoca shikigami attraverso le ombre. Tra le manifestazioni note figurano i cani divini, Nue, Rospo, Grande Serpente, Max Elephant e Mahoraga.",
      strengths:"Versatilità tattica, capacità di usare l'ambiente e gli shikigami in combinazione, buona lettura del combattimento.",
      limits:"Le evocazioni richiedono energia e condizioni specifiche; la perdita di uno shikigami può modificare il repertorio disponibile. Il dominio iniziale è incompleto.",
      relations:"Compagno di Yuji e Nobara; allievo di Gojo. Il suo rapporto con il clan Zen’in è un elemento importante della sua storia.",
      events:"Primo incontro con Yuji, evento di scambio, indagini sulle maledizioni e sviluppo del Giardino delle Ombre Chimere."
    },
    "Nobara Kugisaki": {
      appearance:"Studentessa con capelli castano-aranciati, uniforme scolastica e strumenti da combattimento costituiti da martello, chiodi e bambola di paglia.",
      personality:"Fiera, schietta e indipendente. Tiene alla propria identità e rifiuta di rinunciare ai propri valori per compiacere gli altri.",
      history:"Lascia il proprio paese per frequentare il liceo tecnico di Tokyo. Il suo passato e il rapporto con Saori e Fumi spiegano parte delle sue motivazioni.",
      affiliation:"Liceo tecnico di Tokyo, primo anno.",
      techniques:"Tecnica della bambola di paglia, Risonanza e Hairpin. Può usare un collegamento tra una parte del bersaglio e il rituale per colpire a distanza.",
      strengths:"Creatività, precisione, capacità di sfruttare collegamenti indiretti e determinazione sotto pressione.",
      limits:"L'efficacia dipende dalla disponibilità di un collegamento valido e dalla possibilità di preparare o colpire con i chiodi.",
      relations:"Compagna di Yuji e Megumi; legame significativo con Saori e Fumi.",
      events:"Ingresso nella scuola di Tokyo, missioni iniziali con Yuji e Megumi e scontro con le maledizioni durante gli eventi di Shibuya."
    },
    "Satoru Gojo": {
      appearance:"Uomo molto alto, capelli bianchi e occhi azzurri particolarmente distintivi. Indossa spesso una benda o una copertura sugli occhi.",
      personality:"Provocatorio, ironico e sicuro di sé. Dietro il comportamento leggero ha una visione critica del sistema gerarchico degli stregoni.",
      history:"Membro del clan Gojo e portatore dei Sei Occhi e della tecnica dell'Illimitato. Il passato con Suguru Geto e Riko Amanai segna profondamente la sua visione del mondo.",
      affiliation:"Liceo tecnico di Tokyo, docente; clan Gojo.",
      techniques:"Illimitato: Infinito, Tecnica Maledetta Lapse: Blu, Tecnica Maledetta Reversal: Rosso e Hollow Purple. Dominio: Vuoto Incommensurabile.",
      strengths:"Controllo eccezionale dell'energia maledetta, percezione dei Sei Occhi e combinazione di difesa, mobilità e potenza offensiva.",
      limits:"Le tecniche più complesse richiedono controllo e condizioni precise. L'Infinito non va descritto come immunità assoluta a qualsiasi fenomeno.",
      relations:"Legami fondamentali con Suguru Geto, Shoko Ieiri, i suoi studenti e il clan Gojo.",
      events:"Arco del passato di Gojo, Jujutsu Kaisen 0, formazione degli studenti e incidente di Shibuya."
    },
    "Ryomen Sukuna": {
      appearance:"Nella manifestazione attraverso un ricettacolo presenta segni e tatuaggi scuri sul volto e sul corpo. La sua forma originaria è descritta nel manga e contiene spoiler.",
      personality:"Crudele, arrogante e dominato dal proprio piacere e dalla propria volontà. Non mostra rispetto per le convenzioni morali umane.",
      history:"Antico stregone dell'era Heian, ricordato come Re delle Maledizioni. Dopo la morte, le sue dita diventano oggetti maledetti di livello speciale.",
      affiliation:"Stregone dell'era Heian; legato ai ricettacoli attraverso le dita maledette.",
      techniques:"Tecniche di taglio comunemente identificate come Dismantle e Cleave; capacità legate al fuoco; Dominio: Santuario Malevolo. Alcune applicazioni sono manga-only.",
      strengths:"Riserva e output di energia maledetta eccezionali, esperienza di combattimento, precisione e conoscenza avanzata del jujutsu.",
      limits:"Le condizioni del ricettacolo e i vincoli imposti dalle circostanze narrative incidono sulle sue possibilità; evitare di attribuirgli onnipotenza.",
      relations:"Rapporto centrale con Yuji Itadori come ricettacolo; interazioni decisive con Megumi e gli stregoni contemporanei.",
      events:"Dita maledette, incarnazione attraverso Yuji, eventi di Shibuya e arco conclusivo del manga.",
      spoiler:"Spoiler manga"
    },
    "Yuta Okkotsu": {
      appearance:"Giovane dai capelli neri, corporatura esile e uniforme scura. Combatte spesso con una katana e con la manifestazione di Rika.",
      personality:"Gentile e inizialmente insicuro, ma capace di grande determinazione quando deve proteggere qualcuno.",
      history:"Protagonista di Jujutsu Kaisen 0. La maledizione legata a Rika Orimoto lo conduce alla scuola di Tokyo, dove impara a gestire la propria energia.",
      affiliation:"Liceo tecnico di Tokyo, secondo anno; stregone di grado speciale.",
      techniques:"Manifestazione di Rika e capacità di copia in condizioni specifiche. Il repertorio e i limiti della copia sono approfonditi nel manga.",
      strengths:"Enorme quantità di energia maledetta, versatilità, capacità di supporto e combattimento ravvicinato.",
      limits:"La copia non va intesa come accesso senza condizioni a qualsiasi tecnica; il suo funzionamento dipende da requisiti e limiti mostrati nell'opera.",
      relations:"Legame centrale con Rika Orimoto; rapporto di fiducia con Maki, Toge, Panda e gli altri studenti.",
      events:"Jujutsu Kaisen 0, addestramento all'estero e partecipazione agli eventi successivi della storia.",
      spoiler:"Anime e manga"
    },
    "Maki Zen’in": {
      appearance:"Studentessa con occhiali e capelli scuri, addestrata nell'uso di armi. L'aspetto cambia nel corso della storia, soprattutto negli archi manga.",
      personality:"Determinata, competitiva e indipendente. Rifiuta la discriminazione subita nel clan e vuole dimostrare il proprio valore.",
      history:"Nasce nel clan Zen’in con una quantità di energia maledetta estremamente ridotta. La Restrizione Celeste è centrale nella sua evoluzione.",
      affiliation:"Liceo tecnico di Tokyo, secondo anno; clan Zen’in.",
      techniques:"Non possiede una tecnica innata conosciuta. Compensa con capacità fisiche, addestramento e strumenti maledetti.",
      strengths:"Abilità marziali, percezione e uso degli strumenti; la Restrizione Celeste comporta capacità fisiche fuori dal comune.",
      limits:"Le sue condizioni iniziali la escludono da molte pratiche convenzionali del jujutsu e la costringono a dipendere da preparazione e attrezzatura.",
      relations:"Sorella gemella di Mai; rapporti importanti con gli studenti di Tokyo e con il clan Zen’in.",
      events:"Evento di scambio, missioni con gli studenti e conflitti interni al clan Zen’in.",
      spoiler:"Anime e manga"
    },
    "Kento Nanami": {
      appearance:"Uomo adulto con capelli biondi pettinati all'indietro, occhiali e abito da lavoro. Usa una lama avvolta in un tessuto.",
      personality:"Pragmatico, disciplinato e poco incline alle formalità. Considera il lavoro da stregone un mestiere pericoloso e protegge i più giovani.",
      history:"Dopo aver lasciato il mondo del jujutsu prova a vivere da impiegato, ma torna a fare lo stregone perché trova significato nell'aiutare gli altri.",
      affiliation:"Stregone di primo grado; collaboratore del liceo tecnico di Tokyo.",
      techniques:"Tecnica del Rapporto 7:3: individua un punto debole imponendo una proporzione sette a tre sul bersaglio.",
      strengths:"Esperienza, disciplina, lettura dei punti deboli e grande affidabilità in missione.",
      limits:"La tecnica richiede di individuare e raggiungere il punto di rapporto; non è una garanzia di vittoria contro ogni avversario.",
      relations:"Mentore di Yuji; rapporto professionale con Gojo e gli altri stregoni di Tokyo.",
      events:"Missioni con Yuji, indagine sui dipinti della morte e incidente di Shibuya."
    },
    "Choso": {
      appearance:"Uomo dai capelli scuri raccolti, con segni distintivi sul volto e abiti tradizionali. La sua fisionomia riflette la natura ibrida della sua origine.",
      personality:"Serio e concentrato, ma profondamente protettivo nei confronti dei fratelli.",
      history:"È uno dei Dipinti della Morte, incarnazioni nate dall'unione di elementi umani e maledetti. La sua percezione dei legami familiari guida le sue decisioni.",
      affiliation:"Dipinti della Morte; successivamente alleato di Yuji.",
      techniques:"Manipolazione del Sangue, con applicazioni come Piercing Blood e Flowing Red Scale.",
      strengths:"Controllo del sangue, attacchi a distanza, potenziamento fisico e particolare fisiologia da incarnazione.",
      limits:"Le applicazioni dipendono dal controllo e dalla disponibilità di sangue; i costi e le condizioni variano in base alla tecnica.",
      relations:"Fratello di Eso e Kechizu; il rapporto con Yuji assume un significato decisivo nel manga.",
      events:"Arco dei Dipinti della Morte e Gioco di Eliminazione.",
      spoiler:"Spoiler manga"
    },
    "Toji Fushiguro": {
      appearance:"Uomo adulto molto muscoloso, capelli neri e abbigliamento semplice. Porta con sé un arsenale di strumenti maledetti.",
      personality:"Freddo, pragmatico e abile nel valutare i punti deboli degli avversari.",
      history:"Nato nel clan Zen’in, possiede una Restrizione Celeste che elimina la sua energia maledetta in cambio di capacità fisiche eccezionali.",
      affiliation:"Origine nel clan Zen’in; mercenario e assassino di stregoni.",
      techniques:"Non possiede una tecnica maledetta innata nota. Si affida a sensi, preparazione e strumenti come la Lancia Invertita del Cielo e la Nube Giocosa.",
      strengths:"Velocità, forza, furtività e capacità di pianificare contro avversari dotati di tecniche.",
      limits:"La sua strategia dipende da informazioni, equipaggiamento e preparazione; non dispone delle normali risorse energetiche degli stregoni.",
      relations:"Padre di Megumi Fushiguro; legami complessi con il clan Zen’in.",
      events:"Arco del passato di Gojo e successivi eventi legati alla sua evocazione."
    }
  };

  function cursedArt(name, kind) {
    let h = 0;
    for (let i=0;i<name.length;i++) h = (h*31 + name.charCodeAt(i)) >>> 0;
    const hue = 258 + (h % 48);
    const hue2 = 330 + (h % 22);
    const glyph = name.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
    const id = "g" + h.toString(16);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 420" role="img" aria-label="Illustrazione simbolica originale per '+esc(name)+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+',75%,25%)"/><stop offset="1" stop-color="hsl('+hue2+',78%,15%)"/></linearGradient><radialGradient id="a'+id+'"><stop stop-color="#f3d9ff" stop-opacity=".85"/><stop offset=".25" stop-color="#b879ff" stop-opacity=".4"/><stop offset="1" stop-color="#8e5cff" stop-opacity="0"/></radialGradient></defs><rect width="360" height="420" rx="28" fill="#0b0913"/><rect x="10" y="10" width="340" height="400" rx="22" fill="url(#'+id+')" stroke="#c7a2ff" stroke-opacity=".5"/><circle cx="180" cy="170" r="150" fill="url(#a'+id+')"/><path d="M32 330 Q80 270 120 305 L155 245 L205 245 L240 305 Q290 270 328 330 L328 390 L32 390Z" fill="#090812" stroke="#e5c7ff" stroke-opacity=".6" stroke-width="3"/><path d="M116 170 Q105 95 180 85 Q255 95 244 170 L232 235 Q180 280 128 235Z" fill="#100d1c" stroke="#e2c6ff" stroke-width="4"/><path d="M118 160 Q145 100 180 125 Q220 95 242 160" fill="none" stroke="#bfa0ff" stroke-width="13" stroke-linecap="round"/><path d="M142 184 L164 184 M196 184 L218 184" stroke="#f2dfff" stroke-width="5" stroke-linecap="round"/><path d="M165 222 Q180 232 195 222" fill="none" stroke="#d7aaff" stroke-width="4" stroke-linecap="round"/><path d="M28 70 L80 70 L80 28 M332 350 L280 350 L280 392" fill="none" stroke="#ff6d9b" stroke-width="2" opacity=".8"/><circle cx="180" cy="310" r="28" fill="#a96cff" opacity=".15"/><text x="180" y="320" text-anchor="middle" fill="#f7eaff" font-size="27" font-family="system-ui" font-weight="800" letter-spacing="2">'+esc(glyph)+'</text><text x="180" y="375" text-anchor="middle" fill="#eadbff" opacity=".78" font-size="10" font-family="system-ui" letter-spacing="3">CURSED ARCHIVE</text></svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function artPanel(name, kind, small) {
    return '<div class="art-panel '+(small?'art-small':'')+'"><img loading="lazy" decoding="async" src="'+cursedArt(name,kind)+'" alt="Illustrazione simbolica originale dedicata a '+esc(name)+'"><span>ILLUSTRAZIONE ORIGINALE · NON UFFICIALE</span></div>';
  }

  card = function(item,type,i) {
    const name=item[0], sub=item[1]||"Voce enciclopedica", desc=item[2]||"";
    return '<article class="card cursed-card"><div class="card-art">'+artPanel(name,type,true)+'</div><div class="card-copy"><div class="cardtop"><div><h3>'+esc(name)+'</h3><small>'+esc(sub)+'</small></div></div><p>'+esc(desc)+'</p><div class="tagrow"><span class="tag">'+esc(titles[type]||type)+'</span></div><button class="openlink" data-detail="'+esc(type)+'" data-index="'+i+'">Apri dossier completo <span aria-hidden="true">↗</span></button></div></article>';
  };

  detail = function(k,i) {
    const item=data[k]&&data[k][i];
    if(!item) return;
    if(!spoilerAllowed(item[0])) {
      content.innerHTML='<div class="empty">Questa scheda contiene spoiler non consentiti dalla modalità selezionata.</div>';
      return;
    }
    const names={
      personaggi:["Ruolo e classificazione","Descrizione generale","Storia e caratterizzazione","Affiliazione e origine","Tecniche e capacità"],
      tecniche:["Utilizzatore / categoria","Funzionamento","Applicazioni e varianti","Limiti e condizioni"],
      domini:["Utilizzatore","Struttura e funzionamento","Effetto garantito / caratteristiche","Note e condizioni"],
      maledizioni:["Classificazione","Origine tematica","Abilità note"],
      clan:["Descrizione","Membri e legami","Tecniche e tratti"],
      armi:["Descrizione","Proprietà e impiego"],
      concetti:["Definizione","Spiegazione"]
    };
    const vals=item.slice(1);
    const dossier=characterDossiers[item[0]];
    const extras=dossier ? [
      ["Aspetto",dossier.appearance],["Personalità",dossier.personality],["Storia e origini",dossier.history],
      ["Affiliazione",dossier.affiliation],["Tecniche e capacità",dossier.techniques],
      ["Punti di forza",dossier.strengths],["Limiti e debolezze",dossier.limits],
      ["Relazioni",dossier.relations],["Avvenimenti importanti",dossier.events]
    ] : [];
    const core=vals.map((v,j)=>'<div class="info"><b>'+esc((names[k]||[])[j]||"Informazione documentata")+'</b><span>'+esc(v)+'</span></div>').join("");
    const extra=extras.map(pair=>'<div class="info dossier-info"><b>'+esc(pair[0])+'</b><span>'+esc(pair[1])+'</span></div>').join("");
    const spoiler=dossier&&dossier.spoiler ? dossier.spoiler : (spoilerMeta.get(item[0])||"Nessuna etichetta spoiler specifica");
    content.innerHTML='<section class="detail dossier"><button class="btn back" data-page="'+esc(k)+'">← Torna a '+esc(titles[k]||k)+'</button><div class="detail-hero">'+artPanel(item[0],k,false)+'<div class="detail-intro"><div class="eyebrow">DOSSIER ENCICLOPEDICO · '+esc(titles[k]||k)+'</div><h1>'+esc(item[0])+'</h1><p class="lead">'+esc(vals[1]||vals[0]||"Voce dell’archivio.")+'</p><div class="tagrow"><span class="tag">'+esc(vals[0]||"Archivio")+'</span><span class="tag">'+esc(spoiler)+'</span></div></div></div><div class="sectionhead"><div><h2>Profilo e informazioni</h2><p>Informazioni riportate nell’opera e riassunte in forma originale.</p></div></div><div class="detailgrid">'+core+extra+'</div><div class="article"><h2>Nota di accuratezza</h2><p>Le informazioni non chiarite esplicitamente dall’opera non vengono completate con supposizioni. Le schede non ancora approfondite mostrano soltanto i dati disponibili: non sono presentate come dossier completi.</p><p class="art-note">Le immagini sono illustrazioni vettoriali simboliche originali create per questa wiki; non sono ritratti ufficiali né immagini tratte dall’anime o dal manga.</p></div></section>';
    window.scrollTo({top:0,behavior:"smooth"});
  };

  const visualStyle=document.createElement("style");
  visualStyle.textContent = [
    ".cursed-card{display:grid;grid-template-columns:112px minmax(0,1fr);gap:14px;padding:12px;min-height:180px}",
    ".card-art{min-width:0}.art-panel{position:relative;overflow:hidden;border:1px solid #8e5cff55;border-radius:18px;background:#100c19;box-shadow:0 0 24px #8e5cff18}",
    ".art-panel img{display:block;width:100%;height:100%;object-fit:cover;aspect-ratio:6/7}",
    ".art-panel>span{position:absolute;left:6px;right:6px;bottom:6px;text-align:center;font-size:7px;letter-spacing:.11em;color:#e8d8ff;background:#090710c9;border:1px solid #9c76d955;border-radius:5px;padding:4px 2px}",
    ".art-small{height:150px}.card-copy{min-width:0}.card-copy .cardtop{margin:4px 0 8px}.card-copy p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
    ".detail-hero{display:grid;grid-template-columns:minmax(180px,280px) minmax(0,1fr);gap:26px;align-items:center;margin:14px 0 30px}",
    ".detail-hero .art-panel{max-width:280px;width:100%;box-shadow:0 0 35px #8e5cff25}.detail-hero .art-panel img{aspect-ratio:6/7}",
    ".detail-intro h1{font-size:clamp(34px,5vw,54px);line-height:1.04;margin:12px 0}.detail-intro .lead{max-width:720px}",
    ".dossier .detailgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.dossier-info{background:linear-gradient(145deg,#191323,#111019);border-color:#5b426f}",
    ".art-note{font-size:11px;color:#a89bb8!important}",
    ".main{animation:pageArrive .28s ease both}@keyframes pageArrive{from{opacity:.55;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}",
    ".sidebar.show{animation:sidebarArrive .2s ease both}@keyframes sidebarArrive{from{transform:translateX(-12px);opacity:.5}to{transform:translateX(0);opacity:1}}",
    "@media(max-width:950px){.cursed-card{grid-template-columns:96px minmax(0,1fr)}.art-small{height:136px}}",
    "@media(max-width:680px){.cursed-card{grid-template-columns:104px minmax(0,1fr);gap:12px}.art-small{height:144px}.detail-hero{grid-template-columns:1fr;gap:16px}.detail-hero .art-panel{max-width:100%;max-height:360px}.detail-hero .art-panel img{max-height:360px;object-position:center 35%}.dossier .detailgrid{grid-template-columns:1fr}.detail-intro h1{font-size:36px}}",
    "@media(max-width:390px){.cursed-card{grid-template-columns:86px minmax(0,1fr);padding:9px;gap:9px}.art-small{height:126px}.card-copy p{font-size:12px}}"
  ].join("");
  document.head.appendChild(visualStyle);

  const mobileMenu=document.getElementById("menuToggle");
  if(mobileMenu) {
    mobileMenu.setAttribute("aria-expanded","false");
    mobileMenu.addEventListener("click",()=>mobileMenu.setAttribute("aria-expanded",document.getElementById("sidebar").classList.contains("show")?"true":"false"));
  }
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape") {
      const nav=document.getElementById("sidebar");
      if(nav) nav.classList.remove("show");
      if(mobileMenu) mobileMenu.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("click",e=>{
    const nav=document.getElementById("sidebar");
    if(window.innerWidth<=680 && nav && nav.classList.contains("show") && !e.target.closest("#sidebar") && !e.target.closest("#menuToggle")) {
      nav.classList.remove("show");
      if(mobileMenu) mobileMenu.setAttribute("aria-expanded","false");
    }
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
