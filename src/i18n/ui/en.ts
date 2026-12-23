// The texts of the site in English: the reference of the other languages,
// which have the same keys (scripts/check-i18n.mjs). A text with a link is
// HTML: its addresses are those of the English site, localized when shown.

const en = {
  meta: {
    title: 'S.O.K - Free Media Organizer for Plex, Jellyfin & Kodi',
    description:
      'S.O.K is a free, open-source app for Windows, macOS and Linux that renames and organizes your movies, TV shows, music, books and games into a clean library.',
    imageAlt: 'S.O.K - Storage Organisation Kit, the free media organizer',
    schemaDescription:
      'Free, open-source app for Windows, macOS and Linux that identifies, renames and organizes movies, TV shows, music, books and games into a library compatible with Plex, Jellyfin and Kodi.',
  },
  home: {
    title: 'S.O.K - Free Media Organizer for Plex, Jellyfin & Kodi',
    description:
      'Rename and organize your movies, TV shows, music, books and games automatically. S.O.K is a free, open-source app for Windows, macOS and Linux that builds a clean library for Plex, Jellyfin and Kodi.',
  },
  features: {
    title: 'Features - S.O.K Media Organizer',
    description:
      'Rename TV episodes into season folders, batch rename movies, customize file name formats and fetch metadata from TMDB, TheTVDB and more. See everything S.O.K can do.',
    heading: 'Features',
    intro:
      'S.O.K identifies your media files, gives them clean names and sorts them into a library that media servers understand.',
    before: 'Before',
    after: 'After',
    // The id of the "Output formats" heading of the settings page of the guide.
    formatsAnchor: 'file-names',
    highlights: [
      {
        title: 'TV shows, sorted by series and season',
        text: 'Drop a folder of episodes: S.O.K recognizes the series, downloads the episode titles and moves every file into its season folder. It reads S01E02, 1x02 and "Season 1 Episode 2" style names.',
        after: "Breaking Bad/Season 1/Breaking Bad S01E02 Cat's in the Bag.mkv",
        link: 'Organize TV shows',
      },
      {
        title: 'Movies, renamed in one batch',
        text: 'Add dozens of movie files at once. S.O.K searches for each one, marks the files that are ready, and lets you pick the right match when several movies share a title.',
        after: 'Inception (2010).mkv',
        link: 'Batch rename movies',
      },
      {
        title: 'Your naming, your rules',
        text: 'Change the file name format with simple variables such as {title}, {year}, {season}, {episode} or {quality}. With the format {title} ({year}) [{quality}], a 2160p file becomes:',
        after: 'Dune (2021) [4K].mkv',
        link: 'Customize formats',
      },
    ],
    providersText:
      'Titles, years, episode names and artwork come from the reference databases of each media type. Choose your preferred source in the settings.',
    providers: { video: 'Movies & TV', music: 'Music', books: 'Books', games: 'Games' },
    providersNote:
      'Music, books and games are organized too: albums go into artist and album folders, books into author folders, and each game gets its own folder. See the <a href="/guide/music-books-games">guide</a>.',
    extrasTitle: 'And also',
    extras: [
      {
        title: 'Ready for media servers',
        text: 'Folder and file names follow the conventions of Plex, Jellyfin and Kodi, so your library is recognized right away.',
      },
      {
        title: 'No setup needed',
        text: 'TMDB and TheTVDB work out of the box with a built-in key. No account to create.',
      },
      {
        title: 'Your files stay yours',
        text: 'Your files never leave your computer. To identify them, S.O.K only sends search queries, such as a title, to the metadata databases.',
      },
      {
        title: 'Preview before you commit',
        text: 'See the current and new name of every file, then confirm. Changed your mind? Undo the rename from the History page.',
      },
      {
        title: '8 languages',
        text: 'English, French, German, Spanish, Italian, Portuguese, Russian and Polish, including season folder names.',
      },
      {
        title: 'On a NAS too',
        text: 'S.O.K Server is a Docker image with a web interface: it sorts your new downloads on its own, with hard links, so torrents keep seeding.',
      },
      {
        title: 'Free and open source',
        text: 'Released under the MIT license. The code is on GitHub.',
      },
    ],
    ctaTitle: 'Ready to clean up your library?',
    ctaDownload: 'Download S.O.K',
    ctaGuide: 'Read the guide',
  },
  download: {
    titleAll: 'Download S.O.K for Windows, macOS and Linux - Free Media Organizer',
    titleNoLinux: 'Download S.O.K for Windows and macOS - Free Media Organizer',
    description:
      'Download S.O.K for Windows 10 and 11 (64-bit), macOS (Apple Silicon){linux}. Free and open source: rename and organize your movies, TV shows and media library in a few clicks.',
    descriptionLinux: ' and Linux (AppImage)',
    heading: 'Download S.O.K',
    intro1: 'Start organizing your media library today.',
    intro2: 'Choose your platform below.',
    windowsVersions: 'Windows 10/11 (64-bit)',
    macVersions: 'Apple Silicon (M1 or later)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, for your NAS',
    downloadExe: 'Download .exe',
    downloadDmg: 'Download .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Click to copy',
    copied: 'Copied',
    copyFailed: 'Select the command to copy it',
    installGuide: 'Installation guide',
    tryDemo: 'Try the demo',
    macNote:
      'First launch on a Mac: macOS blocks apps from unidentified developers. <a href="/guide/getting-started#macos">See how to open S.O.K</a>.',
    linuxNote:
      'On Linux, pick the AppImage for your processor and allow it to run as a program. <a href="/guide/getting-started#linux">See how to start S.O.K</a>.',
    archiveNote: 'Looking for a previous build? <a href="/releases">Browse the release archive</a>.',
    others: "The other ways to install S.O.K",
  },
  releases: {
    title: 'Release Archive - S.O.K',
    description:
      'Every published version of S.O.K for Windows, macOS and Linux, with release notes and download links for past builds.',
    heading: 'Release Archive',
    intro: 'Every published version of S.O.K. Need the newest build? <a href="/download">Head to the download page</a>.',
    unavailable:
      'Release history is currently unavailable. Browse all versions on <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Version {version}',
    latest: 'Latest',
    notes: 'Release notes',
    noInstaller: 'No installer',
    cols: ["Version", "Date", "Downloads"],
  },
  roadmap: {
    title: 'Roadmap - S.O.K',
    description:
      'What is available, in progress and planned for S.O.K, the free media organizer for movies, TV shows, music, books and games.',
    heading: 'Development Roadmap',
    h1: ["Development", "roadmap."],
    lead: "What is available, in progress and planned for S.O.K.",
    available: 'Available',
    next: 'Next',
    later: 'Later',
    // Same content as the Roadmap section of the S.O.K README.
    availableItems: [
      "Movies, TV shows, music, books and games, recognized automatically",
      "Apps for Windows, macOS (Apple Silicon) and Linux, with built-in updates",
      "A reliable “Ready” status and a history with undo; move, hard link or copy, and subtitles follow their video",
      "S.O.K Server: a Docker image with a web interface that sorts new files on its own and tells Discord, Jellyfin, Plex, a webhook or a script",
      "A live demo of S.O.K Server on the site",
      "Subtitles: their language read from their text, and those of a Subs folder renamed with their video",
      "S.O.K Server: new seasons join the series already in your library; videos, AVI included, converted to MKV, with their track languages and their information written in",
      "A library check: missing episodes, tracks and volumes, duplicates, files that do not follow your names, empty folders, suspect FLAC; nothing moves before you say",
      "Comics and manga (CBZ, CBR, CB7) with books, and book series read from the files: one folder per series, volume by volume",
      "Sort everything ready in one go from the home screen (⇧⌘R / Ctrl+Shift+R), and your library at a glance",
      "Music: tags and cover written into the files",
      "A movie or an episode replaced with a better version",
      "S.O.K Server: fetch downloads from a seedbox over SFTP, FTPS or FTP",
      "S.O.K Server: notifications to ntfy, Gotify, Telegram, e-mail and the services of Apprise, with summaries and quiet hours",
      "S.O.K Server: missing subtitles downloaded, or added from the library, next to the video or inside the MKV",
      "S.O.K Server: your whole library as posters, and files renamed by hand",
      "S.O.K Server: a download sorted as soon as your torrent client says it is finished",
      "A FLAC replaced by one of a higher real resolution, and a suspect FLAC marked on the History page",
      "Movies: the editions and the parts of a movie kept in its name",
    ],
    nextItems: [
      "A mobile app for S.O.K Server",
      "Videos converted to 10-bit or AV1",
      "Music: an MP3 replaced by the same track at a higher bit rate",
      "S.O.K Server: a Fret delivery sorted as soon as it arrives",
    ],
    laterItems: [
      "S.O.K Server: several seedboxes",
      "Several destination folders for each type in the app, and for comics in S.O.K Server",
      "Emby and Kodi refreshed after a sort",
      "Audiobooks (M4B, MP3 by chapter), sorted for Audiobookshelf",
      "The extras of movies and TV shows (behind the scenes, deleted scenes, trailers) put in the folders Plex and Jellyfin read",
      "Lyrics of the tracks, synced (.lrc)",
      "A command line: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'User guide',
    description: 'Learn how to install and use S.O.K to organize your media library.',
    titleSuffix: '{title} - S.O.K Guide',
    heading: 'User guide',
    intro:
      'Everything you need to install S.O.K and organize your media library. New here? Start with <a href="/guide/getting-started">Getting started</a>.',
    overview: 'Overview',
    label: 'User guide',
    previous: '← Previous',
    next: 'Next →',
    onThisPage: "On this page",
  },
  notFound: {
    title: 'Page not found - S.O.K',
    description: 'This page does not exist.',
    heading: 'This file got lost in the mess',
    text: "The page you are looking for does not exist or has moved. Even S.O.K can't organize what isn't there.",
    home: 'Back to home',
    guide: 'Read the guide',
  },
  chrome: {
    "home": "S.O.K, home",
    "media": "Media",
    "features": "Features",
    "guide": "Guide",
    "resources": "Resources",
    "download": "Download",
    "language": "Language",
    "github": "Code on GitHub",
    "openMenu": "Open menu",
    "closeMenu": "Close menu",
    "menu": "Main menu",
    "chapters": "Chapters",
    "languages": "Languages",
    "mediaWords": [
      "Movies",
      "TV shows",
      "Music",
      "Books",
      "Games"
    ],
    "dl": {
      "yours": "Your system",
      "mac": "For Apple Silicon Macs.",
      "win": "An installer for Windows 10 and 11.",
      "linux": "An AppImage, nothing to install.",
      "nasTitle": "On a NAS",
      "nas": "S.O.K sorts on its own and tells Jellyfin.",
      "demoTitle": "Without installing anything",
      "demo": "The demo runs in your browser.",
      "tryDemo": "Try the demo",
      "allVersions": "All versions"
    },
    "res": {
      "learn": "Learn",
      "develop": "Develop",
      "follow": "Follow",
      "guideSub": "Install, set up, sort",
      "formats": "File names",
      "formatsSub": "Every name, your way",
      "featuresSub": "Everything S.O.K does",
      "docs": "Docs",
      "docsSub": "Python API reference",
      "source": "Source code",
      "sourceSub": "GitHub, MIT license",
      "issues": "Report a problem",
      "issuesSub": "GitHub issues",
      "roadmap": "Roadmap",
      "roadmapSub": "What comes next",
      "releases": "Releases",
      "releasesSub": "The notes of every version",
      "downloadAll": "Download",
      "downloadSub": "Every file, every system",
      "team": "S.O.K is an Opale project."
    },
    "sheet": {
      "featuresSmall": "5 media",
      "guideSmall": "8 languages",
      "downloadSmall": "4 ways",
      "demo": "The demo",
      "releasesSmall": "history",
      "teamLine": "An Opale project"
    },
    "foot": {
      "tagline": "Movies, TV shows, music, books and games, sorted for Plex, Jellyfin and Kodi.",
      "team": "An Opale project",
      "help": "Help",
      "code": "Code",
      "nas": "On a NAS",
      "demo": "The demo",
      "license": "MIT license",
      "credits": "© {year} Opale. Posters and details come from TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine and IGDB. S.O.K is not endorsed or certified by these services."
    }
  },
  landing: {
    "label": "Free and open source",
    "h1": [
      "Your media library,",
      "sorted."
    ],
    "lead": "Movies, TV shows, music, books and games, named and filed for Plex, Jellyfin and Kodi.",
    "downloadMac": "Download for macOS",
    "tryDemo": "Try the demo",
    "also": "Also for Windows, Linux and as a Docker image.",
    "wallLabel": "A few works from a library sorted by S.O.K",
    "was": "was",
    "chapters": [
      "Media",
      "Sorting",
      "The app",
      "Privacy",
      "Questions"
    ],
    "libs": {
      "label": "The media",
      "h2": [
        "Five libraries.",
        "One app."
      ],
      "p": "Each kind of media is filed its own way. S.O.K knows every one.",
      "tabs": "Media types",
      "recognized": "Recognized with {bases}",
      "notes": [
        "Subtitles follow their movie.",
        "One folder per season, each episode with its title.",
        "One folder per album, the tracks in order.",
        "One folder per author, accents back in place.",
        "One folder per console."
      ]
    },
    "sorting": {
      "label": "The sorting",
      "h2": [
        "What arrives in a mess",
        "goes back to its place."
      ],
      "steps": [
        "Read",
        "Recognize",
        "File"
      ],
      "caps": [
        "Files as they arrive, with unreadable names.",
        "It reads each name, keeps the title, the year, the episode, and drops the rest: 1080p, BluRay, x264…",
        "It looks up each work in TMDB, MusicBrainz, IGDB… and rates how sure it is {gauge}.",
        "Each file goes to its folder, in the format Plex, Jellyfin and Kodi expect.",
        "<b>{filed} filed, 1 left.</b> An unknown video stays where it is: when in doubt, it touches nothing."
      ],
      "files": "{n} files",
      "read": "read",
      "found": "recognized",
      "filed": "filed",
      "left": "left",
      "leftGroup": "Left",
      "unknown": "Not found: it stays where it is.",
      "field": "Fifteen files sorted by S.O.K"
    },
    "doubt": {
      "label": "Trust",
      "h2": [
        "It tells you",
        "when it is unsure."
      ],
      "p": "Every file gets a score out of five. When the name is not enough, S.O.K shows you the possible works and waits for your choice.",
      "noYear": "No year in the name. To check.",
      "picked": "picked",
      "pick": "pick"
    },
    "preview": {
      "label": "The preview",
      "h2": [
        "Nothing moves",
        "without you."
      ],
      "p": "You see every name before and after. One button files the whole batch.",
      "cap": "9 movies to file.",
      "more": "+ 6 more",
      "button": "File 9 movies"
    },
    "history": {
      "label": "The history",
      "h3": [
        "A mistake?",
        "Undone."
      ],
      "p": "Your last 100 sorts stay in the history. A file or a whole batch gets its old name back, in its old place.",
      "rows": [
        [
          "9 movies filed",
          "Today, 14:02"
        ],
        [
          "3 episodes of Breaking Bad",
          "Today, 11:40"
        ],
        [
          "Random Access Memories, 13 tracks",
          "Yesterday, 21:15"
        ]
      ],
      "undo": "Undo",
      "undone": "undone"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "On your NAS,",
        "it sorts on its own."
      ],
      "p": "It watches your folders, files the new ones and tells Jellyfin or Discord. The same S.O.K, in a Docker image, with its web interface.",
      "tbar": "Watched folders",
      "info": "/downloads · every 5 min · tells Jellyfin, Discord",
      "verbs": [
        "pass",
        "new",
        "recognized",
        "filed",
        "filed",
        "told"
      ],
      "nothing": "nothing new",
      "episode": "Severance, season 1, episode 1",
      "others": "5 more files · 0 errors",
      "told": "Jellyfin, library up to date · Discord",
      "image": "image",
      "port": "port",
      "data": "data"
    },
    "privacy": {
      "label": "Privacy",
      "h2": [
        "Your files",
        "stay with you."
      ],
      "intro": "Here is everything that leaves your computer to sort a movie. Nothing else.",
      "aria": "What S.O.K sends",
      "toSort": "To sort",
      "rows": [
        [
          "The title “Inception”, in your language.",
          "on every search"
        ],
        [
          "The poster, to put next to the movie.",
          "if you turn it on"
        ],
        [
          "“Is there a new version?”",
          "at launch · can be turned off"
        ]
      ],
      "sent": "sent",
      "received": "received",
      "never": "Never",
      "neverText": "the file, its full name, its path, what is in your library.",
      "pledges": [
        "No account",
        "No telemetry",
        "No ads",
        "Open code, MIT license"
      ]
    },
    "faq": {
      "label": "The essentials",
      "h2": [
        "Questions?",
        "Answers."
      ],
      "items": [
        [
          "How much does S.O.K cost?",
          "Nothing. S.O.K is free and open source, under the MIT license. No subscription, no paid version."
        ],
        [
          "Do the databases need keys?",
          "Hardly ever. Movies, TV shows, music and books work right away: TMDB and TheTVDB have a built-in key, and MusicBrainz, Deezer and Open Library need none. Only games and comics need a free key (IGDB or RAWG, Comic Vine), and the guide shows where to get it."
        ],
        [
          "What if it does not recognize a file?",
          "It leaves it where it is, without renaming it. You can look it up yourself in the app and pick the right work."
        ],
        [
          "Can I choose how names look?",
          "Yes. Each kind of media has its format in the settings, for example <code>{title} ({year})</code> for movies. The default formats follow what Plex, Jellyfin and Kodi expect."
        ],
        [
          "Does the server sort without asking me?",
          "Only if you turn it on. Automatic sorting is off at first; once on, it goes over your folders every 5 minutes, and everything can be undone from the history."
        ],
        [
          "In which languages?",
          "Eight: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "Your media library,",
        "sorted."
      ],
      "yours": "your system",
      "ways": "Every way to install S.O.K",
      "nas": "On a NAS",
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
          "web interface"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Everything",
      "in its right place."
    ],
    "chapters": [
      "TV shows",
      "Movies",
      "Formats",
      "Databases",
      "And also"
    ],
    "basesLabel": "The databases",
    "restLabel": "The rest",
    "h2": [
      [
        "TV shows, sorted",
        "by series and season."
      ],
      [
        "Movies, renamed",
        "in one batch."
      ],
      [
        "Your naming,",
        "your rules."
      ],
      [
        "Metadata from",
        "trusted databases."
      ]
    ],
    "reads": "It also reads",
    "batch": {
      "count": "12 movies",
      "status": "11 ready · 1 to pick",
      "ask": "Several movies share this title: to pick.",
      "more": "+ 9 more",
      "button": "Rename the 11 ready"
    },
    "fmt": {
      "cap": "Movie format",
      "where": "Settings",
      "try": "Try it: the name changes as you type."
    }
  },
};

export default en;
export type Dict = typeof en;
