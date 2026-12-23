import type { Dict } from './en';

const pl: Dict = {
  meta: {
    title: 'S.O.K - Darmowy organizer multimediów dla Plex, Jellyfin i Kodi',
    description:
      'S.O.K to darmowa aplikacja open source dla Windows, macOS i Linux, która zmienia nazwy filmów, seriali, muzyki, książek i gier oraz porządkuje je w czystą bibliotekę.',
    imageAlt: 'S.O.K - Storage Organisation Kit, darmowy organizer multimediów',
    schemaDescription:
      'Darmowa aplikacja open source dla Windows, macOS i Linux, która rozpoznaje filmy, seriale, muzykę, książki i gry, zmienia ich nazwy i porządkuje je w bibliotekę zgodną z Plex, Jellyfin i Kodi.',
  },
  home: {
    title: 'S.O.K - Darmowy organizer multimediów dla Plex, Jellyfin i Kodi',
    description:
      'Automatyczna zmiana nazw i porządkowanie filmów, seriali, muzyki, książek i gier. S.O.K to darmowa aplikacja open source dla Windows, macOS i Linux, która tworzy czystą bibliotekę dla Plex, Jellyfin i Kodi.',
  },
  features: {
    title: 'Funkcje - S.O.K, organizer multimediów',
    description:
      'Porządkowanie odcinków w folderach sezonów, zbiorcza zmiana nazw filmów, własne formaty nazw i metadane z TMDB, TheTVDB i innych źródeł. Wszystko, co potrafi S.O.K.',
    heading: 'Funkcje',
    intro:
      'S.O.K rozpoznaje pliki multimedialne, nadaje im czyste nazwy i porządkuje je w bibliotekę, którą rozumieją serwery multimediów.',
    before: 'Przed',
    after: 'Po',
    formatsAnchor: 'nazwy-plików',
    highlights: [
      {
        title: 'Seriale uporządkowane według serii i sezonów',
        text: 'Wystarczy upuścić folder z odcinkami: S.O.K rozpoznaje serial, pobiera tytuły odcinków i przenosi każdy plik do folderu jego sezonu. Odczytuje nazwy w stylu S01E02, 1x02 i „Season 1 Episode 2”.',
        after: 'Breaking Bad/Sezon 1/Breaking Bad S01E02 Ptaszek w klatce.mkv',
        link: 'Porządkowanie seriali',
      },
      {
        title: 'Filmy przemianowane za jednym razem',
        text: 'Można dodać dziesiątki filmów naraz. S.O.K wyszukuje każdy z nich, oznacza pliki gotowe i pozwala wybrać właściwy wynik, gdy kilka filmów ma ten sam tytuł.',
        after: 'Incepcja (2010).mkv',
        link: 'Zbiorcza zmiana nazw filmów',
      },
      {
        title: 'Państwa nazwy, Państwa zasady',
        text: 'Format nazw zmienia się za pomocą prostych zmiennych, takich jak {title}, {year}, {season}, {episode} czy {quality}. Z formatem {title} ({year}) [{quality}] plik 2160p staje się:',
        after: 'Diuna (2021) [4K].mkv',
        link: 'Dostosowanie formatów',
      },
    ],
    providersText:
      'Tytuły, lata, nazwy odcinków i grafiki pochodzą z referencyjnych baz danych dla każdego typu multimediów. Preferowane źródło można wybrać w ustawieniach.',
    providers: { video: 'Filmy i seriale', music: 'Muzyka', books: 'Książki', games: 'Gry' },
    providersNote:
      'Muzyka, książki i gry również są porządkowane: albumy w folderach wykonawcy i albumu, książki w folderach autora, a każda gra we własnym folderze. Więcej w <a href="/guide/music-books-games">przewodniku</a>.',
    extrasTitle: 'A także',
    extras: [
      {
        title: 'Gotowy na serwery multimediów',
        text: 'Nazwy folderów i plików są zgodne z konwencjami Plex, Jellyfin i Kodi, więc biblioteka jest rozpoznawana od razu.',
      },
      {
        title: 'Bez konfiguracji',
        text: 'TMDB i TheTVDB działają od razu dzięki wbudowanemu kluczowi. Nie trzeba zakładać konta.',
      },
      {
        title: 'Pliki zostają u Państwa',
        text: 'Pliki nigdy nie opuszczają komputera. Aby je rozpoznać, S.O.K wysyła do baz metadanych tylko zapytania, na przykład tytuł.',
      },
      {
        title: 'Podgląd przed zatwierdzeniem',
        text: 'Widać obecną i nową nazwę każdego pliku przed potwierdzeniem. Zmiana zdania? Zmianę nazw można cofnąć na stronie Historia.',
      },
      {
        title: '8 języków',
        text: 'Angielski, francuski, niemiecki, hiszpański, włoski, portugalski, rosyjski i polski, łącznie z nazwami folderów sezonów.',
      },
      {
        title: 'Także na serwerze NAS',
        text: 'S.O.K Server to obraz Docker z interfejsem webowym: sam porządkuje nowe pobrane pliki, używając twardych dowiązań, więc torrenty nadal są udostępniane.',
      },
      {
        title: 'Darmowy i open source',
        text: 'Wydany na licencji MIT. Kod jest na GitHubie.',
      },
    ],
    ctaTitle: 'Gotowi uporządkować bibliotekę?',
    ctaDownload: 'Pobierz S.O.K',
    ctaGuide: 'Przeczytaj przewodnik',
  },
  download: {
    titleAll: 'Pobierz S.O.K dla Windows, macOS i Linux - Darmowy organizer multimediów',
    titleNoLinux: 'Pobierz S.O.K dla Windows i macOS - Darmowy organizer multimediów',
    description:
      'S.O.K dla Windows 10 i 11 (64-bit), macOS (Apple Silicon){linux}. Darmowy i open source: zmiana nazw i porządkowanie filmów, seriali i całej biblioteki multimediów w kilku kliknięciach.',
    descriptionLinux: ' i Linux (AppImage)',
    heading: 'Pobierz S.O.K',
    intro1: 'Porządek w bibliotece multimediów już dziś.',
    intro2: 'Proszę wybrać system poniżej.',
    windowsVersions: 'Windows 10/11 (64-bit)',
    macVersions: 'Apple Silicon (M1 lub nowszy)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, na serwer NAS',
    downloadExe: 'Pobierz plik .exe',
    downloadDmg: 'Pobierz plik .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Kliknięcie kopiuje',
    copied: 'Skopiowano',
    copyFailed: 'Proszę zaznaczyć polecenie, aby je skopiować',
    installGuide: 'Instrukcja instalacji',
    tryDemo: 'Wypróbuj demo',
    macNote:
      'Pierwsze uruchomienie na Macu: macOS blokuje aplikacje niezidentyfikowanych deweloperów. <a href="/guide/getting-started#macos">Jak otworzyć S.O.K</a>.',
    linuxNote:
      'W systemie Linux należy wybrać AppImage dla swojego procesora i zezwolić na uruchamianie go jako programu. <a href="/guide/getting-started#linux">Jak uruchomić S.O.K</a>.',
    archiveNote: 'Szukają Państwo starszej wersji? <a href="/releases">Archiwum wersji</a>.',
    others: "Inne sposoby instalacji S.O.K",
  },
  releases: {
    title: 'Archiwum wersji - S.O.K',
    description:
      'Wszystkie opublikowane wersje S.O.K dla Windows, macOS i Linux, z informacjami o wydaniu i linkami do pobrania.',
    heading: 'Archiwum wersji',
    intro: 'Wszystkie opublikowane wersje S.O.K. Najnowsza wersja jest na <a href="/download">stronie pobierania</a>.',
    unavailable:
      'Historia wersji jest chwilowo niedostępna. Wszystkie wersje są na <a href="https://github.com/opalehq/S.O.K/releases">GitHubie</a>.',
    version: 'Wersja {version}',
    latest: 'Najnowsza',
    notes: 'Informacje o wydaniu',
    noInstaller: 'Brak instalatora',
    cols: ["Wersja", "Data", "Pobieranie"],
  },
  roadmap: {
    title: 'Plan rozwoju - S.O.K',
    description:
      'Co jest dostępne, w toku i planowane w S.O.K, darmowym organizerze filmów, seriali, muzyki, książek i gier.',
    heading: 'Plan rozwoju',
    h1: ["Plan", "rozwoju."],
    lead: "Co jest dostępne, w toku i planowane dla S.O.K.",
    available: 'Dostępne',
    next: 'Wkrótce',
    later: 'Później',
    availableItems: [
      "Filmy, seriale, muzyka, książki i gry, rozpoznawane automatycznie",
      "Aplikacje dla Windows, macOS (Apple Silicon) i Linuxa, z wbudowanymi aktualizacjami",
      "Niezawodny status „Gotowe” i historia z cofaniem; przenoszenie, twarde dowiązanie lub kopia, a napisy idą za swoim wideo",
      "S.O.K Server: obraz Docker z interfejsem webowym, który sam porządkuje nowe pliki i powiadamia Discord, Jellyfin, Plex, webhook lub skrypt",
      "Demo S.O.K Server na żywo na stronie",
      "Napisy: ich język odczytywany z tekstu, a napisy z folderu Subs przemianowywane razem z wideo",
      "S.O.K Server: nowe sezony trafiają do serialu, który już jest w bibliotece; wideo, także AVI, konwertowane do MKV, z językami ścieżek i informacjami zapisanymi w plikach",
      "Przegląd biblioteki: brakujące odcinki, utwory i tomy, duplikaty, pliki niezgodne z wybranymi nazwami, puste foldery, podejrzane FLAC; nic się nie przenosi bez zgody",
      "Komiksy i mangi (CBZ, CBR, CB7) razem z książkami oraz serie książek odczytywane z plików: jeden folder na serię, tom po tomie",
      "Porządkowanie wszystkiego, co gotowe, za jednym razem z ekranu głównego (⇧⌘R / Ctrl+Shift+R) i biblioteka w skrócie",
      "Muzyka: tagi i okładka zapisywane w plikach",
      "Film lub odcinek zastępowany lepszą wersją",
      "S.O.K Server: pobieranie plików z seedboxa przez SFTP, FTPS lub FTP",
      "S.O.K Server: powiadomienia do ntfy, Gotify, Telegrama, e-maila i usług Apprise, z podsumowaniami i godzinami ciszy",
      "S.O.K Server: brakujące napisy pobierane lub dodawane z biblioteki, obok wideo albo w pliku MKV",
      "S.O.K Server: cała biblioteka w postaci plakatów i pliki z nazwami zmienianymi ręcznie",
      "S.O.K Server: pobrany plik porządkowany, gdy tylko klient torrent zgłosi zakończenie",
      "FLAC zastępowany plikiem o wyższej rzeczywistej rozdzielczości, a podejrzany FLAC oznaczony na stronie Historia",
      "Filmy: edycje i części filmu zachowane w jego nazwie",
    ],
    nextItems: [
      "Aplikacja mobilna dla S.O.K Server",
      "Konwersja wideo do 10 bitów lub AV1",
      "Muzyka: MP3 zastępowane tym samym utworem o wyższym bitrate",
      "S.O.K Server: dostawa z Fret porządkowana, gdy tylko dotrze",
    ],
    laterItems: [
      "S.O.K Server: kilka seedboxów",
      "Kilka folderów docelowych dla każdego typu w aplikacji oraz dla komiksów w S.O.K Server",
      "Emby i Kodi odświeżane po sortowaniu",
      "Audiobooki (M4B, MP3 po rozdziałach), porządkowane dla Audiobookshelf",
      "Dodatki do filmów i seriali (kulisy, usunięte sceny, zwiastuny) w folderach, które czytają Plex i Jellyfin",
      "Teksty utworów, zsynchronizowane (.lrc)",
      "Wiersz poleceń: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'Przewodnik',
    description: 'Jak zainstalować S.O.K i uporządkować bibliotekę multimediów.',
    titleSuffix: '{title} - Przewodnik S.O.K',
    heading: 'Przewodnik',
    intro:
      'Wszystko, czego potrzeba, aby zainstalować S.O.K i uporządkować bibliotekę multimediów. Pierwszy raz? Najlepiej zacząć od strony <a href="/guide/getting-started">Pierwsze kroki</a>.',
    overview: 'Spis treści',
    label: 'Przewodnik',
    previous: '← Poprzednia',
    next: 'Następna →',
    onThisPage: "Na tej stronie",
  },
  notFound: {
    title: 'Nie znaleziono strony - S.O.K',
    description: 'Ta strona nie istnieje.',
    heading: 'Ten plik zgubił się w bałaganie',
    text: 'Szukana strona nie istnieje lub została przeniesiona. Nawet S.O.K nie uporządkuje czegoś, czego nie ma.',
    home: 'Wróć na stronę główną',
    guide: 'Przeczytaj przewodnik',
  },
  chrome: {
    "home": "S.O.K, strona główna",
    "media": "Media",
    "features": "Funkcje",
    "guide": "Przewodnik",
    "resources": "Zasoby",
    "download": "Pobierz",
    "language": "Język",
    "github": "Kod na GitHubie",
    "openMenu": "Otwórz menu",
    "closeMenu": "Zamknij menu",
    "menu": "Menu główne",
    "chapters": "Rozdziały",
    "languages": "Języki",
    "mediaWords": [
      "Filmy",
      "Seriale",
      "Muzyka",
      "Książki",
      "Gry"
    ],
    "dl": {
      "yours": "Wykryty system",
      "mac": "Dla Maców z Apple Silicon.",
      "win": "Instalator dla Windows 10 i 11.",
      "linux": "AppImage, bez instalacji.",
      "nasTitle": "Na serwerze NAS",
      "nas": "S.O.K porządkuje sam i powiadamia Jellyfin.",
      "demoTitle": "Bez instalowania czegokolwiek",
      "demo": "Demo działa w przeglądarce.",
      "tryDemo": "Wypróbuj demo",
      "allVersions": "Wszystkie wersje"
    },
    "res": {
      "learn": "Nauka",
      "develop": "Rozwój",
      "follow": "Śledzenie",
      "guideSub": "Instalacja, ustawienia, porządki",
      "formats": "Nazwy plików",
      "formatsSub": "Każda nazwa po swojemu",
      "featuresSub": "Wszystko, co robi S.O.K",
      "docs": "Docs",
      "docsSub": "Dokumentacja API Pythona",
      "source": "Kod źródłowy",
      "sourceSub": "GitHub, licencja MIT",
      "issues": "Zgłoś problem",
      "issuesSub": "Zgłoszenia na GitHubie",
      "roadmap": "Plan rozwoju",
      "roadmapSub": "Co będzie dalej",
      "releases": "Wersje",
      "releasesSub": "Informacje o każdej wersji",
      "downloadAll": "Pobieranie",
      "downloadSub": "Wszystkie pliki, wszystkie systemy",
      "team": "S.O.K to projekt Opale."
    },
    "sheet": {
      "featuresSmall": "5 rodzajów mediów",
      "guideSmall": "8 języków",
      "downloadSmall": "4 sposoby",
      "demo": "Demo",
      "releasesSmall": "historia",
      "teamLine": "Projekt Opale"
    },
    "foot": {
      "tagline": "Filmy, seriale, muzyka, książki i gry, uporządkowane dla Plex, Jellyfin i Kodi.",
      "team": "Projekt Opale",
      "help": "Pomoc",
      "code": "Kod",
      "nas": "Na serwerze NAS",
      "demo": "Demo",
      "license": "Licencja MIT",
      "credits": "© {year} Opale. Plakaty i opisy pochodzą z TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine i IGDB. S.O.K nie jest wspierany ani certyfikowany przez te serwisy."
    }
  },
  landing: {
    "label": "Darmowy i otwartoźródłowy",
    "h1": [
      "Biblioteka multimediów",
      "w porządku."
    ],
    "lead": "Filmy, seriale, muzyka, książki i gry, nazwane i ułożone dla Plex, Jellyfin i Kodi.",
    "downloadMac": "Pobierz dla macOS",
    "tryDemo": "Wypróbuj demo",
    "also": "Także dla Windows, Linuxa i jako obraz Dockera.",
    "wallLabel": "Kilka dzieł z biblioteki uporządkowanej przez S.O.K",
    "was": "było",
    "chapters": [
      "Media",
      "Porządkowanie",
      "Aplikacja",
      "Prywatność",
      "Pytania"
    ],
    "libs": {
      "label": "Media",
      "h2": [
        "Pięć bibliotek.",
        "Jedna aplikacja."
      ],
      "p": "Każdy rodzaj mediów układa się po swojemu. S.O.K zna każdy z nich.",
      "tabs": "Rodzaje mediów",
      "recognized": "Rozpoznane dzięki {bases}",
      "notes": [
        "Napisy idą za swoim filmem.",
        "Jeden folder na sezon, każdy odcinek z tytułem.",
        "Jeden folder na album, utwory po kolei.",
        "Jeden folder na autora, polskie znaki na swoim miejscu.",
        "Jeden folder na konsolę."
      ]
    },
    "sorting": {
      "label": "Porządkowanie",
      "h2": [
        "Co przychodzi w bałaganie,",
        "wraca na swoje miejsce."
      ],
      "steps": [
        "Odczyt",
        "Rozpoznanie",
        "Ułożenie"
      ],
      "caps": [
        "Pliki takie, jakie przychodzą, z nieczytelnymi nazwami.",
        "Odczytuje każdą nazwę, zostawia tytuł, rok, odcinek i pomija resztę: 1080p, BluRay, x264…",
        "Szuka każdego dzieła w TMDB, MusicBrainz, IGDB… i ocenia swoją pewność {gauge}.",
        "Każdy plik trafia do swojego folderu, w formacie, którego oczekują Plex, Jellyfin i Kodi.",
        "<b>{filed} ułożonych, 1 pozostawiony.</b> Nieznane wideo zostaje tam, gdzie jest: w razie wątpliwości niczego nie rusza."
      ],
      "files": "plików: {n}",
      "read": "odczytane",
      "found": "rozpoznane",
      "filed": "ułożone",
      "left": "pozostawiony",
      "leftGroup": "Pozostawione",
      "unknown": "Nie znaleziono: zostaje na miejscu.",
      "field": "Piętnaście plików uporządkowanych przez S.O.K"
    },
    "doubt": {
      "label": "Zaufanie",
      "h2": [
        "Mówi,",
        "kiedy ma wątpliwości."
      ],
      "p": "Każdy plik dostaje ocenę w skali do pięciu. Gdy nazwa nie wystarcza, S.O.K pokazuje możliwe dzieła i czeka na wybór.",
      "noYear": "Brak roku w nazwie. Do sprawdzenia.",
      "picked": "wybrany",
      "pick": "wybierz"
    },
    "preview": {
      "label": "Podgląd",
      "h2": [
        "Nic się nie rusza",
        "bez zatwierdzenia."
      ],
      "p": "Każda nazwa widoczna przed i po. Jeden przycisk układa całą partię.",
      "cap": "9 filmów do ułożenia.",
      "more": "+ 6 kolejnych",
      "button": "Ułóż 9 filmów"
    },
    "history": {
      "label": "Historia",
      "h3": [
        "Pomyłka?",
        "Cofnięta."
      ],
      "p": "Ostatnie 100 porządków zostaje w historii. Plik albo cała partia odzyskuje dawną nazwę, w dawnym miejscu.",
      "rows": [
        [
          "Ułożono 9 filmów",
          "Dziś, 14:02"
        ],
        [
          "3 odcinki Breaking Bad",
          "Dziś, 11:40"
        ],
        [
          "Random Access Memories, 13 utworów",
          "Wczoraj, 21:15"
        ]
      ],
      "undo": "Cofnij",
      "undone": "cofnięto"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "Na serwerze NAS",
        "porządkuje sam."
      ],
      "p": "Pilnuje folderów, układa nowe pliki i powiadamia Jellyfin lub Discord. Ten sam S.O.K, w obrazie Dockera, z interfejsem webowym.",
      "tbar": "Obserwowane foldery",
      "info": "/downloads · co 5 min · powiadamia Jellyfin, Discord",
      "verbs": [
        "przegląd",
        "nowy",
        "rozpoznany",
        "ułożony",
        "ułożone",
        "powiadomiono"
      ],
      "nothing": "nic nowego",
      "episode": "Severance, sezon 1, odcinek 1",
      "others": "5 innych plików · 0 błędów",
      "told": "Jellyfin, biblioteka aktualna · Discord",
      "image": "obraz",
      "port": "port",
      "data": "dane"
    },
    "privacy": {
      "label": "Prywatność",
      "h2": [
        "Pliki",
        "zostają w domu."
      ],
      "intro": "Oto wszystko, co opuszcza komputer, by ułożyć jeden film. Nic więcej.",
      "aria": "Co wysyła S.O.K",
      "toSort": "Do ułożenia",
      "rows": [
        [
          "Tytuł „Inception”, w języku interfejsu.",
          "przy każdym wyszukiwaniu"
        ],
        [
          "Plakat, by położyć go obok filmu.",
          "po włączeniu"
        ],
        [
          "„Czy jest nowa wersja?”",
          "przy starcie · można wyłączyć"
        ]
      ],
      "sent": "wysłane",
      "received": "odebrane",
      "never": "Nigdy",
      "neverText": "plik, jego pełna nazwa, jego ścieżka, zawartość biblioteki.",
      "pledges": [
        "Bez konta",
        "Bez telemetrii",
        "Bez reklam",
        "Otwarty kod, licencja MIT"
      ]
    },
    "faq": {
      "label": "Najważniejsze",
      "h2": [
        "Pytania?",
        "Odpowiedzi."
      ],
      "items": [
        [
          "Ile kosztuje S.O.K?",
          "Nic. S.O.K jest darmowy i otwartoźródłowy, na licencji MIT. Bez abonamentu, bez płatnej wersji."
        ],
        [
          "Czy bazy wymagają kluczy?",
          "Prawie nigdy. Filmy, seriale, muzyka i książki działają od razu: TMDB i TheTVDB mają wbudowany klucz, a MusicBrainz, Deezer i Open Library go nie wymagają. Tylko gry i komiksy potrzebują darmowego klucza (IGDB lub RAWG, Comic Vine), a przewodnik wyjaśnia, gdzie go założyć."
        ],
        [
          "A jeśli nie rozpozna pliku?",
          "Zostawia go tam, gdzie jest, bez zmiany nazwy. Można go samemu wyszukać w aplikacji i wybrać właściwe dzieło."
        ],
        [
          "Czy mogę wybrać postać nazw?",
          "Tak. Każdy rodzaj mediów ma swój format w ustawieniach, na przykład <code>{title} ({year})</code> dla filmów. Domyślne formaty odpowiadają temu, czego oczekują Plex, Jellyfin i Kodi."
        ],
        [
          "Czy serwer porządkuje bez pytania?",
          "Tylko po włączeniu. Automatyczne porządkowanie jest na początku wyłączone; po włączeniu przegląda foldery co 5 minut, a wszystko można cofnąć w historii."
        ],
        [
          "W jakich językach?",
          "W ośmiu: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "Biblioteka multimediów",
        "w porządku."
      ],
      "yours": "wykryty system",
      "ways": "Wszystkie sposoby instalacji S.O.K",
      "nas": "Na serwerze NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Instalator",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "interfejs webowy"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Wszystko",
      "na swoim miejscu."
    ],
    "chapters": [
      "Seriale",
      "Filmy",
      "Formaty",
      "Bazy",
      "Ponadto"
    ],
    "basesLabel": "Bazy danych",
    "restLabel": "Reszta",
    "h2": [
      [
        "Seriale ułożone",
        "według serialu i sezonu."
      ],
      [
        "Filmy przemianowane",
        "w jednej partii."
      ],
      [
        "Własne nazwy,",
        "własne zasady."
      ],
      [
        "Metadane",
        "z uznanych baz."
      ]
    ],
    "reads": "Odczytuje też",
    "batch": {
      "count": "12 filmów",
      "status": "11 gotowych · 1 do wyboru",
      "ask": "Kilka filmów ma ten tytuł: do wyboru.",
      "more": "+ 9 kolejnych",
      "button": "Zmień nazwy 11 gotowych"
    },
    "fmt": {
      "cap": "Format filmów",
      "where": "Ustawienia",
      "try": "Do wypróbowania: nazwa zmienia się w trakcie pisania."
    }
  },
};

export default pl;
