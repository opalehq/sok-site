---
title: S.O.K Server
description: Installi S.O.K su un NAS o un server domestico con Docker e riordini i Suoi download da una pagina web.
order: 7
---

S.O.K Server è lo stesso motore dell'app, in un'immagine Docker con un'interfaccia web. Lo installi su un NAS o un server domestico, gli indichi le Sue cartelle di download e le riordini da qualsiasi browser, su un computer, un tablet o un telefono: capisce cos'è ogni file, mostra i nuovi nomi e sistema tutto in una volta o riga per riga. Oppure lo lasci [sistemare da solo i nuovi download](#ordinamento-automatico) e avvisare Discord, Jellyfin o Plex.

Usa i **collegamenti fisici** per impostazione predefinita: il file rinominato e il download sono lo stesso file sul disco, così i Suoi torrent continuano a essere condivisi senza occupare altro spazio.

**[Provi la demo](/demo?lang=it)**: la vera interfaccia nel Suo browser, con una libreria di esempio. Niente da installare, e nessun file viene rinominato.

## Installarlo

S.O.K Server funziona su qualsiasi computer con Docker, su Intel/AMD e ARM (`amd64`, `arm64`). Crei un `docker-compose.yml`:

```yaml
services:
  sok-server:
    image: ghcr.io/opalehq/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Rome
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Poi lo avvii con `docker compose up -d` e apra `http://<il-suo-server>:8080`.

| Impostazione | A cosa serve |
| --- | --- |
| `/config` | Le impostazioni, il database, la cronologia e i log. Lo tenga su un disco con backup. |
| `/data` (o la cartella che preferisce) | I Suoi download e la Sua libreria, come li vede il server. |
| `PUID`, `PGID` | L'utente e il gruppo con cui gira il server: i file che crea appartengono a loro. Usi quelli del Suo utente del NAS (`id` in un terminale). |
| `TZ` | Il Suo fuso orario, per le date mostrate. |
| `8080:8080` | La porta dell'interfaccia. Cambi il primo numero per usarne un'altra. |

### Monti una sola cartella genitore, per i collegamenti fisici

Un collegamento fisico funziona solo **all'interno di uno stesso montaggio**. Se i Suoi download sono in `/mnt/storage/downloads` e la Sua libreria in `/mnt/storage/media`, monti `/mnt/storage` una sola volta (`/mnt/storage:/data`), poi usi `/data/downloads` e `/data/media` nelle impostazioni.

Montarle separatamente (`/mnt/storage/downloads:/downloads` e `/mnt/storage/media:/media`) crea due montaggi: i collegamenti fisici tra loro falliscono, anche sullo stesso disco. Le impostazioni glielo segnalano prima di qualsiasi rinomina.

## Prima visita

Un assistente fa una domanda alla volta:

1. **Account**: un nome e una password di almeno 8 caratteri. È l'unico account del server, per entrare da qualsiasi dispositivo.
2. **Download**: le cartelle dove il Suo client torrent o Usenet mette ciò che scarica, come le vede il server (`/data/downloads`, non il percorso del Suo NAS). Le scelga tra le cartelle del server.
3. **Libreria**: dove va ogni tipo (film, serie, musica, libri, giochi). Clicchi su una cartella per cambiarla; un tipo che non ha può restare senza cartella.
4. **E l'originale**: **come hard link** (predefinito), **come copie** o **spostati**.
5. **Sistemare da solo**: sì o no, e ogni quanto (veda [Ordinamento automatico](#ordinamento-automatico)).

**È pronto** riassume poi dove vanno i file, e **Avvia la prima analisi** apre l'interfaccia. Tutto si può cambiare in seguito nelle impostazioni.

L'interfaccia prende la lingua del Suo browser. Resta connesso per 30 giorni su quel browser. Dopo 5 password sbagliate, i tentativi successivi attendono 30 secondi.

**Password dimenticata?** Aggiunga `SOK_RESET_PASSWORD=1` e la Sua nuova password in `SOK_PASSWORD` all'`environment` del file compose, poi riavvii il container (`docker compose up -d`). Acceda con la nuova password, poi tolga le due righe. Le Sue impostazioni, la Sua cronologia e le Sue scelte vengono conservate.

## L'interfaccia

In alto, come nell'app: il cubo porta all'**Analisi**, poi **Film**, **Serie TV**, **Musica**, **Libri** e **Giochi**, ognuno con il numero di file da sistemare. A destra, la **Cronologia**, le **Impostazioni** e il tasto per uscire. Su un telefono, un menu li sostituisce.

## Analizzare i download

Nella pagina **Analisi**, clicchi su **Analizza**. S.O.K ordina i file delle Sue cartelle di origine per tipo, poi cerca ciascuno di essi; l'avanzamento si vede in diretta, e nel frattempo può cambiare pagina.

La pagina indica poi quanti file ci sono da sistemare, con una riga per tipo: quanti sono riconosciuti, da scegliere e non trovati, e **Vedi** per aprirne la schermata. A destra, le Sue cartelle di origine e **I tuoi dischi**, con lo spazio usato e libero.

**Da verificare** elenca i file il cui tipo è una supposizione (un'immagine disco, un video tra episodi…), con il motivo: clicchi sul tipo giusto. Il file raggiunge la sua schermata e viene cercato subito, e le analisi successive se lo ricordano.

Ogni nuova analisi conserva ciò che ha scelto: il risultato, il testo di ricerca e la destinazione di una riga ritrovata.

## Controllare e sistemare

Ogni tipo ha la sua schermata: una frase (*9 film da sistemare.*), dei filtri (**Tutti**, **Pronti**, **Da scegliere**, **Non trovati**) e l'elenco. Ogni riga ha la locandina, il titolo trovato, ciò che il file **era** e l'indicatore a cinque tacche di quanto S.O.K è sicuro. Una serie è una sola riga con i suoi episodi; ci clicchi di nuovo per ripiegarli o aprirli.

Clicchi su una riga per vederla sulla scena a destra: la sua locandina, la sua dimensione, la modalità file, il database che l'ha riconosciuta e dove **sarà sistemato**. Con più cartelle di destinazione per il tipo, clicchi su quella in cui deve andare.

| Stato | Significato |
| --- | --- |
| **Pronto** | Un risultato sicuro: il titolo e l'anno (o l'autore, l'artista) corrispondono. |
| **Da scegliere** | Più risultati possibili, o una domanda in sospeso (la cartella di una serie, la lingua di una traccia). La scena mostra i risultati, con la loro locandina: clicchi su quello giusto. |
| **Non trovato** | Non è stato trovato nulla. Cerchi un altro titolo sulla scena, o lasci il file dov'è. |

**Non è questo**, sulla scena, ricerca una riga sbagliata.

Clicchi su **Sistema i film** (o gli episodi, le tracce…), in basso, per sistemare tutte le righe pronte. Per sistemarne solo alcune, faccia <kbd>Cmd</kbd>-clic o <kbd>Ctrl</kbd>-clic sulle righe (<kbd>Maiusc</kbd>-clic per un intervallo, una pressione lunga su un telefono), poi clicchi su **Sistema la selezione**. La riga sotto il tasto indica la modalità file e dove vanno i file.

Prima di iniziare, il server verifica lo spazio sui dischi (veda *Lascia libero su ogni disco* nelle [Impostazioni](#impostazioni)) e, in modalità collegamento fisico, che i collegamenti possano funzionare. Le righe sistemate escono dall'elenco; un file che non è stato possibile sistemare resta sulla sua riga, con il motivo. Alla fine, **Annulla questo** rimette a posto i file.

### Una serie già presente nella Sua libreria

Quando una serie ha già una cartella nella Sua libreria di serie, i suoi nuovi episodi vanno lì, anche se la cartella ha un altro nome: S.O.K la riconosce da un identificativo nel suo nome o nel suo `tvshow.nfo`, da dove ha già messo la serie in passato, o da uno dei titoli della serie (il titolo originale, un'altra lingua). La scena dice come l'ha trovata e quali stagioni ed episodi ci sono già. La cartella non viene mai rinominata, e una nuova stagione prende lo stile delle altre (`Stagione 05` accanto a `Stagione 01`).

Quando la serie ha più cartelle, la riga aspetta: la scena chiede **In quale cartella?** Ne scelga una, oppure **Nuova cartella**.

### Sottotitoli

I sottotitoli seguono il loro video (`Film.it.srt` diventa `Dune (2021).it.srt`), come nell'app: anche quelli di una cartella `Subs`, e S.O.K legge il testo dei sottotitoli senza lingua per aggiungerla (veda [Impostazioni → Comportamento](/it/guide/settings#sottotitoli)).

### Sottotitoli mancanti

Con **Scarica i sottotitoli mancanti** attivo, in **Impostazioni → Sottotitoli**, S.O.K Server cerca su OpenSubtitles.com, dopo ogni ordinamento, i sottotitoli che mancano a un video, nelle lingue che sceglie. Prende solo sottotitoli fatti per la Sua versione del video, e nessuno nella lingua del suo audio. Non serve alcuna chiave; un account OpenSubtitles è facoltativo e dà più download al giorno. Per trovare quelli giusti, S.O.K invia un'impronta del video, mai il video stesso. Disattivato per impostazione predefinita.

**Dove metterli** propone **Accanto al video** (l'impostazione predefinita) o **Nell'MKV**, che include anche i sottotitoli arrivati con il video. L'MKV viene allora riscritto, quindi non con i collegamenti fisici. Per un solo film o episodio, **Aggiungi sottotitoli** nella sua scheda della [libreria](#verifica-della-libreria) elenca i sottotitoli esistenti e aggiunge quello che sceglie.

## I video stessi

Tre interruttori di **Impostazioni → Comportamento** modificano i video, solo in modalità **Copia** o **Sposta**: con i collegamenti fisici, il file è quello del torrent e non deve cambiare. Sono disattivati per impostazione predefinita.

### Converti i video in MKV

I video MP4, M4V, MOV, TS e AVI diventano MKV mentre vengono sistemati. Cambia solo il contenitore: non si perde qualità. Il nuovo MKV viene verificato (le sue tracce e la sua durata) prima di prendere il suo posto; al minimo problema, l'originale non viene toccato e il file resta sulla sua riga. In modalità **Sposta**, l'originale viene eliminato una volta che il MKV è al suo posto. Un AVI il cui audio andrebbe fuori sincrono resta un AVI.

### Completa le lingue delle tracce

Una traccia audio o di sottotitoli senza lingua fa scegliere quella sbagliata a Jellyfin, Plex o a un televisore. S.O.K legge le tracce dei video durante l'analisi, e la scena mostra **Audio senza lingua** e **Sottotitoli senza lingua**. Con l'interruttore attivo, scrive le lingue di cui è sicuro: dal nome della traccia (*Italian AC3 5.1*), dal testo di un sottotitolo, oppure, per una sola traccia audio, dal nome del file (`ITA`, `VOSTFR`…) o dalla lingua originale del film.

Clicchi su **Audio senza lingua** o **Sottotitoli senza lingua** sulla scena per vedere ogni traccia, cosa le dà S.O.K e perché, e sceglierne Lei la lingua (per una serie, una scelta vale per tutti gli episodi). Le Sue scelte vengono scritte anche con l'interruttore disattivato.

**Lingua incerta** dice cosa succede quando una traccia non ha una lingua di cui S.O.K è sicuro: **Riordina comunque** (predefinito), **Attendi per l'audio** o **Attendi per tutto**. Una riga in attesa è *da scegliere*: la scena chiede **Quale lingua?**, con **Scegli le lingue** e **Riordina senza queste lingue**.

### Scrivi le informazioni nei file

S.O.K scrive le informazioni del film o dell'episodio nel suo video: il titolo, l'anno, i registi, i generi, la trama e la locandina (per un episodio, la serie, la stagione, il numero e il titolo dell'episodio). Un lettore, Esplora file di Windows o il Finder mostrano allora il vero titolo e la locandina invece del nome del download. Funziona con i video MKV e MP4, e sostituisce le informazioni già presenti.

## Ordinamento automatico

S.O.K Server può fare tutto questo da solo. In **Impostazioni → Ordinamento automatico**, attivi **Ordina automaticamente i nuovi file**: prima chiede conferma, perché le righe pronte verranno sistemate senza di Lei, anche quelle già mostrate.

- Ogni **5 minuti** (modificabile, da 1 a 1440), il server guarda le Sue cartelle di origine.
- Un file viene preso **quando il suo download è terminato**: la stessa dimensione del passaggio precedente. I file ancora in download (`.part`, `.!qB`, `.crdownload`…) vengono lasciati fuori.
- Anche il Suo client torrent può avvisare S.O.K che un download è terminato: viene allora ordinato subito. Crei la chiave in **Ordina a fine torrent** e copi il comando mostrato nel Suo client.
- I nuovi file terminati avviano un'analisi, poi le righe **pronte** vengono sistemate. Le righe da scegliere, quelle non trovate e i file da verificare **La aspettano**, come dopo un clic su **Analizza**.
- Una riga che rende pronta Lei stesso (un risultato scelto, una cartella scelta, una lingua indicata) viene sistemata al passaggio successivo, anche senza nuovi file.
- La pagina Analisi indica che è attivo, e le impostazioni mostrano il suo ultimo passaggio e ciò che ha sistemato.

Tutto ciò che sistema è nella **Cronologia**, segnato come sistemato dall'ordinamento automatico, e si annulla come il resto.

## Già nella Sua libreria

Come nell'app, S.O.K Server confronta un film o un episodio che la Sua libreria ha già con il nuovo, e lo sostituisce solo con una versione sicuramente migliore, quando clicca su **Sostituisci** (veda [Film → Già nella Sua libreria](/it/guide/movies#già-nella-sua-libreria)). La vecchia copia va nel cestino di S.O.K, sullo stesso disco. Con **Sostituisci una versione migliore senza chiedere** attivo, in **Impostazioni → Ordinamento automatico**, l'ordinamento automatico la sostituisce da solo quando è sicuro; nel dubbio, aspetta **Sostituisci**. Disattivato per impostazione predefinita.

Quando la Sua copia è altrettanto buona o migliore, il nuovo file resta dov'è, sotto il filtro **Lasciati**. **Metti questo nel cestino** lo manda nel cestino di S.O.K, e la Cronologia lo ripristina.

## Seedbox

S.O.K Server può recuperare ciò che è finito sulla Sua seedbox, poi sistemarlo come il resto. In **Impostazioni → Seedbox**, attivi **Recupera da una seedbox**, poi indichi:

- il **Protocollo**: **SFTP**, **FTPS** o **FTP**. In FTP la Sua password viaggia in chiaro sulla rete: se la Sua seedbox offre FTPS, lo scelga, è lo stesso FTP, cifrato;
- l'**Indirizzo**, la **Porta**, l'**Utente** e la sua **Password** (oppure una **Chiave SSH** in SFTP, incollata senza passphrase). Vengono salvati cifrati;
- la **Cartella sulla seedbox** da guardare, e l'**Arrivo sul server**: questa cartella diventa una origine. La metta sul disco della Sua libreria: sistemare sarà allora un semplice spostamento;
- la **Velocità massima** (vuoto: nessun limite) e ogni quanto **Controlla ogni** (5 minuti per impostazione predefinita).

**Prova la connessione** verifica tutto e dice cosa contiene la seedbox. In SFTP, la chiave della seedbox viene considerata affidabile la prima volta; se in seguito cambia, il server si ferma finché non clicca su **Fidati della nuova chiave**.

La prima volta, S.O.K elenca ciò che la seedbox contiene già e non recupera nulla prima della Sua risposta: **Recupera tutto**, **Scegli** alcuni download, oppure **Solo ciò che arriva dopo**. Può recuperare il resto più tardi.

Un file viene preso quando la sua dimensione non cambia più da un passaggio al successivo, e un album o una stagione arriva intero, quando tutti i suoi file ci sono. I file **restano sulla seedbox**, così può continuare a condividerli. Un trasferimento interrotto a metà riprende al passaggio successivo, e il server verifica lo spazio libero prima di ogni file. La pagina Analisi segue i trasferimenti. Con l'ordinamento automatico disattivato, ciò che arriva aspetta nella sua cartella il Suo prossimo **Analizza**.

## Verifica della libreria

Il tasto **Libreria**, nell'intestazione, verifica le Sue cartelle di destinazione come fa l'app: episodi, tracce e volumi mancanti, duplicati, nomi da correggere, cartelle vuote, FLAC sospetti (veda [Verifica della libreria](/it/guide/library)). **Verifica ora** la avvia; nulla si sposta prima di **Correggi**, e ogni correzione va nella Cronologia. In **Impostazioni → Libreria**, **Verifica la libreria ogni settimana** la avvia di notte, una settimana dopo l'ultima verifica, quando nient'altro è in corso (attivo per impostazione predefinita), e **Giorni in cui un file resta nel cestino** va da 1 a 365 (30 per impostazione predefinita).

La pagina ha due lati. **Da guardare** elenca i punti della verifica. **Tutto** mostra tutta la Sua libreria in locandine: film, serie, album e libri, con la loro qualità, i loro episodi e ciò che manca.

Su un film o una serie, **Rinomina a mano** apre i nomi dei suoi file, per quelli che nessun servizio conosce (un torneo, uno spettacolo, video personali). Li cambi uno a uno, sostituisca un testo o li numeri tutti insieme. Nulla si sposta prima di **Rinomina**, un nome già preso viene rifiutato, e i sottotitoli seguono il loro video. La verifica lascia poi questi nomi così come sono.

## Notifiche

S.O.K Server avvisa Lei, e le Sue altre app, di ciò che succede. Lo configuri in **Impostazioni → Notifiche**: clicchi su una riga, la compili, **Salva**, poi **Testa**:

| Destinatario | Cosa indicare | Cosa fa |
| --- | --- | --- |
| **Discord** | L'indirizzo di un webhook di un canale (impostazioni del canale → Integrazioni → Webhook) | Un messaggio nel canale |
| **ntfy** | Il server (`ntfy.sh` o il Suo), un topic difficile da indovinare e, se serve, un token | Una notifica sul Suo telefono |
| **Gotify** | Il suo indirizzo e il token di un'app (Apps → Create application) | Una notifica dal Suo server Gotify |
| **Telegram** | Il token di un bot creato con @BotFather; gli scriva una volta, poi **Trova la mia chat** | Un messaggio dal Suo bot |
| **E-mail** | Il Suo server SMTP, la sua porta e la sua sicurezza, l'utente e la password, da chi e a chi | Un'e-mail |
| **Apprise** | Un indirizzo Apprise | Oltre un centinaio di altri servizi (Pushover, Slack, Matrix, Signal…) |
| **Jellyfin** | Il suo indirizzo (`http://jellyfin:8096`) e una chiave API (Dashboard → Chiavi API) | Aggiorna le librerie dopo ogni ordinamento |
| **Plex** | Il suo indirizzo (`http://plex:32400`) e il Suo token Plex | Aggiorna le librerie dopo ogni ordinamento |
| **Webhook** | Qualsiasi indirizzo | Invia l'evento in JSON (Home Assistant, n8n…) |

Gli indirizzi, le chiavi, i token e le password vengono salvati cifrati e non vengono più mostrati una volta salvati.

Ogni destinatario sceglie per cosa viene avvisato: **File ordinati**, **Ordinamento automatico bloccato** (spazio mancante, rinomina rifiutata), **Seedbox** (un problema, e quando torna alla normalità), **Controllo finito**, **Versione migliore** (sostituita, o in attesa della Sua scelta) e **Disco quasi pieno**. Poi come inviare:

- **Dettaglio**: **Breve** (una riga) o **Dettagliato** (locandine, campi e l'elenco dei file);
- **Invio**: **Ogni volta**, **Ogni ora** o un **Riepilogo del giorno** all'ora che sceglie;
- **Ore tranquille**: i problemi partono sempre subito, il resto aspetta la fine delle ore tranquille o il riepilogo;
- **Media**: solo alcuni tipi; e per Discord, l'opzione **Menziona** per i problemi.

L'anteprima a destra mostra il messaggio come lo mostrerà il destinatario. Compili l'**Indirizzo di S.O.K Server**, come si apre dall'esterno, perché i messaggi rimandino a esso. **Disco quasi pieno** viene segnalato una volta quando un disco delle Sue cartelle scende sotto la soglia che ha impostato (50 GB per impostazione predefinita; 0 lo disattiva).

**Uno script** può essere eseguito anche dopo ogni riordino, con il riordino in JSON sul suo input e `SOK_MEDIA_TYPE`, `SOK_RENAMED` e `SOK_AUTO` nel suo ambiente. Per sicurezza, non si imposta dalla pagina web: metta lo script in una cartella montata e ne indichi il percorso nell'`environment` del container, per esempio `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Impostazioni

Le impostazioni stanno in un'unica pagina di blocchi, e ogni modifica viene salvata subito. A destra, l'anteprima dal vivo mostra un file prima e dopo, con il modello di nome che sta modificando.

- **Cartelle**: le Sue **origini** (monitorate) e le **destinazioni** di ogni tipo; la prima di un tipo è quella predefinita. **Fumetti** è la cartella dei fumetti e dei manga della scheda Libri; vuota, vanno con i libri. Clicchi su **Sfoglia…** per scegliere una cartella del server.
- **Comportamento**: la **modalità file** (**Collegamento fisico**, predefinito, **Copia** o **Sposta**), poi gli stessi interruttori dell'app (veda [Impostazioni](/it/guide/settings#comportamento)), i [tre interruttori dei video](#i-video-stessi), **Lingua incerta** e **Lascia libero su ogni disco** (1 GB per impostazione predefinita): prima di sistemare, il server verifica che i dischi che ricevono copie conservino quello spazio; altrimenti non si sposta nulla e indica quanto manca. In modalità collegamento fisico, verifica che i collegamenti funzionino tra le Sue cartelle e, se no, dice cosa cambiare, con un tasto per passare a **Copia**.
- **Musica** e **Libri**: gli stessi interruttori dell'app: **Sostituire con una versione migliore**, **Individuare i FLAC sospetti**, i tag dei brani e la serie dei libri (veda [Impostazioni → Musica](/it/guide/settings#musica)).
- **Sottotitoli**, **Seedbox**, **Ordinamento automatico**, **Libreria** e **Notifiche**: veda sopra.
- **Nomi dei file**: i modelli di nome, gli stessi dell'app (veda [Impostazioni → Nomi dei file](/it/guide/settings#nomi-dei-file)).
- **Origini**: i servizi cercati per primi per ogni tipo, e le loro chiavi. A differenza dell'app, l'immagine **non ha alcuna chiave integrata**: TMDB (film e serie) richiede la Sua chiave, gratuita su [themoviedb.org](https://www.themoviedb.org/settings/api). Deezer, MusicBrainz e Open Library funzionano senza. Clicchi su un servizio, incolli la chiave, **Salva**, poi **Testa**. Le chiavi vengono salvate cifrate e non vengono più mostrate. Le chiavi date da variabili d'ambiente, come `API_KEY_TMDB_V4`, appaiono come *Impostata da una variabile d'ambiente* e non si possono cambiare dall'interfaccia.
- **Aspetto**: il **tema**, **Scuro** (predefinito), **Chiaro** o **Sistema**, conservato in ogni browser, e la **lingua** dell'interfaccia e dei nomi delle cartelle.
- **Account** e **Informazioni**: chi è connesso, la versione, la cartella dei dati e la documentazione.

## Cronologia e annullamento

La **Cronologia** elenca i Suoi riordini per giorno, con ora, tipo, file, da dove e verso dove. Clicchi su uno per vederne i file con ciò che era ciascuno: **Annulla questo** rimette tutti i file del riordino, dopo una conferma; **Rimetti** rimette un solo file (con i suoi sottotitoli). Dopo un annullamento parziale, **Annulla il resto** lo completa.

- Un **collegamento fisico** o una **copia** viene eliminato: l'originale non si è mai mosso. Una copia convertita in MKV, o in cui sono state scritte lingue o informazioni, viene eliminata anch'essa finché il suo originale è lì.
- Un file **spostato** torna nella sua vecchia cartella.
- Una **rinomina a mano** si annulla con **Rimetti i nomi precedenti**, e un sottotitolo che ha aggiunto con **Rimuovi questo sottotitolo**.

Un annullamento non sostituisce mai un file, come nell'app (veda [Cronologia e annullamento](/it/guide/history#cosa-fa-lannullamento)).

### File già elaborati

Con i collegamenti fisici, un file rinominato resta nei Suoi download. S.O.K se lo ricorda e lo lascia fuori dalle analisi successive, finché non cambia: la pagina Analisi indica quanti vengono messi da parte, con **Mostrali**. L'elenco **Già elaborati** della Cronologia li mostra; scelga quelli da riprendere (il segno di una miniatura, <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>-clic o una pressione lunga) e clicchi su **Analizza di nuovo**: la prossima analisi li prende come se fossero appena arrivati. Anche un file il cui riordino è stato annullato viene analizzato di nuovo.

## Aggiornare

```sh
docker compose pull
docker compose up -d
```

Le Sue impostazioni, la cronologia e le Sue scelte restano in `/config`.

## Dietro un reverse proxy

S.O.K Server funziona dietro Nginx, Traefik o Caddy. Se il Suo proxy chiede già un accesso (Authelia, Authentik…), può disattivare l'accesso di S.O.K con `SOK_AUTH=none`: un banner ricorda allora che è il proxy a proteggere il server.
