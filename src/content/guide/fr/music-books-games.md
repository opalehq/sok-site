---
title: Musique, livres et jeux
description: Renommez et rangez albums, morceaux, livres et jeux dans une bibliothèque propre.
order: 4
---

Ces pages fonctionnent comme la page [Films](/fr/guide/movies) : déposez vos fichiers, vérifiez la liste, choisissez la destination avec **Changer de dossier**, puis cliquez sur la touche du bas (**Ranger les pistes**, **Ranger les livres**, **Ranger les jeux**). Les éléments dont S.O.K n'est pas sûr attendent votre avis sur la scène ; **Ce n'est pas ça** et **Laisser ce fichier** fonctionnent de la même façon.

> **Important :** par défaut, les fichiers sont **déplacés**, pas copiés (voir le mode de fichier dans [Réglages → Comportement](/fr/guide/settings#comportement)). Vous pouvez annuler un rangement à la fin de la page ou depuis la page [Historique](/fr/guide/history).

## Musique

**Formats pris en charge :** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La page **Musique** montre des pochettes. Déposez albums et morceaux isolés ensemble : les pistes d'un dossier d'album forment un album, cherché comme un album, et un morceau seul est cherché comme un morceau. La phrase sous le titre indique combien d'albums ont été trouvés (*Réunies en 2 albums.*).

Cliquez sur une pochette pour voir l'album sur la scène, avec ses pistes et leur durée. Quand S.O.K n'est pas sûr, la scène demande **Qu'est-ce que c'est ?** : cherchez l'album ou le titre, avec l'artiste si vous voulez, et cliquez sur le bon résultat.

S.O.K prend l'artiste, l'album et l'année de l'album trouvé en ligne, et le titre et le numéro de chaque piste dans ses tags (ou dans son nom, comme `01 - Titre.mp3` ou `Artiste - Album - 01 - Titre.mp3`). Un morceau isolé est reconnu quand un résultat a son titre et, si le fichier les donne, son artiste et son album. Un morceau trouvé seulement sur des compilations attend toujours votre avis : choisissez vous-même la bonne édition.

Les pistes suivent le [format de la musique](/fr/guide/settings#noms-de-fichiers), `{artist} - {album}/{track} - {title}` par défaut. Le `/` crée un dossier :

```text
Musique/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

### Tags et pochette

Avec **Écrire les infos dans les pistes** activé (dans [Réglages → Musique](/fr/guide/settings#musique)), S.O.K écrit l'artiste, l'artiste de l'album, l'album, le titre, les numéros de piste et de disque, l'année, le genre, la pochette et les identifiants MusicBrainz de l'album trouvé dans chaque piste MP3, FLAC, M4A, OGG et Opus. Par défaut, il ne remplit que les champs vides ; **Remplacer les infos déjà là** les réécrit tous. Un champ que le service n'a pas n'est jamais effacé, et une pochette que la piste a déjà est toujours gardée. C'est désactivé par défaut, et impossible avec les liens durs : la piste est celle du torrent, elle ne doit pas changer.

### Un album que vous avez déjà

Quand votre bibliothèque a déjà un album, S.O.K le compare piste par piste. Avec **Remplacer par une meilleure version** activé, un album en FLAC remplace les mêmes pistes en MP3, ou en FLAC d'une résolution réelle plus basse (ce que le son contient, pas ce que dit le fichier), quand vous cliquez sur **Remplacer** ; les anciennes pistes vont dans la corbeille de S.O.K. Désactivé (par défaut), les deux restent.

### FLAC suspects

Avec **Repérer les FLAC suspects** activé (par défaut), S.O.K lit le son de chaque fichier FLAC, WAV et AIFF, environ une seconde par piste, et signale ceux probablement faits à partir d'un fichier compressé (MP3, AAC…) : leurs aigus sont coupés, ou ils gardent les traces d'un encodeur. Une telle piste est dite *FLAC suspect* : elle est quand même rangée, mais ne remplace jamais rien toute seule. La [vérification de la bibliothèque](/fr/guide/library) signale aussi les FLAC suspects déjà dans votre bibliothèque.

**Bases de données :** Deezer et MusicBrainz (gratuites), Spotify (avec une connexion) et Last.fm (avec une clé personnelle).

## Livres

**Formats pris en charge :** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

La page **Livres** prend ensemble les livres, les BD et les mangas. S.O.K lit l'auteur et le titre dans des noms de fichiers comme :

- `Auteur - Titre.epub`
- `Auteur - Titre (2023).epub`
- `Auteur - [Série 01] - Titre.epub`

Un livre est reconnu quand un résultat a son titre et son auteur. L'année n'est pas comparée : c'est souvent celle de la première édition.

### Séries

S.O.K lit la série d'un livre et son numéro dans le nom du fichier, puis dans le fichier lui-même (la série d'un EPUB, le `ComicInfo.xml` d'une BD), puis dans un dossier de la série où il est déjà numéroté. Il ne devine jamais : sans série, le livre est rangé seul.

Dans **Réglages → Noms de fichiers**, **Classement** choisit la disposition : **Par série** (par défaut d'une nouvelle installation) ou **Par auteur** :

```text
Livres/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```

**Par auteur** garde un dossier par livre, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### BD et mangas

Les fichiers CBZ, CBR et CB7 sont des BD ; un PDF est un livre, sauf si vous dites sur la scène **C'est une BD**. Une BD est rangée par série et par tome, avec le [format des BD](/fr/guide/settings#noms-de-fichiers) :

```text
BD/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```

Les BD vont avec les livres, ou dans un dossier à elles : **BD** dans [Réglages → Destinations](/fr/guide/settings#destinations). Kavita et Jellyfin les lisent mieux ainsi. Une BD qu'aucun service ne connaît peut quand même être rangée d'après son propre fichier, une fois son titre vérifié.

Avec **Écrire la série dans les fichiers** activé (dans [Réglages → Livres](/fr/guide/settings#livres)), S.O.K écrit la série et son numéro dans les BD CBZ et les livres EPUB, pour des applications de lecture comme Komga et Kavita. Pas avec les liens durs.

**Bases de données :** Google Books et Open Library (gratuites) pour les livres ; AniList (gratuite) pour les mangas et Comic Vine (avec une clé gratuite) pour les BD. Sans clé Comic Vine, les BD sont rangées d'après leur `ComicInfo.xml` et leur nom de fichier.

## Jeux

**Formats pris en charge :** images disque (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) et ROM de cartouches (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Les fichiers d'un même jeu, comme un `.cue` et ses `.bin` ou plusieurs disques, forment une seule ligne. La recherche laisse de côté les tags du nom (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Les jeux sont rangés par plateforme, trouvée grâce à un tag `[SNES]` dans le nom, à l'extension, ou à un nom de dossier comme `PS1`. Un jeu d'un seul fichier garde les tags de son nom, sur lesquels s'appuient les collections de ROM, et suit le [format des jeux](/fr/guide/settings#noms-de-fichiers). Un jeu de plusieurs fichiers a son propre dossier et garde ses noms de fichiers, puisqu'un `.cue` cite ses `.bin` par leur nom :

```text
Jeux/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```

**Bases de données :** RAWG (avec une clé gratuite) et IGDB (avec une connexion). Voir [Réglages → Sources](/fr/guide/settings#sources).
