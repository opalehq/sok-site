---
title: Primi passi
description: Installi S.O.K, scopra l'interfaccia e ordini la Sua prima cartella.
order: 1
---

S.O.K (Storage Organisation Kit) riconosce i Suoi file multimediali grazie a database online, poi li rinomina e li sposta in una libreria pulita, compatibile con Plex, Jellyfin e Kodi.

## Installazione

S.O.K è disponibile per **Windows 10 e 11 (64 bit)**, **macOS su Apple Silicon** (M1 o successivo) e **Linux** (64 bit, Intel/AMD o ARM).

### Windows

1. Vada alla pagina [Download](/it/download) e scarichi il programma di installazione (`SOK_Setup_vX.Y.Z.exe`).
2. Avvii il programma di installazione. È in inglese; spunti **Create a desktop shortcut** se desidera un collegamento sul desktop.
3. Avvii **S.O.K** dal menu Start o dal desktop.

> Windows SmartScreen può mostrare un avviso al primo avvio del programma di installazione. Clicchi su **Ulteriori informazioni**, poi su **Esegui comunque**.

### macOS

1. Vada alla pagina [Download](/it/download) e scarichi l'immagine disco (`SOK_macOS_vX.Y.Z.dmg`).
2. Apra l'immagine disco e trascini **S.O.K** nella cartella **Applicazioni**.
3. Avvii **S.O.K** dalla cartella Applicazioni o dal Launchpad.

> La prima volta che apre S.O.K, macOS dice che non può verificare lo sviluppatore. Chiuda il messaggio, poi apra **Impostazioni di Sistema → Privacy e sicurezza**, scorra verso il basso e clicchi su **Apri comunque** accanto al messaggio su S.O.K. Confermi con la Sua password. Va fatto una sola volta.

### Linux

S.O.K è distribuito come AppImage: un unico file che funziona sulla maggior parte delle distribuzioni, senza nulla da installare.

1. Vada alla pagina [Download](/it/download) e scarichi l'AppImage per il Suo processore:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) per la maggior parte dei PC.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) per i PC ARM.

   Non è sicuro? Esegua `uname -m` in un terminale: stampa `x86_64` o `aarch64`.
2. Consenta l'esecuzione del file: lo apra con il tasto destro nel gestore di file, apra **Proprietà** e attivi **Consenti l'esecuzione del file come programma** (la dicitura dipende dal Suo desktop). In un terminale: `chmod +x SOK_Linux_*.AppImage`.
3. Faccia doppio clic sul file per avviare **S.O.K**. Si aggiunge al menu delle applicazioni, così la prossima volta potrà avviarlo da lì.

> La versione Intel/AMD richiede Ubuntu 22.04, Debian 12, Fedora 35 o una distribuzione più recente. La versione ARM richiede Ubuntu 24.04, Debian 13, Fedora 40 o più recente.

S.O.K funziona senza configurazione: i database principali (TMDB, TVDB) hanno una chiave integrata. Serve solo una connessione a internet.

## L'interfaccia

In alto nella finestra c'è la navigazione:

- il cubo **S.O.K** riporta alla pagina iniziale;
- **Film**, **Serie TV**, **Musica**, **Libri** e **Giochi** aprono la pagina di ciascun tipo. Un piccolo numero accanto a una pagina indica quanti file ha da sistemare;
- a destra, gli scaffali aprono la [Libreria](/it/guide/library), l'orologio la [Cronologia](/it/guide/history) e l'ingranaggio le [Impostazioni](/it/guide/settings).

Su Mac anche il menu **Vista** apre le pagine: <kbd>Cmd</kbd>+<kbd>1</kbd> per la pagina iniziale, da <kbd>Cmd</kbd>+<kbd>2</kbd> a <kbd>Cmd</kbd>+<kbd>6</kbd> per i cinque tipi, <kbd>Cmd</kbd>+<kbd>Y</kbd> per la Cronologia.

Tutte le pagine hanno la stessa disposizione: a sinistra ciò che c'è da sistemare, a destra la **scena**, che mostra l'elemento scelto (la sua locandina o copertina, ciò che S.O.K ha trovato e dove andrà).

### La pagina iniziale

