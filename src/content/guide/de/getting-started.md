---
title: Erste Schritte
description: Installieren Sie S.O.K, lernen Sie die Oberfläche kennen und ordnen Sie Ihren ersten Ordner.
order: 1
---

S.O.K (Storage Organisation Kit) erkennt Ihre Mediendateien mithilfe von Online-Datenbanken, benennt sie um und verschiebt sie in eine saubere Bibliothek, die mit Plex, Jellyfin und Kodi funktioniert.

## Installation

S.O.K gibt es für **Windows 10 und 11 (64 Bit)**, **macOS auf Apple Silicon** (M1 oder neuer) und **Linux** (64 Bit, Intel/AMD oder ARM).

### Windows

1. Öffnen Sie die Seite [Download](/de/download) und laden Sie das Installationsprogramm herunter (`SOK_Setup_vX.Y.Z.exe`).
2. Starten Sie das Installationsprogramm. Es ist auf Englisch; setzen Sie bei Bedarf den Haken bei **Create a desktop shortcut**, um eine Desktop-Verknüpfung anzulegen.
3. Starten Sie **S.O.K** über das Startmenü oder vom Desktop aus.

> Windows SmartScreen kann beim ersten Start des Installationsprogramms eine Warnung anzeigen. Klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.

### macOS

1. Öffnen Sie die Seite [Download](/de/download) und laden Sie das Festplattenabbild herunter (`SOK_macOS_vX.Y.Z.dmg`).
2. Öffnen Sie das Abbild und ziehen Sie **S.O.K** in den Ordner **Programme**.
3. Starten Sie **S.O.K** aus dem Ordner Programme oder über das Launchpad.

> Beim ersten Öffnen meldet macOS, dass der Entwickler nicht überprüft werden kann. Schließen Sie die Meldung, öffnen Sie dann **Systemeinstellungen → Datenschutz & Sicherheit**, scrollen Sie nach unten und klicken Sie neben der Meldung zu S.O.K auf **Dennoch öffnen**. Bestätigen Sie mit Ihrem Passwort. Das ist nur einmal nötig.

### Linux

S.O.K wird als AppImage geliefert: eine einzige Datei, die auf den meisten Distributionen läuft, ohne Installation.

1. Öffnen Sie die Seite [Download](/de/download) und laden Sie das AppImage für Ihren Prozessor herunter:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) für die meisten PCs.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) für ARM-PCs.

   Nicht sicher? Führen Sie `uname -m` in einem Terminal aus: Es gibt `x86_64` oder `aarch64` aus.
2. Erlauben Sie das Ausführen der Datei: Klicken Sie sie im Dateimanager mit der rechten Maustaste an, öffnen Sie **Eigenschaften** und aktivieren Sie **Ausführen der Datei als Programm erlauben** (die Bezeichnung hängt von Ihrer Desktop-Umgebung ab). Im Terminal: `chmod +x SOK_Linux_*.AppImage`.
3. Doppelklicken Sie auf die Datei, um **S.O.K** zu starten. Es trägt sich in Ihr Anwendungsmenü ein, sodass Sie es beim nächsten Mal dort starten können.

> Die Intel/AMD-Version braucht Ubuntu 22.04, Debian 12, Fedora 35 oder eine neuere Distribution. Die ARM-Version braucht Ubuntu 24.04, Debian 13, Fedora 40 oder neuer.

S.O.K funktioniert ohne Einrichtung: Die wichtigsten Datenbanken (TMDB, TVDB) haben einen eingebauten Schlüssel. Sie brauchen nur eine Internetverbindung.

## Die Oberfläche

Oben im Fenster liegt die Navigation:

- der Würfel **S.O.K** führt zurück zur Startseite;
- **Filme**, **Serien**, **Musik**, **Bücher** und **Spiele** öffnen die Seite des jeweiligen Typs. Eine kleine Zahl neben einer Seite zeigt, wie viele Dateien sie zu sortieren hat;
- rechts öffnen die Regale die [Bibliothek](/de/guide/library), die Uhr den [Verlauf](/de/guide/history) und das Zahnrad die [Einstellungen](/de/guide/settings).

Auf dem Mac öffnet auch das Menü **Darstellung** die Seiten: <kbd>Cmd</kbd>+<kbd>1</kbd> für die Startseite, <kbd>Cmd</kbd>+<kbd>2</kbd> bis <kbd>Cmd</kbd>+<kbd>6</kbd> für die fünf Typen, <kbd>Cmd</kbd>+<kbd>Y</kbd> für den Verlauf.

Alle Seiten sind gleich aufgebaut: links, was zu sortieren ist, und rechts die **Bühne**, die das gewählte Element zeigt (sein Poster oder Cover, was S.O.K gefunden hat und wohin es kommt).

### Die Startseite

