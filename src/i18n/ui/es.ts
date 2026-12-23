import type { Dict } from './en';

const es: Dict = {
  meta: {
    title: 'S.O.K - Organizador de medios gratuito para Plex, Jellyfin y Kodi',
    description:
      'S.O.K es una app gratuita y de código abierto para Windows, macOS y Linux que renombra y ordena sus películas, series, música, libros y juegos en una biblioteca limpia.',
    imageAlt: 'S.O.K - Storage Organisation Kit, el organizador de medios gratuito',
    schemaDescription:
      'App gratuita y de código abierto para Windows, macOS y Linux que identifica, renombra y ordena películas, series, música, libros y juegos en una biblioteca compatible con Plex, Jellyfin y Kodi.',
  },
  home: {
    title: 'S.O.K - Organizador de medios gratuito para Plex, Jellyfin y Kodi',
    description:
      'Renombre y ordene automáticamente sus películas, series, música, libros y juegos. S.O.K es una app gratuita y de código abierto para Windows, macOS y Linux que crea una biblioteca limpia para Plex, Jellyfin y Kodi.',
  },
  features: {
    title: 'Funciones - S.O.K, organizador de medios',
    description:
      'Ordene los episodios en carpetas de temporada, renombre películas por lotes, personalice el formato de los nombres y obtenga metadatos de TMDB, TheTVDB y más. Descubra todo lo que hace S.O.K.',
    heading: 'Funciones',
    intro:
      'S.O.K identifica sus archivos multimedia, les da nombres limpios y los ordena en una biblioteca que los servidores multimedia entienden.',
    before: 'Antes',
    after: 'Después',
    formatsAnchor: 'nombres-de-archivo',
    highlights: [
      {
        title: 'Series, ordenadas por serie y temporada',
        text: 'Suelte una carpeta de episodios: S.O.K reconoce la serie, descarga los títulos de los episodios y mueve cada archivo a la carpeta de su temporada. Lee nombres como S01E02, 1x02 y «Season 1 Episode 2».',
        after: 'Breaking Bad/Temporada 1/Breaking Bad S01E02 El gato está en la bolsa.mkv',
        link: 'Ordenar series',
      },
      {
        title: 'Películas, renombradas de una vez',
        text: 'Añada decenas de películas a la vez. S.O.K busca cada una, marca los archivos listos y le deja elegir el resultado correcto cuando varias películas tienen el mismo título.',
        after: 'Origen (2010).mkv',
        link: 'Renombrar películas por lotes',
      },
      {
        title: 'Sus nombres, sus reglas',
        text: 'Cambie el formato de los nombres con variables sencillas como {title}, {year}, {season}, {episode} o {quality}. Con el formato {title} ({year}) [{quality}], un archivo 2160p queda así:',
        after: 'Dune (2021) [4K].mkv',
        link: 'Personalizar los formatos',
      },
    ],
    providersText:
      'Los títulos, los años, los nombres de los episodios y las imágenes vienen de las bases de referencia de cada tipo de medio. Elija su fuente preferida en los ajustes.',
    providers: { video: 'Películas y series', music: 'Música', books: 'Libros', games: 'Juegos' },
    providersNote:
      'La música, los libros y los juegos también se ordenan: los álbumes en carpetas de artista y de álbum, los libros en carpetas de autor, y cada juego en su propia carpeta. Consulte la <a href="/guide/music-books-games">guía</a>.',
    extrasTitle: 'Y además',
    extras: [
      {
        title: 'Listo para los servidores multimedia',
        text: 'Los nombres de carpetas y archivos siguen las convenciones de Plex, Jellyfin y Kodi, así su biblioteca se reconoce al instante.',
      },
      {
        title: 'Sin configuración',
        text: 'TMDB y TheTVDB funcionan de inmediato con una clave integrada. No hace falta crear una cuenta.',
      },
      {
        title: 'Sus archivos son suyos',
        text: 'Sus archivos nunca salen de su equipo. Para identificarlos, S.O.K solo envía búsquedas, como un título, a las bases de metadatos.',
      },
      {
        title: 'Vista previa antes de confirmar',
        text: 'Vea el nombre actual y el nuevo de cada archivo y luego confirme. ¿Ha cambiado de idea? Deshaga el renombrado desde la página Historial.',
      },
      {
        title: '8 idiomas',
        text: 'Inglés, francés, alemán, español, italiano, portugués, ruso y polaco, hasta en los nombres de las carpetas de temporada.',
      },
      {
        title: 'También en un NAS',
        text: 'S.O.K Server es una imagen Docker con interfaz web: ordena sus nuevas descargas por sí solo, con enlaces duros, para que los torrents sigan compartiéndose.',
      },
      {
        title: 'Gratis y de código abierto',
        text: 'Publicado bajo la licencia MIT. El código está en GitHub.',
      },
    ],
    ctaTitle: '¿Listo para poner orden en su biblioteca?',
    ctaDownload: 'Descargar S.O.K',
    ctaGuide: 'Leer la guía',
  },
  download: {
    titleAll: 'Descargar S.O.K para Windows, macOS y Linux - Organizador de medios gratuito',
    titleNoLinux: 'Descargar S.O.K para Windows y macOS - Organizador de medios gratuito',
    description:
      'Descargue S.O.K para Windows 10 y 11 (64 bits), macOS (Apple Silicon){linux}. Gratis y de código abierto: renombre y ordene sus películas, series y su biblioteca multimedia en pocos clics.',
    descriptionLinux: ' y Linux (AppImage)',
    heading: 'Descargar S.O.K',
    intro1: 'Empiece hoy a ordenar su biblioteca multimedia.',
    intro2: 'Elija su sistema aquí abajo.',
    windowsVersions: 'Windows 10/11 (64 bits)',
    macVersions: 'Apple Silicon (M1 o posterior)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, para su NAS',
    downloadExe: 'Descargar el .exe',
    downloadDmg: 'Descargar el .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Haga clic para copiar',
    copied: 'Copiado',
    copyFailed: 'Seleccione el comando para copiarlo',
    installGuide: 'Guía de instalación',
    tryDemo: 'Probar la demo',
    macNote:
      'Primer inicio en Mac: macOS bloquea las apps de desarrolladores no identificados. <a href="/guide/getting-started#macos">Vea cómo abrir S.O.K</a>.',
    linuxNote:
      'En Linux, elija la AppImage de su procesador y permita que se ejecute como un programa. <a href="/guide/getting-started#linux">Vea cómo iniciar S.O.K</a>.',
    archiveNote: '¿Busca una versión anterior? <a href="/releases">Consulte el archivo de versiones</a>.',
    others: "Las otras maneras de instalar S.O.K",
  },
  releases: {
    title: 'Archivo de versiones - S.O.K',
    description:
      'Todas las versiones publicadas de S.O.K para Windows, macOS y Linux, con sus notas de versión y los enlaces de descarga.',
    heading: 'Archivo de versiones',
    intro: 'Todas las versiones publicadas de S.O.K. ¿Necesita la más reciente? <a href="/download">Vaya a la página de descarga</a>.',
    unavailable:
      'El historial de versiones no está disponible ahora mismo. Consulte todas las versiones en <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Versión {version}',
    latest: 'Última',
    notes: 'Notas de la versión',
    noInstaller: 'Sin instalador',
    cols: ["Versión", "Fecha", "Descargas"],
  },
  roadmap: {
    title: 'Hoja de ruta - S.O.K',
    description:
      'Lo que ya está disponible, en curso y previsto para S.O.K, el organizador de medios gratuito para películas, series, música, libros y juegos.',
    heading: 'Hoja de ruta del desarrollo',
    h1: ["Hoja de ruta", "del desarrollo."],
    lead: "Lo que está disponible, en curso y previsto para S.O.K.",
    available: 'Disponible',
    next: 'Próximamente',
    later: 'Más adelante',
    availableItems: [
      "Películas, series, música, libros y juegos, reconocidos automáticamente",
      "Apps para Windows, macOS (Apple Silicon) y Linux, con actualizaciones integradas",
      "Un estado «Listo» fiable y un historial con deshacer; mover, enlace duro o copia, y los subtítulos siguen a su vídeo",
      "S.O.K Server: una imagen Docker con interfaz web que ordena sola los archivos nuevos y avisa a Discord, Jellyfin, Plex, un webhook o un script",
      "Una demo en vivo de S.O.K Server en el sitio web",
      "Subtítulos: su idioma leído en su texto, y los de una carpeta Subs renombrados con su vídeo",
      "S.O.K Server: las nuevas temporadas se unen a la serie que ya está en su biblioteca; los vídeos, también los AVI, convertidos a MKV, con los idiomas de sus pistas y su información escrita dentro",
      "Una revisión de la biblioteca: episodios, pistas y tomos que faltan, duplicados, archivos que no siguen sus nombres, carpetas vacías, FLAC sospechosos; nada se mueve sin su acuerdo",
      "Cómics y manga (CBZ, CBR, CB7) junto a los libros, y las series de libros leídas en los archivos: una carpeta por serie, tomo a tomo",
      "Ordenar todo lo que está listo de una vez desde la pantalla de inicio (⇧⌘R / Ctrl+Mayús+R), y su biblioteca de un vistazo",
      "Música: etiquetas y portada escritas en los archivos",
      "Una película o un episodio reemplazados por una versión mejor",
      "S.O.K Server: traer las descargas de una seedbox por SFTP, FTPS o FTP",
      "S.O.K Server: notificaciones a ntfy, Gotify, Telegram, correo electrónico y los servicios de Apprise, con resúmenes y horas tranquilas",
      "S.O.K Server: los subtítulos que faltan descargados, o añadidos desde la biblioteca, junto al vídeo o dentro del MKV",
      "S.O.K Server: toda su biblioteca en pósteres, y archivos renombrados a mano",
      "S.O.K Server: una descarga ordenada en cuanto su cliente torrent dice que ha terminado",
      "Un FLAC reemplazado por otro de una resolución real más alta, y un FLAC sospechoso marcado en la página Historial",
      "Películas: las ediciones y las partes de una película conservadas en su nombre",
    ],
    nextItems: [
      "Una app móvil para S.O.K Server",
      "Vídeos convertidos a 10 bits o AV1",
      "Música: un MP3 reemplazado por la misma pista con una tasa de bits más alta",
      "S.O.K Server: una entrega de Fret ordenada en cuanto llega",
    ],
    laterItems: [
      "S.O.K Server: varias seedbox",
      "Varias carpetas de destino para cada tipo en la app, y para los cómics en S.O.K Server",
      "Emby y Kodi actualizados tras una ordenación",
      "Audiolibros (M4B, MP3 por capítulos), ordenados para Audiobookshelf",
      "Los extras de las películas y series (entre bastidores, escenas eliminadas, tráileres) puestos en las carpetas que leen Plex y Jellyfin",
      "Letras de las canciones, sincronizadas (.lrc)",
      "Una línea de comandos: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'Guía de uso',
    description: 'Aprenda a instalar y usar S.O.K para ordenar su biblioteca multimedia.',
    titleSuffix: '{title} - Guía de S.O.K',
    heading: 'Guía de uso',
    intro:
      'Todo lo necesario para instalar S.O.K y ordenar su biblioteca multimedia. ¿Es nuevo? Empiece por <a href="/guide/getting-started">Primeros pasos</a>.',
    overview: 'Índice',
    label: 'Guía de uso',
    previous: '← Anterior',
    next: 'Siguiente →',
    onThisPage: "En esta página",
  },
  notFound: {
    title: 'Página no encontrada - S.O.K',
    description: 'Esta página no existe.',
    heading: 'Este archivo se perdió en el desorden',
    text: 'La página que busca no existe o se ha movido. Ni siquiera S.O.K puede ordenar lo que no está.',
    home: 'Volver al inicio',
    guide: 'Leer la guía',
  },
  chrome: {
    "home": "S.O.K, inicio",
    "media": "Medios",
    "features": "Funciones",
    "guide": "Guía",
    "resources": "Recursos",
    "download": "Descargar",
    "language": "Idioma",
    "github": "Código en GitHub",
    "openMenu": "Abrir el menú",
    "closeMenu": "Cerrar el menú",
    "menu": "Menú principal",
    "chapters": "Capítulos",
    "languages": "Idiomas",
    "mediaWords": [
      "Películas",
      "Series",
      "Música",
      "Libros",
      "Juegos"
    ],
    "dl": {
      "yours": "Su sistema",
      "mac": "Para los Mac con Apple Silicon.",
      "win": "Un instalador para Windows 10 y 11.",
      "linux": "Una AppImage, sin instalación.",
      "nasTitle": "En un NAS",
      "nas": "S.O.K ordena solo y avisa a Jellyfin.",
      "demoTitle": "Sin instalar nada",
      "demo": "La demo funciona en su navegador.",
      "tryDemo": "Probar la demo",
      "allVersions": "Todas las versiones"
    },
    "res": {
      "learn": "Aprender",
      "develop": "Desarrollar",
      "follow": "Seguir",
      "guideSub": "Instalar, configurar, ordenar",
      "formats": "Nombres de archivo",
      "formatsSub": "Cada nombre, a su manera",
      "featuresSub": "Todo lo que hace S.O.K",
      "docs": "Docs",
      "docsSub": "Referencia de la API de Python",
      "source": "Código fuente",
      "sourceSub": "GitHub, licencia MIT",
      "issues": "Informar de un problema",
      "issuesSub": "Issues de GitHub",
      "roadmap": "Hoja de ruta",
      "roadmapSub": "Lo que viene después",
      "releases": "Versiones",
      "releasesSub": "Las notas de cada versión",
      "downloadAll": "Descarga",
      "downloadSub": "Todos los archivos, todos los sistemas",
      "team": "S.O.K es un proyecto de Opale."
    },
    "sheet": {
      "featuresSmall": "5 medios",
      "guideSmall": "8 idiomas",
      "downloadSmall": "4 maneras",
      "demo": "La demo",
      "releasesSmall": "historial",
      "teamLine": "Un proyecto de Opale"
    },
    "foot": {
      "tagline": "Películas, series, música, libros y juegos, ordenados para Plex, Jellyfin y Kodi.",
      "team": "Un proyecto de Opale",
      "help": "Ayuda",
      "code": "Código",
      "nas": "En un NAS",
      "demo": "La demo",
      "license": "Licencia MIT",
      "credits": "© {year} Opale. Los pósteres y las fichas proceden de TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine e IGDB. S.O.K no está respaldado ni certificado por estos servicios."
    }
  },
  landing: {
    "label": "Gratis y de código abierto",
    "h1": [
      "Su biblioteca multimedia,",
      "ordenada."
    ],
    "lead": "Películas, series, música, libros y juegos, nombrados y clasificados para Plex, Jellyfin y Kodi.",
    "downloadMac": "Descargar para macOS",
    "tryDemo": "Probar la demo",
    "also": "También para Windows, Linux y como imagen Docker.",
    "wallLabel": "Algunas obras de una biblioteca ordenada por S.O.K",
    "was": "era",
    "chapters": [
      "Medios",
      "Orden",
      "La app",
      "Privacidad",
      "Preguntas"
    ],
    "libs": {
      "label": "Los medios",
      "h2": [
        "Cinco bibliotecas.",
        "Una sola app."
      ],
      "p": "Cada tipo de medio se ordena a su manera. S.O.K conoce cada una.",
      "tabs": "Tipos de medios",
      "recognized": "Reconocido con {bases}",
      "notes": [
        "Los subtítulos siguen a su película.",
        "Una carpeta por temporada, cada episodio con su título.",
        "Una carpeta por álbum, las pistas en orden.",
        "Una carpeta por autor, los acentos en su sitio.",
        "Una carpeta por consola."
      ]
    },
    "sorting": {
      "label": "El orden",
      "h2": [
        "Lo que llega desordenado",
        "vuelve a su sitio."
      ],
      "steps": [
        "Leer",
        "Reconocer",
        "Ordenar"
      ],
      "caps": [
        "Archivos tal como llegan, con nombres ilegibles.",
        "Lee cada nombre, conserva el título, el año, el episodio, y deja el resto: 1080p, BluRay, x264…",
        "Busca cada obra en TMDB, MusicBrainz, IGDB… y anota su certeza {gauge}.",
        "Cada archivo va a su carpeta, en el formato que esperan Plex, Jellyfin y Kodi.",
        "<b>{filed} ordenados, 1 sin tocar.</b> Un vídeo desconocido se queda donde está: ante la duda, no toca nada."
      ],
      "files": "{n} archivos",
      "read": "leídos",
      "found": "reconocidos",
      "filed": "ordenados",
      "left": "sin tocar",
      "leftGroup": "Sin tocar",
      "unknown": "No encontrado: se queda donde está.",
      "field": "Quince archivos ordenados por S.O.K"
    },
    "doubt": {
      "label": "La confianza",
      "h2": [
        "Le avisa",
        "cuando duda."
      ],
      "p": "Cada archivo recibe una nota sobre cinco. Cuando el nombre no basta, S.O.K le muestra las obras posibles y espera su elección.",
      "noYear": "Ningún año en el nombre. Por comprobar.",
      "picked": "elegido",
      "pick": "elegir"
    },
    "preview": {
      "label": "La vista previa",
      "h2": [
        "Nada se mueve",
        "sin usted."
      ],
      "p": "Ve cada nombre antes y después. Un solo botón ordena todo el lote.",
      "cap": "9 películas por ordenar.",
      "more": "+ 6 más",
      "button": "Ordenar 9 películas"
    },
    "history": {
      "label": "El historial",
      "h3": [
        "¿Un error?",
        "Deshecho."
      ],
      "p": "Sus 100 últimos ordenamientos quedan en el historial. Un archivo o todo un lote recupera su nombre anterior, en su sitio anterior.",
      "rows": [
        [
          "9 películas ordenadas",
          "Hoy, 14:02"
        ],
        [
          "3 episodios de Breaking Bad",
          "Hoy, 11:40"
        ],
        [
          "Random Access Memories, 13 pistas",
          "Ayer, 21:15"
        ]
      ],
      "undo": "Deshacer",
      "undone": "deshecho"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "En su NAS,",
        "ordena solo."
      ],
      "p": "Vigila sus carpetas, ordena los archivos nuevos y avisa a Jellyfin o Discord. El mismo S.O.K, en una imagen Docker, con su interfaz web.",
      "tbar": "Carpetas vigiladas",
      "info": "/downloads · cada 5 min · avisa a Jellyfin, Discord",
      "verbs": [
        "pasada",
        "nuevo",
        "reconocido",
        "ordenado",
        "ordenado",
        "avisado"
      ],
      "nothing": "nada nuevo",
      "episode": "Severance, temporada 1, episodio 1",
      "others": "5 archivos más · 0 errores",
      "told": "Jellyfin, biblioteca al día · Discord",
      "image": "imagen",
      "port": "puerto",
      "data": "datos"
    },
    "privacy": {
      "label": "La privacidad",
      "h2": [
        "Sus archivos",
        "se quedan en casa."
      ],
      "intro": "Esto es todo lo que sale de su ordenador para ordenar una película. Nada más.",
      "aria": "Lo que envía S.O.K",
      "toSort": "Para ordenar",
      "rows": [
        [
          "El título «Inception», en su idioma.",
          "en cada búsqueda"
        ],
        [
          "El póster, para ponerlo junto a la película.",
          "si lo activa"
        ],
        [
          "«¿Hay una versión nueva?»",
          "al iniciar · desactivable"
        ]
      ],
      "sent": "enviado",
      "received": "recibido",
      "never": "Nunca",
      "neverText": "el archivo, su nombre completo, su ruta, el contenido de su biblioteca.",
      "pledges": [
        "Sin cuenta",
        "Sin telemetría",
        "Sin publicidad",
        "Código abierto, licencia MIT"
      ]
    },
    "faq": {
      "label": "Lo esencial",
      "h2": [
        "¿Preguntas?",
        "Respuestas."
      ],
      "items": [
        [
          "¿Cuánto cuesta S.O.K?",
          "Nada. S.O.K es gratis y de código abierto, con licencia MIT. Sin suscripción, sin versión de pago."
        ],
        [
          "¿Hacen falta claves para las bases?",
          "Casi nunca. Películas, series, música y libros funcionan de inmediato: TMDB y TheTVDB tienen una clave integrada, y MusicBrainz, Deezer y Open Library no la piden. Solo los juegos y los cómics necesitan una clave gratuita (IGDB o RAWG, Comic Vine), y la guía explica dónde crearla."
        ],
        [
          "¿Y si no reconoce un archivo?",
          "Lo deja donde está, sin cambiarle el nombre. Puede buscarlo usted mismo en la app y elegir la obra correcta."
        ],
        [
          "¿Puedo elegir la forma de los nombres?",
          "Sí. Cada tipo de medio tiene su formato en los ajustes, por ejemplo <code>{title} ({year})</code> para las películas. Los formatos por defecto siguen lo que esperan Plex, Jellyfin y Kodi."
        ],
        [
          "¿El servidor ordena sin preguntarme?",
          "Solo si lo activa. El orden automático está apagado al principio; una vez encendido, revisa sus carpetas cada 5 minutos, y todo se puede deshacer desde el historial."
        ],
        [
          "¿En qué idiomas?",
          "Ocho: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "Su biblioteca multimedia,",
        "ordenada."
      ],
      "yours": "su sistema",
      "ways": "Todas las maneras de instalar S.O.K",
      "nas": "En un NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Instalador",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "interfaz web"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Cada cosa",
      "en su sitio."
    ],
    "chapters": [
      "Series",
      "Películas",
      "Formatos",
      "Bases",
      "Y además"
    ],
    "basesLabel": "Las bases",
    "restLabel": "El resto",
    "h2": [
      [
        "Las series, ordenadas",
        "por serie y temporada."
      ],
      [
        "Las películas, renombradas",
        "en un solo lote."
      ],
      [
        "Sus nombres,",
        "sus reglas."
      ],
      [
        "Metadatos de",
        "bases de referencia."
      ]
    ],
    "reads": "También lee",
    "batch": {
      "count": "12 películas",
      "status": "11 listas · 1 por elegir",
      "ask": "Varias películas llevan este título: por elegir.",
      "more": "+ 9 más",
      "button": "Renombrar las 11 listas"
    },
    "fmt": {
      "cap": "Formato de películas",
      "where": "Ajustes",
      "try": "Pruébelo: el nombre cambia mientras escribe."
    }
  },
};

export default es;