La pagina iniziale dice **Trascina tutto qui.** Trascini file o cartelle in qualsiasi punto della finestra, oppure clicchi su **Scegli una cartella** (<kbd>Cmd</kbd>+<kbd>O</kbd> su Mac, <kbd>Ctrl</kbd>+<kbd>O</kbd> su Windows e Linux).

S.O.K ordina i file per tipo e manda ciascuno alla sua pagina, che li cerca subito. La pagina iniziale mostra poi una riga per tipo, con quanti file sono riconosciuti e quanti aspettano la Sua risposta; **Vedi** apre la pagina.

Di alcuni file S.O.K può solo supporre il tipo, come un'immagine disco (un gioco o un video?) o un video in mezzo a episodi (un extra?). Sono elencati sotto i tipi, con il motivo: scelga il loro tipo e clicchi su **Aggiungi**.

A destra, **La tua libreria** conta ciò che contengono le Sue cartelle di destinazione e dice come è andata l'ultima verifica; **Vedi** apre la [Libreria](/it/guide/library). **I tuoi dischi** mostra lo spazio usato e libero su ogni disco del Suo computer. Una fascia ricorda il Suo ultimo riordino, con **Annulla questo riordino**.

### Riordina tutto

Quando i Suoi file sono riconosciuti, **Riordina tutto** sistema in una volta tutto ciò che è Pronto, in ogni pagina. La scorciatoia funziona da qualsiasi pagina: <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> su Mac, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> su Windows e Linux.

La pagina iniziale elenca prima ciò che verrà sistemato, tipo per tipo: ognuno va nella cartella di destinazione del suo tipo, e **I tuoi dischi** mostra lo spazio che resterà a ogni disco. Nulla si sposta prima di **Riordina**. Vengono sistemati solo i file Pronti: quelli che aspettano la Sua risposta restano dove sono, e anche un tipo senza cartella di destinazione resta.

Il riordino procede tipo per tipo, e nel frattempo può andare in un'altra pagina. Alla fine, ogni tipo è un riordino a sé nella [Cronologia](/it/guide/history), che si può annullare da solo; **Vedi cosa aspetta** apre ciò che ha ancora bisogno di Lei.

## Il Suo primo riordino

Il modo più rapido per vedere S.O.K all'opera è una serie:

1. Apra **Serie TV**.
2. Trascini la cartella dei Suoi episodi sulla finestra, oppure clicchi su **Scegli una cartella**. S.O.K raggruppa gli episodi per serie e cerca ogni serie.
3. Clicchi su **Cambia cartella** in basso e scelga dove vanno le Sue serie. Lì verrà creata la Sua libreria. Può anche impostarla una volta per tutte in [Impostazioni → Destinazioni](/it/guide/settings#destinazioni).
4. Controlli i nuovi nomi nell'elenco, poi clicchi su **Sistema gli episodi** (<kbd>Cmd</kbd>+<kbd>R</kbd> su Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> su Windows e Linux).

Non c'è conferma: può fermare il riordino con **Ferma** e annullarlo. Alla fine, la pagina indica quanti file sono stati sistemati, con **Apri la cartella** e **Annulla il riordino**: i file tornano esattamente dov'erano.

> **Importante:** per impostazione predefinita i file vengono **spostati**: lasciano la cartella di origine e vanno nella destinazione. Scelga **Collegamento fisico** o **Copia** in [Impostazioni → Comportamento](/it/guide/settings#comportamento) per tenere gli originali. Può annullare un riordino dalla pagina [Cronologia](/it/guide/history), finché i file non sono stati spostati nel frattempo.

## Passi successivi

- [Serie TV](/it/guide/tv-shows): serie, stagioni ed episodi
- [Film](/it/guide/movies): rinominare in una volta un'intera cartella di film
- [Musica, libri e giochi](/it/guide/music-books-games)
- [Verifica della libreria](/it/guide/library): episodi mancanti, duplicati, nomi da correggere
- [Cronologia e annullamento](/it/guide/history): rimettere a posto i file rinominati
- [Impostazioni](/it/guide/settings): destinazioni, nomi dei file, fonti, tema e lingua
- [FAQ e risoluzione dei problemi](/it/guide/faq)
