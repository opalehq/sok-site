import type { Dict } from './en';

const de: Dict = {
  meta: {
    title: 'S.O.K - Kostenloser Medien-Organizer für Plex, Jellyfin und Kodi',
    description:
      'S.O.K ist eine kostenlose Open-Source-App für Windows, macOS und Linux, die Ihre Filme, Serien, Musik, Bücher und Spiele umbenennt und in eine saubere Bibliothek einsortiert.',
    imageAlt: 'S.O.K - Storage Organisation Kit, der kostenlose Medien-Organizer',
    schemaDescription:
      'Kostenlose Open-Source-App für Windows, macOS und Linux, die Filme, Serien, Musik, Bücher und Spiele erkennt, umbenennt und in eine mit Plex, Jellyfin und Kodi kompatible Bibliothek einsortiert.',
  },
  home: {
    title: 'S.O.K - Kostenloser Medien-Organizer für Plex, Jellyfin und Kodi',
    description:
      'Benennen Sie Ihre Filme, Serien, Musik, Bücher und Spiele automatisch um und sortieren Sie sie. S.O.K ist eine kostenlose Open-Source-App für Windows, macOS und Linux, die eine saubere Bibliothek für Plex, Jellyfin und Kodi anlegt.',
  },
  features: {
    title: 'Funktionen - S.O.K, der Medien-Organizer',
    description:
      'Sortieren Sie Folgen in Staffelordner, benennen Sie Filme stapelweise um, passen Sie die Dateinamen an und holen Sie Metadaten von TMDB, TheTVDB und mehr. Entdecken Sie alles, was S.O.K kann.',
    heading: 'Funktionen',
    intro:
      'S.O.K erkennt Ihre Mediendateien, gibt ihnen saubere Namen und sortiert sie in eine Bibliothek, die Medienserver verstehen.',
    before: 'Vorher',
    after: 'Nachher',
    formatsAnchor: 'dateinamen',
    highlights: [
      {
        title: 'Serien, nach Serie und Staffel sortiert',
        text: 'Legen Sie einen Ordner mit Folgen ab: S.O.K erkennt die Serie, lädt die Titel der Folgen und verschiebt jede Datei in ihren Staffelordner. Es liest Namen wie S01E02, 1x02 und „Season 1 Episode 2“.',
        after: 'Breaking Bad/Staffel 1/Breaking Bad S01E02 Die Katze ist im Sack.mkv',
        link: 'Serien ordnen',
      },
      {
        title: 'Filme, in einem Rutsch umbenannt',
        text: 'Fügen Sie Dutzende Filme auf einmal hinzu. S.O.K sucht jeden einzelnen, markiert die fertigen Dateien und lässt Sie den richtigen Treffer wählen, wenn mehrere Filme gleich heißen.',
        after: 'Inception (2010).mkv',
        link: 'Filme stapelweise umbenennen',
      },
      {
        title: 'Ihre Namen, Ihre Regeln',
        text: 'Ändern Sie das Format der Dateinamen mit einfachen Variablen wie {title}, {year}, {season}, {episode} oder {quality}. Mit dem Format {title} ({year}) [{quality}] wird eine 2160p-Datei zu:',
        after: 'Dune (2021) [4K].mkv',
        link: 'Formate anpassen',
      },
    ],
    providersText:
      'Titel, Jahre, Folgennamen und Bilder kommen aus den Referenzdatenbanken jedes Medientyps. Wählen Sie Ihre bevorzugte Quelle in den Einstellungen.',
    providers: { video: 'Filme und Serien', music: 'Musik', books: 'Bücher', games: 'Spiele' },
    providersNote:
      'Musik, Bücher und Spiele werden ebenfalls sortiert: Alben in Künstler- und Albumordner, Bücher in Autorenordner, und jedes Spiel bekommt einen eigenen Ordner. Siehe die <a href="/guide/music-books-games">Anleitung</a>.',
    extrasTitle: 'Und außerdem',
    extras: [
      {
        title: 'Bereit für Medienserver',
        text: 'Ordner- und Dateinamen folgen den Konventionen von Plex, Jellyfin und Kodi, damit Ihre Bibliothek sofort erkannt wird.',
      },
      {
        title: 'Keine Einrichtung nötig',
        text: 'TMDB und TheTVDB funktionieren sofort mit einem eingebauten Schlüssel. Kein Konto nötig.',
      },
      {
        title: 'Ihre Dateien bleiben bei Ihnen',
        text: 'Ihre Dateien verlassen nie Ihren Rechner. Um sie zu erkennen, schickt S.O.K nur Suchanfragen, etwa einen Titel, an die Metadaten-Datenbanken.',
      },
      {
        title: 'Vorschau vor dem Bestätigen',
        text: 'Sehen Sie den aktuellen und den neuen Namen jeder Datei und bestätigen Sie dann. Doch anders überlegt? Machen Sie die Umbenennung auf der Seite Verlauf rückgängig.',
      },
      {
        title: '8 Sprachen',
        text: 'Englisch, Französisch, Deutsch, Spanisch, Italienisch, Portugiesisch, Russisch und Polnisch, bis hin zu den Namen der Staffelordner.',
      },
      {
        title: 'Auch auf dem NAS',
        text: 'S.O.K Server ist ein Docker-Image mit Weboberfläche: Es sortiert neue Downloads von selbst, mit Hardlinks, damit Torrents weiter geseedet werden.',
      },
      {
        title: 'Kostenlos und Open Source',
        text: 'Veröffentlicht unter der MIT-Lizenz. Der Code liegt auf GitHub.',
      },
    ],
    ctaTitle: 'Bereit, Ihre Bibliothek aufzuräumen?',
    ctaDownload: 'S.O.K herunterladen',
    ctaGuide: 'Anleitung lesen',
  },
  download: {
    titleAll: 'S.O.K für Windows, macOS und Linux herunterladen - Kostenloser Medien-Organizer',
    titleNoLinux: 'S.O.K für Windows und macOS herunterladen - Kostenloser Medien-Organizer',
    description:
      'Laden Sie S.O.K für Windows 10 und 11 (64 Bit), macOS (Apple Silicon){linux} herunter. Kostenlos und Open Source: Benennen Sie Filme, Serien und Ihre Mediathek mit wenigen Klicks um und sortieren Sie sie.',
    descriptionLinux: ' und Linux (AppImage)',
    heading: 'S.O.K herunterladen',
    intro1: 'Bringen Sie noch heute Ordnung in Ihre Mediathek.',
    intro2: 'Wählen Sie unten Ihr System.',
    windowsVersions: 'Windows 10/11 (64 Bit)',
    macVersions: 'Apple Silicon (M1 oder neuer)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, für Ihr NAS',
    downloadExe: '.exe herunterladen',
    downloadDmg: '.dmg herunterladen',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Zum Kopieren klicken',
    copied: 'Kopiert',
    copyFailed: 'Markieren Sie den Befehl, um ihn zu kopieren',
    installGuide: 'Installationsanleitung',
    tryDemo: 'Demo ausprobieren',
    macNote:
      'Erster Start auf dem Mac: macOS blockiert Apps von nicht verifizierten Entwicklern. <a href="/guide/getting-started#macos">So öffnen Sie S.O.K</a>.',
    linuxNote:
      'Wählen Sie unter Linux das AppImage für Ihren Prozessor und erlauben Sie, es als Programm auszuführen. <a href="/guide/getting-started#linux">So starten Sie S.O.K</a>.',
    archiveNote: 'Suchen Sie eine frühere Version? <a href="/releases">Zum Versionsarchiv</a>.',
    others: "Die anderen Wege, S.O.K zu installieren",
  },
  releases: {
    title: 'Versionsarchiv - S.O.K',
    description:
      'Alle veröffentlichten Versionen von S.O.K für Windows, macOS und Linux, mit Versionshinweisen und Download-Links.',
    heading: 'Versionsarchiv',
    intro: 'Alle veröffentlichten Versionen von S.O.K. Sie brauchen die neueste? <a href="/download">Zur Download-Seite</a>.',
    unavailable:
      'Die Versionsgeschichte ist gerade nicht verfügbar. Alle Versionen finden Sie auf <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Version {version}',
    latest: 'Neueste',
    notes: 'Versionshinweise',
    noInstaller: 'Kein Installer',
    cols: ["Version", "Datum", "Downloads"],
  },
  roadmap: {
    title: 'Roadmap - S.O.K',
    description:
      'Was es bei S.O.K, dem kostenlosen Medien-Organizer für Filme, Serien, Musik, Bücher und Spiele, schon gibt, was in Arbeit ist und was geplant ist.',
    heading: 'Entwicklungs-Roadmap',
    h1: ["Roadmap", "der Entwicklung."],
    lead: "Was für S.O.K verfügbar, in Arbeit und geplant ist.",
    available: 'Verfügbar',
    next: 'Als Nächstes',
    later: 'Später',
    availableItems: [
      "Filme, Serien, Musik, Bücher und Spiele, automatisch erkannt",
      "Apps für Windows, macOS (Apple Silicon) und Linux, mit eingebauten Updates",
      "Ein verlässlicher Status „Bereit“ und ein Verlauf mit Rückgängig; Verschieben, Hardlink oder Kopieren, und Untertitel folgen ihrem Video",
      "S.O.K Server: ein Docker-Image mit Weboberfläche, das neue Dateien von selbst sortiert und Discord, Jellyfin, Plex, einen Webhook oder ein Skript benachrichtigt",
      "Eine Live-Demo von S.O.K Server auf der Website",
      "Untertitel: ihre Sprache wird an ihrem Text erkannt, und die eines Subs-Ordners werden mit ihrem Video umbenannt",
      "S.O.K Server: Neue Staffeln kommen zur Serie, die schon in Ihrer Bibliothek ist; Videos, auch AVI, werden in MKV umgewandelt, mit den Sprachen ihrer Spuren und ihren Infos darin",
      "Eine Prüfung der Bibliothek: fehlende Folgen, Titel und Bände, Duplikate, Dateien, die Ihren Namen nicht folgen, leere Ordner, verdächtige FLAC; nichts bewegt sich ohne Ihre Zustimmung",
      "Comics und Manga (CBZ, CBR, CB7) bei den Büchern, und Buchreihen aus den Dateien gelesen: ein Ordner pro Reihe, Band für Band",
      "Alles Fertige auf einmal von der Startseite einsortieren (⇧⌘R / Strg+Umschalt+R), und Ihre Bibliothek auf einen Blick",
      "Musik: Tags und Cover in die Dateien geschrieben",
      "Ein Film oder eine Folge durch eine bessere Version ersetzt",
      "S.O.K Server: Downloads per SFTP, FTPS oder FTP von einer Seedbox holen",
      "S.O.K Server: Benachrichtigungen an ntfy, Gotify, Telegram, E-Mail und die Dienste von Apprise, mit Zusammenfassungen und Ruhezeiten",
      "S.O.K Server: fehlende Untertitel heruntergeladen oder aus der Bibliothek hinzugefügt, neben dem Video oder im MKV",
      "S.O.K Server: Ihre ganze Bibliothek als Poster, und Dateien von Hand umbenannt",
      "S.O.K Server: ein Download wird sortiert, sobald Ihr Torrent-Client ihn als fertig meldet",
      "Ein FLAC durch eines mit höherer echter Auflösung ersetzt, und ein verdächtiges FLAC auf der Seite Verlauf markiert",
      "Filme: die Fassungen und die Teile eines Films bleiben in seinem Namen",
    ],
    nextItems: [
      "Eine mobile App für S.O.K Server",
      "Umwandlung von Videos in 10 Bit oder AV1",
      "Musik: ein MP3 durch denselben Titel mit höherer Bitrate ersetzt",
      "S.O.K Server: eine Lieferung von Fret wird sortiert, sobald sie ankommt",
    ],
    laterItems: [
      "S.O.K Server: mehrere Seedboxen",
      "Mehrere Zielordner pro Typ in der App, und für Comics in S.O.K Server",
      "Emby und Kodi nach einer Sortierung aktualisiert",
      "Hörbücher (M4B, MP3 pro Kapitel), für Audiobookshelf sortiert",
      "Die Extras von Filmen und Serien (Hinter den Kulissen, entfernte Szenen, Trailer) in den Ordnern, die Plex und Jellyfin lesen",
      "Songtexte der Titel, synchronisiert (.lrc)",
      "Eine Kommandozeile: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'Anleitung',
    description: 'Erfahren Sie, wie Sie S.O.K installieren und damit Ihre Mediathek ordnen.',
    titleSuffix: '{title} - S.O.K-Anleitung',
    heading: 'Anleitung',
    intro:
      'Alles, was Sie brauchen, um S.O.K zu installieren und Ihre Mediathek zu ordnen. Neu hier? Beginnen Sie mit <a href="/guide/getting-started">Erste Schritte</a>.',
    overview: 'Übersicht',
    label: 'Anleitung',
    previous: '← Zurück',
    next: 'Weiter →',
    onThisPage: "Auf dieser Seite",
  },
  notFound: {
    title: 'Seite nicht gefunden - S.O.K',
    description: 'Diese Seite gibt es nicht.',
    heading: 'Diese Datei ist im Chaos verloren gegangen',
    text: 'Die gesuchte Seite gibt es nicht oder sie wurde verschoben. Selbst S.O.K kann nicht ordnen, was nicht da ist.',
    home: 'Zur Startseite',
    guide: 'Anleitung lesen',
  },
  chrome: {
    "home": "S.O.K, Startseite",
    "media": "Medien",
    "features": "Funktionen",
    "guide": "Anleitung",
    "resources": "Ressourcen",
    "download": "Download",
    "language": "Sprache",
    "github": "Code auf GitHub",
    "openMenu": "Menü öffnen",
    "closeMenu": "Menü schließen",
    "menu": "Hauptmenü",
    "chapters": "Kapitel",
    "languages": "Sprachen",
    "mediaWords": [
      "Filme",
      "Serien",
      "Musik",
      "Bücher",
      "Spiele"
    ],
    "dl": {
      "yours": "Ihr System",
      "mac": "Für Macs mit Apple Silicon.",
      "win": "Ein Installer für Windows 10 und 11.",
      "linux": "Ein AppImage, ohne Installation.",
      "nasTitle": "Auf einem NAS",
      "nas": "S.O.K sortiert von selbst und benachrichtigt Jellyfin.",
      "demoTitle": "Ohne etwas zu installieren",
      "demo": "Die Demo läuft in Ihrem Browser.",
      "tryDemo": "Demo ausprobieren",
      "allVersions": "Alle Versionen"
    },
    "res": {
      "learn": "Lernen",
      "develop": "Entwickeln",
      "follow": "Verfolgen",
      "guideSub": "Installieren, einstellen, sortieren",
      "formats": "Dateinamen",
      "formatsSub": "Jeder Name, wie Sie ihn möchten",
      "featuresSub": "Alles, was S.O.K kann",
      "docs": "Docs",
      "docsSub": "Referenz der Python-API",
      "source": "Quellcode",
      "sourceSub": "GitHub, MIT-Lizenz",
      "issues": "Problem melden",
      "issuesSub": "GitHub-Issues",
      "roadmap": "Roadmap",
      "roadmapSub": "Was als Nächstes kommt",
      "releases": "Versionen",
      "releasesSub": "Die Notizen jeder Version",
      "downloadAll": "Download",
      "downloadSub": "Alle Dateien, alle Systeme",
      "team": "S.O.K ist ein Projekt von Opale."
    },
    "sheet": {
      "featuresSmall": "5 Medien",
      "guideSmall": "8 Sprachen",
      "downloadSmall": "4 Wege",
      "demo": "Die Demo",
      "releasesSmall": "Verlauf",
      "teamLine": "Ein Projekt von Opale"
    },
    "foot": {
      "tagline": "Filme, Serien, Musik, Bücher und Spiele, sortiert für Plex, Jellyfin und Kodi.",
      "team": "Ein Projekt von Opale",
      "help": "Hilfe",
      "code": "Code",
      "nas": "Auf einem NAS",
      "demo": "Die Demo",
      "license": "MIT-Lizenz",
      "credits": "© {year} Opale. Poster und Angaben stammen von TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine und IGDB. S.O.K wird von diesen Diensten weder unterstützt noch zertifiziert."
    }
  },
  landing: {
    "label": "Kostenlos und Open Source",
    "h1": [
      "Ihre Mediathek,",
      "geordnet."
    ],
    "lead": "Filme, Serien, Musik, Bücher und Spiele, benannt und einsortiert für Plex, Jellyfin und Kodi.",
    "downloadMac": "Für macOS herunterladen",
    "tryDemo": "Demo ausprobieren",
    "also": "Auch für Windows, Linux und als Docker-Image.",
    "wallLabel": "Einige Werke aus einer von S.O.K geordneten Mediathek",
    "was": "vorher",
    "chapters": [
      "Medien",
      "Sortieren",
      "Die App",
      "Datenschutz",
      "Fragen"
    ],
    "libs": {
      "label": "Die Medien",
      "h2": [
        "Fünf Mediatheken.",
        "Eine App."
      ],
      "p": "Jede Medienart wird auf ihre eigene Weise abgelegt. S.O.K kennt jede davon.",
      "tabs": "Medienarten",
      "recognized": "Erkannt mit {bases}",
      "notes": [
        "Untertitel folgen ihrem Film.",
        "Ein Ordner pro Staffel, jede Folge mit ihrem Titel.",
        "Ein Ordner pro Album, die Titel in der richtigen Reihenfolge.",
        "Ein Ordner pro Autor, die Akzente wieder an ihrem Platz.",
        "Ein Ordner pro Konsole."
      ]
    },
    "sorting": {
      "label": "Das Sortieren",
      "h2": [
        "Was ungeordnet ankommt,",
        "kommt an seinen Platz."
      ],
      "steps": [
        "Lesen",
        "Erkennen",
        "Ablegen"
      ],
      "caps": [
        "Dateien, wie sie ankommen, mit unlesbaren Namen.",
        "Es liest jeden Namen, behält Titel, Jahr und Folge und lässt den Rest weg: 1080p, BluRay, x264…",
        "Es sucht jedes Werk in TMDB, MusicBrainz, IGDB… und bewertet, wie sicher es ist {gauge}.",
        "Jede Datei kommt in ihren Ordner, im Format, das Plex, Jellyfin und Kodi erwarten.",
        "<b>{filed} abgelegt, 1 liegen gelassen.</b> Ein unbekanntes Video bleibt, wo es ist: im Zweifel rührt es nichts an."
      ],
      "files": "{n} Dateien",
      "read": "gelesen",
      "found": "erkannt",
      "filed": "abgelegt",
      "left": "liegen gelassen",
      "leftGroup": "Liegen gelassen",
      "unknown": "Nicht gefunden: bleibt, wo es ist.",
      "field": "Fünfzehn von S.O.K sortierte Dateien"
    },
    "doubt": {
      "label": "Vertrauen",
      "h2": [
        "Es sagt Ihnen,",
        "wenn es unsicher ist."
      ],
      "p": "Jede Datei bekommt eine Note von fünf. Reicht der Name nicht aus, zeigt Ihnen S.O.K die möglichen Werke und wartet auf Ihre Wahl.",
      "noYear": "Kein Jahr im Namen. Bitte prüfen.",
      "picked": "gewählt",
      "pick": "wählen"
    },
    "preview": {
      "label": "Die Vorschau",
      "h2": [
        "Nichts bewegt sich",
        "ohne Sie."
      ],
      "p": "Sie sehen jeden Namen vorher und nachher. Ein einziger Knopf legt den ganzen Stapel ab.",
      "cap": "9 Filme zum Ablegen.",
      "more": "+ 6 weitere",
      "button": "9 Filme ablegen"
    },
    "history": {
      "label": "Der Verlauf",
      "h3": [
        "Ein Fehler?",
        "Rückgängig."
      ],
      "p": "Ihre letzten 100 Sortierungen bleiben im Verlauf. Eine Datei oder ein ganzer Stapel bekommt den alten Namen zurück, am alten Ort.",
      "rows": [
        [
          "9 Filme abgelegt",
          "Heute, 14:02"
        ],
        [
          "3 Folgen von Breaking Bad",
          "Heute, 11:40"
        ],
        [
          "Random Access Memories, 13 Titel",
          "Gestern, 21:15"
        ]
      ],
      "undo": "Rückgängig",
      "undone": "rückgängig gemacht"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "Auf Ihrem NAS",
        "sortiert es von selbst."
      ],
      "p": "Es überwacht Ihre Ordner, legt neue Dateien ab und benachrichtigt Jellyfin oder Discord. Dasselbe S.O.K, als Docker-Image, mit seiner Weboberfläche.",
      "tbar": "Überwachte Ordner",
      "info": "/downloads · alle 5 Min. · benachrichtigt Jellyfin, Discord",
      "verbs": [
        "Durchlauf",
        "neu",
        "erkannt",
        "abgelegt",
        "abgelegt",
        "benachrichtigt"
      ],
      "nothing": "nichts Neues",
      "episode": "Severance, Staffel 1, Folge 1",
      "others": "5 weitere Dateien · 0 Fehler",
      "told": "Jellyfin, Mediathek aktuell · Discord",
      "image": "Image",
      "port": "Port",
      "data": "Daten"
    },
    "privacy": {
      "label": "Datenschutz",
      "h2": [
        "Ihre Dateien",
        "bleiben bei Ihnen."
      ],
      "intro": "Das ist alles, was Ihren Rechner verlässt, um einen Film abzulegen. Sonst nichts.",
      "aria": "Was S.O.K sendet",
      "toSort": "Zum Ablegen",
      "rows": [
        [
          "Der Titel „Inception“, in Ihrer Sprache.",
          "bei jeder Suche"
        ],
        [
          "Das Poster, um es neben den Film zu legen.",
          "wenn Sie es einschalten"
        ],
        [
          "„Gibt es eine neue Version?“",
          "beim Start · abschaltbar"
        ]
      ],
      "sent": "gesendet",
      "received": "empfangen",
      "never": "Niemals",
      "neverText": "die Datei, ihr vollständiger Name, ihr Pfad, der Inhalt Ihrer Mediathek.",
      "pledges": [
        "Kein Konto",
        "Keine Telemetrie",
        "Keine Werbung",
        "Offener Code, MIT-Lizenz"
      ]
    },
    "faq": {
      "label": "Das Wichtigste",
      "h2": [
        "Fragen?",
        "Antworten."
      ],
      "items": [
        [
          "Was kostet S.O.K?",
          "Nichts. S.O.K ist kostenlos und Open Source, unter der MIT-Lizenz. Kein Abo, keine Bezahlversion."
        ],
        [
          "Brauchen die Datenbanken Schlüssel?",
          "Fast nie. Filme, Serien, Musik und Bücher funktionieren sofort: TMDB und TheTVDB haben einen eingebauten Schlüssel, MusicBrainz, Deezer und Open Library brauchen keinen. Nur Spiele und Comics brauchen einen kostenlosen Schlüssel (IGDB oder RAWG, Comic Vine), und die Anleitung zeigt, wo Sie ihn bekommen."
        ],
        [
          "Und wenn es eine Datei nicht erkennt?",
          "Es lässt sie, wo sie ist, ohne sie umzubenennen. Sie können sie selbst in der App suchen und das richtige Werk wählen."
        ],
        [
          "Kann ich die Form der Namen wählen?",
          "Ja. Jede Medienart hat ihr Format in den Einstellungen, zum Beispiel <code>{title} ({year})</code> für Filme. Die Standardformate folgen dem, was Plex, Jellyfin und Kodi erwarten."
        ],
        [
          "Sortiert der Server, ohne mich zu fragen?",
          "Nur wenn Sie es einschalten. Das automatische Sortieren ist anfangs aus; eingeschaltet geht es alle 5 Minuten Ihre Ordner durch, und alles lässt sich im Verlauf rückgängig machen."
        ],
        [
          "In welchen Sprachen?",
          "Acht: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "Ihre Mediathek,",
        "geordnet."
      ],
      "yours": "Ihr System",
      "ways": "Alle Wege, S.O.K zu installieren",
      "nas": "Auf einem NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Installer",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "Weboberfläche"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Alles",
      "an seinem Platz."
    ],
    "chapters": [
      "Serien",
      "Filme",
      "Formate",
      "Datenbanken",
      "Außerdem"
    ],
    "basesLabel": "Die Datenbanken",
    "restLabel": "Der Rest",
    "h2": [
      [
        "Serien, sortiert",
        "nach Serie und Staffel."
      ],
      [
        "Filme, umbenannt",
        "in einem Durchgang."
      ],
      [
        "Ihre Namen,",
        "Ihre Regeln."
      ],
      [
        "Metadaten aus",
        "verlässlichen Datenbanken."
      ]
    ],
    "reads": "Es liest auch",
    "batch": {
      "count": "12 Filme",
      "status": "11 bereit · 1 zu wählen",
      "ask": "Mehrere Filme tragen diesen Titel: bitte wählen.",
      "more": "+ 9 weitere",
      "button": "Die 11 bereiten umbenennen"
    },
    "fmt": {
      "cap": "Filmformat",
      "where": "Einstellungen",
      "try": "Probieren Sie es: Der Name ändert sich beim Tippen."
    }
  },
};

export default de;
