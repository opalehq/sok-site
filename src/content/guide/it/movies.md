---
title: Film
description: Rinomini molti file di film in una volta, ognuno associato al proprio film.
order: 3
---

La pagina **Film** rinomina un intero gruppo di film in una volta: ogni file viene associato al proprio film.

**Formati supportati:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Passo dopo passo

### 1. Aggiunga i Suoi film

Trascini i Suoi file video o le Sue cartelle sulla finestra, oppure clicchi su **Scegli una cartella**. S.O.K cerca i video nelle cartelle, sottocartelle comprese. Può trascinare altri file in qualsiasi momento: si aggiungono all'elenco.

S.O.K cerca poi ogni file da solo, in base al suo nome.

### 2. Controlli l'elenco

Ogni film è una riga: la sua locandina, il titolo e l'anno trovati, e sotto ciò che il file **era**, il suo nome originale. A destra, la qualità letta nel nome (`4K`, `1080p`…) e un indicatore a cinque tacche: quanto S.O.K è sicuro del risultato.

Clicchi su una riga, o si sposti con i tasti <kbd>↑</kbd> e <kbd>↓</kbd>, per vederla sulla scena: la sua locandina, il suo formato, la sua dimensione, il database che l'ha riconosciuta e il percorso completo dove **sarà sistemato**.

La frase sotto il titolo riassume l'elenco, per esempio *6 riconosciuti. 1 aspetta la tua risposta.* Un film è riconosciuto quando un risultato ha il titolo del file e, se il file ne indica uno, il suo anno. Gli altri aspettano la Sua risposta:

- **Più risultati possibili**, oppure **nulla di trovato** (il titolo mostra *Titolo sconosciuto*): la scena chiede **Quale film è?** Scriva il titolo nel campo di ricerca (aggiunga l'anno per distinguere i remake: `Dune 2021`) e clicchi sul risultato giusto. **Annulla** torna alla scena.
- **Il risultato è sbagliato**: clicchi su **Non è questo** sulla scena, poi cerchi e scelga quello giusto.
- **Il file non è un film**, o vuole lasciarlo fuori: clicchi su **Lascia questo file**. Esce dall'elenco e resta dov'è.

### 3. Scelga la destinazione

La destinazione dei film è quella di [Impostazioni → Destinazioni](/it/guide/settings#destinazioni). Per cambiarla, clicchi su **Cambia cartella** in basso. La riga sotto i tasti indica dove vanno i film e quanti file non riconosciuti restano dove sono.

### 4. Sistemi

Clicchi su **Sistema i film**: il numero indicato è quello dei film riconosciuti. La scorciatoia è <kbd>Cmd</kbd>+<kbd>R</kbd> su Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> su Windows e Linux.

Vengono rinominati solo i film riconosciuti; gli altri restano nell'elenco. Non c'è conferma: l'elenco mostra ogni file mentre si sposta, e **Ferma** si ferma dopo il file in corso (ciò che è già sistemato resta sistemato). Nel frattempo può andare in un'altra pagina.

Alla fine, la pagina dice *5 film sistemati.*, con ogni nuovo percorso, il tempo impiegato e ciò che è rimasto al suo posto. **Apri la cartella** mostra la destinazione; **Annulla il riordino** rimette ogni file esattamente dov'era. Un file che aspetta ancora ha un tasto **Scegli**: scelga il suo film, poi sistemi di nuovo.

## Risultato

Con il formato predefinito, ogni file viene rinominato in `Titolo (Anno)` nella cartella di destinazione:

```text
Film/
├── Dune (2021).mkv
├── Inception (2010).mp4
└── Matrix (1999).mkv
```
Può cambiare il formato in [Impostazioni → Nomi dei file](/it/guide/settings#nomi-dei-file), per esempio per aggiungere la qualità con `{quality}`. I sottotitoli seguono il loro film (veda [Impostazioni → Comportamento](/it/guide/settings#comportamento)).

Un'edizione speciale conserva il suo nome, `Heat (1995) - Director's Cut.mkv`, e un film in più file conserva le sue parti: `Dune (2021) - cd1.avi` e `Dune (2021) - cd2.avi`.

## Già nella Sua libreria

Prima di sistemare, S.O.K guarda se la Sua libreria ha già il film: lo stesso file, o lo stesso film nella sua cartella. Confronta poi solo ciò che legge con certezza: la **risoluzione**, poi il **codec** e l'HDR, poi la **sorgente** (WEB, Blu-ray, Remux). La dimensione non decide mai da sola. La qualità del vecchio file viene dal suo nome, dal suo nome originale nella Cronologia, o dal file stesso quando [MKVToolNix](/it/guide/settings#strumenti) è presente.

- **Versione migliore**: il nuovo file è migliore. La riga dice *da sostituire*; clicchi su **Sostituisci** sulla scena. Quando sistema, il vecchio file va nel cestino di S.O.K, sullo stesso disco, e i suoi sottotitoli in una lingua che manca al nuovo vengono conservati.
- **Già nella tua libreria**: la Sua copia è buona o migliore. Il nuovo file resta dov'è; **Sostituisci comunque** lo sistema lo stesso.
- **Qualità sconosciuta**: S.O.K non riesce a leggere la qualità del vecchio file, quindi chiede a Lei: **Sostituisci** o **Tenere la vecchia**.

La scena mostra i due file affiancati, criterio per criterio, e da dove è stata letta ogni qualità. Il cestino viene svuotato dopo 30 giorni per impostazione predefinita (veda [Impostazioni → Libreria](/it/guide/settings#libreria)); fino ad allora, annullare il riordino dalla [Cronologia](/it/guide/history) rimette a posto il vecchio file.
