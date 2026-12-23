import type { Dict } from './en';

const it: Dict = {
  meta: {
    title: 'S.O.K - Organizzatore di media gratuito per Plex, Jellyfin e Kodi',
    description:
      'S.O.K è un’app gratuita e open source per Windows, macOS e Linux che rinomina e ordina i Suoi film, serie TV, musica, libri e giochi in una libreria pulita.',
    imageAlt: 'S.O.K - Storage Organisation Kit, l’organizzatore di media gratuito',
    schemaDescription:
      'App gratuita e open source per Windows, macOS e Linux che riconosce, rinomina e ordina film, serie TV, musica, libri e giochi in una libreria compatibile con Plex, Jellyfin e Kodi.',
  },
  home: {
    title: 'S.O.K - Organizzatore di media gratuito per Plex, Jellyfin e Kodi',
    description:
      'Rinomini e ordini automaticamente i Suoi film, serie TV, musica, libri e giochi. S.O.K è un’app gratuita e open source per Windows, macOS e Linux che crea una libreria pulita per Plex, Jellyfin e Kodi.',
  },
  features: {
    title: 'Funzioni - S.O.K, organizzatore di media',
    description:
      'Ordini gli episodi in cartelle per stagione, rinomini film in blocco, personalizzi il formato dei nomi e recuperi i metadati da TMDB, TheTVDB e altri. Scopra tutto ciò che fa S.O.K.',
    heading: 'Funzioni',
    intro:
      'S.O.K riconosce i Suoi file multimediali, dà loro nomi puliti e li ordina in una libreria che i server multimediali capiscono.',
    before: 'Prima',
    after: 'Dopo',
    formatsAnchor: 'nomi-dei-file',
    highlights: [
      {
        title: 'Serie TV, ordinate per serie e stagione',
        text: 'Trascini una cartella di episodi: S.O.K riconosce la serie, scarica i titoli degli episodi e sposta ogni file nella cartella della sua stagione. Legge nomi come S01E02, 1x02 e «Season 1 Episode 2».',
        after: 'Breaking Bad/Stagione 1/Breaking Bad S01E02 Senza ritorno.mkv',
        link: 'Ordinare le serie TV',
      },
      {
        title: 'Film, rinominati in un colpo solo',
        text: 'Aggiunga decine di film in una volta. S.O.K cerca ognuno di essi, segna i file pronti e Le lascia scegliere il risultato giusto quando più film hanno lo stesso titolo.',
        after: 'Inception (2010).mkv',
        link: 'Rinominare film in blocco',
      },
      {
        title: 'I Suoi nomi, le Sue regole',
        text: 'Cambi il formato dei nomi con variabili semplici come {title}, {year}, {season}, {episode} o {quality}. Con il formato {title} ({year}) [{quality}], un file 2160p diventa:',
        after: 'Dune (2021) [4K].mkv',
        link: 'Personalizzare i formati',
      },
    ],
    providersText:
      'Titoli, anni, nomi degli episodi e immagini provengono dai database di riferimento di ogni tipo di media. Scelga la Sua fonte preferita nelle impostazioni.',
    providers: { video: 'Film e serie TV', music: 'Musica', books: 'Libri', games: 'Giochi' },
    providersNote:
      'Anche musica, libri e giochi vengono ordinati: gli album in cartelle per artista e album, i libri in cartelle per autore, e ogni gioco nella sua cartella. Consulti la <a href="/guide/music-books-games">guida</a>.',
    extrasTitle: 'E inoltre',
    extras: [
      {
        title: 'Pronto per i server multimediali',
        text: 'I nomi di cartelle e file seguono le convenzioni di Plex, Jellyfin e Kodi, così la Sua libreria viene riconosciuta subito.',
      },
      {
        title: 'Nessuna configurazione',
        text: 'TMDB e TheTVDB funzionano subito, con una chiave integrata. Nessun account da creare.',
      },
      {
        title: 'I Suoi file restano Suoi',
        text: 'I Suoi file non lasciano mai il Suo computer. Per riconoscerli, S.O.K invia solo delle ricerche, come un titolo, ai database dei metadati.',
      },
      {
        title: 'Anteprima prima di confermare',
        text: 'Veda il nome attuale e il nuovo nome di ogni file, poi confermi. Ha cambiato idea? Annulli la rinomina dalla pagina Cronologia.',
      },
      {
        title: '8 lingue',
        text: 'Inglese, francese, tedesco, spagnolo, italiano, portoghese, russo e polacco, fino ai nomi delle cartelle delle stagioni.',
      },
      {
        title: 'Anche su un NAS',
        text: 'S.O.K Server è un’immagine Docker con interfaccia web: ordina da solo i nuovi download, con collegamenti fisici, così i torrent continuano a essere condivisi.',
      },
      {
        title: 'Gratis e open source',
        text: 'Pubblicato con licenza MIT. Il codice è su GitHub.',
      },
    ],
    ctaTitle: 'Pronto a mettere ordine nella Sua libreria?',
    ctaDownload: 'Scarica S.O.K',
    ctaGuide: 'Legga la guida',
  },
  download: {
    titleAll: 'Scarica S.O.K per Windows, macOS e Linux - Organizzatore di media gratuito',
    titleNoLinux: 'Scarica S.O.K per Windows e macOS - Organizzatore di media gratuito',
    description:
      'Scarichi S.O.K per Windows 10 e 11 (64 bit), macOS (Apple Silicon){linux}. Gratis e open source: rinomini e ordini film, serie TV e la Sua libreria multimediale in pochi clic.',
    descriptionLinux: ' e Linux (AppImage)',
    heading: 'Scarica S.O.K',
    intro1: 'Inizi oggi a mettere ordine nella Sua libreria multimediale.',
    intro2: 'Scelga il Suo sistema qui sotto.',
    windowsVersions: 'Windows 10/11 (64 bit)',
    macVersions: 'Apple Silicon (M1 o successivo)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, per il Suo NAS',
    downloadExe: 'Scarica il .exe',
    downloadDmg: 'Scarica il .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Clicchi per copiare',
    copied: 'Copiato',
    copyFailed: 'Selezioni il comando per copiarlo',
    installGuide: 'Guida all’installazione',
    tryDemo: 'Provi la demo',
    macNote:
      'Primo avvio su Mac: macOS blocca le app di sviluppatori non identificati. <a href="/guide/getting-started#macos">Veda come aprire S.O.K</a>.',
    linuxNote:
      'Su Linux, scelga l’AppImage del Suo processore e consenta di eseguirla come programma. <a href="/guide/getting-started#linux">Veda come avviare S.O.K</a>.',
    archiveNote: 'Cerca una versione precedente? <a href="/releases">Sfogli l’archivio delle versioni</a>.',
    others: "Gli altri modi per installare S.O.K",
  },
  releases: {
    title: 'Archivio delle versioni - S.O.K',
    description:
      'Tutte le versioni pubblicate di S.O.K per Windows, macOS e Linux, con le note di rilascio e i link per il download.',
    heading: 'Archivio delle versioni',
    intro: 'Tutte le versioni pubblicate di S.O.K. Le serve la più recente? <a href="/download">Vada alla pagina di download</a>.',
    unavailable:
      'La cronologia delle versioni non è disponibile al momento. Trova tutte le versioni su <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Versione {version}',
    latest: 'Ultima',
    notes: 'Note di rilascio',
    noInstaller: 'Nessun installer',
    cols: ["Versione", "Data", "Download"],
  },
  roadmap: {
    title: 'Roadmap - S.O.K',
    description:
      'Ciò che è disponibile, in corso e previsto per S.O.K, l’organizzatore di media gratuito per film, serie TV, musica, libri e giochi.',
    heading: 'Roadmap di sviluppo',
    h1: ["Roadmap", "di sviluppo."],
    lead: "Ciò che è disponibile, in corso e previsto per S.O.K.",
    available: 'Disponibile',
    next: 'Prossimamente',
    later: 'Più avanti',
    availableItems: [
      "Film, serie TV, musica, libri e giochi, riconosciuti automaticamente",
      "App per Windows, macOS (Apple Silicon) e Linux, con aggiornamenti integrati",
      "Uno stato «Pronto» affidabile e una cronologia con annullamento; spostamento, collegamento fisico o copia, e i sottotitoli seguono il loro video",
      "S.O.K Server: un’immagine Docker con interfaccia web che riordina da sola i nuovi file e avvisa Discord, Jellyfin, Plex, un webhook o uno script",
      "Una demo dal vivo di S.O.K Server sul sito",
      "Sottotitoli: la loro lingua letta dal loro testo, e quelli di una cartella Subs rinominati con il loro video",
      "S.O.K Server: le nuove stagioni si uniscono alla serie già presente nella Sua libreria; i video, AVI compresi, convertiti in MKV, con le lingue delle loro tracce e le loro informazioni scritte dentro",
      "Un controllo della libreria: episodi, tracce e volumi mancanti, duplicati, file che non seguono i Suoi nomi, cartelle vuote, FLAC sospetti; nulla si sposta senza il Suo consenso",
      "Fumetti e manga (CBZ, CBR, CB7) insieme ai libri, e le serie di libri lette dai file: una cartella per serie, volume per volume",
      "Riordinare tutto ciò che è pronto in una volta dalla schermata iniziale (⇧⌘R / Ctrl+Shift+R), e la Sua libreria a colpo d’occhio",
      "Musica: tag e copertina scritti nei file",
      "Un film o un episodio sostituito con una versione migliore",
      "S.O.K Server: recuperare i download da una seedbox via SFTP, FTPS o FTP",
      "S.O.K Server: notifiche verso ntfy, Gotify, Telegram, e-mail e i servizi di Apprise, con riepiloghi e ore tranquille",
      "S.O.K Server: i sottotitoli mancanti scaricati, o aggiunti dalla libreria, accanto al video o dentro l’MKV",
      "S.O.K Server: tutta la Sua libreria in locandine, e file rinominati a mano",
      "S.O.K Server: un download ordinato appena il Suo client torrent dice che è terminato",
      "Un FLAC sostituito da uno con una risoluzione reale più alta, e un FLAC sospetto segnalato nella pagina Cronologia",
      "Film: le edizioni e le parti di un film conservate nel suo nome",
    ],
    nextItems: [
      "Un’app mobile per S.O.K Server",
      "Video convertiti in 10 bit o AV1",
      "Musica: un MP3 sostituito dallo stesso brano con un bitrate più alto",
      "S.O.K Server: una consegna di Fret sistemata appena arriva",
    ],
    laterItems: [
      "S.O.K Server: più seedbox",
      "Più cartelle di destinazione per ogni tipo nell’app, e per i fumetti in S.O.K Server",
      "Emby e Kodi aggiornati dopo un riordino",
      "Audiolibri (M4B, MP3 per capitolo), ordinati per Audiobookshelf",
      "Gli extra dei film e delle serie TV (dietro le quinte, scene eliminate, trailer) messi nelle cartelle lette da Plex e Jellyfin",
      "I testi dei brani, sincronizzati (.lrc)",
      "Una riga di comando: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'Guida all’uso',
    description: 'Scopra come installare e usare S.O.K per ordinare la Sua libreria multimediale.',
    titleSuffix: '{title} - Guida di S.O.K',
    heading: 'Guida all’uso',
    intro:
      'Tutto ciò che serve per installare S.O.K e ordinare la Sua libreria multimediale. È nuovo? Inizi da <a href="/guide/getting-started">Primi passi</a>.',
    overview: 'Indice',
    label: 'Guida all’uso',
    previous: '← Precedente',
    next: 'Successivo →',
    onThisPage: "In questa pagina",
  },
  notFound: {
    title: 'Pagina non trovata - S.O.K',
    description: 'Questa pagina non esiste.',
    heading: 'Questo file si è perso nel disordine',
    text: 'La pagina che cerca non esiste o è stata spostata. Nemmeno S.O.K può ordinare ciò che non c’è.',
    home: 'Torna alla home',
    guide: 'Legga la guida',
  },
  chrome: {
    "home": "S.O.K, home",
    "media": "Media",
    "features": "Funzioni",
    "guide": "Guida",
    "resources": "Risorse",
    "download": "Download",
    "language": "Lingua",
    "github": "Codice su GitHub",
    "openMenu": "Apri il menu",
    "closeMenu": "Chiudi il menu",
    "menu": "Menu principale",
    "chapters": "Capitoli",
    "languages": "Lingue",
    "mediaWords": [
      "Film",
      "Serie TV",
      "Musica",
      "Libri",
      "Giochi"
    ],
    "dl": {
      "yours": "Il Suo sistema",
      "mac": "Per i Mac con Apple Silicon.",
      "win": "Un programma di installazione per Windows 10 e 11.",
      "linux": "Una AppImage, senza installazione.",
      "nasTitle": "Su un NAS",
      "nas": "S.O.K riordina da solo e avvisa Jellyfin.",
      "demoTitle": "Senza installare nulla",
      "demo": "La demo funziona nel Suo browser.",
      "tryDemo": "Provi la demo",
      "allVersions": "Tutte le versioni"
    },
    "res": {
      "learn": "Imparare",
      "develop": "Sviluppare",
      "follow": "Seguire",
      "guideSub": "Installare, configurare, riordinare",
      "formats": "Nomi dei file",
      "formatsSub": "Ogni nome, a modo Suo",
      "featuresSub": "Tutto ciò che fa S.O.K",
      "docs": "Docs",
      "docsSub": "Riferimento dell’API Python",
      "source": "Codice sorgente",
      "sourceSub": "GitHub, licenza MIT",
      "issues": "Segnalare un problema",
      "issuesSub": "Issue di GitHub",
      "roadmap": "Roadmap",
      "roadmapSub": "Cosa arriva dopo",
      "releases": "Versioni",
      "releasesSub": "Le note di ogni versione",
      "downloadAll": "Download",
      "downloadSub": "Tutti i file, tutti i sistemi",
      "team": "S.O.K è un progetto Opale."
    },
    "sheet": {
      "featuresSmall": "5 media",
      "guideSmall": "8 lingue",
      "downloadSmall": "4 modi",
      "demo": "La demo",
      "releasesSmall": "cronologia",
      "teamLine": "Un progetto Opale"
    },
    "foot": {
      "tagline": "Film, serie TV, musica, libri e giochi, riordinati per Plex, Jellyfin e Kodi.",
      "team": "Un progetto Opale",
      "help": "Aiuto",
      "code": "Codice",
      "nas": "Su un NAS",
      "demo": "La demo",
      "license": "Licenza MIT",
      "credits": "© {year} Opale. Le locandine e le schede provengono da TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine e IGDB. S.O.K non è approvato né certificato da questi servizi."
    }
  },
  landing: {
    "label": "Gratuito e open source",
    "h1": [
      "La Sua libreria multimediale,",
      "in ordine."
    ],
    "lead": "Film, serie TV, musica, libri e giochi, nominati e archiviati per Plex, Jellyfin e Kodi.",
    "downloadMac": "Scarica per macOS",
    "tryDemo": "Provi la demo",
    "also": "Anche per Windows, Linux e come immagine Docker.",
    "wallLabel": "Alcune opere di una libreria riordinata da S.O.K",
    "was": "prima",
    "chapters": [
      "Media",
      "Riordino",
      "L'app",
      "Privacy",
      "Domande"
    ],
    "libs": {
      "label": "I media",
      "h2": [
        "Cinque librerie.",
        "Una sola app."
      ],
      "p": "Ogni tipo di media si archivia a modo suo. S.O.K li conosce tutti.",
      "tabs": "Tipi di media",
      "recognized": "Riconosciuto con {bases}",
      "notes": [
        "I sottotitoli seguono il loro film.",
        "Una cartella per stagione, ogni episodio con il suo titolo.",
        "Una cartella per album, le tracce nell'ordine.",
        "Una cartella per autore, gli accenti al loro posto.",
        "Una cartella per console."
      ]
    },
    "sorting": {
      "label": "Il riordino",
      "h2": [
        "Ciò che arriva alla rinfusa",
        "torna al suo posto."
      ],
      "steps": [
        "Leggere",
        "Riconoscere",
        "Archiviare"
      ],
      "caps": [
        "File così come arrivano, con nomi illeggibili.",
        "Legge ogni nome, tiene il titolo, l'anno, l'episodio e lascia perdere il resto: 1080p, BluRay, x264…",
        "Cerca ogni opera in TMDB, MusicBrainz, IGDB… e annota quanto è sicuro {gauge}.",
        "Ogni file va nella sua cartella, nel formato che Plex, Jellyfin e Kodi si aspettano.",
        "<b>{filed} archiviati, 1 lasciato.</b> Un video sconosciuto resta dov’è: nel dubbio, non tocca nulla."
      ],
      "files": "{n} file",
      "read": "letti",
      "found": "riconosciuti",
      "filed": "archiviati",
      "left": "lasciato",
      "leftGroup": "Lasciato",
      "unknown": "Non trovato: resta dov’è.",
      "field": "Quindici file riordinati da S.O.K"
    },
    "doubt": {
      "label": "La fiducia",
      "h2": [
        "Le dice",
        "quando ha un dubbio."
      ],
      "p": "Ogni file riceve un voto su cinque. Quando il nome non basta, S.O.K Le mostra le opere possibili e aspetta la Sua scelta.",
      "noYear": "Nessun anno nel nome. Da verificare.",
      "picked": "scelto",
      "pick": "scegli"
    },
    "preview": {
      "label": "L'anteprima",
      "h2": [
        "Nulla si muove",
        "senza di Lei."
      ],
      "p": "Vede ogni nome prima e dopo. Un solo pulsante archivia tutto il gruppo.",
      "cap": "9 film da archiviare.",
      "more": "+ altri 6",
      "button": "Archivia 9 film"
    },
    "history": {
      "label": "La cronologia",
      "h3": [
        "Un errore?",
        "Annullato."
      ],
      "p": "Gli ultimi 100 riordini restano nella cronologia. Un file o un intero gruppo riprende il vecchio nome, al vecchio posto.",
      "rows": [
        [
          "9 film archiviati",
          "Oggi, 14:02"
        ],
        [
          "3 episodi di Breaking Bad",
          "Oggi, 11:40"
        ],
        [
          "Random Access Memories, 13 tracce",
          "Ieri, 21:15"
        ]
      ],
      "undo": "Annulla",
      "undone": "annullato"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "Sul Suo NAS",
        "riordina da solo."
      ],
      "p": "Sorveglia le Sue cartelle, archivia i nuovi file e avvisa Jellyfin o Discord. Lo stesso S.O.K, in un’immagine Docker, con la sua interfaccia web.",
      "tbar": "Cartelle sorvegliate",
      "info": "/downloads · ogni 5 min · avvisa Jellyfin, Discord",
      "verbs": [
        "passaggio",
        "nuovo",
        "riconosciuto",
        "archiviato",
        "archiviato",
        "avvisato"
      ],
      "nothing": "niente di nuovo",
      "episode": "Severance, stagione 1, episodio 1",
      "others": "altri 5 file · 0 errori",
      "told": "Jellyfin, libreria aggiornata · Discord",
      "image": "immagine",
      "port": "porta",
      "data": "dati"
    },
    "privacy": {
      "label": "La privacy",
      "h2": [
        "I Suoi file",
        "restano a casa Sua."
      ],
      "intro": "Ecco tutto ciò che lascia il Suo computer per archiviare un film. Nient’altro.",
      "aria": "Ciò che S.O.K invia",
      "toSort": "Da archiviare",
      "rows": [
        [
          "Il titolo «Inception», nella Sua lingua.",
          "a ogni ricerca"
        ],
        [
          "La locandina, da mettere accanto al film.",
          "se la attiva"
        ],
        [
          "«C’è una nuova versione?»",
          "all'avvio · disattivabile"
        ]
      ],
      "sent": "inviato",
      "received": "ricevuto",
      "never": "Mai",
      "neverText": "il file, il suo nome completo, il suo percorso, il contenuto della Sua libreria.",
      "pledges": [
        "Nessun account",
        "Nessuna telemetria",
        "Nessuna pubblicità",
        "Codice aperto, licenza MIT"
      ]
    },
    "faq": {
      "label": "L'essenziale",
      "h2": [
        "Domande?",
        "Risposte."
      ],
      "items": [
        [
          "Quanto costa S.O.K?",
          "Niente. S.O.K è gratuito e open source, con licenza MIT. Nessun abbonamento, nessuna versione a pagamento."
        ],
        [
          "Servono chiavi per le basi di dati?",
          "Quasi mai. Film, serie TV, musica e libri funzionano subito: TMDB e TheTVDB hanno una chiave integrata, MusicBrainz, Deezer e Open Library non ne chiedono. Solo i giochi e i fumetti richiedono una chiave gratuita (IGDB o RAWG, Comic Vine), e la guida spiega dove crearla."
        ],
        [
          "E se non riconosce un file?",
          "Lo lascia dov’è, senza rinominarlo. Può cercarlo Lei stesso nell’app e scegliere l’opera giusta."
        ],
        [
          "Posso scegliere la forma dei nomi?",
          "Sì. Ogni tipo di media ha il suo formato nelle impostazioni, per esempio <code>{title} ({year})</code> per i film. I formati predefiniti seguono ciò che si aspettano Plex, Jellyfin e Kodi."
        ],
        [
          "Il server riordina senza chiedermelo?",
          "Solo se lo attiva. Il riordino automatico è spento all’inizio; una volta acceso, passa sulle Sue cartelle ogni 5 minuti, e tutto resta annullabile dalla cronologia."
        ],
        [
          "In quali lingue?",
          "Otto: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "La Sua libreria multimediale,",
        "in ordine."
      ],
      "yours": "il Suo sistema",
      "ways": "Tutti i modi per installare S.O.K",
      "nas": "Su un NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Programma di installazione",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "interfaccia web"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Ogni cosa",
      "al suo posto."
    ],
    "chapters": [
      "Serie TV",
      "Film",
      "Formati",
      "Basi di dati",
      "E inoltre"
    ],
    "basesLabel": "Le basi di dati",
    "restLabel": "Il resto",
    "h2": [
      [
        "Le serie TV, riordinate",
        "per serie e stagione."
      ],
      [
        "I film, rinominati",
        "in un solo gruppo."
      ],
      [
        "I Suoi nomi,",
        "le Sue regole."
      ],
      [
        "Metadati da",
        "basi di riferimento."
      ]
    ],
    "reads": "Legge anche",
    "batch": {
      "count": "12 film",
      "status": "11 pronti · 1 da scegliere",
      "ask": "Più film hanno questo titolo: da scegliere.",
      "more": "+ altri 9",
      "button": "Rinomina gli 11 pronti"
    },
    "fmt": {
      "cap": "Formato dei film",
      "where": "Impostazioni",
      "try": "Provi: il nome cambia mentre scrive."
    }
  },
};

export default it;
