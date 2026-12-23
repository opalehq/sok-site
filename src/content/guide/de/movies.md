---
title: Filme
description: Benennen Sie viele Filmdateien auf einmal um, jede mit ihrem eigenen Film.
order: 3
---

Die Seite **Filme** benennt einen ganzen Stapel Filme auf einmal um: Jede Datei bekommt ihren eigenen Film.

**Unterstützte Formate:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Schritt für Schritt

### 1. Fügen Sie Ihre Filme hinzu

Legen Sie Ihre Videodateien oder Ordner im Fenster ab, oder klicken Sie auf **Ordner wählen**. S.O.K sucht Videos in den Ordnern, auch in ihren Unterordnern. Sie können jederzeit weitere Dateien ablegen: Sie kommen zur Liste dazu.

S.O.K sucht dann jede Datei selbstständig, anhand ihres Namens.

### 2. Prüfen Sie die Liste

Jeder Film ist eine Zeile: sein Poster, der gefundene Titel und das Jahr, und darunter, was die Datei **war**, ihr ursprünglicher Name. Rechts die aus dem Namen gelesene Qualität (`4K`, `1080p`…) und eine Anzeige mit fünf Stufen: wie sicher sich S.O.K beim Treffer ist.

Klicken Sie auf eine Zeile, oder bewegen Sie sich mit den Tasten <kbd>↑</kbd> und <kbd>↓</kbd>, um sie auf der Bühne zu sehen: ihr Poster, ihr Format, ihre Größe, die Datenbank, mit der sie erkannt wurde, und den vollständigen Pfad, unter dem sie **abgelegt wird**.

Der Satz unter dem Titel fasst die Liste zusammen, zum Beispiel *6 erkannt. 1 wartet auf deine Antwort.* Ein Film ist erkannt, wenn ein Treffer den Titel der Datei hat und, falls die Datei eines nennt, ihr Jahr. Die anderen warten auf Sie:

- **Mehrere Treffer kommen in Frage**, oder **nichts wurde gefunden** (der Titel zeigt *Unbekannter Titel*): Die Bühne fragt **Welcher Film ist es?** Geben Sie den Titel ins Suchfeld ein (mit dem Jahr unterscheiden Sie Remakes: `Dune 2021`) und klicken Sie auf das richtige Ergebnis. **Abbrechen** führt zurück zur Bühne.
- **Der Treffer ist falsch**: Klicken Sie auf der Bühne auf **Das ist er nicht**, suchen Sie dann und wählen Sie den richtigen.
- **Die Datei ist kein Film**, oder Sie wollen sie heraushalten: Klicken Sie auf **Datei liegen lassen**. Sie verlässt die Liste und bleibt, wo sie ist.

### 3. Wählen Sie das Ziel

Das Ziel der Filme ist das aus [Einstellungen → Ziele](/de/guide/settings#ziele). Um es zu ändern, klicken Sie unten auf **Ordner ändern**. Die Zeile unter den Tasten zeigt, wohin die Filme kommen und wie viele nicht erkannte Dateien bleiben, wo sie sind.

### 4. Sortieren Sie

Klicken Sie auf **Filme sortieren**: Die Zahl darauf ist die Zahl der erkannten Filme. Das Tastenkürzel ist <kbd>Cmd</kbd>+<kbd>R</kbd> auf dem Mac, <kbd>Strg</kbd>+<kbd>R</kbd> unter Windows und Linux.

Nur die erkannten Filme werden umbenannt; die anderen bleiben in der Liste. Es gibt keine Bestätigung: Die Liste zeigt jede Datei, während sie bewegt wird, und **Stoppen** hält nach der laufenden Datei an (was schon sortiert ist, bleibt sortiert). Sie können währenddessen auf eine andere Seite wechseln.

Am Ende zeigt die Seite *5 Filme sortiert.*, mit jedem neuen Pfad, der benötigten Zeit und dem, was liegen blieb. **Ordner öffnen** zeigt das Ziel; **Umbenennung rückgängig machen** legt jede Datei genau dorthin zurück, wo sie war. Eine Datei, die noch wartet, hat eine Taste **Wählen**: Wählen Sie ihren Film und sortieren Sie erneut.

## Ergebnis

Mit dem Standardformat wird jede Datei im Zielordner in `Titel (Jahr)` umbenannt:

```text
Filme/
├── Dune (2021).mkv
├── Inception (2010).mp4
└── Matrix (1999).mkv
```
Sie können das Format unter [Einstellungen → Dateinamen](/de/guide/settings#dateinamen) ändern, zum Beispiel um mit `{quality}` die Qualität hinzuzufügen. Untertitel folgen ihrem Film (siehe [Einstellungen → Verhalten](/de/guide/settings#verhalten)).

Eine besondere Fassung behält ihren Namen, `Heat (1995) - Director's Cut.mkv`, und ein Film aus mehreren Dateien behält seine Teile: `Dune (2021) - cd1.avi` und `Dune (2021) - cd2.avi`.

## Schon in Ihrer Bibliothek

Vor dem Sortieren schaut S.O.K, ob Ihre Bibliothek den Film schon hat: dieselbe Datei oder derselbe Film in seinem Ordner. Dann vergleicht es nur, was es sicher lesen kann: die **Auflösung**, dann den **Codec** und das HDR, dann die **Quelle** (WEB, Blu-ray, Remux). Die Größe entscheidet nie allein. Die Qualität der alten Datei stammt aus ihrem Namen, aus ihrem ursprünglichen Namen im Verlauf, oder aus der Datei selbst, wenn [MKVToolNix](/de/guide/settings#werkzeuge) da ist.

- **Bessere Version**: Die neue Datei ist besser. Die Zeile sagt *zu ersetzen*; klicken Sie auf der Bühne auf **Ersetzen**. Beim Sortieren kommt die alte Datei in den S.O.K-Papierkorb, auf demselben Laufwerk, und ihre Untertitel in einer Sprache, die der neuen fehlt, bleiben erhalten.
- **Schon in deiner Mediathek**: Ihre Kopie ist genauso gut oder besser. Die neue Datei bleibt, wo sie ist; **Trotzdem ersetzen** sortiert sie dennoch.
- **Qualität unbekannt**: S.O.K kann die Qualität der alten Datei nicht lesen und fragt Sie deshalb: **Ersetzen** oder **Die alte behalten**.

Die Bühne zeigt beide Dateien nebeneinander, Kriterium für Kriterium, und wo jede Qualität gelesen wurde. Der Papierkorb wird standardmäßig nach 30 Tagen geleert (siehe [Einstellungen → Bibliothek](/de/guide/settings#bibliothek)); bis dahin legt das Rückgängigmachen der Sortierung im [Verlauf](/de/guide/history) die alte Datei zurück.
