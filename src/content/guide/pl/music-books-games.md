---
title: Muzyka, książki i gry
description: Zmiana nazw i porządkowanie albumów, utworów, książek i gier w czystej bibliotece.
order: 4
---

Te strony działają jak strona [Filmy](/pl/guide/movies): należy upuścić pliki, sprawdzić listę, wybrać miejsce docelowe przyciskiem **Zmień folder**, a potem kliknąć przycisk na dole (**Uporządkuj utwory**, **Uporządkuj książki**, **Uporządkuj gry**). Elementy, których S.O.K nie jest pewny, czekają na scenie na odpowiedź; **To nie to** i **Zostaw ten plik** działają tak samo.

> **Ważne:** domyślnie pliki są **przenoszone**, a nie kopiowane (zob. tryb plików w [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie)). Porządki można cofnąć na końcu strony albo na stronie [Historia](/pl/guide/history).

## Muzyka

**Obsługiwane formaty:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

Strona **Muzyka** pokazuje okładki. Albumy i pojedyncze utwory można upuścić razem: utwory z folderu albumu tworzą jeden album, wyszukiwany jako album, a pojedynczy utwór jest wyszukiwany jako utwór. Zdanie pod tytułem mówi, ile albumów znaleziono (*W 2 albumach.*).

Kliknięcie okładki pokazuje album na scenie, z utworami i ich długością. Gdy S.O.K nie jest pewny, scena pyta **Co to jest?**: należy wyszukać album lub tytuł, opcjonalnie z wykonawcą, i kliknąć właściwy wynik.

S.O.K bierze wykonawcę, album i rok albumu znalezionego w sieci, a tytuł i numer każdego utworu z jego tagów (lub z nazwy, na przykład `01 - Tytuł.mp3` albo `Wykonawca - Album - 01 - Tytuł.mp3`). Pojedynczy utwór jest rozpoznany, gdy wynik ma jego tytuł i, jeśli plik je podaje, jego wykonawcę i album. Utwór znaleziony tylko na składankach zawsze czeka na odpowiedź: właściwe wydanie trzeba wybrać samodzielnie.

