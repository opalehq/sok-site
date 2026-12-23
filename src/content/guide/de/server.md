---
title: S.O.K Server
description: Installieren Sie S.O.K mit Docker auf einem NAS oder Heimserver und ordnen Sie Ihre Downloads über eine Webseite.
order: 7
---

S.O.K Server ist dieselbe Engine wie die App, in einem Docker-Image mit einer Weboberfläche. Installieren Sie es auf einem NAS oder Heimserver, nennen Sie ihm Ihre Download-Ordner und ordnen Sie sie in jedem Browser, auf einem Computer, einem Tablet oder einem Handy: Es findet heraus, was jede Datei ist, zeigt die neuen Namen und ordnet alles auf einmal oder Zeile für Zeile ein. Oder lassen Sie es [neue Downloads selbst sortieren](#automatische-sortierung) und Discord, Jellyfin oder Plex Bescheid geben.

Es verwendet standardmäßig **Hardlinks**: Die umbenannte Datei und der Download sind dieselbe Datei auf dem Laufwerk, Ihre Torrents werden also weiter geteilt, ohne mehr Platz zu belegen.

**[Demo ausprobieren](/demo?lang=de)**: die echte Oberfläche in Ihrem Browser, mit einer Beispielbibliothek. Nichts zu installieren, und keine Datei wird umbenannt.

## Installation

S.O.K Server läuft auf jedem Rechner mit Docker, auf Intel/AMD und ARM (`amd64`, `arm64`). Legen Sie eine `docker-compose.yml` an:

```yaml
services:
  sok-server:
    image: ghcr.io/opalehq/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Berlin
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Starten Sie es dann mit `docker compose up -d` und öffnen Sie `http://<ihr-server>:8080`.

| Einstellung | Wirkung |
| --- | --- |
| `/config` | Die Einstellungen, die Datenbank, der Verlauf und die Protokolle. Legen Sie es auf eine Platte mit Backup. |
| `/data` (oder ein beliebiger Ordner) | Ihre Downloads und Ihre Bibliothek, so wie der Server sie sieht. |
| `PUID`, `PGID` | Benutzer und Gruppe, unter denen der Server läuft: Ihnen gehören die Dateien, die er anlegt. Nehmen Sie die Ihres NAS-Benutzers (`id` im Terminal). |
| `TZ` | Ihre Zeitzone, für die angezeigten Daten. |
| `8080:8080` | Der Port der Oberfläche. Ändern Sie die erste Zahl, um einen anderen zu nutzen. |

### Einen gemeinsamen Ordner einbinden, für Hardlinks

Ein Hardlink funktioniert nur **innerhalb einer Einbindung**. Liegen Ihre Downloads in `/mnt/storage/downloads` und Ihre Bibliothek in `/mnt/storage/media`, binden Sie `/mnt/storage` einmal ein (`/mnt/storage:/data`) und nutzen Sie dann `/data/downloads` und `/data/media` in den Einstellungen.

Getrennt eingebunden (`/mnt/storage/downloads:/downloads` und `/mnt/storage/media:/media`) sind es zwei Einbindungen: Hardlinks zwischen ihnen schlagen fehl, selbst auf derselben Platte. Die Einstellungen sagen es Ihnen, bevor etwas umbenannt wird.

## Erster Besuch

Ein Assistent stellt eine Frage nach der anderen:

1. **Konto**: ein Name und ein Passwort mit mindestens 8 Zeichen. Es ist das einzige Konto des Servers, für den Zugang von jedem Gerät aus.
2. **Downloads**: die Ordner, in die Ihr Torrent- oder Usenet-Client seine Downloads legt, so wie der Server sie sieht (`/data/downloads`, nicht der Pfad Ihres NAS). Wählen Sie sie in den Ordnern des Servers.
3. **Mediathek**: wohin jeder Typ kommt (Filme, Serien, Musik, Bücher, Spiele). Klicken Sie auf einen Ordner, um ihn zu ändern; ein Typ, den Sie nicht haben, kann ohne Ordner bleiben.
4. **Und das Original**: **als harte Links** (Standard), **als Kopien** oder **verschoben**.
5. **Von selbst sortieren**: ja oder nein, und wie oft (siehe [Automatische Sortierung](#automatische-sortierung)).

**Fertig** fasst dann zusammen, wohin die Dateien gehen, und **Erste Analyse starten** öffnet die Oberfläche. Alles lässt sich später in den Einstellungen ändern.

Die Oberfläche übernimmt die Sprache Ihres Browsers. Sie bleiben 30 Tage in diesem Browser angemeldet. Nach 5 falschen Passwörtern warten die nächsten Versuche 30 Sekunden.

**Passwort vergessen?** Fügen Sie `SOK_RESET_PASSWORD=1` und Ihr neues Passwort in `SOK_PASSWORD` zum `environment` der Compose-Datei hinzu und starten Sie den Container neu (`docker compose up -d`). Melden Sie sich mit dem neuen Passwort an und entfernen Sie dann beide Zeilen. Ihre Einstellungen, Ihr Verlauf und Ihre Auswahl bleiben erhalten.

## Die Oberfläche

Oben, wie in der App: Der Würfel führt zur **Analyse**, dann **Filme**, **Serien**, **Musik**, **Bücher** und **Spiele**, jeweils mit der Zahl der Dateien, die zu sortieren sind. Rechts der **Verlauf**, die **Einstellungen** und die Taste zum Abmelden. Auf einem Handy ersetzt sie ein Menü.

## Downloads analysieren

Klicken Sie auf der Seite **Analyse** auf **Analysieren**. S.O.K sortiert die Dateien Ihrer Quellordner nach Typ und sucht dann jede; der Fortschritt erscheint live, und Sie können währenddessen die Seite wechseln.

Die Seite zeigt dann, wie viele Dateien zu sortieren sind, mit einer Zeile pro Typ: wie viele erkannt, auszuwählen und nicht gefunden sind, und **Ansehen**, um seinen Bildschirm zu öffnen. Rechts Ihre Quellordner und **Deine Laufwerke**, mit dem belegten und freien Platz.

**Zu prüfen** listet die Dateien, deren Typ eine Vermutung ist (ein Disc-Image, ein Video zwischen Folgen…), mit dem Grund: Klicken Sie auf den richtigen Typ. Die Datei kommt zu ihrem Bildschirm und wird sofort gesucht, und die nächsten Analysen merken es sich.

Jede neue Analyse behält, was Sie gewählt haben: den Treffer, den Suchtext und das Ziel einer wiedergefundenen Zeile.

## Prüfen und einordnen

Jeder Typ hat seinen Bildschirm: einen Satz (*9 Filme zum Sortieren.*), Filter (**Alle**, **Bereit**, **Auszuwählen**, **Nicht gefunden**) und die Liste. Jede Zeile hat das Poster, den gefundenen Titel, was die Datei **war**, und die Anzeige mit fünf Stufen, wie sicher sich S.O.K ist. Eine Serie ist eine Zeile mit ihren Folgen; klicken Sie erneut darauf, um sie ein- oder auszuklappen.

Klicken Sie auf eine Zeile, um sie rechts auf der Bühne zu sehen: ihr Poster, ihre Größe, den Dateimodus, die Datenbank, mit der sie erkannt wurde, und wohin sie **abgelegt wird**. Gibt es für den Typ mehrere Zielordner, klicken Sie auf den, in den sie soll.

| Status | Bedeutung |
| --- | --- |
| **Bereit** | Ein sicherer Treffer: Titel und Jahr (oder Autor, Interpret) stimmen. |
| **Auszuwählen** | Mehrere Ergebnisse kommen in Frage, oder eine Frage wartet (der Ordner einer Serie, die Sprache einer Spur). Die Bühne zeigt die Ergebnisse mit ihrem Poster: Klicken Sie auf das richtige. |
| **Nicht gefunden** | Nichts gefunden. Suchen Sie auf der Bühne einen anderen Titel, oder lassen Sie die Datei, wo sie ist. |

**Das ist es nicht** auf der Bühne sucht eine falsche Zeile erneut.

Klicken Sie unten auf **Filme ordnen** (oder die Folgen, die Titel…), um alle bereiten Zeilen einzuordnen. Um nur einige einzuordnen, klicken Sie Zeilen mit <kbd>Cmd</kbd> oder <kbd>Strg</kbd> an (<kbd>Umschalt</kbd>-Klick für einen Bereich, langes Drücken auf einem Handy) und dann auf **Auswahl ordnen**. Die Zeile unter der Taste nennt den Dateimodus und wohin die Dateien gehen.

Vor dem Start prüft der Server den Platz auf den Laufwerken (siehe *Auf jedem Laufwerk frei halten* in den [Einstellungen](#einstellungen)) und im Hardlink-Modus, ob die Links funktionieren. Die eingeordneten Zeilen verlassen die Liste; eine Datei, die nicht eingeordnet werden konnte, bleibt mit dem Grund auf ihrer Zeile. Am Ende legt **Rückgängig machen** die Dateien zurück.

### Eine Serie, die schon in Ihrer Bibliothek ist

Hat eine Serie schon einen Ordner in Ihrer Serienbibliothek, kommen ihre neuen Folgen dorthin, auch wenn der Ordner anders heißt: S.O.K erkennt ihn an einer ID in seinem Namen oder in seiner `tvshow.nfo`, daran, wohin es die Serie schon einmal gelegt hat, oder an einem der Titel der Serie (ihrem Originaltitel, einer anderen Sprache). Die Bühne sagt, wie es ihn gefunden hat und welche Staffeln und Folgen schon da sind. Der Ordner wird nie umbenannt, und eine neue Staffel wird wie die anderen benannt (`Staffel 05` neben `Staffel 01`).

Hat die Serie mehrere Ordner, wartet die Zeile: Die Bühne fragt **In welchen Ordner?** Wählen Sie einen, oder **Neuer Ordner**.

### Untertitel

Untertitel folgen ihrem Video (`Film.de.srt` wird zu `Dune (2021).de.srt`), wie in der App: auch die eines Ordners `Subs`, und S.O.K liest den Text von Untertiteln ohne Sprache, um sie hinzuzufügen (siehe [Einstellungen → Verhalten](/de/guide/settings#untertitel)).

### Fehlende Untertitel

Mit **Fehlende Untertitel herunterladen** an, unter **Einstellungen → Untertitel**, sucht S.O.K Server nach jeder Sortierung auf OpenSubtitles.com die Untertitel, die einem Video fehlen, in den Sprachen Ihrer Wahl. Es nimmt nur Untertitel, die für Ihre Version des Videos gemacht sind, und keine in der Sprache des Tons. Ein Schlüssel ist nicht nötig; ein OpenSubtitles-Konto ist freiwillig und erlaubt mehr Downloads am Tag. Um die richtigen zu finden, sendet S.O.K einen Fingerabdruck des Videos, nie das Video selbst. Standardmäßig aus.

**Wohin damit** bietet **Neben das Video** (Standard) oder **In die MKV**, wohin auch die mitgelieferten Untertitel des Videos kommen. Das MKV wird dann neu geschrieben, also nicht mit Hardlinks. Für einen einzelnen Film oder eine Folge listet **Untertitel hinzufügen** auf der Seite des Titels in der [Bibliothek](#bibliotheksprüfung) die vorhandenen Untertitel auf und fügt den hinzu, den Sie wählen.

## Die Videos selbst

Drei Schalter unter **Einstellungen → Verhalten** verändern die Videos, nur im Modus **Kopieren** oder **Verschieben**: Mit Hardlinks ist die Datei die des Torrents und darf sich nicht ändern. Sie sind standardmäßig aus.

### Videos in MKV umwandeln

MP4-, M4V-, MOV-, TS- und AVI-Videos werden beim Einordnen zu MKV. Nur der Container ändert sich: Es geht keine Qualität verloren. Das neue MKV wird geprüft (seine Spuren und seine Dauer), bevor es seinen Platz einnimmt; bei einem Problem bleibt das Original unberührt und die Datei auf ihrer Zeile. Im Modus **Verschieben** wird das Original gelöscht, sobald das MKV an seinem Platz ist. Ein AVI, dessen Ton nicht mehr synchron wäre, bleibt ein AVI.

### Spursprachen ergänzen

Eine Audio- oder Untertitelspur ohne Sprache lässt Jellyfin, Plex oder einen Fernseher die falsche wählen. S.O.K liest die Spuren der Videos bei der Analyse, und die Bühne zeigt **Audio ohne Sprache** und **Untertitel ohne Sprache**. Mit dem Schalter schreibt es die Sprachen, bei denen es sich sicher ist: aus dem Namen der Spur (*German AC3 5.1*), aus dem Text eines Untertitels, oder bei einer einzigen Audiospur aus dem Namen der Datei (`GERMAN`, `VOSTFR`…) oder der Originalsprache des Films.

Klicken Sie auf der Bühne auf **Audio ohne Sprache** oder **Untertitel ohne Sprache**, um jede Spur zu sehen, was S.O.K ihr gibt und warum, und ihre Sprache selbst zu wählen (bei einer Serie gilt eine Wahl für alle Folgen). Ihre Wahl wird auch bei ausgeschaltetem Schalter geschrieben.

**Unsichere Sprache** legt fest, was geschieht, wenn eine Spur keine Sprache hat, bei der S.O.K sich sicher ist: **Trotzdem einsortieren** (Standard), **Bei Audio warten** oder **Bei allem warten**. Eine wartende Zeile ist *auszuwählen*: Die Bühne fragt **Welche Sprache?**, mit **Sprachen wählen** und **Ohne diese Sprachen einsortieren**.

### Infos in die Dateien schreiben

S.O.K schreibt die Informationen des Films oder der Folge in sein Video: Titel, Jahr, Regie, Genres, Zusammenfassung und Poster (bei einer Folge Serie, Staffel, Nummer und Titel der Folge). Ein Player, der Windows-Explorer oder der Finder zeigen dann den echten Titel und das Poster statt des Namens des Downloads. Das funktioniert bei MKV- und MP4-Videos und ersetzt die schon vorhandenen Informationen.

## Automatische Sortierung

S.O.K Server kann all das selbst erledigen. Schalten Sie unter **Einstellungen → Automatische Sortierung** die Option **Neue Dateien automatisch sortieren** ein: Es fragt vorher nach, weil die bereiten Zeilen ohne Sie eingeordnet werden, auch die schon angezeigten.

- Alle **5 Minuten** (einstellbar, von 1 bis 1440) schaut der Server in Ihre Quellordner.
- Eine Datei wird genommen, **sobald ihr Download fertig ist**: dieselbe Größe wie beim Blick davor. Dateien, die noch laden (`.part`, `.!qB`, `.crdownload`…), bleiben außen vor.
- Auch Ihr Torrent-Client kann S.O.K melden, dass ein Download fertig ist: Er wird dann sofort sortiert. Erstellen Sie den Schlüssel unter **Sortieren bei Torrent-Ende** und kopieren Sie den angezeigten Befehl in Ihren Client.
- Neue fertige Dateien starten eine Analyse, dann werden die **bereiten** Zeilen eingeordnet. Die auszuwählenden, die nicht gefundenen Zeilen und die zu prüfenden Dateien **warten auf Sie**, wie nach einem Klick auf **Analysieren**.
- Eine Zeile, die Sie selbst bereit machen (ein gewähltes Ergebnis, ein gewählter Ordner, eine angegebene Sprache), wird beim nächsten Blick eingeordnet, auch ohne neue Datei.
- Die Seite Analyse zeigt, dass sie eingeschaltet ist, und die Einstellungen zeigen ihren letzten Blick und was sie eingeordnet hat.

Alles, was sie einordnet, steht im **Verlauf**, als von der automatischen Sortierung eingeordnet markiert, und lässt sich wie der Rest rückgängig machen.

## Schon in Ihrer Bibliothek

Wie in der App vergleicht S.O.K Server einen Film oder eine Folge, die Ihre Bibliothek schon hat, mit der neuen und ersetzt sie nur durch eine sicher bessere Version, sobald Sie auf **Ersetzen** klicken (siehe [Filme → Schon in Ihrer Bibliothek](/de/guide/movies#schon-in-ihrer-bibliothek)). Die alte Kopie kommt in den S.O.K-Papierkorb, auf demselben Laufwerk. Mit **Bessere Version ohne Nachfrage ersetzen** an, unter **Einstellungen → Automatische Sortierung**, ersetzt die automatische Sortierung sie von selbst, wenn es sicher ist; im Zweifel wartet sie auf **Ersetzen**. Standardmäßig aus.

Ist Ihre Kopie genauso gut oder besser, bleibt die neue Datei, wo sie ist, unter dem Filter **Gelassen**. **Diese in den Papierkorb** legt sie in den S.O.K-Papierkorb, und der Verlauf holt sie zurück.

## Seedbox

S.O.K Server kann holen, was auf Ihrer Seedbox fertig ist, und es dann wie den Rest sortieren. Schalten Sie unter **Einstellungen → Seedbox** **Von einer Seedbox holen** ein und geben Sie dann an:

- das **Protokoll**: **SFTP**, **FTPS** oder **FTP**. Bei FTP geht Ihr Passwort unverschlüsselt über das Netzwerk: Bietet Ihre Seedbox FTPS an, wählen Sie es, es ist dasselbe FTP, verschlüsselt;
- die **Adresse**, den **Port**, den **Benutzer** und sein **Passwort** (oder bei SFTP einen **SSH-Schlüssel**, ohne Passphrase eingefügt). Sie werden verschlüsselt gespeichert;
- den **Ordner auf der Seedbox**, der angeschaut wird, und die **Ankunft auf dem Server**: Dieser Ordner wird zu einer Quelle. Legen Sie ihn auf das Laufwerk Ihrer Bibliothek: Das Sortieren ist dann ein einfaches Verschieben;
- die **Maximale Rate** (leer: ohne Grenze) und wie oft **Nachsehen alle** (standardmäßig 5 Minuten).

**Verbindung testen** prüft alles und sagt, was die Seedbox enthält. Bei SFTP wird dem Schlüssel der Seedbox beim ersten Mal vertraut; ändert er sich später, hält der Server an, bis Sie auf **Dem neuen Schlüssel vertrauen** klicken.

Beim ersten Mal listet S.O.K auf, was schon auf der Seedbox liegt, und holt vor Ihrer Antwort nichts: **Alles holen**, einzelne Downloads **Auswählen** oder **Nur was danach ankommt**. Den Rest können Sie später holen.

Eine Datei wird geholt, wenn sich ihre Größe von einem Durchgang zum nächsten nicht mehr ändert, und ein Album oder eine Staffel kommt ganz an, sobald alle ihre Dateien da sind. Die Dateien **bleiben auf der Seedbox**, Sie können sie also weiter teilen. Eine auf halbem Weg unterbrochene Übertragung geht beim nächsten Durchgang weiter, und der Server prüft vor jeder Datei den freien Platz. Die Seite Analyse verfolgt die Übertragungen. Bei ausgeschalteter automatischer Sortierung wartet, was ankommt, in seinem Ordner auf Ihr nächstes **Analysieren**.

## Bibliotheksprüfung

Die Taste **Bibliothek** in der Kopfzeile prüft Ihre Zielordner wie die App: fehlende Folgen, Titel und Bände, Duplikate, zu korrigierende Namen, leere Ordner, verdächtige FLAC (siehe [Bibliotheksprüfung](/de/guide/library)). **Jetzt prüfen** startet sie; vor **Korrigieren** bewegt sich nichts, und jede Korrektur steht im Verlauf. Unter **Einstellungen → Bibliothek** startet **Die Bibliothek jede Woche prüfen** sie nachts, eine Woche nach der letzten Prüfung, wenn sonst nichts läuft (standardmäßig an), und **Tage, die eine Datei im Papierkorb bleibt** reicht von 1 bis 365 (standardmäßig 30).

Die Seite hat zwei Ansichten. **Zu prüfen** listet die Punkte der Prüfung. **Alles** zeigt Ihre ganze Bibliothek als Poster: Filme, Serien, Alben und Bücher, mit ihrer Qualität, ihren Folgen und dem, was fehlt.

Bei einem Film oder einer Serie öffnet **Von Hand umbenennen** die Namen der Dateien, für alles, was kein Dienst kennt (ein Turnier, eine Aufführung, private Videos). Ändern Sie sie einzeln, ersetzen Sie einen Text oder nummerieren Sie alle auf einmal. Vor **Umbenennen** bewegt sich nichts, ein schon vergebener Name wird abgelehnt, und Untertitel folgen ihrem Video. Die Prüfung lässt diese Namen danach, wie sie sind.

## Benachrichtigungen

S.O.K Server sagt Ihnen und Ihren anderen Apps, was passiert. Richten Sie es unter **Einstellungen → Benachrichtigungen** ein: Klicken Sie auf eine Zeile, füllen Sie sie aus, **Speichern**, dann **Testen**:

| Ziel | Was anzugeben ist | Was es tut |
| --- | --- | --- |
| **Discord** | Die Adresse eines Webhooks eines Kanals (Kanaleinstellungen → Integrationen → Webhooks) | Eine Nachricht im Kanal |
| **ntfy** | Der Server (`ntfy.sh` oder Ihr eigener), ein schwer zu erratendes Thema und bei Bedarf ein Token | Eine Benachrichtigung auf Ihrem Handy |
| **Gotify** | Seine Adresse und das Token einer App (Apps → Create application) | Eine Benachrichtigung Ihres Gotify-Servers |
| **Telegram** | Das Token eines Bots, erstellt mit @BotFather; schreiben Sie ihm einmal, dann **Meinen Chat finden** | Eine Nachricht Ihres Bots |
| **E-Mail** | Ihr SMTP-Server, sein Port und seine Sicherheit, Benutzer und Passwort, von wem und an wen | Eine E-Mail |
| **Apprise** | Eine Apprise-Adresse | Über hundert weitere Dienste (Pushover, Slack, Matrix, Signal…) |
| **Jellyfin** | Seine Adresse (`http://jellyfin:8096`) und einen API-Schlüssel (Dashboard → API-Schlüssel) | Aktualisiert die Bibliotheken nach jedem Sortieren |
| **Plex** | Seine Adresse (`http://plex:32400`) und Ihr Plex-Token | Aktualisiert die Bibliotheken nach jedem Sortieren |
| **Webhook** | Eine beliebige Adresse | Sendet das Ereignis als JSON (Home Assistant, n8n…) |

Die Adressen, Schlüssel, Token und Passwörter werden verschlüsselt gespeichert und nach dem Speichern nie wieder angezeigt.

Jedes Ziel wählt, wofür es Bescheid bekommt: **Dateien sortiert**, **Automatisches Sortieren blockiert** (fehlender Platz, Umbenennen abgelehnt), **Seedbox** (ein Problem, und wenn wieder alles normal ist), **Prüfung beendet**, **Bessere Version** (ersetzt oder wartet auf Ihre Wahl) und **Laufwerk fast voll**. Dann, wie gesendet wird:

- **Detail**: **Kurz** (eine Zeile) oder **Ausführlich** (Poster, Felder und Liste der Dateien);
- **Versand**: **Jedes Mal**, **Stündlich** oder eine **Tageszusammenfassung** zur gewählten Uhrzeit;
- **Ruhezeiten**: Die Probleme gehen immer sofort raus, der Rest wartet bis zum Ende der Ruhezeiten oder auf die Zusammenfassung;
- **Medien**: nur bestimmte Typen; und bei Discord eine **Erwähnen**-Option für die Probleme.

Die Vorschau rechts zeigt die Nachricht so, wie das Ziel sie zeigen wird. Tragen Sie die **Adresse von S.O.K Server** ein, so wie sie von außen aufgerufen wird, damit die Nachrichten darauf verweisen. **Laufwerk fast voll** wird einmal gemeldet, wenn ein Laufwerk Ihrer Ordner unter die von Ihnen gesetzte Schwelle fällt (standardmäßig 50 GB; 0 schaltet es aus).

**Ein Skript** kann nach jeder Sortierung ebenfalls laufen, mit der Sortierung als JSON auf seiner Eingabe und `SOK_MEDIA_TYPE`, `SOK_RENAMED` und `SOK_AUTO` in seiner Umgebung. Aus Sicherheitsgründen lässt es sich nicht über die Webseite festlegen: Legen Sie das Skript in einen eingebundenen Ordner und geben Sie seinen Pfad im `environment` des Containers an, zum Beispiel `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Einstellungen

Die Einstellungen sind eine einzige Seite mit Blöcken, und jede Änderung wird sofort gespeichert. Rechts zeigt die Live-Vorschau eine Datei vorher und nachher, mit dem Namensmodell, das Sie bearbeiten.

- **Ordner**: Ihre **Quellen** (überwacht) und die **Ziele** jedes Typs; das erste eines Typs ist sein Standard. **Comics** ist der Ordner der Comics und Manga der Seite Bücher; leer, kommen sie zu den Büchern. Klicken Sie auf **Durchsuchen…**, um einen Ordner des Servers zu wählen.
- **Verhalten**: der **Dateimodus** (**Hardlink**, Standard, **Kopieren** oder **Verschieben**), dann dieselben Schalter wie in der App (siehe [Einstellungen](/de/guide/settings#verhalten)), die [drei Schalter der Videos](#die-videos-selbst), **Unsichere Sprache** und **Auf jedem Laufwerk frei halten** (standardmäßig 1 GB): Vor dem Einordnen prüft der Server, dass die Laufwerke, die Kopien erhalten, diesen Platz behalten; sonst bewegt sich nichts, und er sagt, wie viel fehlt. Im Hardlink-Modus prüft er, ob die Links zwischen Ihren Ordnern funktionieren, und sagt sonst, was zu ändern ist, mit einer Taste für **Kopieren**.
- **Musik** und **Bücher**: dieselben Schalter wie in der App: **Durch eine bessere Version ersetzen**, **Verdächtige FLAC erkennen**, die Tags der Titel und die Reihe der Bücher (siehe [Einstellungen → Musik](/de/guide/settings#musik)).
- **Untertitel**, **Seedbox**, **Automatische Sortierung**, **Bibliothek** und **Benachrichtigungen**: siehe oben.
- **Dateinamen**: die Namensmodelle, dieselben wie in der App (siehe [Einstellungen → Dateinamen](/de/guide/settings#dateinamen)).
- **Quellen**: die zuerst gesuchten Dienste jedes Typs und ihre Schlüssel. Anders als die App hat das Image **keinen integrierten Schlüssel**: TMDB (Filme und Serien) braucht Ihren eigenen Schlüssel, kostenlos auf [themoviedb.org](https://www.themoviedb.org/settings/api). Deezer, MusicBrainz und Open Library funktionieren ohne. Klicken Sie auf einen Dienst, fügen Sie den Schlüssel ein, **Speichern**, dann **Testen**. Schlüssel werden verschlüsselt gespeichert und nie wieder angezeigt. Schlüssel aus Umgebungsvariablen, etwa `API_KEY_TMDB_V4`, erscheinen als *Durch eine Umgebungsvariable gesetzt* und lassen sich in der Oberfläche nicht ändern.
- **Erscheinungsbild**: das **Design**, **Dunkel** (Standard), **Hell** oder **System**, in jedem Browser gespeichert, und die **Sprache** der Oberfläche und der Ordnernamen.
- **Konto** und **Über**: wer angemeldet ist, die Version, der Datenordner und die Dokumentation.

## Verlauf und Rückgängig

Der **Verlauf** listet Ihre Sortierungen nach Tag, mit Uhrzeit, Typ, Dateien, woher und wohin. Klicken Sie auf eine, um ihre Dateien mit dem zu sehen, was jede war: **Rückgängig machen** legt nach einer Bestätigung alle Dateien der Sortierung zurück; **Zurücklegen** legt nur eine Datei zurück (mit ihren Untertiteln). Nach einem teilweisen Rückgängig schließt **Den Rest rückgängig machen** es ab.

- Ein **Hardlink** oder eine **Kopie** wird gelöscht: Das Original hat sich nie bewegt. Eine in MKV umgewandelte Kopie, oder eine, in die Sprachen oder Infos geschrieben wurden, wird ebenfalls gelöscht, solange ihr Original da ist.
- Eine **verschobene** Datei kehrt in ihren alten Ordner zurück.
- Eine **Umbenennung von Hand** machen Sie mit **Alte Namen wiederherstellen** rückgängig, einen hinzugefügten Untertitel mit **Diesen Untertitel entfernen**.

Rückgängig ersetzt nie eine Datei, wie in der App (siehe [Verlauf und Rückgängig](/de/guide/history#was-rückgängig-bewirkt)).

### Bereits verarbeitete Dateien

Mit Hardlinks bleibt eine umbenannte Datei in Ihren Downloads. S.O.K merkt sie sich und lässt sie bei den nächsten Analysen außen vor, solange sie sich nicht ändert: Die Seite Analyse sagt, wie viele beiseitegelassen werden, mit **Anzeigen**. Die Liste **Bereits verarbeitet** des Verlaufs zeigt sie; wählen Sie die, die Sie zurückholen wollen (die Markierung eines Vorschaubilds, <kbd>Cmd</kbd>/<kbd>Strg</kbd>-Klick oder langes Drücken), und klicken Sie auf **Erneut analysieren**: Die nächste Analyse nimmt sie, als wären sie gerade angekommen. Eine Datei, deren Sortierung rückgängig gemacht wurde, wird ebenfalls erneut analysiert.

## Aktualisieren

```sh
docker compose pull
docker compose up -d
```

Ihre Einstellungen, Ihr Verlauf und Ihre Auswahl bleiben in `/config` erhalten.

## Hinter einem Reverse Proxy

S.O.K Server funktioniert hinter Nginx, Traefik oder Caddy. Fragt Ihr Proxy schon nach einer Anmeldung (Authelia, Authentik…), können Sie die Anmeldung von S.O.K mit `SOK_AUTH=none` abschalten: Ein Banner erinnert dann daran, dass der Proxy den Server schützt.
