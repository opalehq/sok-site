---
title: Verifica della libreria
description: Trovi ciò che manca alla Sua libreria, i suoi duplicati e i nomi da correggere, e li corregga in una volta.
order: 6.5
---

La **Libreria** guarda le Sue cartelle di destinazione, la libreria costruita da S.O.K, ed elenca ciò che merita un'occhiata: episodi mancanti, duplicati, nomi che non seguono il Suo formato. Legge i nomi e le dimensioni dei file, e il suono o la qualità di alcuni: nessun file viene modificato. Nulla si sposta prima che clicchi su **Correggi**, e ogni correzione si può annullare.

## Verificare la libreria

Clicchi sugli scaffali in alto a destra nella finestra, poi su **Verifica ora**. La verifica legge le Sue cartelle, poi chiede ai servizi online cosa manca alle Sue serie e ai Suoi album, poi legge il suono dei Suoi file FLAC. Nel frattempo può andare in un'altra pagina, oppure cliccare su **Ferma**.

S.O.K verifica la libreria una volta da solo, quando sceglie la Sua prima cartella di destinazione. Dopo, verifica quando lo chiede Lei, oppure all'avvio quando l'ultima verifica ha più di una settimana, se **Verifica la libreria all’avvio** è attivo in [Impostazioni → Libreria](/it/guide/settings#libreria).

La pagina iniziale mostra ciò che contiene la Sua libreria sotto **La tua libreria**, e quanti punti l'ultima verifica ha lasciato da guardare.

## Cosa trova

| Punto | Cosa significa |
| --- | --- |
| **Episodi mancanti** | Solo gli episodi già andati in onda, nelle stagioni che ha, senza gli speciali. |
| **Tracce mancanti** | Di un album noto con certezza. Con edizioni diverse, S.O.K non dice nulla. |
| **Volumi mancanti** | Di una serie di libri o di fumetti, solo tra il Suo primo e il Suo ultimo volume: S.O.K non sa dove finisce una serie. |
| **Duplicati** | Lo stesso film, episodio, brano o libro due volte. S.O.K tiene la qualità migliore (risoluzione, codec e HDR, sorgente; un FLAC prima di un MP3), oppure Le lascia scegliere. Due edizioni o due parti di un film non sono duplicati. |
| **Nomi da correggere** | Un file il cui nome non segue il Suo [formato](/it/guide/settings#nomi-dei-file), con il nuovo nome da dargli. Un episodio senza numero riceve il nome trovato su TMDB, quando non c'è alcun dubbio. |
| **Cartelle di stagione sbagliate** | Un episodio nella cartella di un'altra stagione. |
| **Cartelle vuote** | Una cartella rimasta vuota, o con soli file accessori e nessun media. |
| **FLAC sospetti** | Brani probabilmente ricavati da un file compresso (MP3, AAC…). Solo a titolo informativo: nulla si sposta. |
| **Da identificare** | Una serie o un album di cui S.O.K non è sicuro. Lo scelga una volta: S.O.K lo ricorda e lo confronta subito. Non è nell'elenco? Lo cerchi a mano: l'artista e l'album, o il titolo della serie. |

S.O.K non scarica nulla: un episodio o un brano mancante è un promemoria. Quando una cartella di destinazione non c'è (un disco scollegato), la verifica lo dice e lascia fuori i suoi media, invece di trovarli tutti mancanti.

## Correggere

I punti sono ordinati per ciò di cui hanno bisogno: **Pronti** (S.O.K sa cosa fare), **Da scegliere**, **Da identificare**, **Per info** e **Lasciati**. Clicchi su un punto per vederlo sulla scena, poi:

- **Correggi** sistema in una volta ogni punto Pronto;
- **Lascia così** tiene un punto fuori dalle verifiche successive; **Mostra di nuovo** lo riporta.

Ogni correzione va nella [Cronologia](/it/guide/history) e da lì si può annullare. Un duplicato, un file sostituito o una cartella di file accessori non sparisce mai di colpo: va nel **cestino di S.O.K**, una cartella nascosta `.sok-trash` sullo stesso disco, che viene svuotata dopo 30 giorni per impostazione predefinita (7, 30 o 90 giorni in [Impostazioni → Libreria](/it/guide/settings#libreria)). Fino ad allora, annullare la correzione lo rimette a posto.

## In S.O.K Server

Il server ha la stessa verifica, dal tasto **Libreria** della sua intestazione. In [Impostazioni → Libreria](/it/guide/server#impostazioni), **Verifica la libreria ogni settimana** la avvia di notte, una settimana dopo l'ultima verifica, quando nient'altro è in corso; è attivo per impostazione predefinita e si limita a segnalare. Veda [S.O.K Server](/it/guide/server#verifica-della-libreria). Il server mostra anche tutta la Sua libreria in locandine, rinomina file a mano e aggiunge sottotitoli.
