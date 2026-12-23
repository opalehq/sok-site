---
title: Impostazioni
description: Destinazioni, nomi dei file, fonti e chiavi API, tema, lingua, comportamento e formati di ingresso.
order: 5
---

Clicchi sull'ingranaggio in alto a destra nella finestra. Le impostazioni stanno in un'unica pagina divisa in sezioni: **Destinazioni**, **Nomi dei file**, **Fonti**, **Aspetto**, **Comportamento**, **Strumenti**, **Libreria**, **Musica**, **Libri**, **Formati di ingresso** e **Informazioni**. Ogni modifica viene salvata subito: non c'è un tasto *Salva*.

A destra, l'**anteprima dal vivo** mostra un file di esempio prima e dopo, con il modello di nome che sta modificando.

## Destinazioni

La cartella di ciascuna delle Sue librerie: **Film**, **Serie TV**, **Musica**, **Libri**, **Fumetti** e **Giochi**. Clicchi su **Cambia** per sceglierne una.

Ogni pagina parte dalla sua destinazione; può comunque sceglierne un'altra nella pagina con **Cambia cartella**. Le serie vanno con i film finché non hanno una cartella propria, e i fumetti e i manga vanno con i libri finché **Fumetti** è vuoto.

## Nomi dei file

Definisce come vengono rinominati i file. Clicchi su una riga per modificarne il modello: le parole tra parentesi graffe vengono sostituite dalle informazioni del media, e le variabili del tipo sono elencate sotto il campo. L'anteprima a destra segue ciò che scrive. Un modello viene salvato quando il campo perde il focus, e solo se è utilizzabile (parentesi chiuse, solo le variabili del suo tipo).

| Media | Formato predefinito | Variabili disponibili |
| --- | --- | --- |
| **Film** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Serie TV** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Musica** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Libri** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Fumetti** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Giochi** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Esempi:**

- `{title} - S{season}E{episode} - {episode_title}` dà `Breaking Bad - S01E01 - Questione di chimica.mkv`
- `{title} ({year}) [{quality}]` dà `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` dà `Daft Punk/2001 - Discovery/01. One More Time.mp3`

