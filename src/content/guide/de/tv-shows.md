---
title: Serien
description: Benennen Sie Ihre Folgen um und sortieren Sie sie in Serien- und Staffelordner.
order: 2
---

Die Seite **Serien** nimmt Folgen, von einer Serie oder von mehreren, und macht daraus eine nach Serie und Staffel geordnete Bibliothek.

## Bevor Sie beginnen

S.O.K findet die Staffel- und Folgennummer in jedem Dateinamen. Die häufigsten Schreibweisen sind:

| Schreibweise | Beispiel |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Eine Datei, deren Namen S.O.K nicht lesen kann, lässt sich unter [Einstellungen → Eingabeformate](/de/guide/settings#eingabeformate) beschreiben.

Für eine Folge ohne Nummer, die schon in Ihrer Bibliothek ist, wie `Staffel 2/05 - Der Titel.mkv`, sucht die [Bibliotheksprüfung](/de/guide/library) auf TMDB und schlägt ihren Namen vor.

**Unterstützte Formate:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Schritt für Schritt

### 1. Fügen Sie Ihre Folgen hinzu

Legen Sie einen oder mehrere Ordner im Fenster ab, oder klicken Sie auf **Ordner wählen**. S.O.K sucht auch in Unterordnern. Es gruppiert die Folgen nach Serie, ein Download-Ordner mit mehreren Serien ist also kein Problem: Der Satz unter dem Titel sagt dann *Verteilt auf 2 Serien.*

### 2. Prüfen Sie jede Serie

Jede Serie ist eine Zeile: ihr Poster, ihr Titel, ihre Staffeln und die Zahl der Folgen (*Staffel 1 · 3 Folgen*). Unter der gewählten Serie stehen ihre Folgen mit ihrem neuen Namen (*S01E01 Der Einstieg*) und dem, was jede Datei war.

Die Bühne zeigt das Poster der Serie und für jede Staffel ein Quadrat pro Folge: Die Folgen, die Sie haben, leuchten, zum Beispiel *3 von 7 Folgen gefunden*.

Ist sich S.O.K bei der Serie nicht sicher oder hat nichts gefunden, fragt die Bühne **Welche Serie ist es?** Geben Sie den Titel ein und klicken Sie auf das richtige Ergebnis (das Jahr hilft, Remakes zu unterscheiden). **Das ist er nicht** sucht eine falsche Serie erneut, und **Datei liegen lassen** nimmt sie aus der Liste: Ihre Dateien bleiben, wo sie sind.

### 3. Wählen Sie das Ziel

Das Ziel der Serien ist das aus [Einstellungen → Ziele](/de/guide/settings#ziele), meist der Stammordner Ihrer Serienbibliothek (zum Beispiel `D:\Medien\Serien`). Um es zu ändern, klicken Sie unten auf **Ordner ändern**.

### 4. Sortieren Sie

Klicken Sie auf **Folgen sortieren** (<kbd>Cmd</kbd>+<kbd>R</kbd> auf dem Mac, <kbd>Strg</kbd>+<kbd>R</kbd> unter Windows und Linux). Es gibt keine Bestätigung: Die Liste zeigt jede Datei, während sie bewegt wird, und **Stoppen** hält nach der laufenden Datei an. Am Ende legt **Umbenennung rückgängig machen** jede Datei dorthin zurück, wo sie war.

## Ergebnis

Mit den Standardeinstellungen erhalten Sie:

```text
Serien/
└── Breaking Bad/
    ├── Staffel 1/
    │   ├── Breaking Bad S01E01 Der Einstieg.mkv
    │   └── Breaking Bad S01E02 Die Katze ist im Sack.mkv
    └── Staffel 2/
        └── ...
```
Das Wort *Staffel* folgt der Sprache der App (*Season*, *Saison*…). Hat die Serie in ihrem Ordner schon Staffelordner, wird eine neue Staffel wie diese benannt: `Staffel 05` neben `Staffel 01`.

Sie können das Format der Namen unter [Einstellungen → Dateinamen](/de/guide/settings#dateinamen) ändern. Jede Sortierung steht auf der Seite [Verlauf](/de/guide/history).

## Folgen, die schon in Ihrer Bibliothek sind

Wie bei Filmen vergleicht S.O.K eine Folge, die Ihre Bibliothek schon hat, mit der neuen und ersetzt sie nur durch eine bessere Version, sobald Sie auf **Ersetzen** klicken (siehe [Filme → Schon in Ihrer Bibliothek](/de/guide/movies#schon-in-ihrer-bibliothek)). Ein Staffelpaket wird Folge für Folge beurteilt: Die Zeile sagt zum Beispiel *2 neu · 1 schon da*, und **Ersetzen** sortiert die neuen und besseren Folgen und lässt die anderen.
