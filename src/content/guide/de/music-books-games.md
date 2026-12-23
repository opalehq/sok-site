---
title: Musik, Bücher und Spiele
description: Benennen Sie Alben, Titel, Bücher und Spiele um und sortieren Sie sie in eine saubere Bibliothek.
order: 4
---

Diese Seiten funktionieren wie die Seite [Filme](/de/guide/movies): Legen Sie Ihre Dateien ab, prüfen Sie die Liste, wählen Sie das Ziel mit **Ordner ändern** und klicken Sie dann auf die Taste unten (**Titel sortieren**, **Bücher sortieren**, **Spiele sortieren**). Die Elemente, bei denen sich S.O.K nicht sicher ist, warten auf der Bühne auf Ihre Antwort; **Das ist er nicht** und **Datei liegen lassen** funktionieren genauso.

> **Wichtig:** Standardmäßig werden die Dateien **verschoben**, nicht kopiert (siehe den Dateimodus unter [Einstellungen → Verhalten](/de/guide/settings#verhalten)). Sie können eine Sortierung am Ende der Seite oder auf der Seite [Verlauf](/de/guide/history) rückgängig machen.

## Musik

**Unterstützte Formate:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

Die Seite **Musik** zeigt Cover. Legen Sie Alben und einzelne Titel zusammen ab: Die Titel eines Albumordners bilden ein Album und werden als Album gesucht, ein einzelner Titel wird als Titel gesucht. Der Satz unter dem Titel sagt, wie viele Alben gefunden wurden (*In 2 Alben.*).

Klicken Sie auf ein Cover, um das Album auf der Bühne zu sehen, mit seinen Titeln und ihrer Länge. Ist sich S.O.K nicht sicher, fragt die Bühne **Was ist es?**: Suchen Sie das Album oder den Titel, wenn Sie wollen mit dem Interpreten, und klicken Sie auf das richtige Ergebnis.

S.O.K übernimmt Interpret, Album und Jahr des online gefundenen Albums, und Titel und Nummer jedes Stücks aus seinen Tags (oder aus seinem Namen, etwa `01 - Titel.mp3` oder `Interpret - Album - 01 - Titel.mp3`). Ein einzelner Titel ist erkannt, wenn ein Treffer seinen Titel hat und, falls die Datei sie nennt, seinen Interpreten und sein Album. Ein Titel, der nur auf Compilations gefunden wird, wartet immer auf Sie: Wählen Sie die richtige Veröffentlichung selbst.

Die Titel folgen dem [Musikformat](/de/guide/settings#dateinamen), standardmäßig `{artist} - {album}/{track} - {title}`. Der `/` erstellt einen Ordner:

```text
Musik/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

### Tags und Cover

Mit **Infos in die Titel schreiben** (unter [Einstellungen → Musik](/de/guide/settings#musik)) schreibt S.O.K Interpret, Album-Interpret, Album, Titel, Titel- und Disc-Nummer, Jahr, Genre, Cover und die MusicBrainz-Kennungen des gefundenen Albums in jeden MP3-, FLAC-, M4A-, OGG- und Opus-Titel. Standardmäßig füllt es nur die leeren Felder; **Vorhandene Infos ersetzen** schreibt alle neu. Ein Feld, das der Dienst nicht hat, wird nie gelöscht, und ein Cover, das der Titel schon hat, bleibt immer. Es ist standardmäßig aus und mit Hardlinks nicht möglich: Der Titel ist der des Torrents und darf sich nicht ändern.

### Ein Album, das Sie schon haben

Hat Ihre Bibliothek ein Album schon, vergleicht S.O.K es Titel für Titel. Mit **Durch eine bessere Version ersetzen** an ersetzt ein Album in FLAC dieselben Titel in MP3 oder in FLAC mit geringerer echter Auflösung (was der Klang enthält, nicht was die Datei angibt), sobald Sie auf **Ersetzen** klicken; die alten Titel kommen in den S.O.K-Papierkorb. Aus (Standard) bleiben beide.

### Verdächtige FLAC

Mit **Verdächtige FLAC erkennen** an (Standard) liest S.O.K den Klang jeder FLAC-, WAV- und AIFF-Datei, etwa eine Sekunde pro Titel, und markiert die, die wahrscheinlich aus einer komprimierten Datei (MP3, AAC…) entstanden sind: Ihre Höhen sind abgeschnitten, oder sie tragen die Spuren eines Encoders. Ein solcher Titel heißt *Verdächtiges FLAC*: Er wird trotzdem sortiert, ersetzt aber nie von selbst etwas. Die [Bibliotheksprüfung](/de/guide/library) markiert auch die verdächtigen FLAC, die schon in Ihrer Bibliothek sind.

**Datenbanken:** Deezer und MusicBrainz (kostenlos), Spotify (mit einer Verbindung) und Last.fm (mit einem persönlichen Schlüssel).

## Bücher

**Unterstützte Formate:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

Die Seite **Bücher** nimmt Bücher, Comics und Manga zusammen. S.O.K liest Autor und Titel aus Dateinamen wie:

- `Autor - Titel.epub`
- `Autor - Titel (2023).epub`
- `Autor - [Reihe 01] - Titel.epub`

Ein Buch ist erkannt, wenn ein Treffer seinen Titel und seinen Autor hat. Das Jahr wird nicht verglichen: Oft ist es das der Erstausgabe.

### Reihen

S.O.K liest die Reihe eines Buchs und seine Nummer aus dem Dateinamen, dann aus der Datei selbst (die Reihe eines EPUB, die `ComicInfo.xml` eines Comics), dann aus einem Ordner der Reihe, in dem es schon nummeriert ist. Es rät nie: Ohne Reihe wird das Buch für sich abgelegt.

Unter **Einstellungen → Dateinamen** legt **Ablage** fest: **Nach Reihe** (Standard einer neuen Installation) oder **Nach Autor**:

```text
Bücher/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```
**Nach Autor** behält einen Ordner pro Buch, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Comics und Manga

CBZ-, CBR- und CB7-Dateien sind Comics; ein PDF ist ein Buch, es sei denn, Sie sagen auf der Bühne **Das ist ein Comic**. Ein Comic wird nach Reihe und Band abgelegt, mit dem [Comicformat](/de/guide/settings#dateinamen):

```text
Comics/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```
Comics kommen zu den Büchern oder in einen eigenen Ordner: **Comics** unter [Einstellungen → Ziele](/de/guide/settings#ziele). Kavita und Jellyfin lesen sie so am besten. Ein Comic, den kein Dienst kennt, lässt sich trotzdem aus seiner eigenen Datei ablegen, sobald Sie seinen Titel geprüft haben.

Mit **Die Reihe in die Dateien schreiben** (unter [Einstellungen → Bücher](/de/guide/settings#bücher)) schreibt S.O.K die Reihe und ihre Nummer in die CBZ-Comics und die EPUB-Bücher, für Lese-Apps wie Komga und Kavita. Nicht mit Hardlinks.

**Datenbanken:** Google Books und Open Library (kostenlos) für Bücher; AniList (kostenlos) für Manga und Comic Vine (mit einem kostenlosen Schlüssel) für Comics. Ohne Comic-Vine-Schlüssel werden Comics mit ihrer `ComicInfo.xml` und ihrem Dateinamen sortiert.

## Spiele

**Unterstützte Formate:** Disc-Images (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) und Modul-ROMs (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Die Dateien eines Spiels, etwa eine `.cue` und ihre `.bin`-Dateien oder mehrere Discs, bilden eine Zeile. Die Suche lässt die Tags des Namens weg (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Spiele werden nach Plattform sortiert, erkannt an einem Tag `[SNES]` im Namen, an der Endung oder an einem Ordnernamen wie `PS1`. Ein Spiel aus einer Datei behält die Tags seines Namens, auf die sich ROM-Sammlungen stützen, und folgt dem [Spielformat](/de/guide/settings#dateinamen). Ein Spiel aus mehreren Dateien bekommt einen eigenen Ordner und behält seine Dateinamen, da eine `.cue` ihre `.bin`-Dateien beim Namen nennt:

```text
Spiele/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Datenbanken:** RAWG (mit einem kostenlosen Schlüssel) und IGDB (mit einer Verbindung). Siehe [Einstellungen → Quellen](/de/guide/settings#quellen).