Die Startseite sagt **Leg alles hier ab.** Legen Sie Dateien oder Ordner irgendwo im Fenster ab, oder klicken Sie auf **Ordner wählen** (<kbd>Cmd</kbd>+<kbd>O</kbd> auf dem Mac, <kbd>Strg</kbd>+<kbd>O</kbd> unter Windows und Linux).

S.O.K sortiert die Dateien nach Typ und schickt jede an ihre Seite, die sie sofort sucht. Die Startseite zeigt dann eine Zeile pro Typ, mit der Zahl der erkannten Dateien und der Dateien, die auf Ihre Antwort warten; **Ansehen** öffnet die Seite.

Bei manchen Dateien kann S.O.K den Typ nur vermuten, etwa bei einem Disc-Image (ein Spiel oder ein Video?) oder einem Video zwischen Folgen (ein Bonus?). Sie stehen unter den Typen, mit dem Grund: Wählen Sie ihren Typ und klicken Sie auf **Hinzufügen**.

Rechts zählt **Deine Bibliothek**, was Ihre Zielordner enthalten, und sagt, wie ihre letzte Prüfung ausgegangen ist; **Ansehen** öffnet die [Bibliothek](/de/guide/library). **Deine Laufwerke** zeigt den belegten und freien Platz auf jedem Laufwerk Ihres Computers. Ein Band erinnert an Ihre letzte Sortierung, mit **Diese Sortierung rückgängig machen**.

### Alles einsortieren

Sind Ihre Dateien erkannt, legt **Alles einsortieren** alles, was Bereit ist, auf jeder Seite auf einmal ab. Das Tastenkürzel funktioniert auf jeder Seite: <kbd>Umschalt</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> auf dem Mac, <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>R</kbd> unter Windows und Linux.

Die Startseite listet zuerst, was einsortiert wird, Typ für Typ: Jedes kommt in den Zielordner seines Typs, und **Deine Laufwerke** zeigt den Platz, der auf jedem Laufwerk bleiben wird. Vor **Einsortieren** bewegt sich nichts. Nur die Bereit-Dateien werden einsortiert: Die, die auf Ihre Antwort warten, bleiben, wo sie sind, und ein Typ ohne Zielordner bleibt ebenfalls.

Das Einsortieren geht Typ für Typ, und Sie können währenddessen auf eine andere Seite wechseln. Am Ende ist jeder Typ eine eigene Sortierung im [Verlauf](/de/guide/history), die sich einzeln rückgängig machen lässt; **Wartendes ansehen** öffnet, was Sie noch braucht.

## Ihre erste Sortierung

Am schnellsten sehen Sie S.O.K bei einer Serie in Aktion:

1. Öffnen Sie **Serien**.
2. Legen Sie den Ordner mit Ihren Folgen im Fenster ab, oder klicken Sie auf **Ordner wählen**. S.O.K gruppiert die Folgen nach Serie und sucht jede Serie.
3. Klicken Sie unten auf **Ordner ändern** und wählen Sie, wohin Ihre Serien kommen. Dort entsteht Ihre Bibliothek. Sie können ihn auch einmal für alle Male unter [Einstellungen → Ziele](/de/guide/settings#ziele) festlegen.
4. Prüfen Sie die neuen Namen in der Liste und klicken Sie dann auf **Folgen sortieren** (<kbd>Cmd</kbd>+<kbd>R</kbd> auf dem Mac, <kbd>Strg</kbd>+<kbd>R</kbd> unter Windows und Linux).

Es gibt keine Bestätigung: Sie können die Sortierung mit **Stoppen** anhalten und rückgängig machen. Am Ende zeigt die Seite, wie viele Dateien sortiert wurden, mit **Ordner öffnen** und **Umbenennung rückgängig machen**: Die Dateien kehren genau dorthin zurück, wo sie waren.

> **Wichtig:** Standardmäßig werden die Dateien **verschoben**: Sie verlassen den Quellordner und kommen ins Ziel. Wählen Sie **Hardlink** oder **Kopieren** unter [Einstellungen → Verhalten](/de/guide/settings#verhalten), um die Originale zu behalten. Sie können eine Sortierung auf der Seite [Verlauf](/de/guide/history) rückgängig machen, solange die Dateien seither nicht verschoben wurden.

## Wie es weitergeht

- [Serien](/de/guide/tv-shows): Serien, Staffeln und Folgen
- [Filme](/de/guide/movies): einen ganzen Ordner mit Filmen auf einmal umbenennen
- [Musik, Bücher und Spiele](/de/guide/music-books-games)
- [Bibliotheksprüfung](/de/guide/library): fehlende Folgen, Duplikate, zu korrigierende Namen
- [Verlauf und Rückgängig](/de/guide/history): umbenannte Dateien zurücklegen
- [Einstellungen](/de/guide/settings): Ziele, Dateinamen, Quellen, Design und Sprache
- [FAQ und Fehlerbehebung](/de/guide/faq)
