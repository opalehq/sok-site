---
title: Serie TV
description: Rinomini i Suoi episodi e li ordini in cartelle per serie e stagione.
order: 2
---

La pagina **Serie TV** prende episodi, di una serie o di più serie, e ne fa una libreria ordinata per serie e stagione.

## Prima di iniziare

S.O.K trova il numero di stagione e di episodio in ogni nome di file. Le forme più comuni sono:

| Forma | Esempio |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Un file di cui S.O.K non sa leggere il nome può essere descritto in [Impostazioni → Formati di ingresso](/it/guide/settings#formati-di-ingresso).

Per un episodio senza numero già nella Sua libreria, come `Stagione 2/05 - Il titolo.mkv`, la [verifica della libreria](/it/guide/library) lo cerca su TMDB e propone il suo nome.

**Formati supportati:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Passo dopo passo

### 1. Aggiunga i Suoi episodi

Trascini una o più cartelle sulla finestra, oppure clicchi su **Scegli una cartella**. S.O.K guarda anche nelle sottocartelle. Raggruppa gli episodi per serie, quindi una cartella di download con più serie va benissimo: la frase sotto il titolo dice allora *Distribuiti in 2 serie.*

### 2. Controlli ogni serie

Ogni serie è una riga: la sua locandina, il suo titolo, le sue stagioni e il numero di episodi (*Stagione 1 · 3 episodi*). Sotto la serie scelta sono elencati i suoi episodi con il nuovo nome (*S01E01 Questione di chimica*) e ciò che era ogni file.

La scena mostra la locandina della serie e, per ogni stagione, un quadrato per episodio: quelli che ha sono accesi, per esempio *3 episodi trovati su 7*.

Se S.O.K non è sicuro della serie, o non ha trovato nulla, la scena chiede **Quale serie è?** Scriva il titolo e clicchi sul risultato giusto (l'anno aiuta a distinguere i remake). **Non è questo** ricerca una serie sbagliata, e **Lascia questo file** la toglie dall'elenco: i suoi file restano dove sono.

### 3. Scelga la destinazione

La destinazione delle serie è quella di [Impostazioni → Destinazioni](/it/guide/settings#destinazioni), di solito la radice della Sua libreria di serie (per esempio `D:\Media\Serie TV`). Per cambiarla, clicchi su **Cambia cartella** in basso.

### 4. Sistemi

Clicchi su **Sistema gli episodi** (<kbd>Cmd</kbd>+<kbd>R</kbd> su Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> su Windows e Linux). Non c'è conferma: l'elenco mostra ogni file mentre si sposta, e **Ferma** si ferma dopo il file in corso. Alla fine, **Annulla il riordino** rimette ogni file dov'era.

## Risultato

Con le impostazioni predefinite, ottiene:

```text
Serie TV/
└── Breaking Bad/
    ├── Stagione 1/
    │   ├── Breaking Bad S01E01 Questione di chimica.mkv
    │   └── Breaking Bad S01E02 Senza ritorno.mkv
    └── Stagione 2/
        └── ...
```
La parola *Stagione* segue la lingua dell'app (*Season*, *Saison*…). Quando la serie ha già cartelle di stagione nella sua cartella, una nuova stagione prende lo stesso stile: `Stagione 05` accanto a `Stagione 01`.

Può cambiare il formato dei nomi in [Impostazioni → Nomi dei file](/it/guide/settings#nomi-dei-file). Ogni riordino compare nella pagina [Cronologia](/it/guide/history).

## Episodi già nella Sua libreria

Come per i film, S.O.K confronta un episodio che la Sua libreria ha già con il nuovo e lo sostituisce solo con una versione migliore, quando clicca su **Sostituisci** (veda [Film → Già nella Sua libreria](/it/guide/movies#già-nella-sua-libreria)). Un pacchetto di stagione viene giudicato episodio per episodio: la riga dice, per esempio, *2 nuovi · 1 già presente*, e **Sostituisci** sistema gli episodi nuovi e migliori e lascia gli altri.
