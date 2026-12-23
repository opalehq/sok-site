---
title: Bibliotheksprüfung
description: Finden Sie, was Ihrer Bibliothek fehlt, ihre Duplikate und die zu korrigierenden Namen, und korrigieren Sie alles auf einmal.
order: 6.5
---

Die **Bibliothek** schaut sich Ihre Zielordner an, die Bibliothek, die S.O.K aufgebaut hat, und listet, was einen Blick verdient: fehlende Folgen, Duplikate, Namen, die Ihrem Format nicht folgen. Sie liest die Namen und Größen der Dateien und bei manchen den Klang oder die Qualität: Keine Datei wird verändert. Vor **Korrigieren** bewegt sich nichts, und jede Korrektur lässt sich rückgängig machen.

## Ihre Bibliothek prüfen

Klicken Sie oben rechts im Fenster auf die Regale, dann auf **Jetzt prüfen**. Die Prüfung liest Ihre Ordner, fragt dann die Online-Dienste, was Ihren Serien und Alben fehlt, und liest zuletzt den Klang Ihrer FLAC-Dateien. Sie können währenddessen auf eine andere Seite wechseln oder auf **Stoppen** klicken.

S.O.K prüft die Bibliothek einmal von selbst, wenn Sie Ihren ersten Zielordner wählen. Danach prüft es auf Ihren Wunsch, oder beim Start, wenn die letzte Prüfung über eine Woche her ist und **Bibliothek beim Start prüfen** in [Einstellungen → Bibliothek](/de/guide/settings#bibliothek) an ist.

Die Startseite zeigt unter **Deine Bibliothek**, was Ihre Bibliothek enthält und wie viele Punkte die letzte Prüfung zum Ansehen übrig gelassen hat.

## Was sie findet

| Punkt | Was er bedeutet |
| --- | --- |
| **Fehlende Episoden** | Nur die schon ausgestrahlten Folgen, in den Staffeln, die Sie haben, ohne die Specials. |
| **Fehlende Titel** | Bei einem Album, das sicher bekannt ist. Bei Ausgaben, die sich unterscheiden, sagt S.O.K nichts. |
| **Fehlende Bände** | Bei einer Buch- oder Comicreihe nur zwischen Ihrem ersten und Ihrem letzten Band: S.O.K weiß nicht, wo eine Reihe endet. |
| **Duplikate** | Derselbe Film, dieselbe Folge, derselbe Titel oder dasselbe Buch zweimal. S.O.K behält die beste Qualität (Auflösung, Codec und HDR, Quelle; ein FLAC vor einem MP3) oder lässt Sie wählen. Zwei Fassungen oder zwei Teile eines Films sind keine Duplikate. |
| **Zu korrigierende Namen** | Eine Datei, deren Name Ihrem [Format](/de/guide/settings#dateinamen) nicht folgt, mit dem neuen Namen, den sie bekommen soll. Eine Folge ohne Nummer bekommt den auf TMDB gefundenen Namen, wenn kein Zweifel besteht. |
| **Falsche Staffelordner** | Eine Folge im Ordner einer anderen Staffel. |
| **Leere Ordner** | Ein leer gebliebener Ordner, oder einer mit nur Nebendateien und ohne Medien. |
| **Verdächtige FLAC** | Titel, die wahrscheinlich aus einer komprimierten Datei (MP3, AAC…) entstanden sind. Nur zur Information: Nichts bewegt sich. |
| **Zu bestimmen** | Eine Serie oder ein Album, bei dem sich S.O.K nicht sicher ist. Wählen Sie es einmal: S.O.K merkt es sich und vergleicht es sofort. Nicht in der Liste? Suchen Sie es von Hand: Interpret und Album oder den Titel der Serie. |

S.O.K lädt nichts herunter: Eine fehlende Folge oder ein fehlender Titel ist eine Erinnerung. Fehlt ein Zielordner (ein abgezogenes Laufwerk), sagt die Prüfung es und lässt seine Medien aus, statt sie alle als fehlend zu finden.

## Korrigieren

Die Punkte sind danach sortiert, was sie brauchen: **Bereit** (S.O.K weiß, was zu tun ist), **Zu wählen**, **Zu bestimmen**, **Zur Info** und **Gelassen**. Klicken Sie auf einen Punkt, um ihn auf der Bühne zu sehen, dann:

- **Korrigieren** legt jeden Bereit-Punkt auf einmal ab;
- **So lassen** hält einen Punkt aus den nächsten Prüfungen heraus; **Wieder zeigen** holt ihn zurück.

Jede Korrektur steht im [Verlauf](/de/guide/history) und lässt sich von dort rückgängig machen. Ein Duplikat, eine ersetzte Datei oder ein Ordner mit Nebendateien verschwindet nie endgültig: Er kommt in den **S.O.K-Papierkorb**, einen versteckten Ordner `.sok-trash` auf demselben Laufwerk, der standardmäßig nach 30 Tagen geleert wird (7, 30 oder 90 Tage in [Einstellungen → Bibliothek](/de/guide/settings#bibliothek)). Bis dahin legt das Rückgängigmachen der Korrektur ihn zurück.

## In S.O.K Server

Der Server hat dieselbe Prüfung, über die Taste **Bibliothek** in seiner Kopfzeile. Unter [Einstellungen → Bibliothek](/de/guide/server#einstellungen) startet **Die Bibliothek jede Woche prüfen** sie nachts, eine Woche nach der letzten Prüfung, wenn sonst nichts läuft; sie ist standardmäßig an und meldet nur. Siehe [S.O.K Server](/de/guide/server#bibliotheksprüfung). Der Server zeigt außerdem Ihre ganze Bibliothek als Poster, benennt Dateien von Hand um und fügt Untertitel hinzu.
