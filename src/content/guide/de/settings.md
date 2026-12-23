---
title: Einstellungen
description: Ziele, Dateinamen, Quellen und API-Schlüssel, Design, Sprache, Verhalten und Eingabeformate.
order: 5
---

Klicken Sie oben rechts im Fenster auf das Zahnrad. Die Einstellungen sind eine einzige Seite mit Abschnitten: **Ziele**, **Dateinamen**, **Quellen**, **Erscheinungsbild**, **Verhalten**, **Werkzeuge**, **Bibliothek**, **Musik**, **Bücher**, **Eingabeformate** und **Über**. Jede Änderung wird sofort gespeichert: Es gibt keine Taste *Speichern*.

Rechts zeigt die **Live-Vorschau** eine Beispieldatei vorher und nachher, mit dem Namensmodell, das Sie bearbeiten.

## Ziele

Der Ordner jeder Ihrer Bibliotheken: **Filme**, **Serien**, **Musik**, **Bücher**, **Comics** und **Spiele**. Klicken Sie auf **Ändern**, um einen zu wählen.

Jede Seite beginnt mit ihrem Ziel; Sie können dort mit **Ordner ändern** trotzdem ein anderes wählen. Serien gehen zu den Filmen, solange sie keinen eigenen Ordner haben, und Comics und Manga gehen zu den Büchern, solange **Comics** leer ist.

## Dateinamen

Legt fest, wie Dateien umbenannt werden. Klicken Sie auf eine Zeile, um ihr Modell zu bearbeiten: Wörter in geschweiften Klammern werden durch die Informationen des Mediums ersetzt, und die Variablen des Typs stehen unter dem Feld. Die Vorschau rechts folgt Ihrer Eingabe. Ein Modell wird gespeichert, wenn das Feld den Fokus verliert, und nur, wenn es verwendbar ist (geschlossene Klammern, nur die Variablen seines Typs).

| Medium | Standardformat | Verfügbare Variablen |
| --- | --- | --- |
| **Filme** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Serien** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Musik** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Bücher** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Comics** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Spiele** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Beispiele:**

- `{title} - S{season}E{episode} - {episode_title}` ergibt `Breaking Bad - S01E01 - Der Einstieg.mkv`
- `{title} ({year}) [{quality}]` ergibt `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` ergibt `Daft Punk/2001 - Discovery/01. One More Time.mp3`

