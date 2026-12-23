---
title: Music, books and games
description: Rename and sort albums, tracks, books and games into a clean library.
order: 4
---

These pages work like the [Movies](/guide/movies) page: drop your files, check the list, choose the destination with **Change folder**, then click the key at the bottom (**Sort the tracks**, **Sort the books**, **Sort the games**). The items S.O.K is not sure of wait for your answer on the scene; **This is not it** and **Leave this file** work the same way.

> **Important:** by default, files are **moved**, not copied (see the file mode in [Settings → Behavior](/guide/settings#behavior)). You can undo a rename from the end of the page or from the [History](/guide/history) page.

## Music

**Supported formats:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

The **Music** page shows covers. Drop albums and single tracks together: the tracks of an album folder make one album, searched as an album, and a track on its own is searched as a track. The sentence under the title says how many albums it found (*In 2 albums.*).

Click a cover to see the album on the scene, with its tracks and their length. When S.O.K is not sure, the scene asks **Which one is it?**: search the album or the title, with the artist if you want, and click the right result.

S.O.K takes the artist, album and year of the album found online, and the title and number of each track from its tags (or from its name, such as `01 - Title.mp3` or `Artist - Album - 01 - Title.mp3`). A single track is recognized when a match has its title and, when the file gives them, its artist and album. A track found only on compilations always waits for you: pick the right release yourself.

Tracks follow the [music format](/guide/settings#file-names), `{artist} - {album}/{track} - {title}` by default. The `/` makes a folder:

```text
Music/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

### Tags and cover

With **Write the information into the tracks** on (in [Settings → Music](/guide/settings#music)), S.O.K writes the artist, the album artist, the album, the title, the track and disc numbers, the year, the genre, the cover and the MusicBrainz identifiers of the album found into each MP3, FLAC, M4A, OGG and Opus track. By default it fills the empty fields only; **Replace the information already there** rewrites them all. A field the service does not have is never erased, and a cover the track already has is always kept. It is off by default, and not possible with hard links: the track is the one of the torrent, it must not change.

### An album you already have

When your library already has an album, S.O.K compares it track by track. With **Replace with a better version** on, an album in FLAC replaces the same tracks in MP3, or in FLAC of a lower real resolution (what the sound holds, not what the file says), once you click **Replace**; the old tracks go to the S.O.K trash. Off (the default), both stay.

### Suspect FLAC

With **Find suspect FLAC** on (the default), S.O.K reads the sound of each FLAC, WAV and AIFF file, about a second per track, and flags the ones likely made from a compressed file (MP3, AAC…): their highs are cut, or they keep the traces of an encoder. Such a track is said *Suspect FLAC*: it is still sorted, but it never replaces anything on its own. The [library check](/guide/library) flags the suspect FLAC already in your library too.

**Databases:** Deezer and MusicBrainz (free), Spotify (with a connection) and Last.fm (with a personal key).

## Books

**Supported formats:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

The **Books** page takes books, comics and manga together. S.O.K reads the author and title from file names such as:

- `Author - Title.epub`
- `Author - Title (2023).epub`
- `Author - [Series 01] - Title.epub`

A book is recognized when a match has its title and author. The year is not compared: it is often the year of the first edition.

### Series

S.O.K reads the series of a book and its number from the file name, then from the file itself (the series of an EPUB, the `ComicInfo.xml` of a comic), then from a folder of the series where it is already numbered. It never guesses: without a series, the book is filed on its own.

In **Settings → File names**, **Book layout** chooses the layout: **By series** (the default of a new installation) or **By author**:

```text
Books/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```

**By author** keeps one folder per book, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Comics and manga

CBZ, CBR and CB7 files are comics; a PDF is a book, unless you say on the scene **It's a comic**. A comic is filed by series and volume, with the [comic format](/guide/settings#file-names):

```text
Comics/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```

Comics go with the books, or into a folder of their own: **Comics** in [Settings → Destinations](/guide/settings#destinations). Kavita and Jellyfin read them best that way. A comic no service knows can still be put away from its own file, once you check its title.

With **Write the series into the files** on (in [Settings → Books](/guide/settings#books)), S.O.K writes the series and its number into the CBZ comics and the EPUB books, for reading apps such as Komga and Kavita. Not with hard links.

**Databases:** Google Books and Open Library (free) for books; AniList (free) for manga and Comic Vine (with a free key) for comics. Without a Comic Vine key, comics are sorted with their `ComicInfo.xml` and their file name.

## Games

**Supported formats:** disc images (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) and cartridge ROMs (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

The files of one game, such as a `.cue` and its `.bin` files or several discs, make one line. The search leaves out the tags of the name (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Games are sorted by platform, found from a `[SNES]` tag in the name, the extension, or a folder name such as `PS1`. A game of one file keeps the tags of its name, which ROM collections rely on, and follows the [game format](/guide/settings#file-names). A game of several files gets its own folder and keeps its file names, since a `.cue` lists its `.bin` files by name:

```text
Games/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```

**Databases:** RAWG (with a free key) and IGDB (with a connection). See [Settings → Sources](/guide/settings#sources).