Nei formati della musica, dei libri e dei fumetti, ogni `/` crea una cartella. Un valore che un file non ha viene tolto insieme a ciò che lo circonda: senza anno, `{title} ({year})` dà `Titolo`. `{season_num}` ed `{episode_num}` non vengono completati con zeri (`1` invece di `01`). `{series}` e `{series_number}` vengono dal nome del libro o dal file stesso (veda [Libri → Serie](/it/guide/music-books-games#serie)). **Ordinamento** sceglie tra **Per serie**, il formato qui sopra (l'impostazione predefinita di una nuova installazione), e **Per autore**, `{author} - {title} ({year})` in una cartella propria. `{tags}` sono i tag del nome originale del gioco, come `(USA) (Rev 1)`.

I caratteri che Windows vieta nei nomi dei file (`< > : " / \ | ? *`) vengono rimossi.

## Fonti

I database online in cui cerca S.O.K, per tipo di media (film e serie, musica, libri, fumetti e manga, giochi, locandine e copertine).

Per un tipo con più servizi, la prima riga, **Cercato per primo**, li elenca: clicchi su uno per cercarlo per primo. Poi ogni servizio ha una riga con il suo stato:

| Stato | Servizi | Cosa deve fare |
| --- | --- | --- |
| **Chiave integrata** | TMDB, TVDB, Fanart.tv | Nulla. Una chiave è inclusa; può comunque inserire la Sua. |
| **Gratuito** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nulla. |
| **Da configurare** | OMDb, Last.fm, Comic Vine, RAWG | Aggiunga una chiave personale gratuita (veda sotto). Lo stato diventa allora **La tua chiave**. |
| **Non connesso** | Spotify, IGDB | Colleghi un account (veda sotto). Lo stato diventa allora **Connesso**. |

Lo stato appare nel colore di avviso quando il servizio cercato per primo ha ancora bisogno della sua chiave.

### Aggiungere una chiave personale

1. Clicchi sulla riga del servizio, poi su **Ottieni**: S.O.K apre la pagina dove creare una chiave gratuita.
2. Copi la chiave e la incolli nel campo. Viene salvata quando preme <kbd>Invio</kbd> o lascia il campo; svuoti il campo per eliminarla.

### Collegare un account

1. Clicchi sulla riga di Spotify o di IGDB, poi su **Connetti**.
2. S.O.K chiede la chiave API (e il segreto, se il servizio ne ha bisogno) e può aprire la pagina del servizio per crearla.
3. Quando funziona, lo stato passa a *Connesso*. **Disconnetti** rimuove la connessione.

> Le Sue chiavi vengono salvate cifrate sul Suo computer.

## Aspetto

- **Tema**: **Scuro**, **Chiaro** o **Sistema** (predefinito), che segue la modalità chiara o scura del Suo computer.
- **Lingua**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. La lingua stabilisce anche le parole usate nei nomi delle cartelle (*Stagione*, *Season*, *Saison*...).

## Comportamento

| Opzione | Effetto |
| --- | --- |
| **Modalità file** | **Sposta** (predefinito): i file lasciano la cartella di origine. **Collegamento fisico**: l'originale resta dov'è, così i torrent continuano a essere condivisi, senza occupare altro spazio; la destinazione deve essere sullo stesso disco. **Copia**: l'originale resta, e la copia occupa il doppio dello spazio. |
| **Crea cartelle mancanti** | Crea le cartelle di serie e di stagione nella destinazione quando non esistono. |
| **Scarica poster** | Dopo un riordino, salva la locandina o la copertina di ogni elemento dove Plex, Jellyfin e Kodi la cercano: `Film (Anno)-poster.jpg` accanto a un film, `poster.jpg` in una cartella di serie, `cover.jpg` in una cartella di album o di libro. Un'immagine già presente viene conservata. I giochi non ne ricevono. Disattivato per impostazione predefinita. |
| **Backup prima della rinomina** | Se nella destinazione esiste già un file con lo stesso nome, ne conserva una copia con l'estensione `.backup` prima di sostituirlo. |
| **Salta duplicati** | Se nella destinazione esiste già un file con lo stesso nome, lascia il file di origine dov'è invece di sostituirlo. |
| **Sposta i sottotitoli con i video** | I sottotitoli di un video vengono rinominati e spostati con lui. Attivo per impostazione predefinita. Veda sotto. |
| **Registra operazioni** | Scrive ogni spostamento nel file di registro. |

### Sottotitoli

Con **Sposta i sottotitoli con i video** attivo, un file di sottotitoli (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) con il nome del suo video lo segue, con la lingua che indica: `Film.it.srt` diventa `Dune (2021).it.srt`, `Film.en.forced.srt` diventa `Dune (2021).en.forced.srt`.

Quando il nome non indica una lingua, S.O.K legge il testo dei sottotitoli e aggiunge la loro lingua, solo quando ne è sicuro: `Film.srt` scritto in italiano diventa `Dune (2021).it.srt`.

Anche i sottotitoli di una cartella **`Subs`** (o `Subtitles`) accanto al video lo seguono: quelli di `Subs/<nome dell'episodio>/` per un episodio, quelli direttamente in `Subs/` per un film da solo nella sua cartella. Vengono nominati secondo la loro lingua, `2_English.srt` diventa `Dune (2021).en.srt`, e numerati quando due hanno la stessa (`Dune (2021).en.2.srt`).

## Strumenti

**MKVToolNix** legge la risoluzione e il codec di un video il cui nome non dice nulla, per confrontare due versioni di un film o di un episodio (veda [Film → Già nella Sua libreria](/it/guide/movies#già-nella-sua-libreria)). S.O.K lo cerca da solo; se non lo trova, clicchi su **Scegli mkvmerge**. Senza, la qualità viene letta solo dal nome del file. È gratuito su [mkvtoolnix.download](https://mkvtoolnix.download).

## Libreria

- **Giorni nel cestino**: 7, 30 (predefinito) o 90. Per quanto tempo un file messo nel cestino di S.O.K da una correzione della [verifica della libreria](/it/guide/library) o da una versione migliore vi resta, così da poter essere rimesso a posto.
- **Verifica la libreria all’avvio**: quando l'ultima verifica ha più di una settimana. Disattivato per impostazione predefinita: S.O.K verifica solo quando lo chiede Lei, dalla [Libreria](/it/guide/library).

## Musica

- **Sostituire con una versione migliore**: un album in FLAC sostituisce lo stesso album in MP3, o in FLAC di qualità reale inferiore, quando clicca su **Sostituisci**. Disattivato per impostazione predefinita: restano entrambi.
- **Individuare i FLAC sospetti**: legge il suono dei brani lossless e segnala quelli probabilmente ricavati da un file compresso. Attivo per impostazione predefinita.
- **Scrivi le informazioni nei brani**, e **Sostituisci le informazioni già presenti**: veda [Musica → Tag e copertina](/it/guide/music-books-games#tag-e-copertina). Disattivato per impostazione predefinita, e non con i collegamenti fisici.

## Libri

- **Scrivi la serie nei file**, e **Sostituisci le informazioni già presenti**: veda [Libri → Fumetti e manga](/it/guide/music-books-games#fumetti-e-manga). Disattivato per impostazione predefinita, e non con i collegamenti fisici.

## Formati di ingresso

Descrive come sono nominati i **Suoi** file, perché S.O.K legga nomi che non conosce. Usi le variabili dei nomi dei file:

1. Scelga il **Tipo** (Serie TV, Film, Musica, Libro, Gioco).
2. Scriva un modello, per esempio `{artist} - {year} - {album} - {track} - {title}`, e clicchi su **Aggiungi**.
3. Lo verifichi: incolli un nome di file, con la sua estensione, nel campo sotto. S.O.K mostra ciò che legge e quale modello ha usato.

I Suoi modelli vengono provati prima delle forme che S.O.K conosce già, elencate sotto il campo (*Riconosciuti di default*).

- Spazi, punti e trattini bassi sono lo stesso separatore: `{title} {year}` legge anche `The.Matrix.1999`.
- `{ignore}` salta una parte del nome, come la qualità o il gruppo di rilascio: `{title} {year} {ignore}` legge `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` prende quattro cifre, e i numeri di stagione, episodio, traccia e disco prendono cifre.
- Un modello di serie TV ha bisogno di `{episode}`, gli altri di `{title}`.

Un video letto da un modello di serie TV conta come episodio nella pagina iniziale, e uno letto da un modello di film come film.

## Informazioni

- **Versione**: la versione che sta usando.
- **Controlla aggiornamenti**: all'avvio, S.O.K La avvisa quando è disponibile una nuova versione. Su Linux può sostituire l'AppImage con la nuova versione e riavviarsi.
- **Discord Rich Presence**: mostra sul Suo profilo Discord cosa sta facendo in S.O.K.
- **Reimposta impostazioni**: riporta ogni impostazione al suo valore predefinito, dopo una conferma.
