import type { Dict } from './en';

const fr: Dict = {
  meta: {
    title: 'S.O.K - Organiseur de médias gratuit pour Plex, Jellyfin et Kodi',
    description:
      "S.O.K est une app gratuite et open source pour Windows, macOS et Linux qui renomme et range vos films, séries, musiques, livres et jeux dans une bibliothèque propre.",
    imageAlt: "S.O.K - Storage Organisation Kit, l'organiseur de médias gratuit",
    schemaDescription:
      "App gratuite et open source pour Windows, macOS et Linux qui identifie, renomme et range films, séries, musiques, livres et jeux dans une bibliothèque compatible avec Plex, Jellyfin et Kodi.",
  },
  home: {
    title: 'S.O.K - Organiseur de médias gratuit pour Plex, Jellyfin et Kodi',
    description:
      "Renommez et rangez automatiquement vos films, séries, musiques, livres et jeux. S.O.K est une app gratuite et open source pour Windows, macOS et Linux qui crée une bibliothèque propre pour Plex, Jellyfin et Kodi.",
  },
  features: {
    title: 'Fonctionnalités - S.O.K, organiseur de médias',
    description:
      'Rangez les épisodes dans des dossiers de saison, renommez des films par lots, personnalisez le format des noms et récupérez les métadonnées de TMDB, TheTVDB et plus encore. Découvrez tout ce que fait S.O.K.',
    heading: 'Fonctionnalités',
    intro:
      'S.O.K identifie vos fichiers multimédias, leur donne des noms propres et les range dans une bibliothèque que les serveurs multimédias comprennent.',
    before: 'Avant',
    after: 'Après',
    formatsAnchor: 'noms-de-fichiers',
    highlights: [
      {
        title: 'Les séries, rangées par série et par saison',
        text: "Déposez un dossier d'épisodes : S.O.K reconnaît la série, télécharge les titres des épisodes et range chaque fichier dans le dossier de sa saison. Il lit les noms du type S01E02, 1x02 et « Season 1 Episode 2 ».",
        after: 'Breaking Bad/Saison 1/Breaking Bad S01E02 Le Choix.mkv',
        link: 'Ranger des séries',
      },
      {
        title: 'Les films, renommés en un seul lot',
        text: 'Ajoutez des dizaines de films d’un coup. S.O.K cherche chacun d’eux, marque ceux qui sont prêts et vous laisse choisir le bon résultat quand plusieurs films portent le même titre.',
        after: 'Inception (2010).mkv',
        link: 'Renommer des films par lots',
      },
      {
        title: 'Vos noms, vos règles',
        text: 'Changez le format des noms avec des variables simples comme {title}, {year}, {season}, {episode} ou {quality}. Avec le format {title} ({year}) [{quality}], un fichier 2160p devient :',
        after: 'Dune (2021) [4K].mkv',
        link: 'Personnaliser les formats',
      },
    ],
    providersText:
      'Les titres, les années, les noms des épisodes et les illustrations viennent des bases de référence de chaque type de média. Choisissez votre source préférée dans les réglages.',
    providers: { video: 'Films et séries', music: 'Musique', books: 'Livres', games: 'Jeux' },
    providersNote:
      'La musique, les livres et les jeux sont rangés eux aussi : les albums dans des dossiers d’artiste et d’album, les livres dans des dossiers d’auteur, et chaque jeu dans son propre dossier. Voir le <a href="/guide/music-books-games">guide</a>.',
    extrasTitle: 'Et aussi',
    extras: [
      {
        title: 'Prêt pour les serveurs multimédias',
        text: 'Les noms des dossiers et des fichiers suivent les conventions de Plex, Jellyfin et Kodi : votre bibliothèque est reconnue tout de suite.',
      },
      {
        title: 'Aucune configuration',
        text: 'TMDB et TheTVDB marchent tout de suite, avec une clé intégrée. Aucun compte à créer.',
      },
      {
        title: 'Vos fichiers restent chez vous',
        text: 'Vos fichiers ne quittent jamais votre ordinateur. Pour les identifier, S.O.K envoie seulement des recherches, comme un titre, aux bases de métadonnées.',
      },
      {
        title: 'Un aperçu avant de valider',
        text: 'Voyez le nom actuel et le nouveau nom de chaque fichier, puis confirmez. Vous avez changé d’avis ? Annulez le renommage depuis la page Historique.',
      },
      {
        title: '8 langues',
        text: 'Anglais, français, allemand, espagnol, italien, portugais, russe et polonais, jusqu’aux noms des dossiers de saison.',
      },
      {
        title: 'Sur un NAS aussi',
        text: 'S.O.K Server est une image Docker avec une interface web : il range vos nouveaux téléchargements tout seul, avec des liens durs, pour que vos torrents continuent de partager.',
      },
      {
        title: 'Gratuit et open source',
        text: 'Publié sous licence MIT. Le code est sur GitHub.',
      },
    ],
    ctaTitle: 'Prêt à faire le ménage dans votre bibliothèque ?',
    ctaDownload: 'Télécharger S.O.K',
    ctaGuide: 'Lire le guide',
  },
  download: {
    titleAll: 'Télécharger S.O.K pour Windows, macOS et Linux - Organiseur de médias gratuit',
    titleNoLinux: 'Télécharger S.O.K pour Windows et macOS - Organiseur de médias gratuit',
    description:
      'Téléchargez S.O.K pour Windows 10 et 11 (64 bits), macOS (Apple Silicon){linux}. Gratuit et open source : renommez et rangez vos films, vos séries et votre médiathèque en quelques clics.',
    descriptionLinux: ' et Linux (AppImage)',
    heading: 'Télécharger S.O.K',
    intro1: 'Commencez à ranger votre médiathèque dès aujourd’hui.',
    intro2: 'Choisissez votre système ci-dessous.',
    windowsVersions: 'Windows 10/11 (64 bits)',
    macVersions: 'Apple Silicon (M1 ou plus récent)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, pour votre NAS',
    downloadExe: 'Télécharger le .exe',
    downloadDmg: 'Télécharger le .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Cliquez pour copier',
    copied: 'Copié',
    copyFailed: 'Sélectionnez la commande pour la copier',
    installGuide: "Guide d'installation",
    tryDemo: 'Essayer la démo',
    macNote:
      'Premier lancement sur Mac : macOS bloque les apps de développeurs non identifiés. <a href="/guide/getting-started#macos">Voir comment ouvrir S.O.K</a>.',
    linuxNote:
      'Sur Linux, prenez l’AppImage de votre processeur et autorisez-la à s’exécuter comme un programme. <a href="/guide/getting-started#linux">Voir comment lancer S.O.K</a>.',
    archiveNote: 'Vous cherchez une version précédente ? <a href="/releases">Parcourir les anciennes versions</a>.',
    others: "Les autres façons d'installer S.O.K",
  },
  releases: {
    title: 'Anciennes versions - S.O.K',
    description:
      'Toutes les versions publiées de S.O.K pour Windows, macOS et Linux, avec leurs notes de version et les liens de téléchargement.',
    heading: 'Anciennes versions',
    intro: 'Toutes les versions publiées de S.O.K. Vous voulez la plus récente ? <a href="/download">Allez sur la page de téléchargement</a>.',
    unavailable:
      'L’historique des versions est indisponible pour le moment. Retrouvez toutes les versions sur <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Version {version}',
    latest: 'Dernière',
    notes: 'Notes de version',
    noInstaller: 'Pas d’installateur',
    cols: ["Version", "Date", "Téléchargements"],
  },
  roadmap: {
    title: 'Roadmap - S.O.K',
    description:
      'Ce qui est disponible, en cours et prévu pour S.O.K, l’organiseur de médias gratuit pour les films, séries, musiques, livres et jeux.',
    heading: 'Roadmap du développement',
    h1: ["Roadmap", "du développement."],
    lead: "Ce qui est disponible, en cours et prévu pour S.O.K.",
    available: 'Disponible',
    next: 'Prochainement',
    later: 'Plus tard',
    availableItems: [
      "Films, séries, musique, livres et jeux, reconnus automatiquement",
      "Apps Windows, macOS (Apple Silicon) et Linux, avec mises à jour intégrées",
      "Un statut « Prêt » fiable, un historique avec annulation ; déplacement, lien dur ou copie, et les sous-titres suivent leur vidéo",
      "S.O.K Server : une image Docker avec une interface web, qui range seule les nouveaux fichiers et prévient Discord, Jellyfin, Plex, un webhook ou un script",
      "Une démo en ligne de S.O.K Server sur le site",
      "Sous-titres : leur langue lue dans leur texte, et ceux d’un dossier Subs renommés avec leur vidéo",
      "S.O.K Server : les nouvelles saisons rejoignent la série déjà dans votre bibliothèque ; les vidéos, AVI compris, converties en MKV, avec les langues de leurs pistes et leurs infos écrites dedans",
      "Un bilan de la bibliothèque : épisodes, pistes et tomes manquants, doublons, fichiers qui ne suivent pas vos noms, dossiers vides, FLAC suspects ; rien ne bouge avant votre accord",
      "Les BD et les mangas (CBZ, CBR, CB7) avec les livres, et les séries de livres lues dans les fichiers : un dossier par série, tome par tome",
      "Tout ranger d’un coup depuis l’accueil (⇧⌘R / Ctrl+Shift+R), et votre bibliothèque en un coup d’œil",
      "Musique : les tags et la pochette écrits dans les fichiers",
      "Un film ou un épisode remplacé par une meilleure version",
      "S.O.K Server : récupérer les téléchargements d’une seedbox en SFTP, FTPS ou FTP",
      "S.O.K Server : des notifications vers ntfy, Gotify, Telegram, l’e-mail et les services d’Apprise, avec des résumés et des heures calmes",
      "S.O.K Server : les sous-titres manquants téléchargés, ou ajoutés depuis la bibliothèque, à côté de la vidéo ou dans le MKV",
      "S.O.K Server : toute votre bibliothèque en affiches, et des fichiers renommés à la main",
      "S.O.K Server : un téléchargement rangé dès que votre client torrent dit qu’il est terminé",
      "Un FLAC remplacé par un autre d’une résolution réelle plus haute, et un FLAC suspect signalé sur la page Historique",
      "Films : les éditions et les parties d’un film gardées dans son nom",
    ],
    nextItems: [
      "Une app mobile pour S.O.K Server",
      "Les vidéos converties en 10 bits ou en AV1",
      "Musique : un MP3 remplacé par la même piste avec un débit plus élevé",
      "S.O.K Server : une livraison de Fret rangée dès qu’elle arrive",
    ],
    laterItems: [
      "S.O.K Server : plusieurs seedbox",
      "Plusieurs dossiers de destination pour chaque type dans l’app, et pour les BD dans S.O.K Server",
      "Emby et Kodi actualisés après un rangement",
      "Les livres audio (M4B, MP3 par chapitre), rangés pour Audiobookshelf",
      "Les bonus des films et des séries (making of, scènes coupées, bandes-annonces) mis dans les dossiers que Plex et Jellyfin lisent",
      "Les paroles des morceaux, synchronisées (.lrc)",
      "Une ligne de commande : sok sort ~/Downloads",
    ],
  },
  guide: {
    title: "Guide d'utilisation",
    description: 'Apprenez à installer et à utiliser S.O.K pour ranger votre médiathèque.',
    titleSuffix: '{title} - Guide de S.O.K',
    heading: "Guide d'utilisation",
    intro:
      'Tout ce qu’il faut pour installer S.O.K et ranger votre médiathèque. Vous débutez ? Commencez par <a href="/guide/getting-started">Prise en main</a>.',
    overview: 'Sommaire',
    label: "Guide d'utilisation",
    previous: '← Précédent',
    next: 'Suivant →',
    onThisPage: "Sur cette page",
  },
  notFound: {
    title: 'Page introuvable - S.O.K',
    description: "Cette page n'existe pas.",
    heading: 'Ce fichier s’est perdu dans le désordre',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée. Même S.O.K ne peut pas ranger ce qui n’est pas là.',
    home: "Retour à l'accueil",
    guide: 'Lire le guide',
  },
  chrome: {
    "home": "S.O.K, accueil",
    "media": "Médias",
    "features": "Fonctionnalités",
    "guide": "Guide",
    "resources": "Ressources",
    "download": "Télécharger",
    "language": "Langue",
    "github": "Code sur GitHub",
    "openMenu": "Ouvrir le menu",
    "closeMenu": "Fermer le menu",
    "menu": "Menu principal",
    "chapters": "Chapitres",
    "languages": "Langues",
    "mediaWords": [
      "Films",
      "Séries",
      "Musique",
      "Livres",
      "Jeux"
    ],
    "dl": {
      "yours": "Votre système",
      "mac": "Pour les Mac Apple Silicon.",
      "win": "Un installateur pour Windows 10 et 11.",
      "linux": "Une AppImage, sans installation.",
      "nasTitle": "Sur un NAS",
      "nas": "S.O.K range seul et prévient Jellyfin.",
      "demoTitle": "Sans rien installer",
      "demo": "La démo tourne dans votre navigateur.",
      "tryDemo": "Essayer la démo",
      "allVersions": "Toutes les versions"
    },
    "res": {
      "learn": "Apprendre",
      "develop": "Développer",
      "follow": "Suivre",
      "guideSub": "Installer, régler, ranger",
      "formats": "Noms de fichiers",
      "formatsSub": "Chaque nom, à votre façon",
      "featuresSub": "Tout ce que fait S.O.K",
      "docs": "Docs",
      "docsSub": "Référence de l'API Python",
      "source": "Code source",
      "sourceSub": "GitHub, licence MIT",
      "issues": "Signaler un problème",
      "issuesSub": "Issues GitHub",
      "roadmap": "Roadmap",
      "roadmapSub": "Ce qui arrive ensuite",
      "releases": "Versions",
      "releasesSub": "Les notes de chaque version",
      "downloadAll": "Téléchargement",
      "downloadSub": "Tous les fichiers, tous les systèmes",
      "team": "S.O.K est un projet Opale."
    },
    "sheet": {
      "featuresSmall": "5 médias",
      "guideSmall": "8 langues",
      "downloadSmall": "4 façons",
      "demo": "La démo",
      "releasesSmall": "historique",
      "teamLine": "Un projet Opale"
    },
    "foot": {
      "tagline": "Films, séries, musique, livres et jeux, rangés pour Plex, Jellyfin et Kodi.",
      "team": "Un projet Opale",
      "help": "Aide",
      "code": "Code",
      "nas": "Sur un NAS",
      "demo": "La démo",
      "license": "Licence MIT",
      "credits": "© {year} Opale. Les affiches et les fiches viennent de TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine et IGDB. S.O.K n'est ni approuvé ni certifié par ces services."
    }
  },
  landing: {
    "label": "Gratuit et open source",
    "h1": [
      "Votre médiathèque,",
      "rangée."
    ],
    "lead": "Films, séries, musique, livres et jeux, nommés et classés pour Plex, Jellyfin et Kodi.",
    "downloadMac": "Télécharger pour macOS",
    "tryDemo": "Essayer la démo",
    "also": "Aussi pour Windows, Linux et en image Docker.",
    "wallLabel": "Quelques œuvres d'une médiathèque rangée par S.O.K",
    "was": "était",
    "chapters": [
      "Médias",
      "Rangement",
      "L'appli",
      "Vie privée",
      "Questions"
    ],
    "libs": {
      "label": "Les médias",
      "h2": [
        "Cinq médiathèques.",
        "Une seule appli."
      ],
      "p": "Chaque type de média se range à sa façon. S.O.K connaît chacune.",
      "tabs": "Types de médias",
      "recognized": "Reconnu avec {bases}",
      "notes": [
        "Les sous-titres suivent leur film.",
        "Une saison par dossier, chaque épisode avec son titre.",
        "Un dossier par album, les pistes dans l'ordre.",
        "Un dossier par auteur, les accents à leur place.",
        "Un dossier par console."
      ]
    },
    "sorting": {
      "label": "Le rangement",
      "h2": [
        "Ce qui arrive en vrac",
        "repart à sa place."
      ],
      "steps": [
        "Lire",
        "Reconnaître",
        "Ranger"
      ],
      "caps": [
        "Des fichiers tels qu'ils arrivent, avec des noms illisibles.",
        "Il lit chaque nom, garde le titre, l'année, l'épisode, et laisse tomber le reste : 1080p, BluRay, x264…",
        "Il cherche chaque œuvre dans TMDB, MusicBrainz, IGDB… et note sa certitude {gauge}.",
        "Chaque fichier part dans son dossier, au format que Plex, Jellyfin et Kodi attendent.",
        "<b>{filed} rangés, 1 laissé.</b> Une vidéo inconnue reste où elle est : dans le doute, il ne touche à rien."
      ],
      "files": "{n} fichiers",
      "read": "lus",
      "found": "reconnus",
      "filed": "rangés",
      "left": "laissé",
      "leftGroup": "Laissé",
      "unknown": "Introuvable : il reste où il est.",
      "field": "Quinze fichiers rangés par S.O.K"
    },
    "doubt": {
      "label": "La confiance",
      "h2": [
        "Il vous dit",
        "quand il doute."
      ],
      "p": "Chaque fichier reçoit une note sur cinq. Quand le nom ne suffit pas, S.O.K vous montre les œuvres possibles et attend votre choix.",
      "noYear": "Aucune année dans le nom. À vérifier.",
      "picked": "choisi",
      "pick": "choisir"
    },
    "preview": {
      "label": "L'aperçu",
      "h2": [
        "Rien ne bouge",
        "sans vous."
      ],
      "p": "Vous voyez chaque nom avant et après. Un seul bouton range tout le lot.",
      "cap": "9 films à ranger.",
      "more": "+ 6 autres",
      "button": "Ranger 9 films"
    },
    "history": {
      "label": "L'historique",
      "h3": [
        "Une erreur ?",
        "Annulée."
      ],
      "p": "Les 100 derniers rangements restent dans l'historique. Un fichier ou tout un lot reprend son ancien nom, à son ancienne place.",
      "rows": [
        [
          "9 films rangés",
          "Aujourd'hui, 14:02"
        ],
        [
          "3 épisodes de Breaking Bad",
          "Aujourd'hui, 11:40"
        ],
        [
          "Random Access Memories, 13 pistes",
          "Hier, 21:15"
        ]
      ],
      "undo": "Annuler",
      "undone": "annulé"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "Sur votre NAS,",
        "il range seul."
      ],
      "p": "Il surveille vos dossiers, range les nouveaux fichiers et prévient Jellyfin ou Discord. Le même S.O.K, dans une image Docker, avec son interface web.",
      "tbar": "Dossiers surveillés",
      "info": "/downloads · toutes les 5 min · prévient Jellyfin, Discord",
      "verbs": [
        "passage",
        "nouveau",
        "reconnu",
        "rangé",
        "rangé",
        "prévenu"
      ],
      "nothing": "rien de nouveau",
      "episode": "Severance, saison 1, épisode 1",
      "others": "5 autres fichiers · 0 erreur",
      "told": "Jellyfin, bibliothèque à jour · Discord",
      "image": "image",
      "port": "port",
      "data": "données"
    },
    "privacy": {
      "label": "La vie privée",
      "h2": [
        "Vos fichiers",
        "restent chez vous."
      ],
      "intro": "Voici tout ce qui quitte votre machine pour ranger un film. Rien d'autre.",
      "aria": "Ce que S.O.K envoie",
      "toSort": "Pour ranger",
      "rows": [
        [
          "Le titre « Inception », dans votre langue.",
          "à chaque recherche"
        ],
        [
          "L'affiche, pour la poser à côté du film.",
          "si vous l'activez"
        ],
        [
          "« Y a-t-il une nouvelle version ? »",
          "au lancement · désactivable"
        ]
      ],
      "sent": "envoyé",
      "received": "reçu",
      "never": "Jamais",
      "neverText": "le fichier, son nom complet, son chemin, le contenu de votre médiathèque.",
      "pledges": [
        "Aucun compte",
        "Aucune télémétrie",
        "Aucune publicité",
        "Code ouvert, licence MIT"
      ]
    },
    "faq": {
      "label": "L'essentiel",
      "h2": [
        "Questions ?",
        "Réponses."
      ],
      "items": [
        [
          "Combien coûte S.O.K ?",
          "Rien. S.O.K est gratuit et open source, sous licence MIT. Pas d'abonnement, pas de version payante."
        ],
        [
          "Faut-il des clés pour les bases ?",
          "Presque jamais. Films, séries, musique et livres marchent tout de suite : TMDB et TheTVDB ont une clé intégrée, MusicBrainz, Deezer et Open Library n'en demandent pas. Seuls les jeux et les BD demandent une clé gratuite (IGDB ou RAWG, Comic Vine), et le guide explique où la créer."
        ],
        [
          "Et s'il ne reconnaît pas un fichier ?",
          "Il le laisse où il est, sans le renommer. Vous pouvez le chercher vous-même dans l'appli et choisir la bonne œuvre."
        ],
        [
          "Puis-je choisir la forme des noms ?",
          "Oui. Chaque type de média a son format dans les réglages, par exemple <code>{title} ({year})</code> pour les films. Les formats par défaut suivent ce qu'attendent Plex, Jellyfin et Kodi."
        ],
        [
          "Le serveur range-t-il sans me demander ?",
          "Seulement si vous l'activez. Le rangement automatique est éteint au départ ; une fois allumé, il passe sur vos dossiers toutes les 5 minutes, et tout reste annulable depuis l'historique."
        ],
        [
          "Dans quelles langues ?",
          "Huit : Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "Votre médiathèque,",
        "rangée."
      ],
      "yours": "votre système",
      "ways": "Toutes les façons d'installer S.O.K",
      "nas": "Sur un NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Installateur",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "interface web"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Chaque chose",
      "à sa place."
    ],
    "chapters": [
      "Séries",
      "Films",
      "Formats",
      "Bases",
      "Et aussi"
    ],
    "basesLabel": "Les bases",
    "restLabel": "Le reste",
    "h2": [
      [
        "Les séries, rangées",
        "par série et par saison."
      ],
      [
        "Les films, renommés",
        "en un seul lot."
      ],
      [
        "Vos noms,",
        "vos règles."
      ],
      [
        "Des métadonnées issues",
        "de bases de référence."
      ]
    ],
    "reads": "Il lit aussi",
    "batch": {
      "count": "12 films",
      "status": "11 prêts · 1 à choisir",
      "ask": "Plusieurs films portent ce titre : à choisir.",
      "more": "+ 9 autres",
      "button": "Renommer les 11 prêts"
    },
    "fmt": {
      "cap": "Format des films",
      "where": "Réglages",
      "try": "Essayez : le nom change pendant que vous tapez."
    }
  },
};

export default fr;