In den Formaten für Musik, Bücher und Comics erstellt jeder `/` einen Ordner. Ein Wert, den eine Datei nicht hat, entfällt mit dem, was ihn umgibt: Ohne Jahr ergibt `{title} ({year})` nur `Titel`. `{season_num}` und `{episode_num}` werden nicht mit Nullen aufgefüllt (`1` statt `01`). `{series}` und `{series_number}` stammen aus dem Namen des Buchs oder aus der Datei selbst (siehe [Bücher → Reihen](/de/guide/music-books-games#reihen)). **Ablage** wählt zwischen **Nach Reihe**, dem Format oben (Standard einer neuen Installation), und **Nach Autor**, `{author} - {title} ({year})` in einem eigenen Ordner. `{tags}` sind die Tags des ursprünglichen Namens des Spiels, etwa `(USA) (Rev 1)`.

Zeichen, die Windows in Dateinamen verbietet (`< > : " / \ | ? *`), werden entfernt.

## Quellen

Die Online-Datenbanken, die S.O.K durchsucht, nach Medientyp (Filme und Serien, Musik, Bücher, Comics und Manga, Spiele, Poster und Cover).

Bei einem Typ mit mehreren Diensten listet die erste Zeile, **Zuerst gesucht**, diese auf: Klicken Sie auf einen, um ihn zuerst zu durchsuchen. Danach hat jeder Dienst eine Zeile mit seinem Zustand:

| Zustand | Dienste | Was Sie tun müssen |
| --- | --- | --- |
| **Integrierter Schlüssel** | TMDB, TVDB, Fanart.tv | Nichts. Ein Schlüssel ist dabei; Sie können trotzdem Ihren eigenen eingeben. |
| **Kostenlos** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nichts. |
| **Einzurichten** | OMDb, Last.fm, Comic Vine, RAWG | Fügen Sie einen kostenlosen persönlichen Schlüssel hinzu (siehe unten). Der Zustand lautet dann **Dein Schlüssel**. |
| **Nicht verbunden** | Spotify, IGDB | Verbinden Sie ein Konto (siehe unten). Der Zustand lautet dann **Verbunden**. |

Der Zustand erscheint in der Warnfarbe, wenn der zuerst gesuchte Dienst noch seinen Schlüssel braucht.

### Einen persönlichen Schlüssel hinzufügen

1. Klicken Sie auf die Zeile des Dienstes und dann auf **Holen**: S.O.K öffnet die Seite, auf der Sie einen kostenlosen Schlüssel erstellen.
2. Kopieren Sie den Schlüssel und fügen Sie ihn ins Feld ein. Er wird gespeichert, wenn Sie <kbd>Eingabe</kbd> drücken oder das Feld verlassen; leeren Sie das Feld, um ihn zu entfernen.

### Ein Konto verbinden

1. Klicken Sie auf die Zeile von Spotify oder IGDB und dann auf **Verbinden**.
2. S.O.K fragt nach dem API-Schlüssel (und dem Secret, wenn der Dienst eines braucht) und kann die Seite des Dienstes öffnen, um ihn zu erstellen.
3. Wenn es klappt, wechselt der Zustand zu *Verbunden*. **Trennen** entfernt die Verbindung.

> Ihre Schlüssel werden verschlüsselt auf Ihrem Computer gespeichert.

## Erscheinungsbild

- **Design**: **Dunkel**, **Hell** oder **System** (Standard), das dem hellen oder dunklen Modus Ihres Computers folgt.
- **Sprache**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. Die Sprache bestimmt auch die Wörter in Ordnernamen (*Staffel*, *Season*, *Saison*...).

## Verhalten

| Option | Wirkung |
| --- | --- |
| **Dateimodus** | **Verschieben** (Standard): Die Dateien verlassen den Quellordner. **Hardlink**: Das Original bleibt, wo es ist, damit Torrents weiter geteilt werden, ohne mehr Platz zu belegen; das Ziel muss auf demselben Laufwerk liegen. **Kopieren**: Das Original bleibt, und die Kopie belegt den Platz doppelt. |
| **Fehlende Ordner erstellen** | Erstellt die Serien- und Staffelordner im Ziel, wenn sie fehlen. |
| **Poster herunterladen** | Speichert nach einer Sortierung das Poster oder Cover jedes Elements dort, wo Plex, Jellyfin und Kodi es suchen: `Film (Jahr)-poster.jpg` neben einem Film, `poster.jpg` in einem Serienordner, `cover.jpg` in einem Album- oder Buchordner. Ein schon vorhandenes Bild bleibt. Spiele bekommen keins. Standardmäßig aus. |
| **Backup vor dem Umbenennen** | Gibt es im Ziel schon eine Datei mit demselben Namen, wird vor dem Ersetzen eine Kopie mit der Endung `.backup` behalten. |
| **Duplikate überspringen** | Gibt es im Ziel schon eine Datei mit demselben Namen, bleibt die Quelldatei, wo sie ist, statt sie zu ersetzen. |
| **Untertitel mit den Videos verschieben** | Die Untertitel eines Videos werden mit ihm umbenannt und verschoben. Standardmäßig an. Siehe unten. |
| **Operationen protokollieren** | Schreibt jede Verschiebung in die Protokolldatei. |

### Untertitel

Mit **Untertitel mit den Videos verschieben** folgt eine Untertiteldatei (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`), die wie ihr Video heißt, diesem mit der Sprache, die sie angibt: `Film.de.srt` wird zu `Dune (2021).de.srt`, `Film.en.forced.srt` wird zu `Dune (2021).en.forced.srt`.

Nennt der Name keine Sprache, liest S.O.K den Text der Untertitel und fügt ihre Sprache hinzu, nur wenn es sich sicher ist: `Film.srt` auf Deutsch wird zu `Dune (2021).de.srt`.

Auch die Untertitel eines Ordners **`Subs`** (oder `Subtitles`) neben dem Video folgen ihm: die aus `Subs/<Name der Folge>/` für eine Folge, die direkt in `Subs/` für einen Film allein in seinem Ordner. Sie werden nach ihrer Sprache benannt, `2_English.srt` wird zu `Dune (2021).en.srt`, und nummeriert, wenn zwei dieselbe haben (`Dune (2021).en.2.srt`).

## Werkzeuge

**MKVToolNix** liest die Auflösung und den Codec eines Videos, dessen Name nichts sagt, um zwei Versionen eines Films oder einer Folge zu vergleichen (siehe [Filme → Schon in Ihrer Bibliothek](/de/guide/movies#schon-in-ihrer-bibliothek)). S.O.K sucht es von selbst; wird es nicht gefunden, klicken Sie auf **mkvmerge wählen**. Ohne es wird die Qualität nur aus dem Dateinamen gelesen. Es ist kostenlos auf [mkvtoolnix.download](https://mkvtoolnix.download).

## Bibliothek

- **Tage im Papierkorb**: 7, 30 (Standard) oder 90. Wie lange eine Datei, die eine Korrektur der [Bibliotheksprüfung](/de/guide/library) oder eine bessere Version in den S.O.K-Papierkorb geschickt hat, dort bleibt, damit sie zurückgelegt werden kann.
- **Bibliothek beim Start prüfen**: wenn die letzte Prüfung über eine Woche her ist. Standardmäßig aus: S.O.K prüft nur auf Ihren Wunsch, in der [Bibliothek](/de/guide/library).

## Musik

- **Durch eine bessere Version ersetzen**: Ein Album in FLAC ersetzt dasselbe Album in MP3 oder in FLAC mit geringerer echter Qualität, sobald Sie auf **Ersetzen** klicken. Standardmäßig aus: Beide bleiben.
- **Verdächtige FLAC erkennen**: liest den Klang der verlustfreien Titel und markiert die, die wahrscheinlich aus einer komprimierten Datei entstanden sind. Standardmäßig an.
- **Infos in die Titel schreiben** und **Vorhandene Infos ersetzen**: siehe [Musik → Tags und Cover](/de/guide/music-books-games#tags-und-cover). Standardmäßig aus, und nicht mit Hardlinks.

## Bücher

- **Die Reihe in die Dateien schreiben** und **Vorhandene Infos ersetzen**: siehe [Bücher → Comics und Manga](/de/guide/music-books-games#comics-und-manga). Standardmäßig aus, und nicht mit Hardlinks.

## Eingabeformate

Beschreibt, wie **Ihre** Dateien benannt sind, damit S.O.K Namen liest, die es nicht kennt. Verwenden Sie die Variablen der Dateinamen:

1. Wählen Sie die **Art** (TV-Serie, Film, Musik, Buch, Spiel).
2. Geben Sie ein Muster ein, zum Beispiel `{artist} - {year} - {album} - {track} - {title}`, und klicken Sie auf **Hinzufügen**.
3. Prüfen Sie es: Fügen Sie einen Dateinamen mit Endung in das Feld darunter ein. S.O.K zeigt, was es liest und welches Muster es verwendet hat.

Ihre Muster werden vor den Formen versucht, die S.O.K schon kennt und die unter dem Feld stehen (*Standardmäßig erkannt*).

- Leerzeichen, Punkte und Unterstriche sind dasselbe Trennzeichen: `{title} {year}` liest auch `The.Matrix.1999`.
- `{ignore}` überspringt einen Teil des Namens, etwa die Qualität oder die Release-Gruppe: `{title} {year} {ignore}` liest `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` nimmt vier Ziffern, und die Nummern von Staffel, Folge, Titel und Disc nehmen Ziffern.
- Ein Muster für TV-Serien braucht `{episode}`, die anderen `{title}`.

Ein Video, das ein Muster für TV-Serien liest, zählt auf der Startseite als Folge, eines, das ein Filmmuster liest, als Film.

## Über

- **Version**: die Version, die Sie verwenden.
- **Nach Updates suchen**: Beim Start meldet S.O.K, wenn eine neue Version verfügbar ist. Unter Linux kann es das AppImage durch die neue Version ersetzen und neu starten.
- **Discord Rich Presence**: zeigt in Ihrem Discord-Profil, was Sie in S.O.K tun.
- **Einstellungen zurücksetzen**: setzt nach einer Bestätigung jede Einstellung auf ihren Standardwert zurück.
