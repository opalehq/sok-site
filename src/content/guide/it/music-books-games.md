---
title: Musica, libri e giochi
description: Rinomini e ordini album, brani, libri e giochi in una libreria pulita.
order: 4
---

Queste pagine funzionano come la pagina [Film](/it/guide/movies): trascini i Suoi file, controlli l'elenco, scelga la destinazione con **Cambia cartella**, poi clicchi sul tasto in basso (**Sistema i brani**, **Sistema i libri**, **Sistema i giochi**). Gli elementi di cui S.O.K non è sicuro aspettano la Sua risposta sulla scena; **Non è questo** e **Lascia questo file** funzionano allo stesso modo.

> **Importante:** per impostazione predefinita i file vengono **spostati**, non copiati (veda la modalità file in [Impostazioni → Comportamento](/it/guide/settings#comportamento)). Può annullare un riordino alla fine della pagina o dalla pagina [Cronologia](/it/guide/history).

## Musica

**Formati supportati:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La pagina **Musica** mostra copertine. Trascini album e brani singoli insieme: le tracce di una cartella di album formano un album, cercato come album, e un brano da solo viene cercato come brano. La frase sotto il titolo indica quanti album sono stati trovati (*In 2 album.*).

Clicchi su una copertina per vedere l'album sulla scena, con le sue tracce e la loro durata. Quando S.O.K non è sicuro, la scena chiede **Che cos'è?**: cerchi l'album o il titolo, con l'artista se vuole, e clicchi sul risultato giusto.

S.O.K prende l'artista, l'album e l'anno dell'album trovato online, e il titolo e il numero di ogni traccia dai suoi tag (o dal suo nome, come `01 - Titolo.mp3` o `Artista - Album - 01 - Titolo.mp3`). Un brano singolo è riconosciuto quando un risultato ha il suo titolo e, se il file li indica, il suo artista e il suo album. Un brano trovato solo in compilation aspetta sempre la Sua risposta: scelga Lei l'edizione giusta.

Le tracce seguono il [formato della musica](/it/guide/settings#nomi-dei-file), `{artist} - {album}/{track} - {title}` per impostazione predefinita. La `/` crea una cartella:

```text
Musica/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
### Tag e copertina

Con **Scrivi le informazioni nei brani** attivo (in [Impostazioni → Musica](/it/guide/settings#musica)), S.O.K scrive l'artista, l'artista dell'album, l'album, il titolo, i numeri di traccia e di disco, l'anno, il genere, la copertina e gli identificatori MusicBrainz dell'album trovato in ogni brano MP3, FLAC, M4A, OGG e Opus. Per impostazione predefinita riempie solo i campi vuoti; **Sostituisci le informazioni già presenti** li riscrive tutti. Un campo che il servizio non ha non viene mai cancellato, e una copertina che il brano ha già viene sempre conservata. È disattivato per impostazione predefinita, e non è possibile con i collegamenti fisici: il brano è quello del torrent, non deve cambiare.

### Un album già presente

Quando la Sua libreria ha già un album, S.O.K lo confronta brano per brano. Con **Sostituire con una versione migliore** attivo, un album in FLAC sostituisce gli stessi brani in MP3, o in FLAC di risoluzione reale inferiore (ciò che il suono contiene, non ciò che dice il file), quando clicca su **Sostituisci**; i vecchi brani vanno nel cestino di S.O.K. Disattivato (l'impostazione predefinita), restano entrambi.

### FLAC sospetti

Con **Individuare i FLAC sospetti** attivo (l'impostazione predefinita), S.O.K legge il suono di ogni file FLAC, WAV e AIFF, circa un secondo per brano, e segnala quelli probabilmente ricavati da un file compresso (MP3, AAC…): i loro acuti sono tagliati, oppure conservano le tracce di un codificatore. Un brano così è detto *FLAC sospetto*: viene comunque sistemato, ma non sostituisce mai nulla da solo. La [verifica della libreria](/it/guide/library) segnala anche i FLAC sospetti già presenti nella Sua libreria.

**Database:** Deezer e MusicBrainz (gratuiti), Spotify (con una connessione) e Last.fm (con una chiave personale).

## Libri

**Formati supportati:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

La pagina **Libri** accoglie libri, fumetti e manga insieme. S.O.K legge l'autore e il titolo da nomi di file come:

- `Autore - Titolo.epub`
- `Autore - Titolo (2023).epub`
- `Autore - [Serie 01] - Titolo.epub`

Un libro è riconosciuto quando un risultato ha il suo titolo e il suo autore. L'anno non viene confrontato: spesso è quello della prima edizione.

### Serie

S.O.K legge la serie di un libro e il suo numero dal nome del file, poi dal file stesso (la serie di un EPUB, il `ComicInfo.xml` di un fumetto), poi da una cartella della serie dove è già numerato. Non tira mai a indovinare: senza una serie, il libro viene sistemato da solo.

In **Impostazioni → Nomi dei file**, **Ordinamento** sceglie la disposizione: **Per serie** (l'impostazione predefinita di una nuova installazione) o **Per autore**:

```text
Libri/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```

**Per autore** tiene una cartella per libro, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Fumetti e manga

I file CBZ, CBR e CB7 sono fumetti; un PDF è un libro, a meno che Lei non indichi sulla scena **È un fumetto**. Un fumetto viene sistemato per serie e volume, con il [formato dei fumetti](/it/guide/settings#nomi-dei-file):

```text
Fumetti/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```

I fumetti vanno con i libri, oppure in una cartella propria: **Fumetti** in [Impostazioni → Destinazioni](/it/guide/settings#destinazioni). Kavita e Jellyfin li leggono meglio così. Un fumetto che nessun servizio conosce può comunque essere sistemato dal suo stesso file, dopo che Lei ne ha verificato il titolo.

Con **Scrivi la serie nei file** attivo (in [Impostazioni → Libri](/it/guide/settings#libri)), S.O.K scrive la serie e il suo numero nei fumetti CBZ e nei libri EPUB, per le app di lettura come Komga e Kavita. Non con i collegamenti fisici.

**Database:** Google Books e Open Library (gratuiti) per i libri; AniList (gratuito) per i manga e Comic Vine (con una chiave gratuita) per i fumetti. Senza una chiave Comic Vine, i fumetti vengono sistemati con il loro `ComicInfo.xml` e il nome del file.

## Giochi

**Formati supportati:** immagini disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) e ROM di cartucce (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

I file di uno stesso gioco, come un `.cue` e i suoi `.bin` o più dischi, formano una sola riga. La ricerca tralascia i tag del nome (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

I giochi vengono ordinati per piattaforma, trovata grazie a un tag `[SNES]` nel nome, all'estensione o a un nome di cartella come `PS1`. Un gioco di un solo file conserva i tag del suo nome, su cui si basano le collezioni di ROM, e segue il [formato dei giochi](/it/guide/settings#nomi-dei-file). Un gioco di più file ha una cartella propria e conserva i suoi nomi di file, poiché un `.cue` cita i suoi `.bin` per nome:

```text
Giochi/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Database:** RAWG (con una chiave gratuita) e IGDB (con una connessione). Veda [Impostazioni → Fonti](/it/guide/settings#fonti).