Utwory korzystają z [formatu muzyki](/pl/guide/settings#nazwy-plików), domyślnie `{artist} - {album}/{track} - {title}`. Znak `/` tworzy folder:

```text
Muzyka/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

### Tagi i okładka

Gdy **Zapisuj informacje w utworach** jest włączone (w [Ustawienia → Muzyka](/pl/guide/settings#muzyka)), S.O.K zapisuje w każdym utworze MP3, FLAC, M4A, OGG i Opus wykonawcę, wykonawcę albumu, album, tytuł, numer utworu i płyty, rok, gatunek, okładkę oraz identyfikatory MusicBrainz znalezionego albumu. Domyślnie wypełnia tylko puste pola; **Zastępuj istniejące informacje** zapisuje je wszystkie od nowa. Pole, którego usługa nie ma, nigdy nie jest kasowane, a okładka, którą utwór już ma, zawsze zostaje. Opcja jest domyślnie wyłączona i niemożliwa przy twardych dowiązaniach: utwór jest tym z torrenta, nie może się zmieniać.

### Album, który już jest

Gdy biblioteka ma już album, S.O.K porównuje go utwór po utworze. Przy włączonym **Zastępuj lepszą wersją** album w FLAC zastępuje te same utwory w MP3 albo w FLAC o niższej rzeczywistej rozdzielczości (tej, którą ma dźwięk, a nie tej podanej w pliku) po kliknięciu **Zastąp**; stare utwory trafiają do kosza S.O.K. Przy wyłączonym (domyślnie) zostają oba.

### Podejrzane FLAC

Przy włączonym **Wykrywaj podejrzane FLAC** (domyślnie) S.O.K czyta dźwięk każdego pliku FLAC, WAV i AIFF, około sekundy na utwór, i oznacza te, które prawdopodobnie powstały ze skompresowanego pliku (MP3, AAC…): mają obcięte wysokie tony albo zachowują ślady kodera. Taki utwór nazywa się *Podejrzane FLAC*: wciąż jest porządkowany, ale nigdy sam niczego nie zastępuje. [Sprawdzanie biblioteki](/pl/guide/library) oznacza też podejrzane FLAC, które już są w bibliotece.

**Bazy danych:** Deezer i MusicBrainz (bezpłatne), Spotify (z połączeniem) i Last.fm (z kluczem osobistym).

## Książki

**Obsługiwane formaty:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

Strona **Książki** przyjmuje razem książki, komiksy i mangi. S.O.K odczytuje autora i tytuł z nazw plików takich jak:

- `Autor - Tytuł.epub`
- `Autor - Tytuł (2023).epub`
- `Autor - [Seria 01] - Tytuł.epub`

Książka jest rozpoznana, gdy wynik ma jej tytuł i autora. Rok nie jest porównywany: często jest to rok pierwszego wydania.

### Serie

S.O.K odczytuje serię książki i jej numer z nazwy pliku, potem z samego pliku (seria w EPUB, `ComicInfo.xml` komiksu), potem z folderu serii, w którym jest już numerowana. Nigdy nie zgaduje: bez serii książka jest układana osobno.

W **Ustawienia → Nazwy plików** opcja **Układ** wybiera sposób układania: **Według serii** (domyślnie w nowej instalacji) albo **Według autora**:

```text
Książki/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```

**Według autora** zachowuje jeden folder na książkę, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Komiksy i mangi

Pliki CBZ, CBR i CB7 to komiksy; PDF to książka, chyba że na scenie wybrano **To komiks**. Komiks jest układany według serii i tomu, z [formatem komiksów](/pl/guide/settings#nazwy-plików):

```text
Komiksy/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```

Komiksy trafiają razem z książkami albo do własnego folderu: **Komiksy** w [Ustawienia → Miejsca docelowe](/pl/guide/settings#miejsca-docelowe). Kavita i Jellyfin czytają je w ten sposób najlepiej. Komiks, którego żadna usługa nie zna, można mimo to uporządkować na podstawie jego własnego pliku, po sprawdzeniu tytułu.

Przy włączonym **Zapisuj serię w plikach** (w [Ustawienia → Książki](/pl/guide/settings#książki)) S.O.K zapisuje serię i jej numer w komiksach CBZ i książkach EPUB, dla aplikacji do czytania, takich jak Komga i Kavita. Nie przy twardych dowiązaniach.

**Bazy danych:** Google Books i Open Library (bezpłatne) dla książek; AniList (bezpłatny) dla mang i Comic Vine (z bezpłatnym kluczem) dla komiksów. Bez klucza Comic Vine komiksy są porządkowane według ich `ComicInfo.xml` i nazwy pliku.

## Gry

**Obsługiwane formaty:** obrazy dysków (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) i ROM-y z kartridży (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Pliki jednej gry, na przykład `.cue` i jego pliki `.bin` albo kilka płyt, tworzą jeden wiersz. Wyszukiwanie pomija tagi nazwy (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Gry są porządkowane według platformy, rozpoznawanej po tagu `[SNES]` w nazwie, po rozszerzeniu albo po nazwie folderu, na przykład `PS1`. Gra z jednego pliku zachowuje tagi swojej nazwy, na których opierają się kolekcje ROM-ów, i korzysta z [formatu gier](/pl/guide/settings#nazwy-plików). Gra z kilku plików dostaje własny folder i zachowuje nazwy plików, bo `.cue` wymienia swoje pliki `.bin` z nazwy:

```text
Gry/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bazy danych:** RAWG (z bezpłatnym kluczem) i IGDB (z połączeniem). Zob. [Ustawienia → Źródła](/pl/guide/settings#źródła).
