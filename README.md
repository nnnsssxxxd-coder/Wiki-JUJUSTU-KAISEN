# Jujutsu Kaisen — The Cursed Era Wiki

Enciclopedia fan-made in italiano dedicata all'universo di **Jujutsu Kaisen**.  
**Questo progetto è una Wiki, non un videogioco:** non contiene gameplay, combattimenti controllabili, account di gioco, missioni o inventario.

## Sezioni
- Personaggi: studenti, docenti, stregoni, reincarnati e spiriti.
- Tecniche maledette: utilizzatori, funzionamento, applicazioni e limiti.
- Espansioni del dominio: utilizzatori, struttura ed effetti noti.
- Energia maledetta e jujutsu: glossario dei principi e delle tecniche avanzate.
- Maledizioni e spiriti.
- Clan e lignaggi.
- Armi e strumenti maledetti.
- Gradi e gerarchie.
- Ricerca trasversale nell'archivio.
- Preferenza spoiler: Solo anime, Anime e manga, Tutti gli spoiler.
- Cronologia degli archi e delle epoche, con ordine narrativo e senza date non confermate.
- Filtri tematici per le tecniche: innate/ereditarie, manipolazione/controllo, evocazione, barriere/anti-dominio e supporto.
- Modulo dati aggiuntivo in `data/extended-catalog.js`, separato dall'interfaccia e caricato dopo l'archivio principale.

## Avvio locale
Apri `index.html` in un browser moderno. Non sono richiesti framework, build o dipendenze esterne.

## Pubblicazione con GitHub Pages
Il repository include il workflow `.github/workflows/pages.yml`: a ogni push su `main` verifica i file statici e pubblica il sito tramite GitHub Actions.
1. Apri **Settings → Pages** nel repository.
2. In **Build and deployment → Source**, seleziona **GitHub Actions** (una sola volta, se non è già impostato).
3. Apri **Actions** e controlla il workflow **Deploy Wiki to GitHub Pages**.
4. Al completamento del job di deploy, l'URL pubblico è `https://nnnsssxxxd.github.io/Wiki-JUJUSTU-KAISEN/`.

## Fonti e accuratezza
Le schede sono riassunti originali e non riproducono dialoghi o pagine dell'opera. Le informazioni non chiarite vengono indicate con cautela; non si inventano genealogie o effetti garantiti dei domini.

Fonti di riferimento:
- [Sito ufficiale dell'anime — Personaggi](https://jujutsukaisen.jp/en/character/)
- [VIZ — The Official Character Guide](https://www.viz.com/manga-books/book/jujutsu-kaisen-the-official-character-guide/product/7824)
- [VIZ — Jujutsu Kaisen](https://www.viz.com/jujutsu-kaisen)

## Immagini e diritti
Le schede mostrano illustrazioni vettoriali simboliche originali generate dal sito, con palette e segni grafici variabili per ogni voce. Non sono ritratti canonici e non riproducono tavole, fotogrammi o illustrazioni ufficiali. Immagini ufficiali potranno essere aggiunte soltanto se autorizzate o con licenza compatibile.

## Architettura
- `index.html`: interfaccia, navigazione, ricerca e componenti di consultazione.
- `data/extended-catalog.js`: modulo aggiuntivo per tecniche, maledizioni, strumenti, cronologia e dossier illustrati.
- `.github/workflows/pages.yml`: verifica e pubblicazione automatica su GitHub Pages.
- `.nojekyll`: pubblicazione dei file statici senza elaborazione Jekyll.
- Nessun framework o servizio remoto richiesto per la consultazione locale.

## Stato del progetto
La Wiki è in sviluppo progressivo. Le schede hanno illustrazioni simboliche originali, layout a dossier e una navigazione responsive con menu mobile. La revisione attuale amplia il catalogo con ulteriori personaggi presenti nell'indice ufficiale dell'anime, nuove tecniche, maledizioni, strumenti, domini e concetti sull'energia maledetta; aggiunge una cronologia consultabile e filtri tematici per le tecniche; mantiene il controllo degli spoiler e separa i nuovi contenuti in un modulo dati dedicato. Il numero di voci presenti non rappresenta ancora la totalità di personaggi, tecniche, domini e strumenti canonici. Le voci devono essere revisionate e ampliate prima di definirsi complete.

## Disclaimer
Progetto fan-made non ufficiale, senza affiliazione con Gege Akutami, Shueisha, MAPPA o altri titolari dei diritti. Jujutsu Kaisen e i relativi personaggi e marchi appartengono ai rispettivi proprietari.
