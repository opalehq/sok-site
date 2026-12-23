---
title: Verlauf und Rückgängig
description: Sehen Sie Ihre Umbenennungen und legen Sie die Dateien zurück, wo sie waren.
order: 6
---

S.O.K merkt sich Ihre letzten 100 Sortierungen. Jede lässt sich rückgängig machen, ganz oder Datei für Datei.

## Direkt nach einer Sortierung

Am Ende einer Sortierung hat die Seite die Taste **Umbenennung rückgängig machen**. Klicken Sie darauf, und die Dateien kehren mit ihrem alten Namen in ihren Ordner zurück. Sie kommen auch zurück in die Liste: Sie können einen anderen Treffer wählen und sie erneut sortieren.

Die Startseite erinnert in einem Band ebenfalls an Ihre letzte Sortierung, mit **Diese Sortierung rückgängig machen**.

## Die Seite Verlauf

Klicken Sie oben rechts im Fenster auf die Uhr (auf dem Mac auch **Darstellung → Verlauf** oder <kbd>Cmd</kbd>+<kbd>Y</kbd>). Die Sortierungen sind nach Tag gruppiert (heute, gestern, früher in diesem Monat); ältere Monate sind zu je einer Zeile zusammengefaltet. Jede Zeile zeigt die Uhrzeit, die Cover, was sortiert wurde (*5 Dateien sortiert*), woher und wohin, und die Größe.

Klicken Sie auf eine Sortierung, um sie auf der Bühne zu sehen: woher sie kam und wohin sie ging, die Übertragung (verschoben, Hardlinks oder kopiert), die Größe und ihre Dateien, jede mit dem, was sie **war**. Zeigen Sie auf einen Pfad, um ihn vollständig zu lesen.

- **Rückgängig** legt nach einer Bestätigung alle Dateien der Sortierung zurück.
- Die Taste neben einer Datei (**Diese Datei zurücklegen**) legt nur diese Datei zurück. Hat eine Sortierung viele Dateien, klicken Sie auf *und N weitere Dateien*, um alle aufzulisten.
- **Ordner öffnen** zeigt, wohin die Dateien gegangen sind.
- Eine Sortierung mit **Verdächtiges FLAC** sagt es in ihrer Zeile und zeigt diese Titel zuerst.
- Eine rückgängig gemachte Sortierung ist mit *Rückgängig gemacht* markiert, oder mit *Teilweise rückgängig gemacht*, wenn nur einige ihrer Dateien zurückgekehrt sind. Wurden seither Dateien verschoben, steht das in der Zeile.
- **Verlauf leeren**, unten, vergisst nach einer Bestätigung alle Sortierungen. Die Dateien bleiben, wo sie sind, aber die Sortierungen lassen sich nicht mehr rückgängig machen.

## Was Rückgängig bewirkt

- Jede Datei kehrt mit ihrem alten Namen in ihren alten Ordner zurück. Ihre Untertitel kommen mit.
- Eine mit **Hardlink** oder als **Kopie** sortierte Datei wird gelöscht, wenn das Original noch da ist: Das Original hat sich nie bewegt.
- Hat eine Sortierung eine Datei ersetzt und war *Backup vor dem Umbenennen* aktiv, wird die ersetzte Datei zurückgelegt.
- Die von der Sortierung gespeicherten Poster und Cover werden gelöscht, sobald alle ihre Dateien zurück sind. Bilder, die schon da waren, werden nie angerührt.
- Die von der Sortierung erstellten Ordner werden gelöscht, wenn sie leer bleiben.
- Eine Datei, die eine bessere Version ersetzt hat, oder eine, die eine Korrektur der [Bibliotheksprüfung](/de/guide/library) in den S.O.K-Papierkorb geschickt hat, kommt aus dem Papierkorb zurück, solange er nicht geleert wurde.

Rückgängig **ersetzt nie eine Datei**. Eine Datei bleibt, wo sie ist, und steht mit dem Grund in der Meldung, wenn:

- sie seit der Sortierung **verschoben oder gelöscht** wurde;
- **eine andere Datei ihren alten Namen** im alten Ordner trägt.

Verschieben oder benennen Sie diese Datei selbst um und klicken Sie dann erneut auf **Rückgängig**: Die schon zurückgekehrten Dateien werden übersprungen.
